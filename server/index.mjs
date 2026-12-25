#!/usr/bin/env node
// Redline's local server. It has no dependencies: Node.js 18 or newer is all it needs.
// It serves the game and passes messages to a language model running on this same computer.
import http from 'node:http';
import { randomInt, timingSafeEqual } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENGINES, chat, findEngines } from './engines.mjs';

const ROOT = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const PORT = Number(flag('--port') ?? process.env.PORT ?? 4173);

// Home network mode. Off unless started with --lan. Other devices then need the code printed below.
const LAN = args.includes('--lan');
const CODE = Array.from({ length: 8 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[randomInt(31)]).join('');
const addresses = () => Object.values(networkInterfaces()).flat().filter((a) => a && a.family === 'IPv4' && !a.internal).map((a) => a.address);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm',
};

function send(res, code, body, headers = {}) {
  res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8', ...headers });
  res.end(body);
}
const sendJson = (res, code, body) => send(res, code, JSON.stringify(body), { 'content-type': 'application/json', 'cache-control': 'no-store' });

async function serveFile(req, res, url) {
  const wanted = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
  let file = join(ROOT, wanted || 'index.html');
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return send(res, 403, 'Not allowed');
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
      'cache-control': file.includes(`${sep}assets${sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache',
      'x-content-type-options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    send(res, 404, 'Not found');
  }
}

// ---------------------------------------------------------------- who may talk to us

const isLocal = (req) => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress ?? '');
const hostName = (h) => (h ?? '').replace(/:\d+$/, '').toLowerCase();

/** Refuses names other than our own, so a web page elsewhere cannot reach the model by trickery. */
function knownHost(req) {
  const name = hostName(req.headers.host);
  return ['localhost', '127.0.0.1', '[::1]'].includes(name) || (LAN && addresses().includes(name));
}
function sameSite(req) {
  const from = req.headers.origin;
  if (!from) return req.method === 'GET' || req.method === 'HEAD';
  try {
    return new URL(from).host === req.headers.host;
  } catch {
    return false;
  }
}
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
let strikes = 0;
/** Other devices show the code once, in the address, and then carry it as a cookie. */
async function admitted(req, res, url) {
  if (isLocal(req)) return true;
  if (!LAN) return send(res, 403, 'Not allowed'), false;
  const cookie = /(?:^|;\s*)redline=([A-Z0-9]+)/.exec(req.headers.cookie ?? '')?.[1] ?? '';
  if (same(cookie, CODE)) return true;
  const given = (url.searchParams.get('code') ?? '').trim().toUpperCase();
  if (given && strikes < 200) {
    if (same(given, CODE)) {
      send(res, 302, '', { location: '/', 'set-cookie': `redline=${CODE}; Path=/; HttpOnly; SameSite=Strict` });
      return false;
    }
    strikes++;
    await new Promise((r) => setTimeout(r, 1000));
  }
  send(res, 401, `<!doctype html><meta name="viewport" content="width=device-width"><title>Redline</title>
<body style="font:18px sans-serif;background:#1b130f;color:#f2eadf;display:grid;place-items:center;height:90vh"><form>
<p>Type the code shown in the window where you started Redline.</p><input name="code" autofocus autocapitalize="characters" autocomplete="off" style="font:24px monospace;padding:8px;width:9em">
<button style="font:20px sans-serif;padding:9px 18px">Open</button></form>`, { 'content-type': 'text/html; charset=utf-8' });
  return false;
}

// ---------------------------------------------------------------- the model relay

async function readBody(req, limit = 400_000) {
  let s = '';
  req.setEncoding('utf8');
  for await (const c of req) {
    s += c;
    if (s.length > limit) throw new Error('too large');
  }
  return JSON.parse(s);
}
const clamp = (v, lo, hi, otherwise) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : otherwise);

async function relay(req, res) {
  let o;
  try {
    o = await readBody(req);
  } catch {
    return sendJson(res, 400, { error: 'The request was not readable.' });
  }
  const engine = ENGINES.find((e) => e.id === o.engine);
  if (!engine || typeof o.model !== 'string' || !Array.isArray(o.messages)) return sendJson(res, 400, { error: 'The request was incomplete.' });
  const stop = new AbortController();
  // Closing the page or giving up must also stop the model, or it would go on using the graphics card.
  res.on('close', () => stop.abort());
  const limit = setTimeout(() => stop.abort(new Error('time')), clamp(o.timeoutMs, 1000, 1_800_000, 180_000));
  res.writeHead(200, { 'content-type': 'application/x-ndjson', 'cache-control': 'no-store' });
  const say = (x) => res.writableEnded || res.destroyed || res.write(JSON.stringify(x) + '\n');
  try {
    const done = await chat(engine, {
      model: o.model, messages: o.messages.map((m) => ({ role: String(m.role), content: String(m.content) })), schema: o.schema, think: o.think,
      temperature: clamp(o.temperature, 0, 2, 0.6), maxTokens: clamp(o.maxTokens, 16, 8000, 2200), seed: Number.isInteger(o.seed) ? o.seed : undefined,
    }, { signal: stop.signal, progress: (tokens, thinking) => say({ tokens, thinking }) });
    say({ done });
  } catch (e) {
    const late = stop.signal.aborted;
    say({ error: late ? 'It ran out of time.' : e.code === 'ECONNREFUSED' ? `${engine.name} is not running.` : `${engine.name}: ${String(e.message).slice(0, 300)}`, kind: late ? 'timeout' : e.code === 'ECONNREFUSED' ? 'offline' : 'error' });
  } finally {
    clearTimeout(limit);
    res.end();
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (!knownHost(req)) return send(res, 403, 'Unknown host name');
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (!(await admitted(req, res, url))) return;
    if (url.pathname === '/api/engines' && req.method === 'GET') return sendJson(res, 200, { engines: await findEngines() });
    if (url.pathname === '/api/chat' && req.method === 'POST') {
      if (!sameSite(req) || !/^application\/json/.test(req.headers['content-type'] ?? '')) return send(res, 403, 'Not allowed');
      return await relay(req, res);
    }
    if (url.pathname.startsWith('/api/')) return send(res, 404, 'Not found');
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Not allowed');
    await serveFile(req, res, url);
  } catch {
    if (!res.headersSent) send(res, 400, 'Bad request');
    else res.end();
  }
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n  Port ${PORT} is already in use. Redline may already be running: try http://localhost:${PORT}`);
    console.error(`  Or start it on another port:  npm start -- --port ${PORT + 1}\n`);
  } else console.error(e.message);
  process.exit(1);
});
server.listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`\n  Redline is running.  Open  http://localhost:${PORT}  in your browser.`);
  if (LAN) {
    console.log('\n  Home network mode is on. On another device on the same network, open:');
    for (const a of addresses()) console.log(`      http://${a}:${PORT}/?code=${CODE}`);
    console.log(`  or open the address without the last part and type the code  ${CODE}`);
    console.log('  Anyone with the code can play and use your model until you stop this. The code changes every time.');
  }
  console.log('\n  Press Ctrl+C here to stop it.\n');
});

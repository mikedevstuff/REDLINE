#!/usr/bin/env node
// A stand-in for Ollama, LM Studio and llama.cpp, for testing Redline without a real model.
// It speaks their APIs on their usual ports and offers "models" that behave well, slowly or badly.
//   node tools/fake-llm.mjs                 all three servers
//   node tools/fake-llm.mjs --only ollama   just one
//   --speed 400                             words per second for the normal models
import http from 'node:http';

const args = process.argv.slice(2);
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const only = flag('--only', '');
const SPEED = Number(flag('--speed', 400));

export const MODELS = {
  'good:8b': 'sensible, legal orders',
  'better:14b': 'sensible, legal orders with a better guess',
  'slow:70b': 'good orders at 6 words a second',
  'broken-json:3b': 'JSON with comments, single quotes, stray commas and a missing end',
  'garbage:1b': 'prose with no JSON at all',
  'illegal:3b': 'orders for rovers and sites that do not exist',
  'stubborn:3b': 'half its orders illegal, the same way twice',
  'thinker:9b': 'thinks aloud first, then answers',
  'plain:7b': 'refuses structured output and thinking switches with an error',
  'silent:8b': 'accepts the question and never answers',
  'dropout:8b': 'hangs up half way through',
  'crash:8b': 'answers with a server error',
  'nomic-embed-text': 'not a chat model, and should not be offered',
};
export const log = [];

const pick = (a, r) => a[Math.floor(r() * a.length) % a.length];
const rand = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0), seed / 2 ** 32);

/** Reads the briefing the way a model would, and works out a reasonable reply. */
function sensible(prompt, r, sharp) {
  const line = (re) => re.exec(prompt)?.[1] ?? '';
  const names = (s) => s.split(', ').map((x) => x.replace(/ \(.*/, '').trim()).filter((x) => /^[A-Z][a-z]+$/.test(x));
  const mine = names(line(/YOU HOLD ([^.]*)\./)), empty = names(line(/EMPTY ([^.]*)\./)), theirs = names(line(/[A-Z]+ HOLDS ([^.]*)\./));
  const rovers = [...prompt.matchAll(/^([A-Z]\d+) .*?hull (\d+)%.*?Reaches: (.*)$/gm)].filter((m) => !/seen/.test(m[0]));
  const orders = {}, taken = new Set();
  for (const [, id, hull, reach] of rovers) {
    const sites = [...reach.matchAll(/([A-Z][a-z]+) (\d+)s/g)].map((m) => ({ site: m[1], s: +m[2] }));
    const go = sites.find((x) => empty.includes(x.site) && !taken.has(x.site)) ?? sites.find((x) => theirs.includes(x.site) && r() < 0.7) ?? sites.find((x) => !mine.includes(x.site));
    if (+hull < 35 || !go) orders[id] = { do: 'hold', to: mine[0] ?? 'Relay' };
    else {
      taken.add(go.site);
      orders[id] = { do: theirs.includes(go.site) ? pick(['assault', 'move', 'sneak'], r) : 'move', to: go.site };
    }
  }
  const seen = [...prompt.matchAll(/^[A-Z]\d+ .*?(?:at|near) ([A-Z][a-z]+), hull \d+%(?:, seen.*)?$/gm)].map((m) => m[1]);
  const expect = sharp && seen.length ? pick(seen, r) : pick(empty.length ? empty : mine.length ? mine : ['Relay'], r);
  const sol = line(/SOL (\d+)/), past = [...prompt.matchAll(/^Sol (\d+): (.*)$/gm)];
  const old = past.length && sol > 2 ? past[Math.floor(r() * past.length)] : null;
  const what = old ? old[2].split('; ')[0].replace(/\byour\b/g, 'our').replace(/\byou\b/g, 'we') : '';
  return {
    plan: `Take ${[...taken].slice(0, 2).join(' and ') || 'nothing new'} and keep the supply line whole.`,
    expect, why: 'They need the ice there.', orders,
    power: { fuel: 40, build: 45, charge: 15 }, build: pick(['Drover', 'Longshot', 'Kettle', 'none'], r), rocket: 0,
    radio: old ? `Sol ${old[1]}, ${what.replace(/\.$/, '')}. We remember.` : 'The dust carries your engine noise further than you think.',
  };
}

function reply(model, messages, r) {
  const prompt = messages.filter((m) => m.role === 'user').map((m) => m.content)[0] ?? '';
  const retry = messages.some((m) => m.role === 'assistant');
  if (!/^SOL \d+/m.test(prompt)) return 'Ready. The crater looks cold tonight.';
  const good = sensible(prompt, r, /better/.test(model)), json = JSON.stringify(good, null, 1);
  const kind = model.split(':')[0];
  if (kind === 'broken-json') return `Sure! Here are my orders:\n\`\`\`json\n{ // orders\n plan: 'Take what we can',\n 'expect': '${good.expect.toLowerCase()}', orders: {\n${Object.entries(good.orders).map(([id, o]) => ` "${id}": {'do': '${o.do}', to: "the ${o.to}",},`).join('\n')}\n }, "radio": "It's cold out here`;
  if (kind === 'garbage') return 'As an expedition commander I would advance on all fronts, seize the ice, and remain vigilant. Victory is certain.';
  if (kind === 'illegal' && !retry) return JSON.stringify({ ...good, orders: { K9: { do: 'move', to: 'Relay' }, ...Object.fromEntries(Object.entries(good.orders).map(([id], i) => [id, i % 2 ? { do: 'teleport', to: 'Relay' } : { do: 'move', to: 'Olympus Mons' }])) }, power: { fuel: -20, build: 'lots' }, build: 'Death Star', rocket: 900 });
  if (kind === 'stubborn') return JSON.stringify({ ...good, orders: Object.fromEntries(Object.entries(good.orders).map(([id, o], i) => [id, i % 2 ? { do: 'raid', to: 'Halcyon' } : o])) });
  return json;
}

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function talk(res, model, messages, wrap, finish) {
  const kind = model.split(':')[0], r = rand(messages.reduce((n, m) => n + m.content.length, 7) + [...model].reduce((n, c) => n * 31 + c.charCodeAt(0), 7) % 9973);
  const out = reply(model, messages, r).match(/\s*\S{1,8}/g) ?? [];
  const thought = kind === 'thinker' ? 'Let me think. {"orders": maybe} They hold the ice. I should be careful, then quick. '.repeat(4).match(/\s*\S+/g) : [];
  const gap = kind === 'slow' ? 1000 / 6 : 1000 / SPEED, began = Date.now();
  const say = async (list, thinking) => {
    for (let i = 0; i < list.length; i++) {
      if (res.destroyed) return;
      if (kind === 'dropout' && i > list.length / 2) return res.destroy();
      res.write(wrap(list[i], thinking));
      const behind = began + (i + 1) * gap - Date.now();
      if (behind > 4) await wait(behind);
    }
  };
  await wait(kind === 'slow' ? 2500 : 60);
  await say(thought, true);
  await say(out, false);
  if (!res.destroyed) res.end(finish(out.length + thought.length, Math.max(1, Date.now() - began), Math.round(messages.reduce((n, m) => n + m.content.length, 0) / 3.6)));
}

async function body(req) {
  let s = '';
  for await (const c of req) s += c;
  return s ? JSON.parse(s) : {};
}
const json = (res, code, x) => {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(JSON.stringify(x));
};

function handler(engine) {
  return async (req, res) => {
    const path = req.url.split('?')[0];
    if (engine === 'ollama' && path === '/api/tags') return json(res, 200, { models: Object.keys(MODELS).map((m) => ({ name: m, model: m, size: 4.9e9, details: { parameter_size: '8.0B', quantization_level: 'Q4_K_M', family: /embed/.test(m) ? 'nomic-bert' : 'llama' } })) });
    if (engine === 'lmstudio' && path === '/api/v0/models') return json(res, 200, { object: 'list', data: Object.keys(MODELS).map((m, i) => ({ id: m, object: 'model', type: /embed/.test(m) ? 'embeddings' : 'llm', quantization: 'Q4_K_M', state: i ? 'not-loaded' : 'loaded', max_context_length: 8192 })) });
    if (engine !== 'ollama' && path === '/v1/models') return json(res, 200, { object: 'list', data: (engine === 'llamacpp' ? ['good:8b'] : Object.keys(MODELS)).map((m) => ({ id: m, object: 'model', meta: { n_params: 8e9, size: 4.9e9 } })) });
    const chat = engine === 'ollama' ? '/api/chat' : '/v1/chat/completions';
    if (path !== chat || req.method !== 'POST') return json(res, 404, { error: 'not found' });
    const b = await body(req), kind = String(b.model).split(':')[0];
    const seen = { engine, model: b.model, at: Date.now(), format: !!(b.format || b.response_format), think: b.think ?? b.chat_template_kwargs?.enable_thinking, turns: b.messages.length, chars: b.messages.reduce((n, m) => n + m.content.length, 0), closedEarly: false };
    log.push(seen);
    res.on('close', () => (seen.closedEarly = !res.writableFinished));
    if (process.env.FAKE_LOG) console.log(JSON.stringify(seen));
    if (!(b.model in MODELS)) return json(res, 404, { error: `model "${b.model}" not found` });
    if (kind === 'crash') return json(res, 500, { error: 'llama runner process has terminated: out of memory' });
    if (kind === 'plain' && (b.format || b.response_format || 'think' in b || b.chat_template_kwargs)) return json(res, 400, { error: `"${b.model}" does not support this feature` });
    if (engine === 'lmstudio' && b.response_format && b.response_format.type !== 'json_schema') return json(res, 400, { error: "'response_format.type' must be 'json_schema' or 'text'" });
    if (kind === 'silent') return;
    if (engine === 'ollama') {
      res.writeHead(200, { 'content-type': 'application/x-ndjson' });
      return talk(res, b.model, b.messages, (w, t) => JSON.stringify({ model: b.model, message: { role: 'assistant', content: t ? '' : w, ...(t ? { thinking: w } : {}) }, done: false }) + '\n',
        (n, ms, p) => JSON.stringify({ model: b.model, message: { role: 'assistant', content: '' }, done: true, done_reason: 'stop', prompt_eval_count: p, eval_count: n, eval_duration: ms * 1e6 }) + '\n');
    }
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    let opened = false, closed = false;
    const piece = (delta) => `data: ${JSON.stringify({ object: 'chat.completion.chunk', model: b.model, choices: [{ index: 0, delta, finish_reason: null }] })}\n\n`;
    return talk(res, b.model, b.messages, (w, t) => {
      // LM Studio may leave the thinking inside the text, in <think> tags. llama.cpp sends it separately.
      if (engine === 'llamacpp') return piece(t ? { reasoning_content: w } : { content: w });
      let s = w;
      if (t && !opened) [opened, s] = [true, '<think>' + w];
      if (!t && opened && !closed) [closed, s] = [true, '</think>' + w];
      return piece({ content: s });
    }, (n, ms, p) => `data: ${JSON.stringify({ object: 'chat.completion.chunk', choices: [], usage: { prompt_tokens: p, completion_tokens: n, total_tokens: p + n }, ...(engine === 'llamacpp' ? { timings: { predicted_per_second: n / (ms / 1000) } } : {}) })}\n\ndata: [DONE]\n\n`);
  };
}

export function start(ports = { ollama: 11434, lmstudio: 1234, llamacpp: 8080 }) {
  return Promise.all(Object.entries(ports).map(([engine, port]) => new Promise((ok, no) => {
    const s = http.createServer((q, a) => handler(engine)(q, a).catch(() => a.destroy()));
    s.on('error', no);
    s.listen(port, '127.0.0.1', () => ok(s));
  })));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const all = { ollama: 11434, lmstudio: 1234, llamacpp: 8080 };
  await start(only ? { [only]: all[only] } : all);
  console.log(`Stand-in model server${only ? ` (${only})` : 's'} running. Models:`);
  for (const [m, what] of Object.entries(MODELS)) console.log(`  ${m.padEnd(18)} ${what}`);
}

// Measures real frame rates on the computer it runs on, in the Chrome or Edge already installed there. Nothing to install.
//   node tools/measure.mjs [--browser path] [--out folder] [--size 1920x1080] [--quality shared,high] [--seconds 5]
// Or watch a real local model play a whole match, and keep everything it was told and said:
//   node tools/measure.mjs --model lmstudio:some-model [--minutes 9] [--seed alpha] [--think]
// It starts its own copy of the game on a spare port and its own browser with an empty profile, and closes both.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const flag = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const here = dirname(fileURLToPath(import.meta.url)), out = flag('out', join(here, '..', '.shots')), secs = Number(flag('seconds', 5));
const [W, H] = flag('size', '1920x1080').split('x').map(Number), port = 4300 + Math.floor(Math.random() * 500);
const exe = flag('browser', ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync));
if (!exe) { console.log('No Chrome or Edge found. Give its place with --browser.'); process.exit(1); }
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** Memory in use on an NVIDIA card, MB, or null. */
const card = () => { try { const r = spawnSync('nvidia-smi', ['--query-gpu=memory.used', '--format=csv,noheader,nounits'], { encoding: 'utf8' }); return r.status === 0 ? +r.stdout.trim().split('\n')[0] : null; } catch { return null; } };

const server = spawn(process.execPath, [join(here, '..', 'server', 'index.mjs'), '--port', String(port)], { stdio: 'ignore' });
const report = { when: new Date().toISOString(), size: `${W}x${H}`, runs: [] };

async function browser(extra) {
  const profile = mkdtempSync(join(tmpdir(), 'redline-')), args = ['--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--mute-audio',
    '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--window-position=0,0', `--window-size=${W},${H + 90}`, ...(process.getuid?.() === 0 ? ['--no-sandbox', '--headless=new'] : []), ...extra, 'about:blank'];
  const p = spawn(exe, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = await new Promise((yes, no) => {
    let s = '';
    p.stderr.on('data', (d) => { const m = (s += d).match(/DevTools listening on ws:\/\/([^/]+)/); if (m) yes(m[1]); });
    p.on('exit', () => no(new Error('The browser closed at once')));
    setTimeout(() => no(new Error('The browser did not start')), 30000);
  });
  const page = (await (await fetch(`http://${ws}/json`)).json()).find((t) => t.type === 'page');
  const sock = new WebSocket(page.webSocketDebuggerUrl), wait = new Map(), errors = [];
  let id = 0;
  await new Promise((r, no) => { sock.onopen = r; sock.onerror = () => no(new Error('No connection to the browser')); });
  sock.onmessage = (m) => {
    const j = JSON.parse(m.data);
    if (j.method === 'Runtime.exceptionThrown') errors.push(j.params.exceptionDetails.exception?.description?.slice(0, 300) ?? j.params.exceptionDetails.text);
    if (j.id) { wait.get(j.id)?.(j); wait.delete(j.id); }
  };
  const send = (method, params = {}) => new Promise((yes, no) => { wait.set(++id, (j) => (j.error ? no(new Error(j.error.message)) : yes(j.result))); sock.send(JSON.stringify({ id, method, params })); });
  const run = async (code) => {
    const r = await send('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const until = async (code, s = 60) => { for (const t = Date.now(); Date.now() - t < s * 1000; await sleep(100)) if (await run(`return !!(${code})`)) return; throw new Error(`Waited too long for ${code}`); };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  return { send, run, until, errors, shot: async (n) => writeFileSync(join(out, n), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64')),
    close: async () => { try { await send('Browser.close'); } catch { /* already gone */ } await sleep(1200); p.kill(); try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* Windows may hold on to it */ } } };
}

/** Times every drawn frame for a while. */
const watch = (b, s) => b.run(`
  const R = window.redline, t = [], work = [], step = R.step; let last = 0;
  R.step = function (dt) { const a = performance.now(); step.call(R, dt); const b = performance.now(); work.push(b - a); if (last) t.push(a - last); last = a; };
  await new Promise((r) => setTimeout(r, ${s * 1000})); R.step = step;
  t.sort((a, b) => a - b); work.sort((a, b) => a - b);
  const at = (l, q) => l.length ? +l[Math.min(l.length - 1, Math.floor(l.length * q))].toFixed(2) : null, sum = t.reduce((a, b) => a + b, 0);
  return { frames: t.length, fps: +(t.length / (sum / 1000)).toFixed(1), slowest1pct: at(t, 0.99) && +(1000 / at(t, 0.99)).toFixed(1), longestMs: at(t, 1), cpuMs: at(work, 0.5), cpuWorstMs: at(work, 0.99),
    scale: +R.stage.scale.toFixed(2), triangles: R.stage.stats.triangles, calls: R.stage.stats.calls, memoryMb: Math.round(R.stage.memory().total) };`);

async function play(name, quality, extra = [], shots = false) {
  const before = card(), b = await browser(extra), row = { name, quality, scenes: {} };
  report.runs.push(row);
  try {
    await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `if (!localStorage.getItem('measured')) { localStorage.setItem('measured', '1'); localStorage.setItem('redline.settings', JSON.stringify({ quality: '${quality}' })); }` });
    await b.send('Page.navigate', { url: `http://localhost:${port}/` });
    const t0 = Date.now(); await b.until('window.redline?.frames > 1'); row.startMs = Date.now() - t0;
    row.gpu = await b.run(`const g = window.redline.stage.renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER);`);
    if (extra.length) await b.run(`const S = window.redline.stage; S.settings.fps = 9999; S.adaptive = false`);
    await sleep(1500);
    const scene = async (n) => { row.scenes[n] = await watch(b, secs); console.log(name, quality, n, JSON.stringify(row.scenes[n])); if (shots) await b.shot(`${quality}-${n}.png`); };
    await scene('title');
    await b.run(`window.redline.newMatch('alpha')`); await b.until(`window.redline.phase === 'plan'`); await sleep(1500);
    await scene('plan');
    for (let sol = 1; sol <= 3; sol++) { // The third sol has a proper fight.
      await b.run(`const R = window.redline; for (const u of R.match.units) if (u.side === 0 && !u.fixed && u.hp > 0) R.orders.units[u.id] = { do: 'assault', to: ${sol} === 1 ? 'Lookout' : 'Relay' }; await R.execute()`); await b.until(`window.redline.phase === 'battle'`); await sleep(sol === 3 ? 1500 : 300);
      if (sol === 3) { await b.run(`window.redline.field.seek(12); window.redline.field.playing = true`); await scene('battle'); }
      await b.run(`window.redline.showReport()`); await sleep(300); if (sol < 3) { await b.run(`window.redline.planPhase()`); await sleep(500); }
    }
    row.cardMb = before === null ? null : card() - before;
    await b.run(`window.redline.title(); window.redline.openGarage()`); await b.until(`window.redline.phase === 'garage'`); await sleep(1500); await scene('garage');
  } catch (e) { row.error = e.message.slice(0, 400); console.log(name, quality, 'FAILED', row.error); }
  row.pageErrors = b.errors;
  await b.close();
}
/** A match against a language model. The player's side follows a simple script, since the model is what is being watched. */
async function match(id) {
  const cut = id.indexOf(':'), commander = { engine: id.slice(0, cut), model: id.slice(cut + 1) }, seed = flag('seed', 'alpha'), stopAt = Date.now() + Number(flag('minutes', 9)) * 60000;
  const b = await browser([]), row = { name: id, seed, sols: [] };
  report.runs.push(row);
  try {
    await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('redline.settings', ${JSON.stringify(JSON.stringify({ quality: 'shared', commander, think: process.argv.includes('--think'), patience: 5 }))})` });
    await b.send('Page.navigate', { url: `http://localhost:${port}/` });
    await b.until('window.redline?.frames > 1'); await sleep(1500);
    await b.run(`window.redline.newMatch('${seed}')`);
    const goals = [['Lookout', 'Causeway', 'Bitterwell', 'Gantry'], ['Gantry', 'Bitterwell', 'Relay', 'Lookout'], ['Relay', 'Relay', 'Quarry', 'Relay'], ['Quarry', 'Relay', 'Deepwell', 'Relay']];
    for (let sol = 1; sol <= 12 && Date.now() < stopAt; sol++) {
      await b.until(`window.redline.phase === 'plan' && window.redline.enemy`);
      const thinking = await b.run(`return !window.redline.enemy.done`) ? await watch(b, 2) : null;
      await b.until(`window.redline.enemy.done`, Math.max(5, (stopAt - Date.now()) / 1000));
      await b.run(`const R = window.redline, g = ${JSON.stringify(goals[Math.min(3, sol - 1)])}; let i = 0;
        for (const u of R.match.units) if (u.side === 0 && !u.fixed && u.hp > 0) R.orders.units[u.id] = { do: i % 3 === 1 ? 'assault' : 'move', to: g[i++ % 4] };
        R.orders.build = ${sol} === 1 ? 'solar' : 'Drover'; R.orders.read = 'Relay'; await R.execute();`);
      await b.until(`window.redline.phase === 'battle'`); await sleep(700);
      const battle = await watch(b, 1.5);
      if (sol === 4) await b.shot('model-battle.png');
      await b.run(`window.redline.showReport()`); await sleep(500);
      if (sol === 3 || sol === 6) await b.shot(`model-report-${sol}.png`);
      const s = await b.run(`const R = window.redline, m = R.match, t = R.minds[R.minds.length - 1], r = R.report;
        return { sol: ${sol}, claim: m.sides.map((x) => x.claim), lost: r.lost.map((l) => l.length), readHit: r.readHit[1], winner: m.winner, reason: m.reason, mind: JSON.parse(JSON.stringify(t)) };`);
      row.sols.push({ ...s, thinking, battle });
      const { brief, reply, ...m } = s.mind;
      console.log(JSON.stringify({ sol, claim: s.claim, lost: s.lost, readHit: s.readHit, fpsThinking: thinking?.fps, fpsBattle: battle.fps, mind: m }));
      if (sol === 1) console.log('BRIEF', brief, '\nREPLY', reply);
      if (s.winner !== null) { console.log('ended', s.winner, s.reason); break; }
      await b.run(`window.redline.planPhase()`);
    }
    row.cardMb = card();
  } catch (e) { row.error = e.message.slice(0, 400); console.log('FAILED', row.error); }
  row.pageErrors = b.errors;
  await b.close();
}
try {
  if (flag('model')) await match(flag('model'));
  else for (const q of flag('quality', 'shared,high').split(',')) {
    await play('as played', q, [], true);
    await play('no frame limit', q, ['--disable-gpu-vsync', '--disable-frame-rate-limit']);
  }
  try { const r = await (await fetch(`http://localhost:${port}/api/engines`)).json(); if (!flag('model')) report.engines = r.engines?.map((e) => ({ id: e.id, up: e.up, models: e.models })); } catch { /* not important */ }
} finally {
  server.kill();
  writeFileSync(join(out, 'measure.json'), JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ gpu: report.runs.map((r) => r.gpu), start: report.runs.map((r) => r.startMs), card: report.runs.map((r) => r.cardMb), errors: report.runs.flatMap((r) => r.pageErrors ?? []), engines: report.engines }));
}
process.exit(0);

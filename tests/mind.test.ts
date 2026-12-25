import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Server } from 'node:http';
import { createMatch, resolveTurn, viewFor } from '../src/sim/game';
import { planTurn } from '../src/sim/ai';
import { Memory, newMemory, plainRadio, recallNotes, remember } from '../src/mind/memory';
import { reachOf } from '../src/mind/reach';
import { replySchema, rulesBrief, situation, TEMPERS } from '../src/mind/brief';
import { findJson, loosely, readReply, siteNamed } from '../src/mind/parse';
import { Staff, cameToNothing, think } from '../src/mind/think';
import type { MatchState, Side } from '../src/sim/types';
import type { SideView } from '../src/sim/game';
import { ModelError } from '../src/mind/client';
import type { Answer, Ask, EngineId } from '../src/mind/client';
// @ts-expect-error plain JavaScript, no types
import { ENGINES, chat, findEngines } from '../server/engines.mjs';
// @ts-expect-error plain JavaScript, no types
import { log, start } from '../tools/fake-llm.mjs';

const staffFor = (view: SideView): Staff => {
  const p = planTurn(view, 'normal');
  return { best: p.orders, options: p.second ? [p.orders, p.second] : [p.orders], reach: reachOf(view) };
};
const ask = async (a: Ask, signal?: AbortSignal, progress?: (n: number, t: boolean) => void): Promise<Answer> => {
  const stop = new AbortController();
  signal?.addEventListener('abort', () => stop.abort());
  const t = setTimeout(() => stop.abort(), a.timeoutMs);
  try {
    return await chat(ENGINES.find((e: { id: string }) => e.id === a.engine), a, { signal: stop.signal, progress: progress ?? (() => {}) });
  } finally {
    clearTimeout(t);
  }
};
function playSols(n: number, seed = 'mind'): { m: MatchState; mem: [Memory, Memory] } {
  const m = createMatch({ seed }), mem: [Memory, Memory] = [newMemory(), newMemory()];
  for (let i = 0; i < n && m.winner === null; i++) {
    const r = resolveTurn(m, [planTurn(viewFor(m, 0), 'normal').orders, planTurn(viewFor(m, 1), 'normal').orders]);
    remember(mem[0], r, 0);
    remember(mem[1], r, 1);
  }
  return { m, mem };
}

let servers: Server[] = [];
beforeAll(async () => {
  // Not the usual ports, so the tests also run while a real model program is open.
  const ports = { ollama: 21434, lmstudio: 21234, llamacpp: 28080 };
  for (const e of ENGINES) e.port = ports[e.id as EngineId];
  servers = await start(ports);
});
afterAll(() => servers.forEach((s) => (s.closeAllConnections(), s.close())));

describe('briefing', () => {
  it('stays short enough for a small context window, even late in a match', () => {
    const { m, mem } = playSols(7);
    const view = viewFor(m, 1), staff = staffFor(view);
    const text = rulesBrief(1, TEMPERS[0]) + situation(view, mem[1], staff.reach, staff.options);
    // Real models use about 3.3 characters per token on text like this.
    expect(text.length / 3.3).toBeLessThan(2000);
  });
  it('says nothing about rovers the side has not seen', () => {
    const m = createMatch({ seed: 'secret' }), view = viewFor(m, 1);
    const text = situation(view, newMemory(), reachOf(view), []);
    expect(text).not.toMatch(/\bM\d/);
    expect(text).toContain('none seen');
  });
  it('remembers big moments and forgets small ones', () => {
    const mem = newMemory();
    mem.notes.push({ turn: 1, text: 'you claimed Coldwell', big: false }, { turn: 2, text: "your K1 Drover destroyed Meridian's M2 Drover near Relay", big: true }, { turn: 8, text: 'you claimed Gantry', big: false });
    const said = recallNotes(mem, 9).join(' ');
    expect(said).toContain('Sol 2');
    expect(said).toContain('Gantry');
    expect(said).not.toContain('Coldwell');
  });
  it('has something to say on every sol without a model', () => {
    const { mem } = playSols(6);
    for (let t = 1; t < 7; t++) for (const s of [0, 1] as Side[]) expect(plainRadio(mem[s], t, s, 0, () => 0).length).toBeGreaterThan(10);
  });
});

describe('reading replies', () => {
  const view = viewFor(createMatch({ seed: 'read' }), 1);
  it('reads untidy JSON', () => {
    expect(loosely(`{a: 1, 'b': [1,2,], "c": {d: true, // yes\n e: None}`)).toEqual({ a: 1, b: [1, 2], c: { d: true, e: null } });
    expect(findJson('<think>{"orders": {"K1": 1}}</think> ok ```json\n{"orders": {"K2": 2}}\n```')).toEqual({ orders: { K2: 2 } });
    expect(findJson('no json here')).toBeNull();
  });
  it('knows a site by a near miss', () => {
    expect(siteNamed('the gantry')).toBe('Gantry');
    expect(siteNamed('Bitterwel')).toBe('Bitterwell');
    expect(siteNamed('Olympus Mons')).toBe('Olympus Mons');
  });
  it('accepts lists, strings and other words for the same order', () => {
    const r = readReply(view, '{"moves":[{"unit":"K1","action":"attack","target":"relay"},"K2: move to Quarry"],"prediction":{"site":"relay","reason":"claim"}}');
    expect(r.checked.good.units).toEqual({ K1: { do: 'assault', to: 'Relay' }, K2: { do: 'move', to: 'Quarry' } });
    expect(r.checked.good.read).toBe('Relay');
    expect(r.missing).toEqual(['K3', 'K4']);
  });
  it('survives anything at all', () => {
    for (const s of ['', '{', '{{{{', '}}}}', '[]', 'null', '{"orders":5}', '{"orders":{"K1":null}}', '{"__proto__":{"x":1},"orders":[[[]]]}', '{"radio":{"a":1}}', '\u0000{"orders":{"K1":{"do":{"x":1},"to":[]}}}', '{"a":'.repeat(500)]) {
      expect(() => readReply(view, s)).not.toThrow();
    }
  });
});

describe('the stand-in servers', () => {
  it('are all found, and embedding models are not offered', async () => {
    const found = await findEngines();
    expect(found.map((e: { up: boolean }) => e.up)).toEqual([true, true, true]);
    for (const e of found) expect(e.models.map((m: { id: string }) => m.id).join()).not.toContain('embed');
  });
  it('the schema names exactly the rovers there are', () => {
    const s = replySchema(viewFor(createMatch({ seed: 'x' }), 1)) as { properties: { orders: { required: string[] } } };
    expect(s.properties.orders.required).toEqual(['K1', 'K2', 'K3', 'K4']);
  });

  const { m, mem } = playSols(3);
  const view = viewFor(m, 1), staff = staffFor(view), ids = view.own.filter((u) => !u.fixed).map((u) => u.id);
  const run = (engine: EngineId, model: string, timeoutMs = 20000, signal?: AbortSignal) =>
    think({ who: { engine, model }, view, memory: mem[1], staff, advice: true, think: false, timeoutMs, temper: 0, ask, signal });

  for (const engine of ['ollama', 'lmstudio', 'llamacpp'] as EngineId[]) {
    it(`good replies work through ${engine}`, async () => {
      const t = await run(engine, 'good:8b');
      expect(t.error).toBe('');
      expect(t.problems).toEqual([]);
      expect(t.attempts).toBe(1);
      expect(t.filled).toEqual([]);
      expect(t.radio.length).toBeGreaterThan(5);
      expect(t.tps).toBeGreaterThan(10);
      expect(Object.keys(t.orders.units).sort()).toEqual([...ids].sort());
    });
  }
  const bad: [string, (t: Awaited<ReturnType<typeof think>>) => void][] = [
    ['broken-json:3b', (t) => expect(t.filled).toEqual([])],
    ['garbage:1b', (t) => (expect(t.attempts).toBe(2), expect(t.filled.length).toBe(ids.length), expect(cameToNothing(t)).toBe(true), expect(t.ownRadio).toBe(false), expect(t.ownRead).toBe(false))],
    ['illegal:3b', (t) => (expect(t.attempts).toBe(2), expect(t.illegal).toBeGreaterThan(3), expect(t.filled).toEqual([]))],
    ['stubborn:3b', (t) => (expect(t.attempts).toBe(2), expect(t.filled.length).toBeGreaterThan(0), expect(t.filled.length).toBeLessThan(ids.length))],
    ['thinker:9b', (t) => (expect(t.attempts).toBe(1), expect(t.filled).toEqual([]))],
    ['plain:7b', (t) => (expect(t.error).toBe(''), expect(t.filled).toEqual([]))],
    ['dropout:8b', (t) => (expect(t.error).toContain('hung up'), expect(t.filled.length).toBe(ids.length))],
    ['crash:8b', (t) => (expect(t.error).toContain('out of memory'), expect(t.filled.length).toBe(ids.length))],
    ['silent:8b', (t) => (expect(t.error).not.toBe(''), expect(cameToNothing(t)).toBe(true), expect(t.filled.length).toBe(ids.length))],
  ];
  for (const engine of ['ollama', 'lmstudio'] as EngineId[]) for (const [model, check] of bad) {
    it(`${model} on ${engine} still ends in a full set of orders`, async () => {
      const t = await run(engine, model, model === 'silent:8b' ? 2500 : 20000);
      expect(Object.keys(t.orders.units).sort()).toEqual([...ids].sort());
      expect(t.orders.power.fuel + t.orders.power.build + t.orders.power.charge).toBe(100);
      check(t);
    });
  }
  it('giving up also stops the model working', async () => {
    const stop = new AbortController();
    setTimeout(() => stop.abort(), 600);
    const t = await run('ollama', 'slow:70b', 20000, stop.signal);
    expect(t.filled.length).toBe(ids.length);
    await new Promise((r) => setTimeout(r, 100));
    expect(log.at(-1).closedEarly).toBe(true);
  });
  it('counts what a model wrote before it was cut off', async () => {
    const partial = async (_a: Ask, _s?: AbortSignal, progress?: (n: number, t: boolean) => void): Promise<Answer> => {
      progress?.(18, false);
      throw new ModelError('It ran out of time.', 'timeout');
    };
    const t = await think({ who: { engine: 'ollama', model: 'late' }, view, memory: mem[1], staff, advice: true, think: false, timeoutMs: 20000, temper: 0, ask: partial });
    expect(t.tokens).toBe(18);
    expect(t.tps).toBe(0);
    expect(t.filled.length).toBe(ids.length);
  });
});

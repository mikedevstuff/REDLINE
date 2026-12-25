import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Server } from 'node:http';
import { planTurn } from '../src/sim/ai';
import { reachOf } from '../src/mind/reach';
import type { Answer, Ask } from '../src/mind/client';
import { ModelError } from '../src/mind/client';
import { ANCHOR, GameRow, blankScore, headToHead, matchesCsv, ratings, standings, standingsCsv, wilson } from '../src/lab/stats';
import { LAB_DEFAULTS, LabSettings, Player, SeriesStopped, Tools, contender, playMatch, runSeries } from '../src/lab/series';
// @ts-expect-error plain JavaScript, no types
import { ENGINES, chat } from '../server/engines.mjs';
// @ts-expect-error plain JavaScript, no types
import { start } from '../tools/fake-llm.mjs';

const row = (a: string, b: string, winner: 0 | 1 | 'draw', more: Partial<GameRow> = {}): GameRow => ({ series: 's', when: '2026-01-01T00:00:00.000Z', seed: 'x', winner, reason: 'claim', sols: 9, sides: [blankScore(a), blankScore(b)], ...more });
const many = (n: number, f: (i: number) => GameRow) => Array.from({ length: n }, (_, i) => f(i));

describe('lab statistics', () => {
  it('gives Wilson margins that match the textbook', () => {
    const r = wilson(8, 10);
    expect(r.lo).toBeCloseTo(0.4902, 3);
    expect(r.hi).toBeCloseTo(0.9433, 3);
    expect(wilson(3, 3).lo).toBeLessThan(0.45); // Three straight wins prove little.
    expect(wilson(0, 0).n).toBe(0);
  });
  it('finds the Elo gap that the win rate implies, whichever side each played', () => {
    // 75% is 190.8 points. The weak starting guess pulls it in slightly.
    const rows = many(400, (i) => (i % 2 ? row('m', ANCHOR, i % 4 === 1 && i % 8 === 1 ? 1 : i % 4 === 1 ? 0 : 0) : row(ANCHOR, 'm', i % 4 === 0 ? 0 : 1)));
    const wins = rows.filter((r) => r.winner !== 'draw' && r.sides[r.winner].key === 'm').length / rows.length;
    const elo = ratings(rows).get('m')!;
    expect(elo.elo - 1000).toBeGreaterThan(400 * Math.log10(wins / (1 - wins)) - 8);
    expect(elo.elo - 1000).toBeLessThan(400 * Math.log10(wins / (1 - wins)) + 1);
    expect(ratings(rows).get(ANCHOR)).toEqual({ elo: 1000, margin: 0 });
  });
  it('keeps an unbeaten newcomer finite and unsure, and narrows with more matches', () => {
    const few = ratings(many(2, () => row('m', ANCHOR, 0))).get('m')!, lots = ratings(many(60, (i) => row('m', ANCHOR, i % 2 ? 0 : 1))).get('m')!;
    expect(few.elo).toBeGreaterThan(1100);
    expect(few.elo).toBeLessThan(1700);
    expect(few.margin).toBeGreaterThan(300);
    expect(lots.margin).toBeLessThan(few.margin / 3);
    expect(lots.elo).toBeCloseTo(1000, 3);
  });
  it('ranks across contenders that never met, and does not care about the order of matches', () => {
    const rows = [...many(20, (i) => row('strong', ANCHOR, i % 5 ? 0 : 1)), ...many(20, (i) => row('weak', ANCHOR, i % 5 ? 1 : 0))];
    const a = ratings(rows), b = ratings([...rows].reverse());
    expect(a.get('strong')!.elo).toBeGreaterThan(a.get('weak')!.elo + 300);
    expect(b.get('strong')!.elo).toBeCloseTo(a.get('strong')!.elo, 4);
  });
  it('adds up rates over matches, weighting by how much was seen', () => {
    const a = row('m', ANCHOR, 0), b = row(ANCHOR, 'm', 0);
    Object.assign(a.sides[0], { checked: 10, illegal: 5, reads: 4, hits: 1, chance: 1.2, tokens: 100, writeS: 10, sols: 5, planS: 20 });
    Object.assign(b.sides[1], { checked: 90, illegal: 5, reads: 6, hits: 4, chance: 1.8, tokens: 500, writeS: 10, sols: 5, planS: 30 });
    const s = standings([a, b]).find((x) => x.key === 'm')!;
    expect([s.games, s.wins, s.win.p, s.illegal.p, s.read.p, s.tps, s.secondsPerSol]).toEqual([2, 1, 0.5, 0.1, 0.5, 30, 5]);
    expect(s.chance).toBeCloseTo(0.3, 6);
    const h = headToHead([a, b], 'm', ANCHOR);
    expect([h.a, h.b, h.asMeridian, h.asKarst]).toEqual([1, 1, [1, 1], [0, 1]]);
  });
  it('writes CSV that survives commas, quotes and formula-like names', () => {
    const rows = [row('m', ANCHOR, 0), row(ANCHOR, 'm', 'draw')], name = (k: string) => (k === 'm' ? '=cmd("x"), large' : 'Built-in AI');
    const csv = matchesCsv(rows, name), lines = csv.trimEnd().split('\r\n');
    expect(lines.length).toBe(3);
    expect(lines[1]).toContain(`"'=cmd(""x""), large"`);
    const count = (l: string) => l.replace(/"(?:[^"]|"")*"/g, 'q').split(',').length;
    expect(new Set(lines.map(count)).size).toBe(1);
    const sum = standingsCsv(standings(rows), name).trimEnd().split('\r\n');
    expect(new Set(sum.map(count)).size).toBe(1);
    expect(csv).not.toMatch(/NaN|Infinity|undefined/);
  });
});

describe('lab matches', () => {
  let servers: Server[] = [];
  beforeAll(async () => {
    const ports: Record<string, number> = { ollama: 22434, lmstudio: 22234, llamacpp: 28180 };
    for (const e of ENGINES) e.port = ports[e.id];
    servers = await start(ports);
  });
  afterAll(() => servers.forEach((s) => (s.closeAllConnections(), s.close())));
  const ask = (a: Ask, signal?: AbortSignal, progress?: (n: number, t: boolean) => void): Promise<Answer> => chat(ENGINES.find((e: { id: string }) => e.id === a.engine), a, { signal, progress: progress ?? (() => {}) });
  const tools: Tools = {
    ask,
    plan: async (view, level) => {
      const p = planTurn(view, level);
      return { best: p.orders, options: p.second ? [p.orders, p.second] : [p.orders], reach: reachOf(view) };
    },
  };
  const ai: Player = { ai: 'easy' }, model = (m: string): Player => ({ model: { engine: 'ollama', model: m } });
  const S: LabSettings = { ...LAB_DEFAULTS, pairs: 1 };
  const go = new AbortController().signal;

  it('swaps sides on the same seed, and repeats exactly', async () => {
    const seen: [number, number, string][] = [], rows: GameRow[] = [];
    await runSeries({ a: ai, b: { ai: 'normal' }, settings: S, tools, signal: go, series: 't', done: (r, i, side) => {
      rows.push(r);
      seen.push([i, side, r.seed]);
    } });
    expect(seen).toEqual([[0, 0, 'lab-1'], [1, 1, 'lab-1']]);
    expect(rows.map((r) => r.sides.map((s) => s.key))).toEqual([['ai:easy', 'ai:normal'], ['ai:normal', 'ai:easy']]);
    const again = await playMatch({ players: [ai, { ai: 'normal' }], seed: 'lab-1', settings: S, tools, signal: go });
    expect([again.winner, again.reason, again.sols, again.sides[0].claim]).toEqual([rows[0].winner, rows[0].reason, rows[0].sols, rows[0].sides[0].claim]);
    expect(rows[0].sides.every((s) => s.illegal === 0 && s.checked > 0 && s.sols === rows[0].sols)).toBe(true);
  }, 60000);
  it('measures a model that behaves and one that does not', async () => {
    const good = await playMatch({ players: [model('good:8b'), ai], seed: 'm', settings: S, tools, signal: go });
    const bad = await playMatch({ players: [ai, model('illegal:3b')], seed: 'm', settings: S, tools, signal: go });
    expect(good.sides[0].illegal).toBe(0);
    expect(good.sides[0].filled).toBe(0);
    expect(good.sides[0].tokens).toBeGreaterThan(50);
    expect(good.sides[0].tokens / good.sides[0].writeS).toBeGreaterThan(10);
    expect(bad.sides[1].illegal).toBeGreaterThan(0);
    expect(bad.sides[1].illegal).toBeLessThanOrEqual(bad.sides[1].checked);
  }, 60000);
  it('leaves a model that talks nonsense standing still, unless told to help it', async () => {
    const alone = await playMatch({ players: [model('garbage:1b'), ai], seed: 'g', settings: S, tools, signal: go });
    expect(alone.sides[0].filled).toBe(alone.sides[0].orders);
    expect(alone.winner).toBe(1);
    expect(alone.sides[0].reads).toBe(0);
    expect(contender(model('garbage:1b'), S).key).not.toBe(contender(model('garbage:1b'), { ...S, gaps: 'ai' }).key);
  }, 60000);
  it('stops when a model goes away or never answers, rather than scoring it', async () => {
    const fail = (kind: 'offline' | 'timeout'): Tools => ({ ...tools, ask: async () => { throw new ModelError('No.', kind); } });
    await expect(playMatch({ players: [model('x'), ai], seed: 'f', settings: S, tools: fail('offline'), signal: go })).rejects.toThrow(SeriesStopped);
    await expect(playMatch({ players: [model('x'), ai], seed: 'f', settings: S, tools: fail('timeout'), signal: go })).rejects.toThrow(/3 sols in a row/);
    const stop = new AbortController();
    const run = playMatch({ players: [model('slow:70b'), ai], seed: 'f', settings: S, tools, signal: stop.signal });
    setTimeout(() => stop.abort(), 1500);
    await expect(run).rejects.toThrow('Stopped.');
  }, 60000);
});

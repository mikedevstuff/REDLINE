/** The Model Lab's arithmetic: results in, rates with honest margins out. No graphics, no network. */
import type { Side } from '../sim/types';

/** What one side did over one match. */
export interface SideScore {
  key: string;
  /** Sols planned, and sols in which nothing usable came back. */
  sols: number;
  silent: number;
  /** Orders looked at and refused, over first and second tries. */
  checked: number;
  illegal: number;
  /** Rover orders given, and how many the stand-in rule had to supply. */
  orders: number;
  filled: number;
  /** Predictions that could be judged, how many came true, and how many a blind guess would have got. */
  reads: number;
  hits: number;
  chance: number;
  tokens: number;
  /** Seconds spent writing, worked out from the speed the model's own program reports. */
  writeS: number;
  promptTokens: number;
  /** Seconds from question to orders, waiting included. */
  planS: number;
  claim: number;
  ascent: number;
}
/** One finished match. `sides[0]` played Meridian and `sides[1]` played Karst. */
export interface GameRow {
  series: string;
  when: string;
  seed: string;
  winner: Side | 'draw';
  reason: string;
  sols: number;
  sides: [SideScore, SideScore];
}
/** Everything that makes one contender different from another. */
export interface Contender {
  key: string;
  name: string;
  /** What sets it apart from others of the same name, such as "thinks first". */
  note: string;
  model: boolean;
}

export interface Rate { p: number; lo: number; hi: number; n: number }

/**
 * Wilson's 95% interval for a share of `n` tries. Unlike the usual plus-or-minus it stays between 0 and 1
 * and does not claim certainty after three wins in three.
 */
export function wilson(hits: number, n: number, z = 1.96): Rate {
  if (!n) return { p: NaN, lo: 0, hi: 1, n: 0 };
  const p = hits / n, k = 1 + (z * z) / n, mid = (p + (z * z) / (2 * n)) / k;
  const half = (z / k) * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return { p, lo: Math.max(0, mid - half), hi: Math.min(1, mid + half), n };
}

export interface Rating { elo: number; margin: number }
const SCALE = Math.LN10 / 400;
/** How unsure we are about a newcomer before its first match, in Elo points. */
const PRIOR = 350;
export const ANCHOR = 'ai:normal';

/**
 * Elo ratings that best explain every result at once, rather than drifting match by match, so the order the matches
 * were played in makes no difference. The built-in AI on Normal is pinned at 1000. A weak starting guess of 1000, give
 * or take 350, keeps an unbeaten newcomer from shooting off to infinity.
 */
export function ratings(rows: GameRow[]): Map<string, Rating> {
  const keys = [...new Set(rows.flatMap((r) => r.sides.map((s) => s.key)))];
  const free = keys.filter((k) => k !== ANCHOR), at = new Map(free.map((k, i) => [k, i])), n = free.length;
  const r = new Array<number>(n).fill(0);
  const prior = 1 / (PRIOR * SCALE) ** 2;
  let info: number[][] = [];
  for (let step = 0; step < 60; step++) {
    const grad = r.map((x) => -prior * x);
    info = r.map((_, i) => r.map((__, j) => (i === j ? prior : 0)));
    for (const g of rows) {
      const a = at.get(g.sides[0].key), b = at.get(g.sides[1].key);
      if (a === b) continue; // A contender against itself says nothing about its strength.
      const ra = a === undefined ? 0 : r[a], rb = b === undefined ? 0 : r[b];
      const e = 1 / (1 + Math.exp(rb - ra)), got = g.winner === 'draw' ? 0.5 : g.winner === 0 ? 1 : 0, w = e * (1 - e);
      if (a !== undefined) {
        grad[a] += got - e;
        info[a][a] += w;
      }
      if (b !== undefined) {
        grad[b] -= got - e;
        info[b][b] += w;
      }
      if (a !== undefined && b !== undefined) {
        info[a][b] -= w;
        info[b][a] -= w;
      }
    }
    const inv = invert(info);
    let most = 0;
    for (let i = 0; i < n; i++) {
      const d = Math.max(-1.5, Math.min(1.5, inv[i].reduce((s, v, j) => s + v * grad[j], 0)));
      r[i] += d;
      most = Math.max(most, Math.abs(d));
    }
    if (most < 1e-7) break;
  }
  const cov = invert(info), out = new Map<string, Rating>();
  if (keys.includes(ANCHOR)) out.set(ANCHOR, { elo: 1000, margin: 0 });
  free.forEach((k, i) => out.set(k, { elo: 1000 + r[i] / SCALE, margin: (1.96 * Math.sqrt(cov[i][i])) / SCALE }));
  return out;
}
/** Gauss-Jordan. The matrices here are small and positive definite. */
function invert(m: number[][]): number[][] {
  const n = m.length, a = m.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    const p = a[c][c];
    for (let j = 0; j < 2 * n; j++) a[c][j] /= p;
    for (let i = 0; i < n; i++) if (i !== c) {
      const f = a[i][c];
      if (f) for (let j = 0; j < 2 * n; j++) a[i][j] -= f * a[c][j];
    }
  }
  return a.map((row) => row.slice(n));
}

export interface Standing {
  key: string;
  games: number;
  wins: number;
  draws: number;
  win: Rate;
  rating: Rating;
  /** Refused orders as a share of all orders looked at. */
  illegal: Rate;
  /** Share of rover orders the contender failed to give itself. */
  filled: Rate;
  read: Rate;
  /** What blind guessing would have scored on the same predictions. */
  chance: number;
  /** Tokens a second while writing. NaN for the built-in AI. */
  tps: number;
  tokens: number;
  secondsPerSol: number;
  silent: number;
  sols: number;
}

export function standings(rows: GameRow[]): Standing[] {
  const rated = ratings(rows), by = new Map<string, Standing & { sum: SideScore }>();
  for (const g of rows) for (const side of [0, 1] as const) {
    const s = g.sides[side];
    let t = by.get(s.key);
    if (!t) {
      t = { key: s.key, games: 0, wins: 0, draws: 0, win: wilson(0, 0), rating: rated.get(s.key)!, illegal: wilson(0, 0), filled: wilson(0, 0), read: wilson(0, 0), chance: NaN, tps: NaN, tokens: 0, secondsPerSol: 0, silent: 0, sols: 0, sum: blankScore(s.key) };
      by.set(s.key, t);
    }
    t.games++;
    if (g.winner === 'draw') t.draws++;
    else if (g.winner === side) t.wins++;
    addScore(t.sum, s);
  }
  return [...by.values()].map(({ sum, ...t }) => ({
    ...t,
    win: wilson(t.wins + t.draws / 2, t.games),
    illegal: wilson(sum.illegal, sum.checked), filled: wilson(sum.filled, sum.orders), read: wilson(sum.hits, sum.reads),
    chance: sum.reads ? sum.chance / sum.reads : NaN,
    tps: sum.writeS > 0 ? sum.tokens / sum.writeS : NaN, tokens: sum.tokens, secondsPerSol: sum.sols ? sum.planS / sum.sols : 0, silent: sum.silent, sols: sum.sols,
  })).sort((a, b) => b.rating.elo - a.rating.elo);
}

export const blankScore = (key: string): SideScore => ({ key, sols: 0, silent: 0, checked: 0, illegal: 0, orders: 0, filled: 0, reads: 0, hits: 0, chance: 0, tokens: 0, writeS: 0, promptTokens: 0, planS: 0, claim: 0, ascent: 0 });
export function addScore(into: SideScore, s: SideScore): void {
  for (const k of Object.keys(s) as (keyof SideScore)[]) if (k !== 'key') into[k] += s[k];
}

export interface Record2 { games: number; a: number; b: number; draws: number; asMeridian: [number, number]; asKarst: [number, number]; score: Rate }
/** How `a` has done against `b` alone. */
export function headToHead(rows: GameRow[], a: string, b: string): Record2 {
  const out: Record2 = { games: 0, a: 0, b: 0, draws: 0, asMeridian: [0, 0], asKarst: [0, 0], score: wilson(0, 0) };
  if (a === b) return out;
  for (const g of rows) {
    const side = g.sides[0].key === a && g.sides[1].key === b ? 0 : g.sides[1].key === a && g.sides[0].key === b ? 1 : null;
    if (side === null) continue;
    out.games++;
    const split = side === 0 ? out.asMeridian : out.asKarst;
    split[1]++;
    if (g.winner === 'draw') out.draws++;
    else if (g.winner === side) {
      out.a++;
      split[0]++;
    } else out.b++;
  }
  out.score = wilson(out.a + out.draws / 2, out.games);
  return out;
}

// ---------------------------------------------------------------- CSV

/** Quotes what needs quoting, and stops a spreadsheet from running a name that looks like a formula. */
const cell = (v: string | number): string => {
  if (typeof v === 'number') return Number.isFinite(v) ? String(+v.toFixed(4)) : '';
  const s = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const sheet = (rows: (string | number)[][]) => rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';

/** One line per match. */
export function matchesCsv(rows: GameRow[], label: (key: string) => string): string {
  const cols: [string, (s: SideScore) => string | number][] = [
    ['commander', (s) => label(s.key)], ['claim', (s) => s.claim], ['rocket_kg', (s) => s.ascent], ['orders_checked', (s) => s.checked], ['orders_illegal', (s) => s.illegal], ['rover_orders', (s) => s.orders], ['rover_orders_filled_in', (s) => s.filled],
    ['predictions', (s) => s.reads], ['predictions_right', (s) => s.hits], ['predictions_right_by_chance', (s) => s.chance], ['sols_without_a_reply', (s) => s.silent], ['tokens', (s) => s.tokens],
    ['tokens_per_second', (s) => (s.writeS > 0 ? s.tokens / s.writeS : NaN)], ['prompt_tokens', (s) => s.promptTokens], ['seconds_planning', (s) => s.planS],
  ];
  const head = ['series', 'finished', 'seed', 'winner', 'winning_commander', 'won_by', 'sols', ...['meridian', 'karst'].flatMap((n) => cols.map(([c]) => `${n}_${c}`))];
  return sheet([head, ...rows.map((g) => [
    g.series, g.when, g.seed, g.winner === 'draw' ? 'draw' : g.winner === 0 ? 'Meridian' : 'Karst', g.winner === 'draw' ? '' : label(g.sides[g.winner].key), g.reason, g.sols,
    ...g.sides.flatMap((s) => cols.map(([, f]) => f(s))),
  ])]);
}
/** One line per contender, with the margins the page shows. */
export function standingsCsv(list: Standing[], label: (key: string) => string): string {
  return sheet([
    ['commander', 'matches', 'wins', 'draws', 'win_rate', 'win_rate_low95', 'win_rate_high95', 'elo', 'elo_margin95', 'orders_checked', 'illegal_rate', 'rover_orders_filled_in_rate', 'predictions', 'prediction_accuracy', 'accuracy_by_chance', 'tokens', 'tokens_per_second', 'seconds_per_sol'],
    ...list.map((s) => [label(s.key), s.games, s.wins, s.draws, s.win.p, s.win.lo, s.win.hi, s.rating.elo, s.rating.margin, s.illegal.n, s.illegal.p, s.filled.p, s.read.n, s.read.p, s.chance, s.tokens, s.tps, s.secondsPerSol]),
  ]);
}

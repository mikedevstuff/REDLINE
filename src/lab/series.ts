/** Plays matches between two commanders with no graphics. The same rules, orders and briefing as the real game. */
import { createMatch, checkOrders, emptyOrders, resolveTurn, viewFor } from '../sim/game';
import type { Difficulty, SideView } from '../sim/game';
import { SITES } from '../sim/map';
import { hashString } from '../sim/rng';
import { MatchState, Orders, Side, other } from '../sim/types';
import type { Commander, Staff, ThinkOptions } from '../mind/think';
import { think } from '../mind/think';
import { Memory, newMemory, remember } from '../mind/memory';
import { TEMPERS } from '../mind/brief';
import { Contender, GameRow, SideScore, blankScore } from './stats';

export type Player = { ai: Difficulty } | {
  model: Commander;
  /** Let a model that can reason aloud do so first. */
  think?: boolean;
  /** Show it the built-in AI's two best ideas. */
  advice?: boolean;
};
export interface LabSettings {
  /** Seeds to play. Each one is played twice, with the sides swapped. */
  pairs: number;
  seed: string;
  /** What a rover does when its model gave it no legal order. */
  gaps: 'hold' | 'ai';
  patienceMin: number;
}
export const LAB_DEFAULTS: LabSettings = { pairs: 5, seed: 'lab', gaps: 'hold', patienceMin: 3 };

export interface Tools {
  plan: (view: SideView, level: Difficulty) => Promise<Staff>;
  ask: ThinkOptions['ask'];
}

/** The same model under different conditions is a different contender, or its results would mix. */
export function contender(p: Player, s: Pick<LabSettings, 'gaps'>): Contender {
  if ('ai' in p) return { key: `ai:${p.ai}`, name: 'Built-in AI', note: p.ai, model: false };
  const note = [p.think ? 'thinks first' : '', p.advice ? 'with staff advice' : '', s.gaps === 'ai' ? 'gaps filled by the built-in AI' : ''].filter(Boolean).join(', ');
  return { key: `${p.model.engine}:${p.model.model}|${p.think ? 1 : 0}${p.advice ? 1 : 0}${s.gaps === 'ai' ? 1 : 0}`, name: p.model.model, note, model: true };
}

/** Stops a series whose model has gone away, instead of filling the table with matches nobody played. */
export class SeriesStopped extends Error {}

/** Everyone stays put and the base runs on its usual settings. */
function standStill(view: SideView): Orders {
  const o = emptyOrders();
  for (const u of view.own) if (!u.fixed) o.units[u.id] = { do: 'hold', to: null };
  return o;
}

export interface Live { seed: string; sol: number; maxSols: number; claim: [number, number]; waitingFor: Side | null; tokens: number }
/** Empty sols in a row before a model is taken to be out of order. */
const GIVE_UP = 3;

export async function playMatch(o: {
  players: [Player, Player]; seed: string; settings: LabSettings; tools: Tools; signal: AbortSignal; series?: string; live?: (l: Live) => void; pause?: () => Promise<void>;
}): Promise<GameRow> {
  const { players, settings, tools, signal } = o;
  const match: MatchState = createMatch({ seed: o.seed });
  const score = players.map((p) => blankScore(contender(p, settings).key)) as [SideScore, SideScore];
  const memory: [Memory, Memory] = [newMemory(), newMemory()];
  const quiet: [number, number] = [0, 0];
  const stopIfAsked = () => {
    if (signal.aborted) throw new DOMException('Stopped.', 'AbortError');
  };
  const live = (waitingFor: Side | null, tokens = 0) => o.live?.({ seed: o.seed, sol: match.turn, maxSols: match.maxTurns, claim: [match.sides[0].claim, match.sides[1].claim], waitingFor, tokens });

  const planFor = async (side: Side): Promise<Orders> => {
    const p = players[side], view = viewFor(match, side), s = score[side], began = performance.now();
    live(side);
    let orders: Orders;
    if ('ai' in p) {
      orders = (await tools.plan(view, p.ai)).best;
      stopIfAsked();
      // Counted the same way as a model's, so the two can be compared.
      const c = checkOrders(view, orders);
      s.checked += c.checked;
      s.illegal += c.problems.length;
    } else {
      const staff = await tools.plan(view, 'normal');
      const mind = await think({
        who: p.model, view, memory: memory[side], staff: settings.gaps === 'ai' ? staff : { ...staff, best: standStill(view) },
        advice: !!p.advice, think: !!p.think, timeoutMs: settings.patienceMin * 60000, signal, seed: hashString(`${o.seed}:${match.turn}`) % 1000000,
        temper: hashString(`${o.seed}:temper`) % TEMPERS.length, ask: tools.ask, progress: (n) => live(side, n),
      });
      stopIfAsked();
      orders = mind.orders;
      // Its own radio messages are part of what it remembers, just as in the game.
      if (mind.radio) memory[side].radio.push({ turn: match.turn, from: 'me', text: mind.radio });
      s.checked += mind.checked;
      s.illegal += mind.illegal;
      s.filled += mind.filled.length;
      s.tokens += mind.tokens;
      s.promptTokens += mind.promptTokens;
      if (mind.tps > 0) s.writeS += mind.tokens / mind.tps;
      // Nothing at all came back: not a bad answer, but no answer.
      if (mind.reply) quiet[side] = 0;
      else {
        s.silent++;
        quiet[side]++;
        if (mind.fault === 'offline') throw new SeriesStopped(`${p.model.model} went away: ${mind.error}`);
        if (quiet[side] >= GIVE_UP) throw new SeriesStopped(`${p.model.model} gave no answer ${GIVE_UP} sols in a row: ${mind.error}`);
      }
      if (!mind.ownRead) orders = { ...orders, read: null };
    }
    s.sols++;
    s.orders += Object.keys(orders.units).length;
    s.planS += (performance.now() - began) / 1000;
    return orders;
  };

  while (match.winner === null) {
    stopIfAsked();
    // One after the other: two models at once would fight over the same graphics card.
    const orders: [Orders, Orders] = [await planFor(0), await planFor(1)];
    const report = resolveTurn(match, orders, false);
    for (const side of [0, 1] as Side[]) {
      remember(memory[side], report, side);
      const hit = report.readHit[side];
      if (hit === null) continue;
      score[side].reads++;
      if (hit) score[side].hits++;
      const went = new Set(Object.values(report.orders[other(side)].units).filter((u) => u.do !== 'hold' && u.to).map((u) => u.to));
      score[side].chance += went.size / SITES.length;
    }
    live(null);
    await o.pause?.();
  }
  for (const side of [0, 1] as Side[]) {
    score[side].claim = match.sides[side].claim;
    score[side].ascent = Math.round(match.sides[side].ascent);
  }
  return { series: o.series ?? '', when: new Date().toISOString(), seed: o.seed, winner: match.winner, reason: match.reason, sols: match.turn - 1, sides: score };
}

/** Plays every seed twice with the sides swapped. Each finished match is handed over at once, so stopping loses nothing. */
export async function runSeries(o: {
  a: Player; b: Player; settings: LabSettings; tools: Tools; signal: AbortSignal; series: string;
  started?: (index: number, aSide: Side) => void; live?: (l: Live) => void; done: (row: GameRow, index: number, aSide: Side) => void; pause?: () => Promise<void>;
}): Promise<void> {
  for (let i = 0; i < o.settings.pairs * 2; i++) {
    const aSide = (i % 2) as Side, seed = `${o.settings.seed}-${Math.floor(i / 2) + 1}`;
    o.started?.(i, aSide);
    const row = await playMatch({ players: aSide === 0 ? [o.a, o.b] : [o.b, o.a], seed, settings: o.settings, tools: o.tools, signal: o.signal, series: o.series, live: o.live, pause: o.pause });
    o.done(row, i, aSide);
  }
}

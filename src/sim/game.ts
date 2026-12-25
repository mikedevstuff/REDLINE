import { Rng } from './rng';
import { HQ, SITES, isSite, site } from './map';
import { runBattle, intelOf, parkingSpot } from './battle';
import { ASCENT_GOAL, MAX_ROVERS, PANEL_COST, refreshSupply, runEconomy, supplied } from './economy';
import {
  EconReport, Intel, MatchState, Orders, Side, SideState, SiteState, TurnReport, Unit, UnitOrder, VERBS, Verb, other,
} from './types';
import { Design, STOCK, WEAPONS, cloneDesign, costOf, specOf } from './vehicle';

export type Difficulty = 'easy' | 'normal' | 'hard';
export const MAX_TURNS = 12;
/** Pull this far ahead on claim and the match ends early. */
export const CLAIM_LEAD = 45;

export interface MatchSetup {
  seed: string;
  blueprints?: [Design[]?, Design[]?];
  /** Power multipliers for the two sides. */
  handicap?: [number, number];
  /** Names of the rovers each side starts with. */
  fleets?: [string[]?, string[]?];
  maxTurns?: number;
}

export const DEFAULT_FLEET = ['Drover', 'Drover', 'Jackal', 'Longshot'];
const PREFIX = ['M', 'K'];

const TURRET: Design = { ...cloneDesign(STOCK[1]), name: 'Base gun', armorFront: 40, armorSide: 40, radiator: 8 };

function makeUnit(state: MatchState, side: Side, design: Design, slot: number): Unit {
  const spec = specOf(design);
  const [x, z] = parkingSpot(site(HQ[side]), slot, side);
  return {
    id: `${PREFIX[side]}${state.sides[side].nextId++}`, side, design: cloneDesign(design), fixed: false,
    hp: spec.hp, maxHp: spec.hp, x, z, heading: side === 0 ? -0.6 : Math.PI - 0.6,
    store: spec.store, ammo: WEAPONS[design.weapon].ammo, tempK: design.drive === 'methane' ? 380 : 290,
    radiator: 1, mobility: 1, gun: 1, supplied: true, kills: 0,
  };
}

function makeDust(seed: string, turns: number): number[] {
  const rng = new Rng(seed + ':dust');
  const out: number[] = Array.from({ length: turns + 3 }, () => rng.range(0, 0.18));
  // One or two storms, never in the opening two sols, each building, peaking and clearing.
  const storms = rng.chance(0.55) ? 2 : 1;
  let at = 3 + rng.int(3);
  for (let i = 0; i < storms; i++) {
    const shape = [0.45, rng.range(0.75, 1), rng.chance(0.5) ? 0.8 : 0.4, 0.3];
    shape.forEach((v, k) => {
      if (at - 1 + k < out.length) out[at - 1 + k] = Math.max(out[at - 1 + k], v);
    });
    at += 5 + rng.int(2);
  }
  return out;
}

export const START_PARTS = 60;
export function createMatch(setup: MatchSetup): MatchState {
  const maxTurns = setup.maxTurns ?? MAX_TURNS;
  const sites: Record<string, SiteState> = {};
  for (const s of SITES) sites[s.id] = { owner: null, wrecked: 0 };
  sites.Halcyon.owner = sites.Coldwell.owner = 0;
  sites.Obsidian.owner = sites.Frostgate.owner = 1;
  const makeSide = (side: Side): SideState => ({
    ice: 120, ch4: 70, o2: 280, parts: START_PARTS, bank: 160, ascent: 0, claim: 0, panels: 0,
    blueprints: (setup.blueprints?.[side] ?? STOCK).map(cloneDesign), nextId: 1, intel: {},
    handicap: setup.handicap?.[side] ?? 1,
  });
  const state: MatchState = {
    seed: setup.seed, turn: 1, maxTurns, sites, sides: [makeSide(0), makeSide(1)], units: [],
    dust: makeDust(setup.seed, maxTurns), winner: null, reason: '',
  };
  for (const side of [0, 1] as Side[]) {
    const bps = state.sides[side].blueprints;
    (setup.fleets?.[side] ?? DEFAULT_FLEET).forEach((name, i) => {
      state.units.push(makeUnit(state, side, bps.find((b) => b.name === name) ?? bps[i % bps.length], i));
    });
    const hq = site(HQ[side]);
    state.units.push({
      ...makeUnit(state, side, TURRET, 0), id: `${PREFIX[side]}-gun`, fixed: true, hp: 240, maxHp: 240, x: hq.x, z: hq.z + (side === 0 ? -20 : 20),
    });
    state.sides[side].nextId = (setup.fleets?.[side] ?? DEFAULT_FLEET).length + 1;
  }
  return state;
}

export const cloneState = (s: MatchState): MatchState => ({
  ...s,
  sites: Object.fromEntries(Object.entries(s.sites).map(([k, v]) => [k, { ...v }])),
  sides: s.sides.map((p) => ({ ...p, intel: { ...p.intel } })) as [SideState, SideState],
  units: s.units.map((u) => ({ ...u })),
});

export const rovers = (s: MatchState, side: Side) => s.units.filter((u) => u.side === side && !u.fixed && u.hp > 0);

// ---------------------------------------------------------------- What one side can know

export interface SideView {
  seed: string;
  side: Side;
  turn: number;
  maxTurns: number;
  own: Unit[];
  enemies: Intel[];
  sites: Record<string, SiteState>;
  me: SideState;
  enemyClaim: number;
  enemyAscent: number;
  /** Dust now, a firm forecast for next sol, and a loose one for the sol after. */
  dust: [number, number, number];
  chain: string[];
}

export function viewFor(state: MatchState, side: Side): SideView {
  const foe = state.sides[other(side)];
  const t = state.turn - 1;
  const loose = new Rng(`${state.seed}:sky:${state.turn}`).range(-0.25, 0.25);
  return {
    seed: state.seed, side, turn: state.turn, maxTurns: state.maxTurns,
    own: state.units.filter((u) => u.side === side && u.hp > 0).map((u) => ({ ...u })),
    enemies: Object.values(state.sides[side].intel).map((i) => ({ ...i })),
    sites: Object.fromEntries(Object.entries(state.sites).map(([k, v]) => [k, { ...v }])),
    me: { ...state.sides[side] },
    enemyClaim: foe.claim, enemyAscent: foe.ascent,
    dust: [state.dust[t] ?? 0, state.dust[t + 1] ?? 0, Math.min(1, Math.max(0, (state.dust[t + 2] ?? 0) + loose))],
    chain: [...supplied(state, side)],
  };
}

// ---------------------------------------------------------------- Orders

export const DEFAULT_POWER = { fuel: 45, build: 40, charge: 15 };
export const emptyOrders = (): Orders => ({ units: {}, power: { ...DEFAULT_POWER }, build: null, ascent: 0, read: null });

export interface OrderProblem { path: string; message: string }

export interface CheckedOrders {
  /** The orders that passed. Anything that failed is left out. */
  good: Partial<Omit<Orders, 'units'>> & { units: Record<string, UnitOrder> };
  problems: OrderProblem[];
  /** Orders that were looked at, for working out an illegal-order rate. */
  checked: number;
}

/** Checks raw orders, from a person, a program or a language model, against the rules. */
export function checkOrders(view: SideView, raw: unknown): CheckedOrders {
  const good: CheckedOrders['good'] = { units: {} };
  const problems: OrderProblem[] = [];
  let checked = 0;
  const bad = (path: string, message: string) => problems.push({ path, message });
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const mine = new Map(view.own.filter((u) => !u.fixed).map((u) => [u.id, u]));
  const siteNames = SITES.map((s) => s.id).join(', ');

  const units = (o.units && typeof o.units === 'object' ? o.units : {}) as Record<string, unknown>;
  for (const [id, value] of Object.entries(units)) {
    checked++;
    const v = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
    if (!mine.has(id)) {
      bad(id, `You have no rover called ${id}. Yours are ${[...mine.keys()].join(', ')}.`);
      continue;
    }
    if (!VERBS.includes(v.do as Verb)) {
      bad(id, `"${String(v.do)}" is not an order. Use ${VERBS.join(', ')}.`);
      continue;
    }
    const verb = v.do as Verb;
    if (verb === 'hold') {
      good.units[id] = { do: 'hold', to: null };
      continue;
    }
    if (!isSite(v.to)) {
      bad(id, `"${String(v.to)}" is not a site. Sites: ${siteNames}.`);
      continue;
    }
    if (verb === 'raid' && (view.sites[v.to].owner === view.side || view.sites[v.to].owner === null)) {
      bad(id, `Raid only works on a site the enemy holds, and ${v.to} is not one.`);
      continue;
    }
    if (verb === 'raid' && v.to === HQ[other(view.side)]) {
      bad(id, 'You cannot raid the enemy base. Assault it instead.');
      continue;
    }
    good.units[id] = { do: verb, to: v.to };
  }

  if (o.power !== undefined && o.power !== null) {
    checked++;
    const p = o.power as Record<string, unknown>;
    const n = ['fuel', 'build', 'charge'].map((k) => Number(p?.[k] ?? 0));
    const sum = n.reduce((a, b) => a + b, 0);
    if (n.some((v) => !Number.isFinite(v) || v < 0) || sum <= 0) bad('power', 'Power needs fuel, build and charge as numbers from 0 to 100.');
    else {
      const fuel = Math.round((n[0] / sum) * 100), build = Math.round((n[1] / sum) * 100);
      good.power = { fuel, build: Math.min(build, 100 - fuel), charge: Math.max(0, 100 - fuel - build) };
    }
  }

  if (o.build !== undefined) {
    if (o.build === null || o.build === 'none' || o.build === '') good.build = null;
    else {
      checked++;
      const bp = view.me.blueprints.find((b) => b.name.toLowerCase() === String(o.build).toLowerCase());
      if (String(o.build).toLowerCase() === 'solar') good.build = 'solar';
      else if (!bp) bad('build', `"${String(o.build)}" cannot be built. Choose ${view.me.blueprints.map((b) => b.name).join(', ')}, solar or none.`);
      else if (mine.size >= MAX_ROVERS) bad('build', `You already have ${MAX_ROVERS} rovers, which is the most allowed.`);
      else good.build = bp.name;
    }
  }

  if (o.ascent !== undefined && o.ascent !== null) {
    checked++;
    const n = Number(o.ascent);
    if (!Number.isFinite(n) || n < 0 || n > 100) bad('ascent', 'Ascent must be a number from 0 to 100.');
    else good.ascent = Math.round(n);
  }

  if (o.read !== undefined) {
    if (o.read === null || o.read === '') good.read = null;
    else {
      checked++;
      if (isSite(o.read)) good.read = o.read;
      else bad('read', `"${String(o.read)}" is not a site. Sites: ${siteNames}.`);
    }
  }
  return { good, problems, checked };
}

/** Lays checked orders over a complete fallback, so there is always a full set. */
export function mergeOrders(good: CheckedOrders['good'], fallback: Orders): Orders {
  return {
    units: { ...fallback.units, ...good.units },
    power: good.power ?? fallback.power,
    build: good.build !== undefined ? good.build : fallback.build,
    ascent: good.ascent ?? fallback.ascent,
    read: good.read !== undefined ? good.read : fallback.read,
  };
}

// ---------------------------------------------------------------- Playing a turn

export function readCorrect(read: string | null, enemy: Orders): boolean | null {
  const targets = Object.values(enemy.units).filter((o) => o.do !== 'hold' && o.to).map((o) => o.to);
  if (!read || !targets.length) return null;
  return targets.includes(read);
}

/** Plays one sol. Changes `state` in place and reports everything that happened. */
export function resolveTurn(state: MatchState, orders: [Orders, Orders], record = true): TurnReport {
  const turn = state.turn;
  const dust = state.dust[turn - 1] ?? 0;
  const before = new Set(state.units.filter((u) => u.hp > 0).map((u) => u.id));
  const { battle, fallen } = runBattle(state, orders, record);

  const lost: [string[], string[]] = [[], []];
  for (const u of state.units) if (u.hp <= 0 && before.has(u.id)) lost[u.side].push(u.id);
  state.units = state.units.filter((u) => u.hp > 0);

  const captured: TurnReport['captured'] = [];
  const wrecked: TurnReport['wrecked'] = [];
  for (const e of battle.events) {
    if (e.k === 'capture') captured.push({ site: e.site, side: e.side, was: e.was });
    if (e.k === 'wreck') wrecked.push({ site: e.site, side: e.side });
  }

  const spawn = (side: Side, name: string): string | null => {
    const mine = rovers(state, side);
    const bp = state.sides[side].blueprints.find((b) => b.name === name);
    if (!bp || mine.length >= MAX_ROVERS) return null;
    const u = makeUnit(state, side, bp, state.sides[side].nextId);
    state.units.push(u);
    return u.id;
  };
  const econ = ([0, 1] as Side[]).map((s) => runEconomy(state, s, orders[s], dust, spawn)) as [EconReport, EconReport];

  const claimGain: [number, number] = [0, 0];
  for (const s of SITES) {
    const st = state.sites[s.id];
    if (st.owner !== null && st.wrecked === 0) claimGain[st.owner] += s.claim;
    if (st.wrecked > 0) st.wrecked--;
  }
  state.sides[0].claim += claimGain[0];
  state.sides[1].claim += claimGain[1];

  // Whoever holds the Relay hears every enemy transponder.
  for (const side of [0, 1] as Side[]) {
    if (state.sites.Relay.owner !== side) continue;
    for (const u of rovers(state, other(side))) state.sides[side].intel[u.id] = intelOf(u, turn);
  }
  for (const side of [0, 1] as Side[]) {
    for (const i of Object.values(state.sides[side].intel)) if (i.turn < turn - 2) delete state.sides[side].intel[i.id];
  }

  decide(state, fallen);
  const report: TurnReport = {
    turn, dust, orders, battle, econ, claimGain, lost, captured, wrecked,
    readHit: [readCorrect(orders[0].read, orders[1]), readCorrect(orders[1].read, orders[0])],
  };
  state.turn++;
  refreshSupply(state);
  return report;
}

function decide(state: MatchState, fallen: Side | null): void {
  const [a, b] = state.sides;
  const end = (winner: Side | 'draw', reason: string) => {
    state.winner = winner;
    state.reason = reason;
  };
  if (fallen !== null) return end(other(fallen), 'base');
  const flying = [a.ascent >= ASCENT_GOAL - 0.01, b.ascent >= ASCENT_GOAL - 0.01];
  if (flying[0] !== flying[1]) return end(flying[0] ? 0 : 1, 'ascent');
  const left = [rovers(state, 0).length, rovers(state, 1).length];
  if (!left[0] !== !left[1]) return end(left[0] ? 0 : 1, 'rout');
  const lead = a.claim - b.claim;
  if (Math.abs(lead) >= CLAIM_LEAD) return end(lead > 0 ? 0 : 1, 'claim');
  if (state.turn >= state.maxTurns || (flying[0] && flying[1])) {
    if (lead !== 0) return end(lead > 0 ? 0 : 1, 'time');
    const tie = rovers(state, 0).reduce((s, u) => s + u.hp, 0) - rovers(state, 1).reduce((s, u) => s + u.hp, 0);
    end(Math.abs(tie) < 1 ? 'draw' : tie > 0 ? 0 : 1, 'tiebreak');
  }
}

export { PANEL_COST, costOf };

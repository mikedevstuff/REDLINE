/**
 * The built-in commander. It sees only what its side can see.
 * It drafts several plans with different temperaments, guesses what the enemy might do,
 * plays each pairing forward with the real battle rules, and keeps the plan that does best.
 */
import { Rng } from './rng';
import { HQ, SITES, site, terrainFor } from './map';
import { climbOf } from './battle';
import { ASCENT_GOAL, KWH_PER_CH4, MAX_ROVERS, PANEL_COST, supplied } from './economy';
import { SideView, cloneState, resolveTurn, rovers, viewFor } from './game';
import { Intel, MatchState, Orders, Side, SideState, Unit, UnitOrder, other } from './types';
import { STOCK, WEAPONS, cloneDesign, costOf, specOf } from './vehicle';

export type AiLevel = 'easy' | 'normal' | 'hard';

interface Mood {
  /** Pull toward enemy ground and rovers. */
  attack: number;
  /** Pull toward unclaimed income. */
  greed: number;
  /** Pull toward staying put on threatened ground. */
  guard: number;
  stealth: number;
  /** Share of effort put into the rocket. */
  rocket: number;
}

const MOODS: Mood[] = [
  { attack: 1, greed: 1, guard: 0.6, stealth: 0.2, rocket: 0 },
  { attack: 0.4, greed: 1.5, guard: 0.5, stealth: 0.1, rocket: 0.2 },
  { attack: 1.7, greed: 0.8, guard: 0.3, stealth: 0.2, rocket: 0 },
  { attack: 0.6, greed: 1, guard: 1.3, stealth: 0.3, rocket: 0.5 },
  { attack: 1.1, greed: 0.8, guard: 0.5, stealth: 1, rocket: 0 },
  { attack: 0.8, greed: 1.2, guard: 1, stealth: 0.4, rocket: 1 },
];

const strength = (u: { hp: number; maxHp: number }) => u.hp / u.maxHp;

function draft(view: SideView, mood: Mood, rng: Rng, spice: number): Orders {
  const me = view.side, foe = other(me);
  const terrain = terrainFor(view.seed);
  const movers = view.own.filter((u) => !u.fixed);
  const fresh = view.enemies.filter((e) => e.turn >= view.turn - 2);
  const home = site(HQ[me]);

  const danger = new Map<string, number>();
  for (const s of SITES) {
    let sum = 0;
    for (const e of fresh) {
      const d = Math.hypot(e.x - s.x, e.z - s.z);
      sum += e.health * Math.max(0, 1 - d / 420);
    }
    if (s.id === HQ[foe]) sum += 1.6;
    danger.set(s.id, sum);
  }

  const units: Record<string, UnitOrder> = {};
  const sent = new Map<string, number>();
  const lateness = view.turn / view.maxTurns;
  const behind = view.enemyClaim - view.me.claim;

  const worth = (id: string): number => {
    const s = site(id), st = view.sites[id];
    let v = s.claim * 1.6 + s.ice / 55 + (s.solar / 420) * (1 - view.dust[1]) * 1.1 + (s.kind === 'ridge' ? 0.8 : 0);
    if (st.owner === null) v *= mood.greed * 1.25;
    else if (st.owner === foe) v = v * mood.attack * 1.3 + (lateness > 0.6 && behind > 0 ? 1 : 0);
    else v *= mood.guard * (0.25 + (danger.get(id) ?? 0));
    if (id === HQ[foe]) v = mood.attack * (lateness > 0.45 ? 3.4 : 1.1);
    if (id === HQ[me]) v = mood.guard * 2.6 * (danger.get(id) ?? 0);
    return v;
  };

  const order = [...movers].sort((a, b) => strength(b) - strength(a));
  for (const u of order) {
    const spec = specOf(u.design);
    const fuelShare = u.store / spec.store;
    const weak = strength(u) < 0.42 || u.gun < 0.6 || u.radiator < 0.5;
    if (weak || (fuelShare < 0.3 && !u.supplied) || (u.ammo === 0 && !u.supplied)) {
      const near = view.chain.map(site).sort((a, b) => Math.hypot(a.x - u.x, a.z - u.z) - Math.hypot(b.x - u.x, b.z - u.z))[0] ?? home;
      const to = weak ? home : near;
      const at = Math.hypot(to.x - u.x, to.z - u.z) < 60;
      units[u.id] = at ? { do: 'hold', to: null } : { do: 'move', to: to.id };
      continue;
    }
    let best: UnitOrder = { do: 'hold', to: null }, top = -Infinity;
    const climb = climbOf(spec);
    for (const s of SITES) {
      const d = Math.hypot(s.x - u.x, s.z - u.z);
      const rise = Math.max(0, terrain.at(s.x, s.z) - terrain.at(u.x, u.z)) / Math.max(60, d);
      const reach = Math.max(0.12, 1.15 - d / (560 * (rise > climb * 0.7 ? 0.6 : 1)));
      const crowd = sent.get(s.id) ?? 0;
      const risk = danger.get(s.id) ?? 0;
      const st = view.sites[s.id];
      const contested = st.owner === foe || risk > 0.35;
      // One rover is plenty for an empty site; a defended one needs company.
      const share = contested ? [0.85, 1.05, 0.9, 0.5, 0.25][Math.min(4, crowd)] : [1, 0.28, 0.1, 0.04, 0.02][Math.min(4, crowd)];
      let v = worth(s.id) * reach * share;
      v -= Math.max(0, risk - 0.75 * (crowd + 1) * strength(u)) * 0.9;
      v += rng.range(-spice, spice);
      if (v <= top) continue;
      top = v;
      if (d < 50) best = { do: 'hold', to: null };
      else if (st.owner === foe && mood.stealth > 0.8 && s.id !== HQ[foe] && rng.chance(0.35)) best = { do: 'raid', to: s.id };
      else if (rng.chance(mood.stealth * 0.4) && contested) best = { do: 'sneak', to: s.id };
      else if ((!contested && d > 300) || (u.design.weapon === 'cannon' && mood.attack > 0.9)) best = { do: 'assault', to: s.id };
      else best = { do: 'move', to: s.id };
    }
    units[u.id] = best;
    const to = best.to ?? SITES.find((s) => Math.hypot(s.x - u.x, s.z - u.z) < 60)?.id;
    if (to) sent.set(to, (sent.get(to) ?? 0) + 1);
  }

  return { units, ...economyPlan(view, mood), read: guess(view) };
}

function economyPlan(view: SideView, mood: Mood): Pick<Orders, 'power' | 'build' | 'ascent'> {
  const movers = view.own.filter((u) => !u.fixed);
  const methane = movers.filter((u) => u.design.drive === 'methane').length;
  const electric = movers.length - methane;
  const left = view.maxTurns - view.turn + 1;
  const thirst = methane * 8;
  const low = view.me.ch4 < thirst * 1.5;
  const need = ASCENT_GOAL - view.me.ascent;
  const rocket = mood.rocket > 0.4 && left * 40 >= need && view.me.ch4 > thirst;
  let fuel = low ? 60 : rocket ? 66 : 36;
  const iceCap = (view.me.ice + view.chain.reduce((s, id) => s + site(id).ice, 0)) / 2.25;
  fuel = Math.min(fuel, Math.round((iceCap * KWH_PER_CH4) / 11));
  let charge = electric ? (view.me.bank < electric * 25 ? 20 : 8) : 0;
  let build = 100 - fuel - charge;
  if (movers.length >= MAX_ROVERS) {
    fuel += Math.round(build * 0.6);
    build = 100 - fuel - charge;
  }
  const pick = view.me.blueprints.map((b) => {
    const have = movers.filter((u) => u.design.name === b.name).length;
    const spec = specOf(b);
    return { b, score: (spec.hp / 100 + WEAPONS[b.weapon].damage / WEAPONS[b.weapon].reload / 8) / Math.sqrt(spec.cost) / (1 + have * 0.35) };
  }).sort((p, q) => q.score - p.score)[0]?.b;
  let make: string | null = left > 2 && movers.length < MAX_ROVERS && pick ? pick.name : null;
  if (view.turn <= 2 && view.dust[1] < 0.4 && view.me.parts >= PANEL_COST && view.me.panels === 0 && mood.greed > 1.1) make = 'solar';
  const ascent = rocket ? Math.max(0, Math.min(100, Math.round((1 - thirst / Math.max(1, view.me.ch4)) * 100))) : 0;
  return { power: { fuel, build, charge }, build: make, ascent };
}

/** Where is the enemy most likely to go next? */
function guess(view: SideView): string | null {
  const foe = other(view.side);
  let best: string | null = null, top = -1;
  for (const s of SITES) {
    if (s.id === HQ[foe]) continue;
    const st = view.sites[s.id];
    if (st.owner === foe) continue;
    let pull = s.claim + s.ice / 60 + s.solar / 500;
    const hq = site(HQ[foe]);
    let near = Math.max(0, 1 - Math.hypot(hq.x - s.x, hq.z - s.z) / 1300);
    for (const e of view.enemies) near += Math.max(0, 1 - Math.hypot(e.x - s.x, e.z - s.z) / 480);
    pull *= near;
    if (pull > top) {
      top = pull;
      best = s.id;
    }
  }
  return best;
}

/** Fills in what the view cannot show, so the rules can be run forward. */
function believe(view: SideView, rng: Rng): MatchState {
  const me = view.side, foe = other(me);
  const known = view.enemies.slice(0, 7);
  const expected = Math.max(known.length, Math.min(6, 4 + Math.floor(view.turn / 4)));
  const units: Unit[] = view.own.map((u) => ({ ...u }));
  const hq = site(HQ[foe]);
  const add = (i: Pick<Intel, 'id' | 'x' | 'z' | 'health' | 'name' | 'weapon'>) => {
    const design = STOCK.find((d) => d.weapon === i.weapon) ?? STOCK[1];
    const spec = specOf(design);
    units.push({
      id: i.id, side: foe, design: { ...cloneDesign(design), name: i.name }, fixed: false, hp: spec.hp * i.health, maxHp: spec.hp,
      x: i.x, z: i.z, heading: foe === 0 ? -0.6 : 2.5, store: spec.store * 0.8, ammo: WEAPONS[design.weapon].ammo,
      tempK: 380, radiator: 1, mobility: 1, gun: 1, supplied: true, kills: 0,
    });
  };
  known.forEach(add);
  const held = SITES.filter((s) => view.sites[s.id].owner === foe);
  for (let n = known.length; n < expected; n++) {
    const s = view.turn <= 1 ? hq : rng.pick(held.length ? held : [hq]);
    add({ id: `ghost${n}`, x: s.x + rng.range(-40, 40), z: s.z + rng.range(-40, 40), health: 0.9, name: 'Unknown', weapon: rng.pick(['cannon', 'cannon', 'rail', 'missile']) });
  }
  const gun = view.own.find((u) => u.fixed);
  if (gun) units.push({ ...gun, id: 'ghost-gun', side: foe, hp: gun.maxHp, x: hq.x, z: hq.z });
  const them: SideState = {
    ...view.me, ice: 120, ch4: 70, parts: 40, bank: 120, ascent: view.enemyAscent, claim: view.enemyClaim, handicap: 1, intel: {},
    blueprints: STOCK.map(cloneDesign),
  };
  for (const u of view.own) {
    if (!u.fixed && known.length) them.intel[u.id] = { id: u.id, name: u.design.name, weapon: u.design.weapon, drive: u.design.drive, x: u.x, z: u.z, health: u.hp / u.maxHp, turn: view.turn - 1 };
  }
  const mine: SideState = { ...view.me, intel: Object.fromEntries(view.enemies.map((e) => [e.id, { ...e }])) };
  const dust = new Array<number>(view.maxTurns + 3).fill(0.1);
  view.dust.forEach((d, i) => (dust[view.turn - 1 + i] = d));
  return {
    seed: view.seed, turn: view.turn, maxTurns: view.maxTurns,
    sites: Object.fromEntries(Object.entries(view.sites).map(([k, v]) => [k, { ...v }])),
    sides: (me === 0 ? [mine, them] : [them, mine]) as [SideState, SideState],
    units, dust, winner: null, reason: '',
  };
}

function evaluate(state: MatchState, side: Side): number {
  const foe = other(side);
  if (state.winner === side) return 400;
  if (state.winner === foe) return -400;
  const left = state.maxTurns - state.turn + 1;
  const chain = [supplied(state, 0), supplied(state, 1)];
  const score = (s: Side) => {
    const p = state.sides[s];
    let v = p.claim * 1.6 + p.ch4 * 0.05 + p.parts * 0.05 + p.panels * 0.012 * left / 6;
    // The rocket only matters if it can still make it.
    const need = ASCENT_GOAL - p.ascent;
    if (need <= left * 40) v += 26 * (p.ascent / ASCENT_GOAL) ** 1.5;
    for (const x of SITES) {
      const st = state.sites[x.id];
      if (st.owner !== s) continue;
      v += x.claim * Math.min(left, 5) * 0.75;
      if (chain[s].has(x.id) && !st.wrecked) v += (x.ice * 0.028 + x.solar * 0.004) * Math.min(1, left / 4);
    }
    for (const u of rovers(state, s)) {
      v += 5 + 9 * (u.hp / u.maxHp) + (u.supplied ? 1.2 : 0) + Math.min(1.5, (u.store / specOf(u.design).store) * 2);
      const toFoe = site(HQ[other(s)]);
      v += 1.2 * Math.max(0, 1 - Math.hypot(u.x - toFoe.x, u.z - toFoe.z) / 1400);
    }
    const gun = state.units.find((u) => u.side === s && u.fixed);
    v += gun ? (10 * gun.hp) / gun.maxHp : -4;
    return v;
  };
  return score(side) - score(foe);
}

export interface PlanInfo {
  orders: Orders;
  score: number;
  tried: number;
  /** The best plan that sends at least two rovers somewhere else. */
  second?: Orders;
}

const EFFORT: Record<AiLevel, { mine: number; theirs: number; spice: number; polish: number }> = {
  easy: { mine: 1, theirs: 0, spice: 2.6, polish: 0 },
  normal: { mine: 6, theirs: 2, spice: 0.6, polish: 0 },
  hard: { mine: 9, theirs: 6, spice: 0.5, polish: 24 },
};

export function planTurn(view: SideView, level: AiLevel, salt = ''): PlanInfo {
  const rng = new Rng(`${view.seed}:ai:${view.side}:${view.turn}:${salt}`);
  const effort = EFFORT[level];
  if (effort.mine <= 1) return { orders: draft(view, MOODS[0], rng, effort.spice), score: 0, tried: 1 };
  const belief = believe(view, rng);
  const foe = other(view.side);
  const foeView = viewFor(belief, foe);
  const replies = Array.from({ length: effort.theirs }, (_, i) => draft(foeView, MOODS[i % MOODS.length], rng, 0.4));
  let best: PlanInfo | null = null;
  const all: { orders: Orders; score: number }[] = [];
  let tried = 0;
  const seen = new Set<string>();
  const consider = (orders: Orders) => {
    const key = JSON.stringify(orders);
    if (seen.has(key)) return;
    seen.add(key);
    tried++;
    let sum = 0, worst = Infinity;
    for (const r of replies) {
      const s = cloneState(belief);
      resolveTurn(s, (view.side === 0 ? [orders, r] : [r, orders]) as [Orders, Orders], false);
      const v = evaluate(s, view.side);
      sum += v;
      worst = Math.min(worst, v);
    }
    const score = 0.7 * (sum / replies.length) + 0.3 * worst;
    all.push({ orders, score });
    if (!best || score > best.score) best = { orders, score, tried };
  };
  for (let i = 0; i < effort.mine; i++) consider(draft(view, MOODS[i % MOODS.length], rng, i < MOODS.length ? 0.15 : effort.spice));
  // Then polish: change one rover's order at a time and keep what helps.
  const movers = view.own.filter((u) => !u.fixed);
  for (let i = 0; i < effort.polish && movers.length; i++) {
    const u = movers[i % movers.length];
    const near = SITES.filter((s) => s.id !== HQ[view.side]).sort((p, q) => Math.hypot(p.x - u.x, p.z - u.z) - Math.hypot(q.x - u.x, q.z - u.z)).slice(0, 6);
    const order: UnitOrder = rng.chance(0.15) ? { do: 'hold', to: null } : { do: rng.pick(['move', 'move', 'assault', 'sneak'] as const), to: rng.pick(near).id };
    const base: Orders = best!['orders'];
    consider({ ...base, units: { ...base.units, [u.id]: order } });
  }
  const top = best!['orders'] as Orders;
  const apart = (o: Orders) => Object.keys(o.units).filter((id) => o.units[id].to !== top.units[id]?.to).length;
  const second = all.filter((x) => apart(x.orders) >= Math.min(2, movers.length)).sort((a, b) => b.score - a.score)[0]?.orders;
  return { ...best!, second };
}

/**
 * The base's chemistry, per sol.
 *   Electrolysis: 2 H2O -> 2 H2 + O2
 *   Sabatier:     CO2 + 4 H2 -> CH4 + 2 H2O   (gives off heat)
 * Half the water comes back out of the reactor, so 1 kg of methane costs 2.25 kg of new ice and
 * leaves exactly the 4 kg of oxygen needed to burn it.
 */
import { HQ, SITES, site } from './map';
import { EconReport, MatchState, Orders, Side, Unit } from './types';
import { WEAPONS, costOf, specOf } from './vehicle';

export const REACTOR_KWH = 1150;
/** kWh to split enough water for 1 kg of methane (0.503 kg of H2 at about 52 kWh/kg). */
export const ELECTROLYSIS_KWH = 26.1;
/** kWh to dig and melt the ice and squeeze thin CO2 up to reactor pressure, per kg of methane. */
export const HANDLING_KWH = 3.4;
export const KWH_PER_CH4 = ELECTROLYSIS_KWH + HANDLING_KWH;
/** Net new ice per kg of methane, once the reactor's own water is recycled. */
export const ICE_PER_CH4 = 2.25;
/** 165 kJ/mol of CH4 is 2.87 kWh/kg. About 70% can be piped into the habitat. */
export const SABATIER_HEAT = 2.87 * 0.7;
export const HEAT_NEED = 330;
export const HEAT_STORM = 210;
export const KWH_PER_PART = 9;
export const ASCENT_GOAL = 200;
/** The rocket's cryogenic plumbing only accepts this much methane per sol, kg. */
export const ASCENT_FLOW = 40;
export const PANEL_COST = 55;
export const PANEL_KWH = 190;
export const BANK_MAX = 420;
export const MAX_ROVERS = 7;
/** Sites closer than this count as "at" a site for supply. */
export const SUPPLY_RADIUS = 115;

/** Sites joined to base by an unbroken chain of sites the side holds. */
export function supplied(state: MatchState, side: Side): Set<string> {
  const seen = new Set<string>();
  const queue = [HQ[side]];
  while (queue.length) {
    const id = queue.pop()!;
    if (seen.has(id) || state.sites[id].owner !== side) continue;
    seen.add(id);
    queue.push(...site(id).links);
  }
  return seen;
}

export const solarFactor = (dust: number) => 1 - 0.86 * dust;
export const heatNeed = (dust: number) => HEAT_NEED + HEAT_STORM * dust;

export interface Income { gross: number; ice: number; heat: number }

export function income(state: MatchState, side: Side, dust: number, chain = supplied(state, side)): Income {
  const s = state.sides[side];
  let solar = s.panels, ice = 0;
  for (const id of chain) {
    if (state.sites[id].wrecked > 0) continue;
    solar += site(id).solar;
    ice += site(id).ice;
  }
  return { gross: (REACTOR_KWH + solar * solarFactor(dust)) * s.handicap, ice, heat: heatNeed(dust) };
}

export interface Forecast { methane: number; spare: number; heatFree: number; limit: EconReport['limit']; parts: number; bank: number }

/** Works out one sol of production. The planning screen shows the same numbers the turn will use. */
export function produce(ice: number, inc: Income, power: Orders['power']): Forecast {
  // Reactor heat offsets the heaters, and saved heater power makes more methane, so settle the loop in a few passes.
  let methane = 0, spare = 0, heatFree = 0;
  const byIce = ice / ICE_PER_CH4;
  for (let i = 0; i < 6; i++) {
    heatFree = Math.min(inc.heat, methane * SABATIER_HEAT);
    spare = Math.max(0, inc.gross - (inc.heat - heatFree));
    methane = Math.min(byIce, (spare * power.fuel) / 100 / KWH_PER_CH4);
  }
  const wanted = (spare * power.fuel) / 100;
  const limit = power.fuel === 0 ? 'none' : byIce < wanted / KWH_PER_CH4 - 0.01 ? 'ice' : 'power';
  return {
    methane, spare, heatFree, limit,
    parts: ((spare * power.build) / 100) / KWH_PER_PART,
    // Power the reactor could not use, for want of ice, goes to the battery bank.
    bank: (spare * power.charge) / 100 + Math.max(0, wanted - methane * KWH_PER_CH4) * 0.6,
  };
}

/** Fuel a rover, arm it and patch it up. Returns kg or kWh taken. */
function service(state: MatchState, u: Unit, atHq: boolean): { ch4: number; kwh: number } {
  const s = state.sides[u.side];
  const spec = specOf(u.design);
  let ch4 = 0, kwh = 0;
  const need = spec.store - u.store;
  if (u.design.drive === 'methane') {
    ch4 = Math.min(need, s.ch4);
    s.ch4 -= ch4;
    s.o2 = Math.max(0, s.o2 - ch4 * 4);
    u.store += ch4;
  } else {
    kwh = Math.min(need / 0.92, s.bank);
    s.bank -= kwh;
    u.store += kwh * 0.92;
  }
  u.ammo = WEAPONS[u.design.weapon].ammo;
  const missing = u.maxHp - u.hp;
  const fix = Math.min(missing, atHq ? 45 : 16, s.parts * 2.5);
  if (fix > 0) {
    u.hp += fix;
    s.parts -= fix / 2.5;
  }
  const mend = atHq ? 1 : 0.25;
  u.radiator = Math.min(1, u.radiator + mend);
  u.mobility = Math.min(1, u.mobility + mend);
  u.gun = Math.min(1, u.gun + mend);
  return { ch4, kwh };
}

export function refreshSupply(state: MatchState): void {
  for (const side of [0, 1] as Side[]) {
    const chain = supplied(state, side);
    for (const u of state.units) {
      if (u.side !== side) continue;
      u.supplied = [...chain].some((id) => Math.hypot(site(id).x - u.x, site(id).z - u.z) < SUPPLY_RADIUS);
    }
  }
}

export function runEconomy(state: MatchState, side: Side, orders: Orders, dust: number, spawn: (side: Side, name: string) => string | null): EconReport {
  const s = state.sides[side];
  const inc = income(state, side, dust);
  s.ice += inc.ice;
  const f = produce(s.ice, inc, orders.power);
  s.ice = Math.max(0, s.ice - f.methane * ICE_PER_CH4);
  s.ch4 += f.methane;
  s.o2 += f.methane * 4;
  s.parts += f.parts;
  s.bank = Math.min(BANK_MAX, s.bank + f.bank);

  const toAscent = Math.min(ASCENT_FLOW, (s.ch4 * orders.ascent) / 100, ASCENT_GOAL - s.ascent);
  s.ch4 -= toAscent;
  s.o2 = Math.max(0, s.o2 - toAscent * 4);
  s.ascent += toAscent;

  refreshSupply(state);
  let refuelled = 0, recharged = 0;
  const hq = site(HQ[side]);
  const mine = state.units.filter((u) => u.side === side && u.hp > 0 && u.supplied);
  mine.sort((a, b) => a.store / specOf(a.design).store - b.store / specOf(b.design).store);
  for (const u of mine) {
    const r = u.fixed ? { ch4: 0, kwh: 0 } : service(state, u, Math.hypot(hq.x - u.x, hq.z - u.z) < SUPPLY_RADIUS);
    if (u.fixed) {
      u.ammo = WEAPONS[u.design.weapon].ammo;
      u.hp = Math.min(u.maxHp, u.hp + 30);
    }
    refuelled += r.ch4;
    recharged += r.kwh;
  }

  let built: string | null = null;
  if (orders.build === 'solar') {
    if (s.parts >= PANEL_COST) {
      s.parts -= PANEL_COST;
      s.panels += PANEL_KWH;
      built = 'solar';
    }
  } else if (orders.build) {
    const bp = s.blueprints.find((b) => b.name === orders.build);
    if (bp && s.parts >= costOf(bp)) {
      const id = spawn(side, bp.name);
      if (id) {
        s.parts -= costOf(bp);
        built = id;
      }
    }
  }
  for (const u of state.units) if (!u.fixed && u.hp > 0 && u.side === side) u.tempK = Math.max(u.design.drive === 'methane' ? 360 : 288, u.tempK - 90);
  return {
    gross: inc.gross, heatNeed: inc.heat, heatFree: f.heatFree, spare: f.spare, iceMined: inc.ice,
    methane: f.methane, oxygen: f.methane * 4, water: f.methane * 4.5, hydrogen: f.methane * 0.503,
    parts: f.parts, banked: f.bank, toAscent, built, limit: f.limit, refuelled, recharged,
  };
}

export { SITES };

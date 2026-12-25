/** The player's four rover designs: limits, saving, and what they cost at the start of a match. */
import { Design, STOCK, Tread, WeaponId, cloneDesign, costOf } from '../sim/vehicle';
import { recall, store } from './settings';

const KEY = 'redline.designs';
/** Lowest, highest and step for every number that can be changed. */
export const LIMITS = {
  bore: [70, 130, 1], stroke: [60, 140, 1], cylinders: [2, 6, 1], compression: [8, 18, 0.5], fuel: [10, 60, 1],
  motorKw: [40, 200, 2], batteryKwh: [25, 120, 5], final: [3, 10, 0.1], gear: [0.7, 6, 0.05],
  tireR: [0.4, 0.75, 0.01], tireW: [0.2, 0.6, 0.02], armorFront: [5, 90, 1], armorSide: [3, 45, 1], radiator: [1, 16, 0.5],
} as const satisfies Record<string, readonly [number, number, number]>;
export const MAX_GEARS = 6;
/** Slots of the rovers each side starts with: Drover, Drover, Jackal, Longshot. */
export const FLEET_SLOTS = [1, 1, 0, 2];

const num = (v: unknown, k: keyof typeof LIMITS, d: number) => {
  const [lo, hi] = LIMITS[k], n = Number(v);
  return Number.isFinite(n) && v !== null && v !== '' ? Math.min(hi, Math.max(lo, n)) : d;
};
export const cleanName = (s: unknown) => String(s ?? '').replace(/[^\p{L}\p{N} '\-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12);

/** Makes any saved or typed design safe to use. */
export function tidy(raw: unknown, slot: number): Design {
  const s = STOCK[slot], r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const gears = (Array.isArray(r.gears) && r.gears.length ? r.gears : s.gears).slice(0, MAX_GEARS).map((g) => num(g, 'gear', 1)).sort((a, b) => b - a);
  const one = <T extends string>(v: unknown, of: readonly T[], d: T) => (of.includes(v as T) ? (v as T) : d);
  return {
    name: cleanName(r.name) || s.name, drive: one(r.drive, ['methane', 'electric'] as const, s.drive),
    bore: num(r.bore, 'bore', s.bore), stroke: num(r.stroke, 'stroke', s.stroke), cylinders: Math.round(num(r.cylinders, 'cylinders', s.cylinders)),
    compression: num(r.compression, 'compression', s.compression), fuel: num(r.fuel, 'fuel', s.fuel || 30), motorKw: num(r.motorKw, 'motorKw', s.motorKw),
    batteryKwh: num(r.batteryKwh, 'batteryKwh', s.batteryKwh), gears, final: num(r.final, 'final', s.final),
    tireR: num(r.tireR, 'tireR', s.tireR), tireW: num(r.tireW, 'tireW', s.tireW), tread: one<Tread>(r.tread, ['mesh', 'cleat', 'paddle'], s.tread),
    armorFront: num(r.armorFront, 'armorFront', s.armorFront), armorSide: num(r.armorSide, 'armorSide', s.armorSide),
    radiator: num(r.radiator, 'radiator', s.radiator), weapon: one<WeaponId>(r.weapon, ['cannon', 'rail', 'missile', 'mortar'], s.weapon),
  };
}

/** Orders name designs, so no two may share a name, or clash with the other things a base can build. */
export function freeName(name: string, slot: number, all: Design[]): string {
  const taken = (n: string) => ['solar', 'none', 'base gun'].includes(n.toLowerCase()) || all.some((d, i) => i !== slot && d.name.toLowerCase() === n.toLowerCase());
  let n = cleanName(name) || STOCK[slot].name;
  for (let k = 2; taken(n); k++) n = `${(cleanName(name) || STOCK[slot].name).slice(0, 9)} ${k}`;
  return n;
}

export function loadDesigns(): Design[] {
  const saved = recall<unknown[]>(KEY);
  const list = STOCK.map((_, i) => tidy(Array.isArray(saved) ? saved[i] : null, i));
  list.forEach((d, i) => (d.name = freeName(d.name, i, list)));
  return list;
}
export const saveDesigns = (list: Design[]) => store(KEY, list);

const sig = (d: Design) => JSON.stringify(tidy({ ...d, name: 'x' }, 0));
export const isStock = (d: Design, slot: number) => sig(d) === sig(tidy(cloneDesign(STOCK[slot]), slot));
/** Parts the starting four cost beyond the stock four. Taken from, or added to, the starting stock so matches stay even. */
/**
 * The rovers a match starts with. A fleet too dear for the starting parts leaves its last rovers behind and gets
 * their cost back, so nobody starts in debt. One always goes.
 */
export function startingFleet(list: Design[], parts: number): { slots: number[]; parts: number } {
  const slots = [...FLEET_SLOTS], stock = FLEET_SLOTS.reduce((a, s) => a + costOf(STOCK[s]), 0);
  const left = () => parts + stock - slots.reduce((a, s) => a + costOf(list[s]), 0);
  // The second of a pair goes first, then the back of the line.
  for (const drop of [1, 3, 2]) if (left() < 0) slots.splice(Math.min(drop, slots.length - 1), 1);
  return { slots, parts: Math.max(0, left()) };
}
export const fleetExtra = (list: Design[]) => FLEET_SLOTS.reduce((a, s) => a + costOf(list[s]) - costOf(STOCK[s]), 0);

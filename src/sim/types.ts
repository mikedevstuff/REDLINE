import type { Design } from './vehicle';

export type Side = 0 | 1;
export const other = (s: Side): Side => (s === 0 ? 1 : 0);

export type Verb = 'move' | 'assault' | 'sneak' | 'raid' | 'hold';
export const VERBS: Verb[] = ['move', 'assault', 'sneak', 'raid', 'hold'];

export interface UnitOrder { do: Verb; to: string | null }

export interface Power { fuel: number; build: number; charge: number }

export interface Orders {
  units: Record<string, UnitOrder>;
  /** Shares of spare power, in percent. Always adds up to 100. */
  power: Power;
  /** Blueprint name, "solar", or null. */
  build: string | null;
  /** Percent of the methane store pumped into the ascent rocket this sol. */
  ascent: number;
  /** The Read: the site where this side expects the enemy. */
  read: string | null;
}

export interface Unit {
  id: string;
  side: Side;
  design: Design;
  /** The gun turret at a base never moves. */
  fixed: boolean;
  hp: number;
  maxHp: number;
  x: number;
  z: number;
  heading: number;
  /** Methane kg or battery kWh. */
  store: number;
  ammo: number;
  tempK: number;
  /** Working share of radiator, running gear and gun after damage. */
  radiator: number;
  mobility: number;
  gun: number;
  supplied: boolean;
  kills: number;
}

export interface Intel {
  id: string;
  name: string;
  weapon: string;
  drive: string;
  x: number;
  z: number;
  /** 0..1 */
  health: number;
  /** Turn when last seen. */
  turn: number;
}

export interface SideState {
  /** kg */
  ice: number;
  /** kg of methane, with its matching oxygen */
  ch4: number;
  o2: number;
  parts: number;
  /** kWh banked for recharging and railguns */
  bank: number;
  /** kg of methane in the ascent rocket */
  ascent: number;
  claim: number;
  /** Extra solar panels built at base, kWh per sol */
  panels: number;
  blueprints: Design[];
  nextId: number;
  intel: Record<string, Intel>;
  /** Multiplies power: how the difficulty setting helps or hinders. */
  handicap: number;
}

export interface SiteState { owner: Side | null; /** Sols until a sabotaged site works again. */ wrecked: number }

export interface MatchState {
  seed: string;
  turn: number;
  maxTurns: number;
  sites: Record<string, SiteState>;
  sides: [SideState, SideState];
  units: Unit[];
  /** Dust level 0..1 for every turn, plus two spare. */
  dust: number[];
  winner: Side | 'draw' | null;
  reason: string;
}

export interface EconReport {
  gross: number;
  heatNeed: number;
  heatFree: number;
  spare: number;
  iceMined: number;
  methane: number;
  oxygen: number;
  water: number;
  hydrogen: number;
  parts: number;
  banked: number;
  toAscent: number;
  built: string | null;
  /** What held methane back: ice, power, or nothing. */
  limit: 'ice' | 'power' | 'none';
  refuelled: number;
  recharged: number;
}

export type BattleEvent =
  | { t: number; k: 'fire'; from: string; to: string; weapon: string; hit: boolean; tof: number; x: number; z: number; tx: number; tz: number }
  | { t: number; k: 'hit'; from: string; to: string; weapon: string; damage: number; face: 'front' | 'side' | 'rear' | 'top'; pierced: boolean; broke: string | null; x: number; z: number }
  | { t: number; k: 'miss'; from: string; to: string; weapon: string; x: number; z: number }
  | { t: number; k: 'kill'; from: string; to: string; x: number; z: number }
  | { t: number; k: 'capture'; side: Side; site: string; was: Side | null }
  | { t: number; k: 'wreck'; side: Side; site: string; from: string }
  | { t: number; k: 'spotted'; side: Side; unit: string }
  | { t: number; k: 'overheat'; unit: string }
  | { t: number; k: 'dry'; unit: string }
  | { t: number; k: 'retreat'; unit: string }
  | { t: number; k: 'bogged'; unit: string; slip: number }
  | { t: number; k: 'arrive'; unit: string; site: string }
  | { t: number; k: 'hqfall'; side: Side };

/** One rover at one instant. */
export const FRAME = {
  x: 0, z: 1, heading: 2, speed: 3, rpm: 4, load: 5, slip: 6, temp: 7, hp: 8, turret: 9, gear: 10, seen: 11, store: 12, hot: 13,
} as const;
export const FRAME_SIZE = 14;
export const FRAME_DT = 0.25;

export interface Battle {
  duration: number;
  unitIds: string[];
  /** The rovers as they stood when the battle began. */
  units: Unit[];
  /** frames[f * unitIds.length * FRAME_SIZE + u * FRAME_SIZE + field] */
  frames: Float32Array;
  frameCount: number;
  events: BattleEvent[];
}

export interface TurnReport {
  turn: number;
  dust: number;
  orders: [Orders, Orders];
  battle: Battle;
  econ: [EconReport, EconReport];
  claimGain: [number, number];
  /** Whether each side's Read was right. Null when it made none or the enemy sent nobody anywhere. */
  readHit: [boolean | null, boolean | null];
  lost: [string[], string[]];
  captured: { site: string; side: Side; was: Side | null }[];
  wrecked: { site: string; side: Side }[];
}

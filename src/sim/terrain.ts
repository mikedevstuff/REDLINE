import { Rng, hashString } from './rng';

/** The playable basin is WORLD metres square, centred on the origin. +x is east, +z is south. */
export const WORLD = 1600;
export const HALF = WORLD / 2;
export const GRID = 257;
export const CELL = WORLD / (GRID - 1);

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function lattice(ix: number, iz: number, seed: number): number {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263) ^ seed;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Smooth value noise in [-1, 1]. */
export function noise(x: number, z: number, seed: number): number {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
  const a = lattice(ix, iz, seed), b = lattice(ix + 1, iz, seed);
  const c = lattice(ix, iz + 1, seed), d = lattice(ix + 1, iz + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v) * 2 - 1;
}

export function fbm(x: number, z: number, seed: number, octaves: number): number {
  let sum = 0, amp = 0.5;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise(x, z, seed + i * 1013);
    const nx = x * 1.62 + z * 1.18;
    z = z * 1.62 - x * 1.18;
    x = nx;
    amp *= 0.5;
  }
  return sum;
}

export interface FlatSpot { x: number; z: number; r: number; lift: number; spread: number }
interface Crater { x: number; z: number; r: number; d: number }

/** Bekker and Mohr-Coulomb numbers for one patch of ground. */
export interface Soil {
  /** Friction angle, as tan(phi). */
  tanPhi: number;
  /** Cohesion, Pa. */
  cohesion: number;
  /** Sinkage stiffness k_phi, N/m^3. */
  kphi: number;
}

export class Terrain {
  readonly height = new Float32Array(GRID * GRID);
  /** 0 is bedrock, 1 is deep dune sand. */
  readonly soft = new Float32Array(GRID * GRID);
  private craters: Crater[] = [];
  private flatHeights: number[] = [];
  private seed: number;

  constructor(seed: string | number, private flats: FlatSpot[]) {
    this.seed = hashString('terrain:' + seed);
    const rng = new Rng(this.seed);
    for (let tries = 0; this.craters.length < 26 && tries < 400; tries++) {
      const r = 16 + 62 * Math.pow(rng.next(), 2.2);
      const x = rng.range(-690, 690), z = rng.range(-690, 690);
      const clearOfSites = flats.every((f) => Math.hypot(f.x - x, f.z - z) > f.r + r * 1.25);
      const clearOfCraters = this.craters.every((c) => Math.hypot(c.x - x, c.z - z) > (c.r + r) * 1.15);
      if (!clearOfSites || !clearOfCraters || Math.hypot(x, z) < r * 1.5) continue;
      const d = r * rng.range(0.15, 0.23);
      this.craters.push({ x, z, r, d }, { x: -x, z: -z, r, d });
    }
    this.flatHeights = flats.map((f) => this.natural(f.x, f.z) + f.lift);
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        this.height[j * GRID + i] = this.raw(i * CELL - HALF, j * CELL - HALF);
      }
    }
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const x = i * CELL - HALF, z = j * CELL - HALF;
        const drift = 0.5 + 1.15 * this.even(x / 210, z / 210, 77, 3);
        const steep = smooth(0.2, 0.5, this.slopeAt(x, z));
        this.soft[j * GRID + i] = clamp(drift, 0, 1) * (1 - steep);
      }
    }
  }

  /** Noise that looks the same from both corners of the map, so neither side gets better ground. */
  private even(x: number, z: number, salt: number, octaves: number): number {
    const s = this.seed + salt;
    return (fbm(x, z, s, octaves) + fbm(-x, -z, s, octaves)) * 0.72;
  }

  private natural(x: number, z: number): number {
    const r = Math.hypot(x, z);
    const rolling = this.even(x / 330, z / 330, 1, 5) * 34;
    const crest = 1 - Math.abs(this.even(x / 260, z / 260, 2, 4)) * 2.1;
    const ridge = Math.max(0, crest) ** 2 * 26 * smooth(120, 320, r);
    const peak = 30 * Math.exp(-(r * r) / (2 * 105 * 105));
    const angle = Math.atan2(z, x);
    const wobble = 46 * Math.sin(angle * 4 + 0.6) + 26 * Math.sin(angle * 10);
    const rim = smooth(730, 1260, r + wobble);
    const rimNoise = 1 + 0.38 * this.even(x / 240, z / 240, 3, 5);
    // Terraces: the wall slumps in steps, as real complex craters do.
    const wall = rim * 215 * rimNoise;
    const step = 46;
    const terraced = (Math.floor(wall / step) + smooth(0.35, 1, (wall % step) / step)) * step;
    return rolling + ridge + peak + lerp(wall, terraced, 0.62 * smooth(0.02, 0.2, rim));
  }

  /** Exact height anywhere, including beyond the playable square. */
  raw(x: number, z: number): number {
    let h = this.natural(x, z);
    for (const c of this.craters) {
      const d = Math.hypot(x - c.x, z - c.z) / c.r;
      if (d > 1.9) continue;
      const bowl = d < 1 ? -c.d * (1 - d * d) : 0;
      const lip = c.d * 0.42 * Math.exp(-((d - 1.04) ** 2) / 0.045);
      h += bowl + lip;
    }
    for (let i = 0; i < this.flats.length; i++) {
      const f = this.flats[i];
      const d = Math.hypot(x - f.x, z - f.z);
      if (d < f.r + f.spread) h = lerp(this.flatHeights[i], h, smooth(f.r, f.r + f.spread, d));
    }
    return h;
  }

  private sample(field: Float32Array, x: number, z: number): number {
    const gx = clamp((x + HALF) / CELL, 0, GRID - 1.001);
    const gz = clamp((z + HALF) / CELL, 0, GRID - 1.001);
    const i = gx | 0, j = gz | 0;
    const u = gx - i, v = gz - j;
    const k = j * GRID + i;
    return (field[k] * (1 - u) + field[k + 1] * u) * (1 - v) + (field[k + GRID] * (1 - u) + field[k + GRID + 1] * u) * v;
  }

  at(x: number, z: number): number {
    return this.sample(this.height, x, z);
  }
  softAt(x: number, z: number): number {
    return this.sample(this.soft, x, z);
  }
  /** Rise over run in the steepest direction. */
  slopeAt(x: number, z: number): number {
    const e = 5;
    const dx = (this.at(x + e, z) - this.at(x - e, z)) / (2 * e);
    const dz = (this.at(x, z + e) - this.at(x, z - e)) / (2 * e);
    return Math.hypot(dx, dz);
  }
  /** Rise over run when driving along a heading. */
  gradeAt(x: number, z: number, dirX: number, dirZ: number): number {
    const e = 4;
    return (this.at(x + dirX * e, z + dirZ * e) - this.at(x - dirX * e, z - dirZ * e)) / (2 * e);
  }
  soilAt(x: number, z: number): Soil {
    return soilFor(this.softAt(x, z));
  }

  /** True when nothing between the two points blocks the view. */
  sees(ax: number, az: number, ah: number, bx: number, bz: number, bh: number): boolean {
    const y0 = this.at(ax, az) + ah, y1 = this.at(bx, bz) + bh;
    const steps = Math.ceil(Math.hypot(bx - ax, bz - az) / 10);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (this.at(ax + (bx - ax) * t, az + (bz - az) * t) > y0 + (y1 - y0) * t) return false;
    }
    return true;
  }
}

export function soilFor(soft: number): Soil {
  return {
    tanPhi: lerp(0.78, 0.52, soft),
    cohesion: lerp(2200, 350, soft),
    kphi: lerp(2_600_000, 120_000, Math.pow(soft, 0.4)),
  };
}

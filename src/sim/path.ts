import { CELL, HALF, Terrain, WORLD, clamp, smooth } from './terrain';

const STEP = 25;
export const NAV = WORLD / STEP;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const;

interface NavData { h: Float32Array; soft: Float32Array; exposure: Float32Array }
const navCache = new WeakMap<Terrain, NavData>();
const center = (i: number) => (i + 0.5) * STEP - HALF;

export function nav(t: Terrain): NavData {
  let n = navCache.get(t);
  if (n) return n;
  const h = new Float32Array(NAV * NAV), soft = new Float32Array(NAV * NAV), exposure = new Float32Array(NAV * NAV);
  for (let j = 0; j < NAV; j++) for (let i = 0; i < NAV; i++) {
    h[j * NAV + i] = t.at(center(i), center(j));
    soft[j * NAV + i] = t.softAt(center(i), center(j));
  }
  for (let j = 0; j < NAV; j++) for (let i = 0; i < NAV; i++) {
    let seen = 0;
    const x = center(i), z = center(j);
    for (let a = 0; a < 12; a++) {
      const r = a % 2 ? 170 : 300;
      const ax = clamp(x + Math.cos((a * Math.PI) / 6) * r, -HALF, HALF);
      const az = clamp(z + Math.sin((a * Math.PI) / 6) * r, -HALF, HALF);
      if (t.sees(ax, az, 5, x, z, 3)) seen++;
    }
    exposure[j * NAV + i] = seen / 12;
  }
  n = { h, soft, exposure };
  navCache.set(t, n);
  return n;
}

export interface PathStyle {
  /** Steepest climb the rover can manage, rise over run. */
  climb: number;
  /** How much to pay to stay out of sight, 0 to about 4. */
  hide: number;
  /** Known enemy positions to steer around when hiding. */
  avoid: { x: number; z: number }[];
}

export type Point = [number, number];

/** A* over a 25 m grid, then straightened. */
export function findPath(t: Terrain, ax: number, az: number, bx: number, bz: number, style: PathStyle): Point[] {
  const n = nav(t);
  const cellOf = (v: number) => clamp(Math.floor((v + HALF) / STEP), 0, NAV - 1);
  const start = cellOf(az) * NAV + cellOf(ax), goal = cellOf(bz) * NAV + cellOf(bx);
  if (start === goal) return [[bx, bz]];
  const g = new Float32Array(NAV * NAV).fill(Infinity);
  const from = new Int32Array(NAV * NAV).fill(-1);
  const closed = new Uint8Array(NAV * NAV);
  const heap = new Heap();
  const gi = goal % NAV, gj = (goal / NAV) | 0;
  g[start] = 0;
  heap.push(start, 0);
  while (heap.size) {
    const cur = heap.pop();
    if (cur === goal) break;
    if (closed[cur]) continue;
    closed[cur] = 1;
    const ci = cur % NAV, cj = (cur / NAV) | 0;
    for (const [di, dj] of DIRS) {
      const i = ci + di, j = cj + dj;
      if (i < 0 || j < 0 || i >= NAV || j >= NAV) continue;
      const k = j * NAV + i;
      if (closed[k]) continue;
      const run = di && dj ? STEP * 1.4142 : STEP;
      const grade = (n.h[k] - n.h[cur]) / run;
      const steep = Math.abs(grade) / style.climb;
      let cost = 1 + (grade > 0 ? 3 : 1) * steep * steep + n.soft[k] * 0.9;
      if (steep > 0.9) cost += 26 * (steep - 0.9) + 6;
      if (style.hide > 0) {
        cost += style.hide * n.exposure[k];
        for (const e of style.avoid) {
          const d = Math.hypot(center(i) - e.x, center(j) - e.z);
          if (d < 300) cost += style.hide * 1.6 * (1 - d / 300);
        }
      }
      const next = g[cur] + run * cost;
      if (next < g[k]) {
        g[k] = next;
        from[k] = cur;
        heap.push(k, next + Math.hypot(i - gi, j - gj) * STEP);
      }
    }
  }
  const cells: Point[] = [];
  for (let k = goal; k !== -1 && k !== start; k = from[k]) cells.push([center(k % NAV), center((k / NAV) | 0)]);
  cells.reverse();
  if (cells.length) cells[cells.length - 1] = [bx, bz];
  // Round the corners off the grid.
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < cells.length - 1; i++) {
      cells[i] = [
        (cells[i - 1][0] + 2 * cells[i][0] + cells[i + 1][0]) / 4,
        (cells[i - 1][1] + 2 * cells[i][1] + cells[i + 1][1]) / 4,
      ];
    }
  }
  return cells;
}

/** Rough seconds to drive a path, used for planning arrows and by the AI. */
export function driveTime(t: Terrain, path: Point[], ax: number, az: number, cruise: number, climb: number): number {
  let time = 0, x = ax, z = az;
  for (const [px, pz] of path) {
    const d = Math.hypot(px - x, pz - z);
    if (d < 0.01) continue;
    const grade = (t.at(px, pz) - t.at(x, z)) / Math.max(d, CELL);
    const slow = 1 - 0.6 * smooth(0.15, climb, Math.max(0, grade)) - 0.25 * t.softAt(px, pz);
    time += d / (cruise * Math.max(0.25, slow));
    x = px;
    z = pz;
  }
  return time;
}

class Heap {
  private keys: number[] = [];
  private pri: number[] = [];
  get size() {
    return this.keys.length;
  }
  push(k: number, p: number) {
    const { keys, pri } = this;
    let i = keys.length;
    keys.push(k);
    pri.push(p);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (pri[up] <= p) break;
      keys[i] = keys[up];
      pri[i] = pri[up];
      i = up;
    }
    keys[i] = k;
    pri[i] = p;
  }
  pop(): number {
    const { keys, pri } = this;
    const top = keys[0], k = keys.pop()!, p = pri.pop()!;
    const n = keys.length;
    if (n) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && pri[c + 1] < pri[c]) c++;
        if (pri[c] >= p) break;
        keys[i] = keys[c];
        pri[i] = pri[c];
        i = c;
      }
      keys[i] = k;
      pri[i] = p;
    }
    return top;
  }
}

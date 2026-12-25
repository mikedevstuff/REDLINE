import { Rng } from '../sim/rng';
import { SITES } from '../sim/map';
import { Terrain } from '../sim/terrain';

export interface Rock { x: number; z: number; r: number; tall: number; turn: number; kind: number }

/** Boulder positions. Used both to draw rocks and to bake their long shadows. */
export function rocksFor(seed: string, t: Terrain, count: number): Rock[] {
  const rng = new Rng(seed + ':rocks');
  const out: Rock[] = [];
  const clear = (x: number, z: number, r: number) => SITES.every((s) => Math.hypot(s.x - x, s.z - z) > (s.kind === 'hq' ? 92 : 58) + r);
  let guard = 0;
  while (out.length < count && guard++ < count * 8) {
    const x = rng.range(-795, 795), z = rng.range(-795, 795);
    if (rng.next() < t.softAt(x, z) * 0.9) continue;
    const r = 0.9 + 7.5 * Math.pow(rng.next(), 5.5);
    if (!clear(x, z, r)) continue;
    out.push({ x, z, r, tall: rng.range(0.55, 1.05), turn: rng.range(0, 6.28), kind: rng.int(3) });
    // Big rocks shed smaller ones around them.
    if (r > 4) {
      for (let i = 0; i < 5 && out.length < count; i++) {
        const a = rng.range(0, 6.28), d = r * rng.range(1.1, 3.2);
        out.push({ x: x + Math.cos(a) * d, z: z + Math.sin(a) * d, r: r * rng.range(0.1, 0.3), tall: rng.range(0.6, 1), turn: a, kind: rng.int(3) });
      }
    }
  }
  return out;
}

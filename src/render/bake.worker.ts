/** Works out where the low sun reaches, off the main thread, so the graphics card never has to. */
import { terrainFor } from '../sim/map';
import { WORLD, HALF } from '../sim/terrain';
import { rocksFor } from './rocks';

export interface BakeRequest { id: number; seed: string; sun: [number, number, number]; size: number; rocks: number }
export interface BakeReply { id: number; size: number; data: Uint8Array }

const heights = new Map<string, Float32Array>();
const FAR = 160, FAR_SIZE = 5200;
const far = new Map<string, Float32Array>();

self.onmessage = (e: MessageEvent<BakeRequest>) => {
  const { id, seed, sun, size, rocks } = e.data;
  const t = terrainFor(seed);
  const key = `${seed}:${size}`;
  let h = heights.get(key);
  if (!h) {
    h = new Float32Array(size * size);
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      h[j * size + i] = t.at(((i + 0.5) / size) * WORLD - HALF, ((j + 0.5) / size) * WORLD - HALF);
    }
    const px = size / WORLD;
    for (const r of rocksFor(seed, t, rocks)) {
      if (r.r < 1.6) continue;
      const cx = (r.x + HALF) * px, cz = (r.z + HALF) * px, rad = r.r * px;
      const top = t.at(r.x, r.z) + r.r * r.tall * 0.85;
      for (let j = Math.max(0, Math.floor(cz - rad)); j <= Math.min(size - 1, cz + rad); j++) {
        for (let i = Math.max(0, Math.floor(cx - rad)); i <= Math.min(size - 1, cx + rad); i++) {
          if ((i - cx) ** 2 + (j - cz) ** 2 < rad * rad * 0.8) h[j * size + i] = Math.max(h[j * size + i], top);
        }
      }
    }
    heights.clear();
    heights.set(key, h);
  }
  let f = far.get(seed);
  if (!f) {
    f = new Float32Array(FAR * FAR);
    for (let j = 0; j < FAR; j++) for (let i = 0; i < FAR; i++) f[j * FAR + i] = t.raw((i / (FAR - 1) - 0.5) * FAR_SIZE, (j / (FAR - 1) - 0.5) * FAR_SIZE);
    far.clear();
    far.set(seed, f);
  }

  const flat = Math.hypot(sun[0], sun[2]);
  const dx = sun[0] / flat, dz = sun[2] / flat, rise = sun[1] / flat;
  const px = size / WORLD;
  const steps: number[] = [];
  for (let d = 2.2, g = 1.7; d < 2300; d += g, g *= 1.105) steps.push(d);
  const data = new Uint8Array(size * size * 2);
  // Soft local average, for skylight in hollows.
  const small = 128, avg = new Float32Array(small * small);
  for (let j = 0; j < small; j++) for (let i = 0; i < small; i++) {
    let s = 0, n = 0;
    for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) {
      const x = ((i + 0.5 + a) / small) * WORLD - HALF, z = ((j + 0.5 + b) / small) * WORLD - HALF;
      s += t.at(x, z);
      n++;
    }
    avg[j * small + i] = s / n;
  }
  const reach = 420;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const k = j * size + i, h0 = h[k] + 0.5;
    let lit = 1;
    for (let s = 0; s < steps.length; s++) {
      const d = steps[s];
      const y = h0 + rise * d;
      if (y - h0 > reach) break;
      const x = i + dx * d * px, z = j + dz * d * px;
      let g: number;
      if (x >= 0 && z >= 0 && x < size && z < size) g = h[(z | 0) * size + (x | 0)];
      else {
        const wx = (x / size - 0.5) * WORLD, wz = (z / size - 0.5) * WORLD;
        const fi = Math.round((wx / FAR_SIZE + 0.5) * (FAR - 1)), fj = Math.round((wz / FAR_SIZE + 0.5) * (FAR - 1));
        if (fi < 0 || fj < 0 || fi >= FAR || fj >= FAR) break;
        g = f[fj * FAR + fi];
      }
      const gap = (y - g) / (d * 0.035 + 0.6) + 0.5;
      if (gap < lit) {
        lit = gap;
        if (lit <= 0) {
          lit = 0;
          break;
        }
      }
    }
    const a = avg[((j / size) * small | 0) * small + ((i / size) * small | 0)];
    const ao = Math.min(1, Math.max(0.42, 0.9 - (a - h[k]) * 0.026));
    data[k * 2] = lit * 255;
    data[k * 2 + 1] = ao * 255;
  }
  const reply: BakeReply = { id, size, data };
  (self as unknown as Worker).postMessage(reply, [data.buffer]);
};

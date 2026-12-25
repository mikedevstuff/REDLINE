import * as THREE from 'three';
import { Design, displacement } from '../sim/vehicle';
import { Side } from '../sim/types';
import { Builder, RGB } from './build';

export interface Livery { hull: RGB; dark: RGB; stripe: RGB }
export const LIVERY: [Livery, Livery] = [
  { hull: [0.60, 0.575, 0.52], dark: [0.115, 0.12, 0.13], stripe: [0.10, 0.27, 0.40] },
  { hull: [0.085, 0.088, 0.095], dark: [0.045, 0.045, 0.05], stripe: [0.62, 0.115, 0.035] },
];
const STEEL: RGB = [0.30, 0.30, 0.31], COPPER: RGB = [0.45, 0.19, 0.08], WHITE: RGB = [0.72, 0.72, 0.70];
const GOLD: RGB = [0.62, 0.38, 0.09], RUBBER: RGB = [0.05, 0.048, 0.047], GLASS: RGB = [0.03, 0.06, 0.08];

export type PartName = 'chassis' | 'power' | 'tanks' | 'gearbox' | 'armor' | 'radiator' | 'turret' | 'wheels';
export interface RoverPart {
  name: PartName;
  geo: THREE.BufferGeometry;
  /** Where the part slides to in the exploded view. */
  explode: [number, number, number];
}
export interface RoverModel {
  parts: RoverPart[];
  wheel: THREE.BufferGeometry;
  /** Wheel centers, +z is the right-hand side. */
  hubs: [number, number, number][];
  turretAt: [number, number, number];
  /** Barrel tip in turret space. */
  muzzle: [number, number, number];
}

const cache = new Map<string, RoverModel>();

/** Builds a rover from its design. +x is forward. Sizes are real metres. */
export function roverModel(d: Design, side: Side): RoverModel {
  const key = side + JSON.stringify({ ...d, name: '' });
  const hit = cache.get(key);
  if (hit) return hit;
  const L = LIVERY[side];
  const r = d.tireR, w = d.tireW;
  const deck = r + 0.42;
  const track = 1.02 + w / 2;
  const parts: RoverPart[] = [];
  const mk = (name: PartName, explode: [number, number, number], fn: (b: Builder) => void) => {
    const b = new Builder();
    fn(b);
    parts.push({ name, geo: b.geometry(), explode });
  };

  mk('chassis', [0, 0, 0], (b) => {
    b.box(3.5, 0.24, 1.1, L.dark, 0, deck - 0.05, 0);
    for (const s of [1, -1]) {
      b.box(3.3, 0.14, 0.16, STEEL, 0, deck - 0.12, s * 0.56);
      // Rocker-bogie arms.
      b.strut([1.42, r, s * (track - w / 2 - 0.08)], [0.35, deck + 0.02, s * 0.66], 0.07, STEEL);
      b.strut([0.35, deck + 0.02, s * 0.66], [-0.72, r + 0.24, s * (track - w / 2 - 0.1)], 0.075, STEEL);
      b.strut([-0.72, r + 0.24, s * (track - w / 2 - 0.1)], [0, r, s * (track - w / 2 - 0.08)], 0.06, STEEL);
      b.strut([-0.72, r + 0.24, s * (track - w / 2 - 0.1)], [-1.42, r, s * (track - w / 2 - 0.08)], 0.06, STEEL);
      b.tube(0.12, 0.12, 0.2, L.dark, 0.35, deck + 0.02, s * 0.68, 'z', 10);
      for (const x of [1.42, 0, -1.42]) b.tube(0.13, 0.13, 0.22, L.dark, x, r, s * (track - w / 2 - 0.02), 'z', 10);
    }
    b.box(0.1, 0.09, 0.2, [1, 0.93, 0.78], 1.79, deck + 0.02, 0.38, 0, 0, 0, 0.8);
    b.box(0.1, 0.09, 0.2, [1, 0.93, 0.78], 1.79, deck + 0.02, -0.38, 0, 0, 0, 0.8);
    b.box(0.05, 0.05, 0.14, L.stripe, -1.78, deck + 0.02, 0.4, 0, 0, 0, 0.7);
    b.box(0.05, 0.05, 0.14, L.stripe, -1.78, deck + 0.02, -0.4, 0, 0, 0, 0.7);
  });

  if (d.drive === 'methane') {
    const B = d.bore / 1000, S = d.stroke / 1000;
    const pitch = B * 1.28, len = pitch * d.cylinders + 0.12;
    mk('power', [0, 1.15, 0], (b) => {
      b.push(-0.62, deck + 0.12, 0);
      b.box(len, 0.2, 0.34, STEEL, 0, 0.1, 0);
      b.box(len * 0.94, 0.11 + S * 1.5, 0.1 + B * 1.5, [0.24, 0.235, 0.23], 0, 0.22 + S * 0.75, 0);
      b.box(len * 0.92, 0.1, 0.12 + B * 1.5, L.stripe, 0, 0.32 + S * 1.5, 0);
      for (let i = 0; i < d.cylinders; i++) {
        const x = (i - (d.cylinders - 1) / 2) * pitch;
        b.tube(B * 0.24, B * 0.24, 0.12, WHITE, x, 0.4 + S * 1.5, 0, 'y', 8);
        b.strut([x, 0.24 + S * 1.5, 0.05 + B * 0.7], [x - 0.08, 0.2, 0.32 + B], 0.026, COPPER, 7);
      }
      b.tube(0.04, 0.04, len, COPPER, -0.05, 0.2, 0.32 + B, 'x', 9);
      b.strut([-len / 2, 0.2, 0.32 + B], [-len / 2 - 0.42, 0.44, 0.3 + B], 0.045, COPPER, 9);
      b.tube(0.17, 0.17, 0.07, STEEL, len / 2 + 0.04, 0.13, 0, 'x', 18);
      b.pop();
    });
    const vol = Math.cbrt(d.fuel / 34);
    mk('tanks', [-1.35, 0.55, 0], (b) => {
      for (const s of [1, -1]) {
        b.capsule(0.19 * vol, 0.62 * vol, WHITE, -1.3, deck + 0.34, s * 0.3, 'x', 14);
        b.tube(0.2 * vol, 0.2 * vol, 0.05, L.stripe, -1.16, deck + 0.34, s * 0.3, 'x', 14);
      }
      b.capsule(0.15 * vol, 0.55 * vol, GOLD, -1.3, deck + 0.34 + 0.27 * vol, 0, 'x', 14);
    });
  } else {
    const h = 0.12 + d.batteryKwh * 0.0042, m = Math.cbrt(d.motorKw / 90);
    mk('power', [0, 1.15, 0], (b) => {
      b.push(-0.55, deck + 0.24, 0);
      b.tube(0.2 * m, 0.2 * m, 0.5 * m, [0.33, 0.33, 0.35], 0, 0.06, 0, 'x', 20);
      for (let i = -3; i <= 3; i++) b.tube(0.215 * m, 0.215 * m, 0.018, STEEL, i * 0.062 * m, 0.06, 0, 'x', 20);
      b.box(0.34, 0.15, 0.4, L.dark, 0.1, 0.32 * m + 0.02, 0);
      for (const z of [-0.09, 0, 0.09]) b.strut([-0.08, 0.3 * m, z], [-0.55, 0.12, z], 0.022, [0.75, 0.28, 0.03], 7);
      b.pop();
    });
    mk('tanks', [-1.35, 0.55, 0], (b) => {
      b.box(1.0, h, 0.98, [0.16, 0.165, 0.17], -1.24, deck + 0.1 + h / 2, 0);
      const cells = Math.max(2, Math.round(d.batteryKwh / 14));
      for (let i = 0; i < cells; i++) b.box((0.9 / cells) * 0.8, 0.04, 0.9, L.stripe, -1.24 + (i - (cells - 1) / 2) * (0.9 / cells), deck + 0.12 + h, 0);
    });
  }

  mk('gearbox', [0.5, -0.75, 0], (b) => {
    const len = 0.22 + d.gears.length * 0.085;
    b.push(0.12, deck + 0.18, 0);
    b.box(len, 0.27, 0.34, [0.27, 0.27, 0.28], len / 2 - 0.05, 0, 0);
    for (let i = 0; i < d.gears.length; i++) b.box(0.028, 0.33, 0.4, STEEL, i * 0.085 + 0.08, 0, 0);
    b.tube(0.05, 0.05, 0.95, STEEL, len + 0.35, -0.07, 0, 'x', 9);
    b.box(0.26, 0.24, 0.3 + d.final * 0.012, L.dark, len + 0.82, -0.08, 0);
    b.pop();
  });

  mk('armor', [1.05, 0.95, 0], (b) => {
    const f = 0.05 + d.armorFront * 0.0021, s = 0.035 + d.armorSide * 0.0024;
    b.box(1.35, f, 1.42, L.hull, 1.18, deck + 0.44, 0, 0, 0, -0.32);
    b.box(f, 0.42, 1.42, L.hull, 1.84, deck + 0.08, 0, 0, 0, 0.22);
    b.box(0.5, f * 0.8, 1.38, L.hull, 0.35, deck + 0.66, 0);
    b.box(0.62, 0.02, 0.2, L.stripe, 1.2, deck + 0.45 + f * 0.55, 0.42, 0, 0, -0.32);
    for (const z of [1, -1]) {
      b.box(2.7, 0.42, s, L.hull, -0.1, deck + 0.34, z * 0.77, z * 0.16);
      b.box(1.0, 0.09, s * 1.15, L.stripe, -0.7, deck + 0.43, z * 0.768, z * 0.16);
      // Mudguards.
      for (const x of [1.42, 0, -1.42]) b.box(r * 1.5, 0.03, w * 1.1, L.dark, x, r * 2 + 0.09, z * track);
    }
    b.box(0.09, 0.12, 0.8, GLASS, 0.62, deck + 0.72, 0, 0, 0, 0.35);
  });

  mk('radiator', [-0.35, 0, 1.6], (b) => {
    // The panel area on screen is the panel area in the formula, folded in two wings.
    const each = Math.max(0.3, d.radiator / 2 / 1.6), wide = Math.min(1.85, 0.75 + each * 0.35), tall = each / wide;
    for (const s of [1, -1]) {
      b.push(-0.75, deck + 0.78, s * 0.78, s * 0.95, 0, 0);
      b.box(wide, 0.045, tall, L.dark, 0, 0, (s * tall) / 2);
      const bars = Math.max(3, Math.round(wide / 0.16));
      for (let i = 0; i < bars; i++) b.box(0.035, 0.03, tall * 0.94, [0.42, 0.42, 0.42], -wide / 2 + ((i + 0.5) * wide) / bars, 0.03, (s * tall) / 2, 0, 0, 0, 2);
      b.pop();
      b.strut([-0.75, deck + 0.4, s * 0.55], [-0.75, deck + 0.79, s * 0.8], 0.035, COPPER);
    }
  });

  const turretAt: [number, number, number] = [0.28, deck + 0.72, 0];
  let muzzle: [number, number, number] = [1.6, 0.22, 0];
  mk('turret', [0, 1.9, 0], (b) => {
    b.tube(0.42, 0.38, 0.1, L.dark, 0, 0.03, 0, 'y', 20);
    const f = 0.06 + d.armorFront * 0.0016;
    if (d.weapon === 'cannon') {
      b.box(0.86, 0.34, 0.76, L.hull, 0, 0.26, 0, 0, 0, 0, 0, 0.09);
      b.box(f, 0.3, 0.66, L.hull, 0.45, 0.26, 0, 0, 0, 0.2);
      b.tube(0.055, 0.042, 1.35, L.dark, 1.08, 0.27, 0, 'x', 10);
      b.tube(0.07, 0.07, 0.17, STEEL, 1.76, 0.27, 0, 'x', 10);
      b.box(0.3, 0.24, 0.16, L.dark, -0.05, 0.27, 0.46);
      muzzle = [1.85, 0.27, 0];
    } else if (d.weapon === 'rail') {
      b.box(1.0, 0.32, 0.7, L.hull, -0.1, 0.25, 0, 0, 0, 0, 0, 0.09);
      for (const s of [1, -1]) b.box(2.3, 0.15, 0.055, STEEL, 1.15, 0.3, s * 0.075);
      for (let i = 0; i < 6; i++) b.box(0.07, 0.24, 0.25, L.dark, 0.4 + i * 0.33, 0.3, 0);
      b.box(0.5, 0.24, 0.52, COPPER, -0.55, 0.28, 0);
      muzzle = [2.32, 0.3, 0];
    } else if (d.weapon === 'missile') {
      b.box(0.5, 0.3, 0.5, L.hull, 0, 0.24, 0);
      for (const s of [1, -1]) {
        b.push(0.05, 0.42, s * 0.46, 0, 0, 0.16);
        b.box(0.95, 0.38, 0.34, L.hull, 0, 0, 0);
        for (const [y, z] of [[0.09, 0.08], [0.09, -0.08], [-0.09, 0]]) b.tube(0.068, 0.068, 0.03, [0.02, 0.02, 0.02], 0.48, y, z, 'x', 10);
        b.box(0.5, 0.03, 0.345, L.stripe, -0.15, 0.185, 0);
        b.pop();
      }
      muzzle = [0.6, 0.5, 0];
    } else {
      b.box(0.8, 0.22, 0.8, L.hull, 0, 0.2, 0);
      b.push(0, 0.3, 0, 0, 0, 0.95);
      b.tube(0.14, 0.125, 1.35, L.dark, 0.6, 0, 0, 'x', 14);
      b.tube(0.16, 0.16, 0.1, STEEL, 1.22, 0, 0, 'x', 14);
      b.pop();
      for (const s of [1, -1]) b.strut([-0.25, 0.25, s * 0.25], [0.35, 0.85, s * 0.1], 0.035, STEEL);
      muzzle = [0.75, 1.35, 0];
    }
    // Sensor mast.
    b.strut([-0.3, 0.3, -0.3], [-0.3, 1.0, -0.3], 0.03, STEEL);
    b.box(0.2, 0.15, 0.3, L.hull, -0.28, 1.05, -0.3);
    b.box(0.03, 0.08, 0.09, GLASS, -0.17, 1.06, -0.23, 0, 0, 0, 0.12);
    b.strut([-0.4, 0.35, 0.3], [-0.55, 1.35, 0.36], 0.012, STEEL, 4);
  });

  const wb = new Builder();
  wheelShape(wb, d);
  const hubs: [number, number, number][] = [];
  for (const s of [1, -1]) for (const x of [1.42, 0, -1.42]) hubs.push([x, r, s * track]);
  const model: RoverModel = { parts, wheel: wb.geometry(), hubs, turretAt, muzzle };
  if (cache.size > 60) cache.clear();
  cache.set(key, model);
  return model;
}

function wheelShape(b: Builder, d: Design) {
  const r = d.tireR, w = d.tireW;
  const n = 18;
  if (d.tread === 'mesh') {
    b.tube(r * 0.94, r * 0.94, w * 0.9, [0.33, 0.32, 0.31], 0, 0, 0, 'z', n);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      b.box(0.03, 0.03, w * 1.02, [0.5, 0.49, 0.47], Math.cos(a) * r * 0.965, Math.sin(a) * r * 0.965, 0, 0.35, 0, a);
    }
  } else {
    b.tube(r * 0.92, r * 0.92, w, RUBBER, 0, 0, 0, 'z', n);
    const count = d.tread === 'cleat' ? 16 : 11, tall = d.tread === 'cleat' ? 0.05 : 0.11;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const rr = r - tall / 2;
      b.box(tall, d.tread === 'cleat' ? 0.07 : 0.03, w * 1.02, d.tread === 'cleat' ? [0.09, 0.088, 0.085] : [0.36, 0.35, 0.34], Math.cos(a) * rr, Math.sin(a) * rr, 0, 0, 0, a, 0, 0.008);
    }
  }
  b.tube(r * 0.55, r * 0.5, w * 1.04, [0.2, 0.2, 0.205], 0, 0, 0, 'z', 12);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    b.box(r * 0.5, 0.05, w * 1.08, [0.42, 0.41, 0.4], Math.cos(a) * r * 0.26, Math.sin(a) * r * 0.26, 0, 0, 0, a);
  }
}

export { displacement };

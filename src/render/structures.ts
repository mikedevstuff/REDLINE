import * as THREE from 'three';
import { Rng } from '../sim/rng';
import { Site } from '../sim/map';
import { Terrain } from '../sim/terrain';
import { Builder, RGB } from './build';

const HULL: RGB = [0.52, 0.49, 0.44], DARK: RGB = [0.09, 0.09, 0.1], STEEL: RGB = [0.27, 0.27, 0.28], PANEL: RGB = [0.028, 0.04, 0.085];
const RUST: RGB = [0.30, 0.12, 0.05], WARM: RGB = [1, 0.74, 0.42], ICE: RGB = [0.62, 0.68, 0.72];

/** The fixed works at a site, in world coordinates, as one mesh. Lit parts carry glow. */
export function structureFor(s: Site, t: Terrain): THREE.BufferGeometry {
  const b = new Builder();
  const rng = new Rng('build:' + s.id);
  const y = (dx: number, dz: number) => t.at(s.x + dx, s.z + dz);
  const at = (dx: number, dz: number, ry = 0) => b.push(s.x + dx, y(dx, dz), s.z + dz, 0, ry, 0);

  if (s.kind === 'ice') {
    at(0, 0, rng.range(0, 6));
    for (const [x, z] of [[4, 4], [-4, 4], [4, -4], [-4, -4]]) {
      b.strut([x, 0, z], [x * 0.25, 19, z * 0.25], 0.28, STEEL);
      b.strut([x, 0, z], [-x * 0.62, 7.4, z * 0.62], 0.13, STEEL);
      b.strut([x * 0.62, 7.4, z * 0.62], [-x * 0.35, 14, z * 0.35], 0.12, STEEL);
    }
    b.box(3, 1.4, 3, RUST, 0, 19.4, 0);
    b.tube(0.35, 0.35, 19, DARK, 0, 9.5, 0, 'y', 10);
    b.box(6.5, 2.6, 5, HULL, 8.5, 1.3, 0);
    b.box(1.8, 0.9, 0.1, WARM, 8.5, 1.5, 2.52, 0, 0, 0, 1);
    b.pop();
    for (const k of [0, 1, 2]) {
      at(-13 + k * 1.2, -9 + k * 7.2);
      b.capsule(2.1, 5, k === 1 ? ICE : HULL, 0, 2.4, 0, 'x', 16);
      b.box(5.4, 0.6, 3, DARK, 0, 0.3, 0);
      b.pop();
    }
    // A cone of dirty ice spoil.
    at(9, 14);
    b.add(new THREE.ConeGeometry(6, 3.6, 11), ICE, 0, 1.4, 0);
    b.pop();
  } else if (s.kind === 'solar') {
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
      if (r === 0 && c === 0) continue;
      const dx = c * 13, dz = r * 10.5;
      if (Math.hypot(dx, dz) > 33) continue;
      at(dx, dz, 0.5);
      b.strut([0, 0, 0], [0, 2.4, 0], 0.2, STEEL);
      b.box(9.6, 0.14, 5, PANEL, 0, 3, 0, 0.42);
      b.box(9.9, 0.08, 0.12, STEEL, 0, 3.06, 0, 0.42);
      for (const e of [-1, 1]) b.box(9.9, 0.2, 0.12, [0.45, 0.44, 0.42], 0, 3 - e * 1.02, e * 2.28, 0.42);
      b.pop();
    }
    at(0, 0);
    b.box(5, 3, 4, HULL, 0, 1.5, 0);
    b.box(1.6, 0.8, 0.1, WARM, 0, 1.8, 2.02, 0, 0, 0, 1);
    b.pop();
  } else if (s.kind === 'ridge') {
    at(0, 0, 0.7);
    for (const a of [0, 2.09, 4.19]) b.strut([Math.cos(a) * 3.6, 0, Math.sin(a) * 3.6], [Math.cos(a) * 0.5, 17, Math.sin(a) * 0.5], 0.2, STEEL);
    for (const h of [5, 10, 14]) for (const a of [0, 2.09, 4.19]) {
      const k = 1 - h / 19.8;
      b.strut([Math.cos(a) * 3.6 * k, h, Math.sin(a) * 3.6 * k], [Math.cos(a + 2.09) * 3.6 * k, h, Math.sin(a + 2.09) * 3.6 * k], 0.09, STEEL);
    }
    b.box(5.6, 1.9, 0.5, HULL, 0, 18.6, 0.3);
    for (let i = -2; i <= 2; i++) b.box(0.8, 1.5, 0.1, DARK, i * 1.05, 18.6, 0.6);
    b.box(4.4, 2.3, 3.4, HULL, 6, 1.15, 0);
    b.box(1.4, 0.7, 0.1, WARM, 6, 1.4, 1.72, 0, 0, 0, 1);
    b.pop();
  } else if (s.kind === 'relay') {
    at(0, 0, 0.5);
    // A forty-metre dish left by an older mission, tipped toward Earth.
    b.tube(3.4, 2.2, 13, HULL, 0, 6.5, 0, 'y', 18);
    b.box(6, 3, 4, STEEL, 0, 13.6, 0);
    b.push(0, 15.5, 0, 0, 0, -0.72);
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 9; i++) pts.push(new THREE.Vector2(0.01 + i * 1.62, (i * 1.62) ** 2 * 0.031));
    b.add(new THREE.LatheGeometry(pts, 40), [0.56, 0.54, 0.49], 0, 2, 0);
    const back = pts.map((p) => new THREE.Vector2(p.x, p.y - 0.35)).reverse();
    b.add(new THREE.LatheGeometry(back, 40), [0.26, 0.25, 0.24], 0, 2, 0);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.571;
      b.strut([Math.cos(a) * 12, 6.6, Math.sin(a) * 12], [0, 15, 0], 0.16, STEEL);
    }
    b.tube(0.9, 0.6, 1.8, DARK, 0, 14.6, 0, 'y', 12);
    b.pop();
    b.box(9, 3.2, 6, HULL, -13, 1.6, 5);
    b.box(3, 0.9, 0.1, WARM, -13, 1.9, 8.03, 0, 0, 0, 1);
    b.pop();
    for (const [x, z, h] of [[20, -16, 24], [-20, -18, 16]]) {
      at(x, z);
      b.tube(0.35, 0.16, h, STEEL, 0, h / 2, 0, 'y', 8);
      for (let k = 1; k < 4; k++) b.box(3.2 - k * 0.5, 0.14, 0.14, STEEL, 0, h * (0.5 + k * 0.14), 0, 0, k);
      b.pop();
    }
  } else base(b, s, y, at);
  return b.geometry();
}

/** Where a base's rocket stands, relative to the site. */
export const padOffset = (s: Site): [number, number] => (s.x < 0 ? [-44, 30] : [44, -30]);

function base(b: Builder, s: Site, y: (x: number, z: number) => number, at: (x: number, z: number, r?: number) => Builder) {
  const f = s.x < 0 ? 1 : -1;
  // Habitat: three buried cylinders and a dome.
  for (let k = 0; k < 3; k++) {
    at(-22 * f, (-24 + k * 15) * f, 0.12 * k);
    b.capsule(4.6, 15, HULL, 0, 3.1, 0, 'x', 20);
    for (const x of [-5, 0, 5]) b.tube(4.72, 4.72, 0.5, STEEL, x, 3.1, 0, 'x', 20);
    for (const x of [-7.4, -2.5, 2.5, 7.4]) b.box(1.5, 0.8, 0.2, WARM, x, 4.4, 4.44 * f, -0.3 * f, 0, 0, 1);
    b.pop();
  }
  at(-4 * f, -30 * f);
  b.add(new THREE.SphereGeometry(8.5, 28, 10, 0, 6.2832, 0, 1.45), [0.44, 0.42, 0.39], 0, 0, 0);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283;
    b.box(1.6, 1, 0.2, WARM, Math.cos(a) * 7.9, 2.9, Math.sin(a) * 7.9, 0, Math.PI / 2 - a, 0, 1);
  }
  b.pop();
  // Reactor with its radiator fan, well away from people.
  at(-54 * f, -6 * f);
  b.tube(2.2, 1.6, 5, STEEL, 0, 2.5, 0, 'y', 16);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    b.box(6.6, 3.6, 0.14, [0.6, 0.59, 0.56], Math.cos(a) * 5.4, 4.2, Math.sin(a) * 5.4, 0, -a, 0);
  }
  b.pop();
  // Chemistry plant: electrolysis stack, Sabatier column, spheres for the products.
  at(16 * f, 34 * f, 0.3);
  b.tube(1.5, 1.5, 14, HULL, 0, 7, 0, 'y', 16);
  for (const h of [3, 6, 9, 12]) b.tube(1.75, 1.75, 0.4, STEEL, 0, h, 0, 'y', 16);
  b.tube(1.0, 1.0, 10, [0.42, 0.18, 0.08], 4.2, 5, 0, 'y', 14);
  b.strut([0, 13, 0], [4.2, 10.3, 0], 0.22, STEEL);
  b.strut([4.2, 1, 0], [10, 2.4, 0], 0.22, STEEL);
  for (const [x, z, c] of [[11, 0, [0.62, 0.62, 0.6]], [18, 1, [0.62, 0.62, 0.6]], [14, 7, ICE]] as [number, number, RGB][]) {
    b.add(new THREE.SphereGeometry(3, 18, 12), c, x, 4, z);
    for (const a of [0, 2.1, 4.2]) b.strut([x + Math.cos(a) * 2.4, 0, z + Math.sin(a) * 2.4], [x + Math.cos(a) * 2.2, 3.4, z + Math.sin(a) * 2.2], 0.16, STEEL);
  }
  b.box(0.3, 0.3, 0.3, WARM, 0, 14.4, 0, 0, 0, 0, 1);
  b.pop();
  // Garage with its door lit from inside.
  at(30 * f, -22 * f, f > 0 ? 0 : Math.PI);
  b.box(18, 7, 14, HULL, 0, 3.5, 0, 0, 0, 0, 0, 1.2);
  b.box(0.2, 4.6, 8.4, WARM, 9.05, 2.5, 0, 0, 0, 0, 0.75);
  for (let i = -3; i <= 3; i++) b.box(0.3, 4.8, 0.18, DARK, 9.1, 2.5, i * 1.3);
  b.box(15, 0.5, 11, STEEL, 0, 7.1, 0);
  b.pop();
  for (let k = 0; k < 6; k++) {
    at((-8 + k * 9) * f, 54 * f, 0.4);
    b.strut([0, 0, 0], [0, 2, 0], 0.18, STEEL);
    b.box(7, 0.12, 4.2, PANEL, 0, 2.6, 0, 0.42);
    b.pop();
  }
  const [px, pz] = padOffset(s);
  at(px, pz);
  b.tube(10, 9, 1, STEEL, 0, 0.3, 0, 'y', 24);
  for (const [x, z] of [[-6, -2], [-6, 2], [-9, -2], [-9, 2]]) b.strut([x, 0, z], [x, 24, z], 0.2, RUST);
  for (let h = 3; h < 24; h += 3.5) {
    b.strut([-6, h, -2], [-9, h + 3.5, 2], 0.09, RUST, 4);
    b.strut([-9, h, -2], [-6, h + 3.5, 2], 0.09, RUST, 4);
  }
  b.box(5, 0.5, 2.4, RUST, -4.4, 18, 0);
  b.pop();
  void y;
}

/** The methane rocket each side can fuel and launch. */
export function rocketGeometry(): THREE.BufferGeometry {
  const b = new Builder();
  const W: RGB = [0.66, 0.65, 0.62];
  b.tube(2, 2, 15, W, 0, 9.5, 0, 'y', 24);
  b.tube(2.03, 2.03, 1.2, DARK, 0, 9, 0, 'y', 24);
  // Ogive nose.
  const nose = Array.from({ length: 11 }, (_, i) => new THREE.Vector2(2 * Math.sqrt(Math.max(0, 1 - (i / 10) ** 1.9)) + (i === 10 ? 0.02 : 0), (i / 10) * 6.2));
  b.add(new THREE.LatheGeometry(nose, 24), W, 0, 17, 0);
  b.tube(2.03, 2.03, 0.18, STEEL, 0, 17, 0, 'y', 24);
  b.tube(2.03, 2.03, 0.18, STEEL, 0, 13.6, 0, 'y', 24);
  b.tube(2.03, 2.03, 0.18, STEEL, 0, 5.4, 0, 'y', 24);
  // Heat-shield tiles down one side, a raceway down the other, and small flaps.
  b.add(new THREE.CylinderGeometry(2.05, 2.05, 12.4, 14, 1, true, 0.4, Math.PI), [0.13, 0.13, 0.14], 0, 11, 0);
  b.box(0.5, 11, 0.34, STEEL, -2.05, 10.6, 0.2);
  for (const s of [1, -1]) b.box(1.5, 2.6, 0.22, DARK, 0, 17.6, s * 2.15);
  b.tube(1.2, 0.7, 1.7, DARK, 0, 1.2, 0, 'y', 16);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571 + 0.785;
    b.strut([Math.cos(a) * 1.8, 4, Math.sin(a) * 1.8], [Math.cos(a) * 3.8, 0, Math.sin(a) * 3.8], 0.22, STEEL);
  }
  return b.geometry();
}

/** A slim mast whose light shows who holds a site. */
export function beaconGeometry(): THREE.BufferGeometry {
  const b = new Builder();
  b.tube(0.3, 0.16, 26, STEEL, 0, 13, 0, 'y', 7);
  b.tube(0.75, 0.75, 1.8, [1, 1, 1], 0, 26.4, 0, 'y', 10, 1);
  return b.geometry();
}

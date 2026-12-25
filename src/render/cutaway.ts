/**
 * Working cutaways: the engine, the motor and the gearbox at their true proportions, slowed down.
 * Everything is in real metres around the shaft, which runs along x. The cut faces +z.
 */
import * as THREE from 'three';
import { Design } from '../sim/vehicle';
import { Builder, RGB } from './build';
import { litMaterial } from './battlefield';

export interface Callout { text: string; at: THREE.Vector3 }
export interface Cutaway {
  group: THREE.Group;
  /** Half-width of the thing, metres, for framing. */
  size: number;
  /** Middle of the thing, metres. */
  mid: THREE.Vector3;
  callouts: Callout[];
  /** Turn the shaft to an angle, radians. */
  turn: (angle: number) => void;
  dispose: () => void;
}

const STEEL: RGB = [0.46, 0.46, 0.47], DARK: RGB = [0.13, 0.13, 0.135], CAST: RGB = [0.27, 0.262, 0.25], CUT: RGB = [0.5, 0.13, 0.05];
const COPPER: RGB = [0.62, 0.25, 0.09], ALLOY: RGB = [0.62, 0.61, 0.58], GOLD: RGB = [0.6, 0.38, 0.1];
/** Which 180, 144, 120... degree slot each cylinder fires in. */
const FIRING: Record<number, number[]> = { 1: [0], 2: [0, 1], 3: [0, 2, 1], 4: [0, 3, 1, 2], 5: [0, 1, 4, 2, 3], 6: [0, 4, 2, 5, 1, 3] };
const TAU = Math.PI * 2;

const bin = () => {
  const mats: THREE.Material[] = [], geos: THREE.BufferGeometry[] = [];
  const lit = (side: THREE.Side = THREE.FrontSide, metal = 0.35) => {
    const m = litMaterial({ uHeat: { value: 0 }, uLamp: { value: 2 } }, { side, metalness: metal, roughness: 0.5 });
    mats.push(m);
    return m;
  };
  const mesh = (fn: (b: Builder) => void, mat: THREE.Material) => {
    const b = new Builder();
    fn(b);
    const g = b.geometry();
    geos.push(g);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  return { lit, mesh, mats, geos, dispose: () => [...mats, ...geos].forEach((x) => x.dispose()) };
};
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function engineCutaway(d: Design): Cutaway {
  const { lit, mesh, mats, dispose } = bin();
  const B = d.bore / 1000, S = d.stroke / 1000, N = d.cylinders, a = S / 2, rod = S * 1.72;
  const pitch = B * 1.28, crown = B * 0.42, gap = S / (d.compression - 1);
  const tdc = a + rod + crown, head = tdc + gap, len = pitch * N;
  const X = (i: number) => (i - (N - 1) / 2) * pitch;
  const slot = FIRING[N] ?? FIRING[4];
  const phase = (i: number) => (-slot[i] * 2 * TAU) / N;
  const group = new THREE.Group();
  const solid = lit(), both = lit(THREE.DoubleSide);

  group.add(mesh((b) => {
    const low = tdc - S - crown - B * 0.12, wall = B * 0.1;
    // Half of each liner, the block behind it, and the cut edges in primer red.
    for (let i = 0; i < N; i++) {
      b.add(new THREE.CylinderGeometry(B / 2, B / 2, head - low, 26, 1, true, Math.PI / 2, Math.PI), ALLOY, X(i), (head + low) / 2, 0);
      for (const s of [1, -1]) b.box(wall, head - low, 0.004, CUT, X(i) + s * (B / 2 + wall / 2), (head + low) / 2, 0.001);
    }
    b.box(len + B * 0.3, head - low, B * 0.22, CAST, 0, (head + low) / 2, -B * 0.66);
    for (const s of [1, -1]) b.box(B * 0.1, head - low, B * 0.62, CAST, s * (len / 2 + B * 0.1), (head + low) / 2, -B * 0.34);
    // Crankcase, half cut away.
    b.add(new THREE.CylinderGeometry(a * 1.75 + B * 0.1, a * 1.75 + B * 0.1, len + B * 0.3, 22, 1, true, Math.PI, Math.PI), CAST, 0, 0, 0, 0, 0, -Math.PI / 2);
    for (let i = 0; i <= N; i++) b.box(B * 0.1, low + a * 0.9, B * 0.5, CAST, (i - N / 2) * pitch, (low - a * 0.9) / 2 + a * 0.45, -B * 0.42);
    // Head, plugs and cam cover.
    b.box(len + B * 0.3, B * 0.34, B * 0.62, CAST, 0, head + B * 0.18, -B * 0.42);
    b.box(len + B * 0.3, B * 0.34, 0.004, CUT, 0, head + B * 0.18, -B * 0.108);
    for (let i = 0; i < N; i++) {
      b.tube(B * 0.05, B * 0.05, B * 0.62, [0.75, 0.75, 0.72], X(i), head + B * 0.28, -B * 0.06, 'y', 10);
      b.tube(B * 0.018, B * 0.018, B * 0.06, STEEL, X(i), head - B * 0.02, -B * 0.06, 'y', 6);
    }
    b.tube(B * 0.1, B * 0.1, len + B * 0.2, DARK, 0, head + B * 0.78, -B * 0.24, 'x', 14);
    b.tube(a * 1.75, a * 1.75, B * 0.16, STEEL, len / 2 + B * 0.34, 0, 0, 'x', 36);
  }, both));

  const crank = mesh((b) => {
    for (let i = 0; i <= N; i++) b.tube(B * 0.24, B * 0.24, pitch * 0.34, STEEL, (i - N / 2) * pitch, 0, 0, 'x', 18);
    for (let i = 0; i < N; i++) {
      const p = phase(i);
      b.push(X(i), 0, 0, p, 0, 0);
      b.tube(B * 0.2, B * 0.2, pitch * 0.4, ALLOY, 0, a, 0, 'x', 18);
      for (const s of [1, -1]) {
        b.box(pitch * 0.13, a + B * 0.5, B * 0.42, STEEL, s * pitch * 0.265, a / 2, 0);
        b.tube(a * 0.95, a * 0.95, pitch * 0.13, STEEL, s * pitch * 0.265, -a * 0.42, 0, 'x', 20);
      }
      b.pop();
    }
  }, solid);
  group.add(crank);

  const pistonMat = lit(THREE.FrontSide, 0.45);
  const piston = mesh((b) => {
    b.tube(B * 0.488, B * 0.488, crown + B * 0.2, ALLOY, 0, crown / 2 - B * 0.1, 0, 'y', 30);
    for (const k of [0.12, 0.2, 0.3]) b.tube(B * 0.494, B * 0.494, B * 0.028, DARK, 0, crown - B * k, 0, 'y', 30);
    b.tube(B * 0.1, B * 0.1, B * 0.9, STEEL, 0, 0, 0, 'z', 14);
  }, pistonMat).geometry;
  const rodGeo = mesh((b) => {
    b.box(B * 0.12, rod - B * 0.44, B * 0.24, STEEL, 0, rod / 2, 0);
    b.tube(B * 0.3, B * 0.3, B * 0.24, STEEL, 0, 0, 0, 'x', 20);
    b.tube(B * 0.18, B * 0.18, B * 0.24, STEEL, 0, rod, 0, 'x', 18);
  }, solid).geometry;
  const valveGeo = mesh((b) => {
    b.tube(B * 0.16, B * 0.16, B * 0.03, STEEL, 0, 0, 0, 'y', 16);
    b.tube(B * 0.03, B * 0.03, B * 0.72, STEEL, 0, B * 0.36, 0, 'y', 8);
  }, solid).geometry;
  const gasGeo = new THREE.CylinderGeometry(B * 0.485, B * 0.485, 1, 24);
  const cyl = Array.from({ length: N }, (_, i) => {
    const p = new THREE.Mesh(piston, pistonMat), r = new THREE.Mesh(rodGeo, solid);
    const vi = new THREE.Mesh(valveGeo, solid), vo = new THREE.Mesh(valveGeo, solid);
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
    mats.push(mat);
    const gas = new THREE.Mesh(gasGeo, mat);
    for (const m of [p, r, vi, vo]) m.castShadow = true;
    group.add(p, r, vi, vo, gas);
    return { p, r, vi, vo, gas, mat };
  });

  const turn = (angle: number) => {
    crank.rotation.x = angle;
    cyl.forEach((c, i) => {
      const t = angle + phase(i), sy = Math.cos(t) * a, sz = Math.sin(t) * a;
      const pin = sy + Math.sqrt(rod * rod - sz * sz);
      c.p.position.set(X(i), pin, 0);
      c.r.position.set(X(i), sy, sz);
      c.r.rotation.x = Math.atan2(-sz, pin - sy);
      const room = Math.max(0.001, head - pin - crown);
      c.gas.position.set(X(i), head - room / 2, -0.001);
      c.gas.scale.y = room;
      // Four strokes in two turns: burn, exhaust, intake, squeeze.
      const q = (((t % (2 * TAU)) + 2 * TAU) % (2 * TAU)) / Math.PI;
      const lift = (from: number) => Math.max(0, Math.sin((q - from) * Math.PI)) * (q >= from && q < from + 1 ? 1 : 0) * B * 0.17;
      c.vo.position.set(X(i) + B * 0.25, head - B * 0.015 - lift(1), -B * 0.14);
      c.vi.position.set(X(i) - B * 0.25, head - B * 0.015 - lift(2), -B * 0.14);
      if (q < 1) {
        const k = Math.exp(-q * 2.6);
        c.mat.color.setRGB(0.5 + 9 * k, 0.16 + 3.4 * k, 0.05 + 0.7 * k);
        c.mat.opacity = 0.35 + 0.5 * k;
      } else if (q < 2) {
        c.mat.color.setRGB(0.3, 0.2, 0.15);
        c.mat.opacity = 0.32;
      } else {
        const k = q < 3 ? 0 : q - 3;
        c.mat.color.setRGB(0.12 + 0.1 * k, 0.34 + 0.3 * k, 0.6 + 0.5 * k);
        c.mat.opacity = 0.28 + 0.4 * k;
      }
    });
  };
  turn(0);
  const x0 = X(0), top = head + B * 0.9;
  return {
    group, turn, dispose: () => { dispose(); gasGeo.dispose(); }, size: Math.max(len / 2 + B * 0.5, (head + a * 2) * 0.75), mid: V(0, (top - a * 1.8) / 2, 0),
    callouts: [
      { text: `bore ${d.bore} mm`, at: V(x0, head + B * 0.62, B * 0.1) },
      { text: `stroke ${d.stroke} mm`, at: V(-len / 2 - B * 0.42, tdc - S / 2, 0) },
      { text: `gap at the top ${(gap * 1000).toFixed(1)} mm`, at: V(X(N - 1) + B * 0.62, head - gap / 2, 0) },
    ],
  };
}

export function motorCutaway(d: Design): Cutaway {
  const { lit, mesh, dispose } = bin();
  const m = Math.cbrt(d.motorKw / 90), R = 0.19 * m, L = 0.34 * m, slots = 24;
  const group = new THREE.Group(), both = lit(THREE.DoubleSide);
  group.add(mesh((b) => {
    b.add(new THREE.CylinderGeometry(R * 1.32, R * 1.32, L * 1.3, 40, 1, true, Math.PI, Math.PI), CAST, 0, 0, 0, 0, 0, -Math.PI / 2);
    for (let i = 0; i < slots / 2; i++) {
      const t = Math.PI / 2 + ((i + 0.5) / slots) * TAU;
      b.push(0, 0, 0, t - Math.PI / 2, 0, 0);
      b.box(L, R * 0.24, R * 0.09, DARK, 0, 0, -R * 1.16);
      b.pop();
      const c = ((i + 1) / slots) * TAU;
      b.push(0, 0, 0, c, 0, 0);
      b.box(L * 1.16, R * 0.17, R * 0.2, COPPER, 0, 0, -R * 1.14);
      b.pop();
    }
    for (const s of [1, -1]) b.tube(R * 0.3, R * 0.3, L * 0.12, CAST, s * L * 0.74, 0, 0, 'x', 20);
    // The inverter sits on top and grows with the power it must switch.
    b.box(L * 1.2, R * 0.5, R * 1.5, DARK, 0, R * 1.75, -R * 0.3);
    for (const k of [-1, 0, 1]) b.strut([k * L * 0.3, R * 1.5, R * 0.1], [k * L * 0.3, R * 1.1, -R * 0.5], R * 0.05, [0.8, 0.28, 0.03], 8);
  }, both));
  const rotor = mesh((b) => {
    b.tube(R * 0.17, R * 0.17, L * 2, STEEL, 0, 0, 0, 'x', 18);
    b.tube(R * 0.9, R * 0.9, L, CAST, 0, 0, 0, 'x', 40);
    for (let i = 0; i < 8; i++) {
      b.push(0, 0, 0, (i / 8) * TAU, 0, 0);
      b.box(L * 0.98, R * 0.1, R * 0.5, i % 2 ? [0.5, 0.1, 0.04] : [0.12, 0.28, 0.4], 0, R * 0.92, 0);
      b.pop();
    }
  }, lit());
  group.add(rotor);
  return {
    group, dispose, size: Math.max(L * 1.25, R * 2.2), mid: V(0, R * 0.45, 0), turn: (a) => { rotor.rotation.x = a; },
    callouts: [
      { text: `${d.motorKw} kW motor`, at: V(-L * 0.9, -R * 0.6, R * 0.6) },
      { text: 'copper windings', at: V(L * 0.85, R * 1.1, -R * 0.4) },
      { text: 'inverter', at: V(0, R * 2.15, R * 0.3) },
    ],
  };
}

export function gearCutaway(d: Design): Cutaway {
  const { lit, mesh, dispose } = bin();
  const C = 0.3, step = 0.1, w = 0.062, n = d.gears.length, module = 0.0062;
  const group = new THREE.Group(), mat = lit(THREE.FrontSide, 0.5), box = lit(THREE.DoubleSide);
  const teeth = (b: Builder, r: number, x: number, color: RGB, wide = w) => {
    const count = Math.max(9, Math.round((TAU * r) / (module * Math.PI)));
    b.tube(r - module, r - module, wide, color, x, 0, 0, 'x', 40);
    for (let i = 0; i < count; i++) {
      b.push(x, 0, 0, (i / count) * TAU, 0, 0);
      b.box(wide, module * 2.2, module * 1.5, color, 0, r, 0);
      b.pop();
    }
    b.tube(r * 0.6, r * 0.6, wide * 1.06, DARK, x, 0, 0, 'x', 24);
    b.tube(0.032, 0.032, wide * 1.5, color, x, 0, 0, 'x', 14);
  };
  const xs = d.gears.map((_, i) => (i - (n - 1) / 2) * step);
  const small = d.gears.map((g) => C / (1 + g));
  const end = (n * step) / 2;
  const input = mesh((b) => {
    b.tube(0.022, 0.022, n * step + 0.2, STEEL, -0.04, 0, 0, 'x', 16);
    small.forEach((r, i) => teeth(b, r, xs[i], ALLOY));
  }, mat);
  const outputs = d.gears.map((_, i) => {
    const m = mesh((b) => teeth(b, C - small[i], 0, i % 2 ? STEEL : [0.38, 0.375, 0.37]), mat);
    m.position.set(xs[i], C, 0);
    return m;
  });
  const rp = 0.034, rr = rp * d.final, px = end + 0.12;
  const pinion = mesh((b) => {
    b.tube(0.026, 0.026, px + end, STEEL, -(px + end) / 2, 0, 0, 'x', 16);
    teeth(b, rp, 0, GOLD, 0.05);
  }, mat);
  pinion.position.set(px, C, 0);
  const ring = mesh((b) => {
    b.push(0, 0, 0, 0, Math.PI / 2, 0);
    teeth(b, rr, 0, GOLD, 0.045);
    b.pop();
    b.tube(0.035, 0.035, 0.34, STEEL, 0, 0, 0, 'z', 16);
  }, mat);
  ring.position.set(px + 0.02, C, -rp - 0.024 - 0.0);
  group.add(input, ...outputs, pinion, ring, mesh((b) => {
    b.box(n * step + 0.1, 0.012, 0.36, CAST, 0, -0.24, -0.04);
    for (const s of [1, -1]) b.box(0.014, 0.5, 0.12, CAST, s * (end + 0.03), 0, -0.08);
  }, box));
  const left = -end - 0.1, right = px + rr;
  return {
    group, dispose, size: Math.max((right - left) / 2, C), mid: V((left + right) / 2, C * 0.5, 0),
    turn: (a) => {
      input.rotation.x = a;
      outputs.forEach((o, i) => (o.rotation.x = -a / d.gears[i]));
      // The pinion turns with whichever gear is engaged: show first.
      pinion.rotation.x = -a / d.gears[0];
      ring.rotation.z = a / d.gears[0] / d.final;
    },
    callouts: [
      ...d.gears.map((g, i) => ({ text: `${i + 1}: ${g.toFixed(2)}`, at: V(xs[i], C + (C - small[i]) + 0.035, 0) })),
      { text: `final ${d.final.toFixed(1)}`, at: V(px + rr * 0.72, C - rr * 0.72 - 0.03, 0) },
    ],
  };
}

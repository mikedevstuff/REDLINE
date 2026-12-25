/**
 * Rover engineering. Every number here comes from a published formula with Mars values put in.
 * The battle and the Garage both use this file, so a design drives the way its curves say.
 */
import { Soil, clamp, lerp } from './terrain';

export const MARS_G = 3.71;
export const SIGMA = 5.67e-8;
export const WHEELS = 6;
/** Methane's lower heating value, J/kg. */
export const CH4_LHV = 50e6;
/** CH4 + 2 O2 -> CO2 + 2 H2O needs 64 g of oxygen for every 16 g of methane. */
export const O2_PER_CH4 = 4;
/** Fuel, charge and heat run this much faster than the battle clock: a second stands for most of a minute. */
export const ENERGY_TIME = 62;
/** Specific-heat ratio of burnt gas rich in CO2. Air would be 1.4. Lower means less work from the same squeeze. */
export const GAMMA = 1.24;
/** Intake pressure from the pressurised tanks, bar. */
export const INTAKE_BAR = 1.2;
/** Chemical energy in a cubic metre of fresh charge at one bar, J. */
export const CHARGE_ENERGY = 3.4e6;
export const MAX_PISTON_SPEED = 18;
/** Drag from tire flex, rocks and loose surface on any ground, as a share of weight. */
export const ROLLING = 0.085;
/** Hottest the coolant may get before power is cut, kelvin. Batteries and magnets cannot take what a piston engine can. */
export const T_LIMIT = { methane: 500, electric: 348 } as const;
export const T_AMBIENT = 215;
/** What the panels see around them: cold sky and cold ground. */
export const T_SKY = 190;
export const EMISSIVITY = 0.9;

export type Tread = 'mesh' | 'cleat' | 'paddle';
export type WeaponId = 'cannon' | 'rail' | 'missile' | 'mortar';

export interface Design {
  name: string;
  drive: 'methane' | 'electric';
  /** mm */
  bore: number;
  /** mm */
  stroke: number;
  cylinders: number;
  compression: number;
  /** Methane carried, kg. Four times as much oxygen rides with it. */
  fuel: number;
  motorKw: number;
  batteryKwh: number;
  gears: number[];
  final: number;
  /** Tire radius and width, metres. */
  tireR: number;
  tireW: number;
  tread: Tread;
  /** mm */
  armorFront: number;
  armorSide: number;
  /** Panel area, m^2. Both faces radiate. */
  radiator: number;
  weapon: WeaponId;
}

export interface Weapon {
  id: WeaponId;
  name: string;
  damage: number;
  /** Armor it defeats, mm. */
  pen: number;
  range: number;
  /** m/s */
  velocity: number;
  reload: number;
  ammo: number;
  accuracy: number;
  mass: number;
  cost: number;
  /** Can fire at targets only other rovers can see. */
  indirect: boolean;
  splash: number;
}

export const WEAPONS: Record<WeaponId, Weapon> = {
  cannon: { id: 'cannon', name: '30 mm autocannon', damage: 8, pen: 30, range: 330, velocity: 900, reload: 0.7, ammo: 70, accuracy: 0.66, mass: 240, cost: 18, indirect: false, splash: 0 },
  rail: { id: 'rail', name: 'Railgun', damage: 46, pen: 95, range: 600, velocity: 2600, reload: 5.2, ammo: 14, accuracy: 0.74, mass: 520, cost: 44, indirect: false, splash: 0 },
  missile: { id: 'missile', name: 'Guided missiles', damage: 58, pen: 120, range: 500, velocity: 190, reload: 7.5, ammo: 6, accuracy: 0.82, mass: 280, cost: 34, indirect: false, splash: 0 },
  mortar: { id: 'mortar', name: '98 mm mortar', damage: 30, pen: 22, range: 780, velocity: 95, reload: 5.5, ammo: 16, accuracy: 0.56, mass: 330, cost: 28, indirect: true, splash: 24 },
};

export const TREADS: Record<Tread, { name: string; grip: number; softGrip: number; roll: number; mass: number }> = {
  mesh: { name: 'Woven spring mesh', grip: 1, softGrip: 1, roll: 1, mass: 1 },
  cleat: { name: 'Cleated band', grip: 1.08, softGrip: 1.14, roll: 1.3, mass: 1.25 },
  paddle: { name: 'Sand paddles', grip: 0.92, softGrip: 1.34, roll: 1.6, mass: 1.35 },
};

// ---------------------------------------------------------------- Piston engine

export interface EnginePoint {
  rpm: number;
  torque: number;
  power: number;
  ve: number;
  bmep: number;
  fmep: number;
  /** Fraction of fuel energy that reaches the crankshaft at full load. */
  eff: number;
  /** Fraction of fuel energy that goes into the coolant at full load. */
  coolant: number;
  pistonSpeed: number;
}

/** Swept volume in m^3: Vd = pi/4 * B^2 * S * N. */
export const displacement = (d: Design) => (Math.PI / 4) * (d.bore / 1000) ** 2 * (d.stroke / 1000) * d.cylinders;

/** Redline: where mean piston speed 2*S*rpm/60 hits its limit, or where the valves float. */
export const redline = (d: Design) =>
  d.drive === 'electric' ? 12000 : Math.min(9000, (MAX_PISTON_SPEED * 60) / (2 * (d.stroke / 1000)));

/** Ideal Otto efficiency: 1 - r^(1 - gamma). */
export const ottoEfficiency = (r: number) => 1 - Math.pow(r, 1 - GAMMA);

/** Highest compression ratio before methane knocks. Big bores give the flame further to travel, so they knock sooner. */
export const knockLimit = (d: Design) => 14.4 - (d.bore - 90) * 0.055;

export function enginePoint(d: Design, rpm: number): EnginePoint {
  const B = d.bore / 1000, S = d.stroke / 1000;
  const Vd = displacement(d);
  const Sp = (2 * S * rpm) / 60;
  const red = redline(d);
  // Breathing: Taylor's inlet Mach index. Past about 0.6 the valves choke the flow.
  const mach = Sp / (0.3 * 0.35 * 290);
  const tune = Math.exp(-(((rpm / (red * 0.62) - 1) / 0.5) ** 2));
  const ve = (0.95 / (1 + (mach / 0.78) ** 4)) * (0.84 + 0.16 * tune);
  // Walls steal heat: worse for small bores and slow turning.
  const wall = clamp(0.25 * Math.pow(0.1 / B, 0.35) * Math.pow(3000 / Math.max(600, rpm), 0.22), 0.1, 0.5);
  const over = Math.max(0, d.compression - knockLimit(d));
  const knock = 1 - 0.075 * over;
  const indicated = ottoEfficiency(d.compression) * (1 - wall) * 0.95 * Math.max(0.3, knock);
  const chargePa = CHARGE_ENERGY * INTAKE_BAR * ve;
  const imep = chargePa * indicated;
  const peakBar = INTAKE_BAR * Math.pow(d.compression, 1.3) * 2.4;
  // Chen-Flynn friction, in bar, then Pa.
  const fmep = (0.4 + 0.005 * peakBar + 0.09 * Sp + 0.0009 * Sp * Sp) * 1e5;
  const bmep = Math.max(0, imep - fmep);
  const torque = (bmep * Vd) / (4 * Math.PI);
  return {
    rpm, torque, power: (torque * rpm * 2 * Math.PI) / 60, ve, bmep, fmep,
    eff: bmep / chargePa,
    coolant: wall * 0.85 + fmep / chargePa + 0.02 * over,
    pistonSpeed: Sp,
  };
}

// ---------------------------------------------------------------- Electric motor

export const MOTOR_BASE_RPM = 4500;
/** A pack can be emptied at about 2.2 times its size per hour. Cold cuts that. */
export const packLimitKw = (d: Design, cold = 0) => d.batteryKwh * 2.2 * (1 - 0.3 * cold);

export function motorPoint(d: Design, rpm: number, cold = 0): EnginePoint {
  const w = (Math.max(rpm, 1) * 2 * Math.PI) / 60;
  const wb = (MOTOR_BASE_RPM * 2 * Math.PI) / 60;
  const kw = Math.min(d.motorKw, packLimitKw(d, cold));
  const torque = Math.min((d.motorKw * 1000) / wb, (kw * 1000) / w);
  const power = torque * w;
  const load = torque / ((d.motorKw * 1000) / wb);
  const loss = d.motorKw * 1000 * (0.055 * load * load + 0.022 * (rpm / MOTOR_BASE_RPM) + 0.008);
  const pack = power * 0.05 * (power / 1000 / Math.max(1, packLimitKw(d, cold)));
  const eff = power / (power + loss + pack);
  return { rpm, torque, power, ve: 1, bmep: 0, fmep: 0, eff, coolant: (loss + pack) / Math.max(1, power + loss + pack), pistonSpeed: 0 };
}

export const shaftPoint = (d: Design, rpm: number, cold = 0) =>
  d.drive === 'methane' ? enginePoint(d, rpm) : motorPoint(d, rpm, cold);

export function curve(d: Design, points = 60): EnginePoint[] {
  const top = redline(d), low = d.drive === 'methane' ? 700 : 0;
  return Array.from({ length: points }, (_, i) => shaftPoint(d, low + ((top - low) * i) / (points - 1)));
}

// ---------------------------------------------------------------- Mass, cost, derived numbers

export interface MassItem { part: string; kg: number }

export function massBreakdown(d: Design): MassItem[] {
  const litres = displacement(d) * 1000;
  const items: MassItem[] = [];
  if (d.drive === 'methane') {
    items.push({ part: 'Engine', kg: 42 + 58 * litres * (1 + (d.compression - 10) * 0.02) + d.cylinders * 6 });
    items.push({ part: 'Methane and oxygen', kg: d.fuel * (1 + O2_PER_CH4) });
    items.push({ part: 'Tanks', kg: d.fuel * (1 + O2_PER_CH4) * 0.3 + 15 });
  } else {
    items.push({ part: 'Motor and inverter', kg: 30 + d.motorKw * 0.95 });
    items.push({ part: 'Battery', kg: d.batteryKwh * 5.3 });
  }
  items.push({ part: 'Gearbox', kg: 38 + 13 * d.gears.length });
  items.push({ part: 'Tires', kg: WHEELS * (14 + 210 * d.tireR * d.tireR * d.tireW * 2) * TREADS[d.tread].mass });
  items.push({ part: 'Armor', kg: (3.2 * d.armorFront + 11 * d.armorSide) * 4.5 });
  items.push({ part: 'Radiators', kg: 7.5 * d.radiator });
  items.push({ part: 'Weapon', kg: WEAPONS[d.weapon].mass });
  const sum = items.reduce((a, m) => a + m.kg, 0);
  items.push({ part: 'Chassis', kg: 560 + 0.14 * sum });
  return items;
}

export const massOf = (d: Design) => massBreakdown(d).reduce((a, m) => a + m.kg, 0);

/** Fabrication parts needed. */
export function costOf(d: Design): number {
  const litres = displacement(d) * 1000;
  const drive = d.drive === 'methane'
    ? 14 + litres * 6 + Math.max(0, d.compression - 11) * 1.6 + d.fuel * 0.12
    : 10 + d.motorKw * 0.12 + d.batteryKwh * 0.34;
  return Math.round(26 + drive + d.gears.length * 1.5 + (3.2 * d.armorFront + 11 * d.armorSide) * 0.05 + d.radiator * 1.1 +
    WEAPONS[d.weapon].cost + (d.tread === 'mesh' ? 4 : d.tread === 'cleat' ? 6 : 8));
}

export interface Spec {
  design: Design;
  mass: number;
  cost: number;
  hp: number;
  /** Full-throttle points every 100 rpm, so battles need no formula work. */
  table: EnginePoint[];
  redline: number;
  idle: number;
  peakKw: number;
  peakTorque: number;
  /** Methane kg or battery kWh. */
  store: number;
  tLimit: number;
  /** J/K in battle time. */
  heatMass: number;
}

const specCache = new Map<string, Spec>();

export function specOf(d: Design): Spec {
  const key = JSON.stringify(d);
  const hit = specCache.get(key);
  if (hit) return hit;
  const red = redline(d);
  const table: EnginePoint[] = [];
  for (let r = 0; r <= red + 99; r += 100) table.push(shaftPoint(d, r));
  const mass = massOf(d);
  const spec: Spec = {
    design: d, mass, cost: costOf(d),
    hp: Math.round(88 + mass * 0.015),
    table, redline: red, idle: d.drive === 'methane' ? 900 : 0,
    peakKw: Math.max(...table.map((p) => p.power)) / 1000,
    peakTorque: Math.max(...table.map((p) => p.torque)),
    store: d.drive === 'methane' ? d.fuel : d.batteryKwh,
    tLimit: T_LIMIT[d.drive],
    heatMass: d.drive === 'methane' ? 9000 + d.radiator * 260 : 5200 + d.batteryKwh * 45 + d.radiator * 260,
  };
  if (specCache.size > 400) specCache.clear();
  specCache.set(key, spec);
  return spec;
}

// ---------------------------------------------------------------- Ground contact

export interface Traction {
  /** Most push the ground can give, N, all wheels. */
  max: number;
  /** Rolling and digging drag, N, all wheels. */
  drag: number;
  /** How far the wheels sink, m. */
  sink: number;
  /** Contact length, m. */
  patch: number;
}

/** Bekker sinkage with Mohr-Coulomb shear, per wheel, times six. */
export function traction(d: Design, mass: number, soil: Soil, cosSlope = 1): Traction {
  const load = (mass * MARS_G * cosSlope) / WHEELS;
  const patch = d.tireR * 0.72;
  const area = patch * d.tireW;
  const sink = Math.min(load / area / soil.kphi, d.tireR * 0.6);
  const softness = clamp((0.78 - soil.tanPhi) / 0.26, 0, 1);
  const tread = TREADS[d.tread];
  const max = (area * soil.cohesion + load * soil.tanPhi) * lerp(tread.grip, tread.softGrip, softness);
  const dig = (d.tireW * soil.kphi * sink * sink) / 2;
  const drag = (dig + load * ROLLING) * tread.roll;
  return { max: max * WHEELS, drag: drag * WHEELS, sink, patch };
}

/** Wheel slip needed to get a push out of loose ground (Janosi-Hanamoto, solved for slip). */
export function slipFor(force: number, t: Traction): number {
  const share = clamp(Math.abs(force) / t.max, 0, 0.985);
  return clamp((-0.018 / t.patch) * Math.log(1 - share) * 1.6, 0, 0.95);
}

/** Heat leaving the panels, W: two faces radiating by Stefan-Boltzmann, plus a little to the thin moving air. */
export function radiated(area: number, tempK: number, speed: number, dust = 0): number {
  const faces = 2 * area * (1 - 0.25 * dust);
  const film = 0.9 + 0.55 * Math.pow(Math.max(0, speed), 0.7);
  return faces * (EMISSIVITY * SIGMA * (tempK ** 4 - T_SKY ** 4) + film * (tempK - T_AMBIENT));
}

// ---------------------------------------------------------------- Driving

export interface DriveState {
  speed: number;
  rpm: number;
  gear: number;
  /** 0..1 */
  load: number;
  /** 0..1 */
  slip: number;
  tempK: number;
  /** kg or kWh left */
  store: number;
  hot: boolean;
}

export interface DriveInput {
  target: number;
  /** Rise over run along the heading. */
  grade: number;
  soil: Soil;
  dust: number;
  cold: number;
  /** Share of the radiator still working. */
  radiator: number;
}

export const freshDrive = (spec: Spec): DriveState => ({
  speed: 0, rpm: spec.idle, gear: 0, load: 0, slip: 0,
  tempK: spec.design.drive === 'methane' ? 390 : 290, store: spec.store, hot: false,
});

const EFF_GEARBOX = 0.93;
/** Power left once too hot: 38%, then down to 12% if the coolant keeps climbing. The engine really does less work, so it burns and heats less too. */
export const HOT_POWER = 0.38;
export const governor = (spec: Spec, s: DriveState) => (s.hot ? lerp(HOT_POWER, 0.12, clamp((s.tempK - spec.tLimit - 6) / 30, 0, 1)) : 1);

/** Most push at the wheels in a gear, N. */
export function wheelForce(spec: Spec, gear: number, wheelSpeed: number, cold = 0): { force: number; rpm: number } {
  const d = spec.design;
  const ratio = d.gears[gear] * d.final;
  let rpm = (wheelSpeed / d.tireR) * ratio * (60 / (2 * Math.PI));
  if (rpm > spec.redline) return { force: 0, rpm };
  // A slipping clutch keeps a piston engine turning while the rover pulls away.
  rpm = Math.max(rpm, d.drive === 'methane' ? 1500 : 60);
  const i = Math.min(spec.table.length - 1, rpm / 100);
  const p = spec.table[Math.floor(i)], q = spec.table[Math.min(spec.table.length - 1, Math.floor(i) + 1)];
  let torque = lerp(p.torque, q.torque, i % 1);
  if (d.drive === 'electric' && cold > 0) torque = Math.min(torque, (packLimitKw(d, cold) * 1000) / ((rpm * 2 * Math.PI) / 60));
  return { force: (torque * ratio * EFF_GEARBOX) / d.tireR, rpm };
}

/** Move one rover's drivetrain forward by dt seconds. Changes `s` in place. */
export function driveStep(spec: Spec, s: DriveState, inp: DriveInput, dt: number): void {
  const d = spec.design;
  const cos = 1 / Math.sqrt(1 + inp.grade * inp.grade);
  const hill = spec.mass * MARS_G * inp.grade * cos;
  const t = traction(d, spec.mass, inp.soil, cos);
  const wheelV = s.speed / Math.max(0.05, 1 - s.slip);

  let best = 0, bestForce = -1, bestRpm = spec.idle;
  for (let g = 0; g < d.gears.length; g++) {
    const f = wheelForce(spec, g, wheelV, inp.cold);
    // Stay in a gear unless another is clearly better.
    const score = f.force * (g === s.gear ? 1.08 : 1);
    if (score > bestForce) {
      bestForce = score;
      best = g;
      bestRpm = f.rpm;
    }
  }
  let available = wheelForce(spec, best, wheelV, inp.cold).force;
  if (s.store <= 0) available = 0;
  const allowed = governor(spec, s);
  available *= allowed;

  const want = clamp((inp.target - s.speed) / 1.1, -3.2, 2.6) * spec.mass + hill + t.drag;
  const engine = clamp(want, 0, available);
  const push = Math.min(engine, t.max);
  // Asking for more than the ground can give just spins the wheels.
  const overspin = engine > t.max ? clamp((engine - t.max) / t.max, 0, 0.6) : 0;
  s.slip = clamp(lerp(s.slip, slipFor(push, t) + overspin, 0.45), 0, 0.95);
  const brake = want < 0 ? Math.max(want, -t.max) : 0;
  let accel = (push + brake - hill - t.drag) / spec.mass;
  if (s.speed <= 0.05 && accel < 0) accel = 0; // The parking brake holds.
  s.speed = Math.max(0, s.speed + accel * dt);
  if (s.store <= 0) s.speed = Math.min(s.speed, 1.2); // Creeping on emergency solar.

  // Cruise in the tallest gear that still pulls, to save fuel.
  if (engine < available * 0.6 && want > 0) {
    for (let g = d.gears.length - 1; g > best; g--) {
      const f = wheelForce(spec, g, wheelV, inp.cold);
      if (f.force * allowed * 0.85 > engine && f.rpm > spec.redline * 0.25) {
        best = g;
        bestRpm = f.rpm;
        available = f.force * allowed;
        break;
      }
    }
  }
  s.gear = best;
  s.rpm = lerp(s.rpm, clamp(bestRpm, spec.idle, spec.redline), 0.5);
  s.load = available > 0 ? clamp(engine / available, 0, 1) * allowed : 0;

  const pt = spec.table[Math.min(spec.table.length - 1, Math.round(s.rpm / 100))];
  const shaft = pt.power * s.load;
  let burn: number, heat: number;
  if (d.drive === 'methane') {
    // Friction does not shrink at part throttle, which is why idling and over-revving waste fuel.
    const charge = CHARGE_ENERGY * INTAKE_BAR * pt.ve;
    const flow = (displacement(d) * s.rpm) / 120;
    const full = charge * flow;
    const part = pt.bmep > 0 ? (s.load * pt.bmep + pt.fmep) / (pt.bmep + pt.fmep) : 0.2;
    burn = full * part;
    heat = burn * pt.coolant;
    s.store -= ((burn / CH4_LHV) * ENERGY_TIME) * dt;
  } else {
    burn = pt.power > 0 ? shaft / Math.max(0.3, pt.eff) + d.motorKw * 8 : 0;
    heat = Math.max(0, burn - shaft);
    s.store -= ((burn / 3.6e6) * ENERGY_TIME) * dt;
  }
  s.store = Math.max(0, s.store);
  const out = radiated(d.radiator * inp.radiator, s.tempK, s.speed, inp.dust);
  s.tempK = Math.max(T_AMBIENT + 40, s.tempK + ((heat - out) / spec.heatMass) * dt * 1.35);
  if (s.tempK > spec.tLimit) s.hot = true;
  else if (s.tempK < spec.tLimit - 24) s.hot = false;
  s.tempK = Math.min(s.tempK, spec.tLimit + 40);
}

/** Steepest hill the design can hold a steady 2 m/s on, as rise over run. */
export function gradeability(d: Design, soil: Soil): number {
  const spec = specOf(d);
  let lo = 0, hi = 1.2;
  for (let i = 0; i < 18; i++) {
    const g = (lo + hi) / 2;
    const cos = 1 / Math.sqrt(1 + g * g);
    const t = traction(d, spec.mass, soil, cos);
    let pull = 0;
    for (let k = 0; k < d.gears.length; k++) pull = Math.max(pull, wheelForce(spec, k, 2).force);
    const need = spec.mass * MARS_G * g * cos + t.drag;
    if (Math.min(pull, t.max * 0.95) > need) lo = g;
    else hi = g;
  }
  return lo;
}

/** Fastest steady speed up a slope (rise over run), m/s. Zero when it cannot climb it at all. */
export function topSpeed(d: Design, soil: Soil, grade = 0): number {
  const spec = specOf(d);
  const cos = 1 / Math.sqrt(1 + grade * grade);
  const t = traction(d, spec.mass, soil, cos);
  const need = spec.mass * MARS_G * grade * cos + t.drag;
  let v = 0;
  for (let s = 0.5; s < 40; s += 0.25) {
    let pull = 0;
    for (let k = 0; k < d.gears.length; k++) pull = Math.max(pull, wheelForce(spec, k, s).force);
    if (Math.min(pull, t.max) > need) v = s;
  }
  return v;
}

/** Share of full power the radiators can carry away for ever, at speed v. */
export function sustainedLoad(d: Design, v = 10): number {
  const spec = specOf(d);
  const peak = spec.table.reduce((a, b) => (b.power > a.power ? b : a));
  const fuel = peak.power / Math.max(0.05, peak.eff);
  return radiated(d.radiator, spec.tLimit - 6, v) / Math.max(1, fuel * peak.coolant);
}

// ---------------------------------------------------------------- Stock designs

const base = { cylinders: 4, bore: 96, stroke: 92, compression: 12, motorKw: 90, batteryKwh: 60 };

export const STOCK: Design[] = [
  { ...base, name: 'Jackal', drive: 'electric', fuel: 0, motorKw: 82, batteryKwh: 55, gears: [2.6, 1.2], final: 6.2,
    tireR: 0.52, tireW: 0.32, tread: 'mesh', armorFront: 18, armorSide: 8, radiator: 3.5, weapon: 'missile' },
  { ...base, name: 'Drover', drive: 'methane', fuel: 34, gears: [4.2, 2.5, 1.6, 1.05], final: 5.4,
    tireR: 0.56, tireW: 0.36, tread: 'cleat', armorFront: 34, armorSide: 14, radiator: 7.5, weapon: 'cannon' },
  { ...base, name: 'Longshot', drive: 'methane', fuel: 30, bore: 100, gears: [4.4, 2.6, 1.6, 1.05], final: 5.4,
    tireR: 0.56, tireW: 0.4, tread: 'cleat', armorFront: 24, armorSide: 10, radiator: 7.5, weapon: 'rail' },
];
export const MORTAR_STOCK: Design = {
  ...base, name: 'Kettle', drive: 'methane', fuel: 28, gears: [4.4, 2.6, 1.6, 1.05], final: 5.4,
  tireR: 0.54, tireW: 0.36, tread: 'mesh', armorFront: 16, armorSide: 10, radiator: 6.5, weapon: 'mortar',
};
STOCK.push(MORTAR_STOCK);
export const cloneDesign = (d: Design): Design => ({ ...d, gears: [...d.gears] });

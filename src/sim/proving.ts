/**
 * The proving ground: one design against another over the same real terrain, with the same
 * driving code the battles use. Returns a recording the battlefield can play back.
 */
import { terrainFor } from './map';
import { Battle, FRAME_DT, FRAME_SIZE, Unit } from './types';
import { Design, DriveState, cloneDesign, driveStep, freshDrive, specOf, WEAPONS } from './vehicle';

export const PROVING_SEED = 'opening';
const ANGLE = (2 / 64) * Math.PI * 2;
/**
 * A straight run by Coldwell: 210 m of loose sand, a stop line, then 100 m of hill at about one in three.
 * The stop matters. In gravity this low a run-up would carry almost anything over the top.
 */
export const COURSE = { x: -660, z: 108, heading: ANGLE, sand: 210, length: 312 } as const;
const DT = 0.1, LIMIT = 75, LANE = 7.5;

export interface Run {
  /** Seconds to the stop line, or null if it never got there. */
  sand: number | null;
  /** Seconds to the top, stop included, or null. */
  top: number | null;
  /** How far it got, metres. */
  reached: number;
  /** m/s */
  best: number;
  /** Average speed from the stop line to the top, m/s, or null if it never got there. */
  climb: number | null;
  /** Most wheel slip on each leg, 0..1. */
  slipSand: number;
  slipHill: number;
  hottestK: number;
  cut: boolean;
  /** Share of the tank or battery used. */
  used: number;
}
export interface Trial { battle: Battle; runs: [Run, Run] }

export function runTrial(a: Design, b: Design): Trial {
  const T = terrainFor(PROVING_SEED);
  const hx = Math.cos(COURSE.heading), hz = Math.sin(COURSE.heading);
  const cars = [a, b].map((d, i) => {
    const spec = specOf(d), side = i === 0 ? -LANE : LANE;
    const drive: DriveState = freshDrive(spec);
    const run: Run = { sand: null, top: null, reached: 0, best: 0, climb: null, slipSand: 0, slipHill: 0, hottestK: 0, cut: false, used: 0 };
    return { d, spec, drive, run, s: 0, side, waited: 0, off: 0 };
  });
  const units: Unit[] = cars.map((c, i) => ({
    id: `M${i + 1}`, side: 0, design: { ...cloneDesign(c.d), name: i ? `Stock ${c.d.name}` : c.d.name }, fixed: false, hp: c.spec.hp, maxHp: c.spec.hp,
    x: COURSE.x - hz * c.side, z: COURSE.z + hx * c.side, heading: COURSE.heading, store: c.spec.store, ammo: WEAPONS[c.d.weapon].ammo,
    tempK: c.drive.tempK, radiator: 1, mobility: 1, gun: 1, supplied: true, kills: 0,
  }));
  const frames: number[] = [];
  const events: Battle['events'] = [];
  let count = 0, over = LIMIT;
  let due = 0;
  for (let n = 0; n * DT <= Math.min(LIMIT, over); n++) {
    const t = n * DT;
    for (const [i, c] of cars.entries()) {
      const x = units[i].x + hx * c.s, z = units[i].z + hz * c.s, home = c.s >= COURSE.length;
      // Brakes to a halt at the line, waits a second, then climbs from a standstill.
      const left = COURSE.sand - 1 - c.s, flat = 19 * Math.sqrt(c.d.tireR / 0.55);
      if (!c.off && left < 1.5 && c.drive.speed < 0.6 && (c.waited += DT) >= 1) c.off = t;
      const target = home || t < 1 ? 0 : c.off ? flat : Math.min(flat, left > 0.4 ? Math.sqrt(2 * 1.7 * left) : 0);
      driveStep(c.spec, c.drive, { target, grade: T.gradeAt(x, z, hx, hz), soil: T.soilAt(x, z), dust: 0, cold: 0, radiator: 1 }, DT);
      c.s += c.drive.speed * DT;
      const r = c.run, hill = c.off > 0;
      if (!home) {
        r.reached = Math.min(COURSE.length, c.s);
        r.best = Math.max(r.best, c.drive.speed);
        if (hill) {
          r.slipHill = Math.max(r.slipHill, c.drive.slip);
        } else if (t > 1) r.slipSand = Math.max(r.slipSand, c.drive.slip);
        r.hottestK = Math.max(r.hottestK, c.drive.tempK);
        if (c.drive.hot && !r.cut) {
          r.cut = true;
          events.push({ t, k: 'overheat', unit: units[i].id });
        }
        r.used = 1 - c.drive.store / c.spec.store;
        if (r.sand === null && c.off) r.sand = t - 1;
        if (r.top === null && c.s >= COURSE.length) {
          r.top = t - 1;
          r.climb = (COURSE.length - COURSE.sand) / (t - c.off);
          if (cars.every((k) => k.run.top !== null)) over = t + 2.5;
        }
      }
    }
    if (t + 1e-6 >= due) {
      due += FRAME_DT;
      count++;
      cars.forEach((c, i) => frames.push(units[i].x + hx * c.s, units[i].z + hz * c.s, COURSE.heading, c.drive.speed, c.drive.rpm, c.drive.load, c.drive.slip, c.drive.tempK,
        units[i].hp, COURSE.heading, c.drive.gear, 1, c.drive.store, c.drive.hot ? 1 : 0));
    }
  }
  if (frames.length !== count * 2 * FRAME_SIZE) throw new Error('proving ground: bad recording');
  return {
    runs: [cars[0].run, cars[1].run],
    battle: { duration: (count - 1) * FRAME_DT, unitIds: units.map((u) => u.id), units, frames: new Float32Array(frames), frameCount: count, events },
  };
}

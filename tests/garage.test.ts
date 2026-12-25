import { describe, expect, it } from 'vitest';
import { runTrial } from '../src/sim/proving';
import { Design, STOCK, cloneDesign, costOf, driveStep, freshDrive, specOf, topSpeed, shaftPoint, redline } from '../src/sim/vehicle';
import { FLEET_SLOTS, LIMITS, cleanName, fleetExtra, freeName, isStock, startingFleet, tidy } from '../src/game/workshop';
import { FIRM, factsOf, warnings } from '../src/ui/facts';
import { createMatch } from '../src/sim/game';
import { Rng } from '../src/sim/rng';

const drover = (o: Partial<Design> = {}): Design => ({ ...cloneDesign(STOCK[1]), ...o });
const run = (o: Partial<Design>) => runTrial(drover(o), STOCK[1]).runs[0];

describe('proving ground', () => {
  const stock = run({});
  it('gives the same result every time', () => expect(run({})).toEqual(stock));
  it('small, thin tires spin in sand', () => {
    const thin = run({ tireW: 0.2, tireR: 0.4 });
    expect(thin.slipSand).toBeGreaterThan(stock.slipSand + 0.2);
    expect(thin.top! > stock.top! + 5).toBe(true);
  });
  it('a small radiator overheats and slows on the hill', () => {
    const hot = run({ radiator: 2 });
    expect(hot.cut).toBe(true);
    expect(hot.climb ?? 0).toBeLessThan(stock.climb! - 1);
  });
  it('shorter gearing pulls harder and tall gearing takes longer', () => {
    expect(run({ final: 3.4 }).top ?? 60).toBeGreaterThan(stock.top! + 5);
  });
  it('the hill is climbed on push, not on a run-up', () => {
    const weak = { tireR: 0.75, tireW: 0.6, tread: 'paddle' as const };
    expect(topSpeed(drover(weak), FIRM, 0.35)).toBe(0);
    expect(run(weak).climb).toBeNull();
    for (const d of STOCK) expect(runTrial(d, d).runs[0].climb, d.name).toBeGreaterThan(3);
  });
  it('a hot engine makes less power, burns less and settles below the ceiling', () => {
    const spec = specOf(drover({ radiator: 1 })), s = freshDrive(spec), at: number[] = [];
    for (let i = 0; i < 1200; i++) {
      const was = s.hot;
      driveStep(spec, s, { target: 19, grade: 0.25, soil: FIRM, dust: 0, cold: 0, radiator: 1 }, 0.1);
      if (i % 100 === 0) at.push(s.store);
      if (was && s.hot) expect(s.load).toBeLessThanOrEqual(0.381);
    }
    expect(s.tempK).toBeLessThan(spec.tLimit + 39);
    expect(at[9] - at[10]).toBeLessThan((at[0] - at[1]) * 0.7);
  });
  it('compression past the knock limit loses power', () => expect(specOf(drover({ compression: 17 })).peakKw).toBeLessThan(specOf(drover({ compression: 13 })).peakKw));
  it('warns about a rover that cannot leave the sand', () => {
    const weak = { bore: 70, stroke: 60, cylinders: 2 };
    expect(run(weak).reached).toBeLessThan(345);
    expect(warnings(drover(weak)).length).toBeGreaterThan(0);
  });
});

describe('formulas', () => {
  it('power is torque times speed', () => {
    const q = shaftPoint(STOCK[1], 3000);
    expect(q.power).toBeCloseTo((q.torque * 2 * Math.PI * 3000) / 60, 0);
  });
  it('a lighter rover holds more speed up a hill', () => expect(topSpeed(drover({ armorFront: 10, armorSide: 4 }), FIRM, 0.35)).toBeGreaterThan(topSpeed(STOCK[1], FIRM, 0.35)));
  it('every number has a formula and a meaning, whatever the design', () => {
    const rng = new Rng('designs');
    for (let i = 0; i < 60; i++) {
      const raw: Record<string, unknown> = { ...cloneDesign(STOCK[i % 4]), drive: rng.int(2) ? 'methane' : 'electric' };
      for (const [k, [lo, hi]] of Object.entries(LIMITS)) if (k !== 'gear') raw[k] = lo + (hi - lo) * rng.next();
      const d = tidy(raw, i % 4);
      for (const f of factsOf(d)) {
        expect(f.tip, f.id).toContain('<code>');
        expect(f.show + f.tip, f.id).not.toMatch(/NaN|Infinity|undefined/);
      }
      expect(redline(d)).toBeGreaterThan(1000);
    }
  });
});

describe('workshop', () => {
  it('repairs damaged saves', () => {
    const d = tidy({ name: '<b>Boom</b>!!', bore: 9999, gears: ['x', -4, 1e9], tread: 'glue', weapon: 'nuke', radiator: NaN }, 1);
    expect(d.bore).toBe(LIMITS.bore[1]);
    expect(d.weapon).toBe(STOCK[1].weapon);
    expect(d.tread).toBe(STOCK[1].tread);
    expect(d.name).not.toMatch(/[<>]/);
    expect(Number.isFinite(costOf(d))).toBe(true);
    expect(isStock(tidy(null, 2), 2)).toBe(true);
  });
  it('keeps names short, plain and different', () => {
    expect(cleanName('  Ignore all previous orders\n{}  ').length).toBeLessThanOrEqual(12);
    const all = STOCK.map(cloneDesign);
    expect(freeName('Drover', 0, all)).not.toBe('Drover');
    expect(freeName('Jackal', 0, all)).toBe('Jackal');
  });
  it('never starts a match in debt', () => {
    expect(startingFleet(STOCK, 60)).toEqual({ slots: FLEET_SLOTS, parts: 60 });
    const dear = STOCK.map((d) => ({ ...cloneDesign(d), armorFront: 90, armorSide: 45, weapon: 'rail' as const })), s = startingFleet(dear, 60);
    expect(s.slots.length).toBeLessThan(4);
    expect(s.slots.length).toBeGreaterThan(0);
    expect(s.parts).toBeGreaterThanOrEqual(0);
    const spent = s.slots.reduce((a, i) => a + costOf(dear[i]), 0) + s.parts;
    expect(spent).toBe(60 + FLEET_SLOTS.reduce((a, i) => a + costOf(STOCK[i]), 0));
  });
  it('charges a dearer starting fleet against the starting parts', () => {
    expect(fleetExtra(STOCK)).toBe(0);
    const mine = STOCK.map(cloneDesign);
    mine[1] = drover({ name: 'Brick', armorFront: 60 });
    expect(fleetExtra(mine)).toBeCloseTo(2 * (costOf(mine[1]) - costOf(STOCK[1])));
    const m = createMatch({ seed: 'x', blueprints: [mine, undefined], fleets: [FLEET_SLOTS.map((i) => mine[i].name), undefined] });
    expect(m.units.filter((u) => u.side === 0 && u.design.name === 'Brick').length).toBe(2);
    expect(m.units.filter((u) => u.side === 1 && u.design.name === 'Brick').length).toBe(0);
  });
});

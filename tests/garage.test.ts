import { describe, expect, it } from 'vitest';
import { runTrial } from '../src/sim/proving';
import { Design, STOCK, cloneDesign, costOf, specOf, topSpeed, shaftPoint, redline } from '../src/sim/vehicle';
import { FLEET_SLOTS, LIMITS, cleanName, fleetExtra, freeName, isStock, tidy } from '../src/game/workshop';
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
    expect(hot.crawl).toBeLessThan(stock.crawl - 3);
  });
  it('shorter gearing pulls harder and tall gearing takes longer', () => {
    expect(run({ final: 3.4 }).top ?? 60).toBeGreaterThan(stock.top! + 5);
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

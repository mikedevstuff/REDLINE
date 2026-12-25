import { describe, expect, it } from 'vitest';
import { SITES, site, terrainFor } from '../src/sim/map';
import { ICE_PER_CH4, KWH_PER_CH4, SABATIER_HEAT, income, produce, supplied } from '../src/sim/economy';
import { checkOrders, createMatch, emptyOrders, mergeOrders, readCorrect, resolveTurn, rovers, viewFor } from '../src/sim/game';
import { planTurn } from '../src/sim/ai';
import { FRAME_SIZE, Orders, Side } from '../src/sim/types';
import { findPath } from '../src/sim/path';
import { climbOf, pierce } from '../src/sim/battle';
import { STOCK, specOf } from '../src/sim/vehicle';

const playOut = (seed: string) => {
  const m = createMatch({ seed });
  const log: string[] = [];
  while (m.winner === null) {
    const o = ([0, 1] as Side[]).map((s) => planTurn(viewFor(m, s), 'normal').orders) as [Orders, Orders];
    const r = resolveTurn(m, o);
    log.push(JSON.stringify([r.battle.events.length, r.claimGain, r.lost, m.units.map((u) => [u.id, u.x, u.hp])]));
  }
  return { m, log };
};

describe('map', () => {
  it('is fair: turning it half way round gives the same ground', () => {
    const t = terrainFor('fair');
    for (const [x, z] of [[120, 300], [-450, 88], [610, -240], [33, -7]]) {
      expect(t.at(x, z)).toBeCloseTo(t.at(-x, -z), 3);
      expect(t.softAt(x, z)).toBeCloseTo(t.softAt(-x, -z), 3);
    }
  });
  it('links every site both ways and reaches all of them', () => {
    for (const s of SITES) for (const l of s.links) expect(site(l).links).toContain(s.id);
    const seen = new Set<string>(['Halcyon']);
    for (const id of seen) site(id).links.forEach((l) => seen.add(l));
    expect(seen.size).toBe(15);
  });
  it('gives every stock rover a drivable route from base to every site on several maps', () => {
    for (const seed of ['p1', 'p2', 'p3']) {
      const t = terrainFor(seed);
      const climb = Math.min(...STOCK.map((d) => climbOf(specOf(d))));
      for (const s of SITES.slice(1)) {
        const p = findPath(t, -580, 400, s.x, s.z, { climb, hide: 0, avoid: [] });
        expect(p.length).toBeGreaterThan(0);
        expect(p[p.length - 1]).toEqual([s.x, s.z]);
      }
    }
  });
});

describe('chemistry', () => {
  it('balances: water in, methane and oxygen out in burning proportion', () => {
    // 2.25 kg of net water carries 2.0 kg of oxygen; the CO2 supplies the other 2.0 kg.
    const waterO2 = ICE_PER_CH4 * (16 / 18.015);
    const co2O2 = (44.01 / 16.04) * (32 / 44.01);
    expect(waterO2 + co2O2).toBeCloseTo(4, 1);
  });
  it('never makes more methane than ice or power allows, and recovers reactor heat', () => {
    const inc = { gross: 1600, ice: 0, heat: 400 };
    const f = produce(1000, inc, { fuel: 100, build: 0, charge: 0 });
    expect(f.limit).toBe('power');
    expect(f.methane * KWH_PER_CH4).toBeLessThanOrEqual(f.spare + 1e-6);
    expect(f.heatFree).toBeCloseTo(f.methane * SABATIER_HEAT, 0);
    const dry = produce(22.5, inc, { fuel: 100, build: 0, charge: 0 });
    expect(dry.limit).toBe('ice');
    expect(dry.methane).toBeCloseTo(10, 5);
  });
  it('loses solar power in a storm and income when supply is cut', () => {
    const m = createMatch({ seed: 'eco' });
    expect(income(m, 0, 0.9).gross).toBeLessThan(income(m, 0, 0).gross);
    m.sites.Lookout.owner = 0;
    m.sites.Gantry.owner = 0;
    expect(supplied(m, 0).has('Gantry')).toBe(true);
    m.sites.Lookout.owner = 1;
    expect(supplied(m, 0).has('Gantry')).toBe(false);
  });
});

describe('orders', () => {
  const m = createMatch({ seed: 'ord' });
  const view = viewFor(m, 1);
  it('accepts good orders and explains bad ones', () => {
    const c = checkOrders(view, {
      units: { K1: { do: 'move', to: 'Relay' }, K2: { do: 'fly', to: 'Relay' }, K3: { do: 'move', to: 'Mordor' }, M1: { do: 'hold' }, K4: { do: 'raid', to: 'Relay' } },
      power: { fuel: 2, build: 1, charge: 1 }, build: 'Deathstar', ascent: 900, read: 'Gantry',
    });
    expect(c.good.units).toEqual({ K1: { do: 'move', to: 'Relay' } });
    expect(c.good.power).toEqual({ fuel: 50, build: 25, charge: 25 });
    expect(c.good.read).toBe('Gantry');
    expect(c.problems.map((p) => p.path).sort()).toEqual(['K2', 'K3', 'K4', 'M1', 'ascent', 'build']);
  });
  it('survives nonsense', () => {
    for (const junk of [null, 7, 'x', [], { units: 5 }, { units: { K1: null } }, { power: 'all' }, { power: { fuel: -1 } }, { read: {} }]) {
      expect(() => mergeOrders(checkOrders(view, junk).good, emptyOrders())).not.toThrow();
    }
  });
  it('scores the Read', () => {
    const o = emptyOrders();
    expect(readCorrect('Relay', o)).toBeNull();
    o.units.M1 = { do: 'move', to: 'Relay' };
    expect(readCorrect('Relay', o)).toBe(true);
    expect(readCorrect('Gantry', o)).toBe(false);
  });
});

describe('armor', () => {
  it('lets less through the thicker it is, and splinters through thin plate', () => {
    const cannon = [4, 10, 16, 34, 60].map((mm) => pierce(30, mm));
    for (let i = 1; i < cannon.length; i++) expect(cannon[i]).toBeLessThanOrEqual(cannon[i - 1]);
    expect(cannon[0]).toBeGreaterThan(1.3);
    expect(cannon[2]).toBeCloseTo(1, 5);
    expect(cannon[4]).toBeLessThan(0.2);
  });
});

describe('match', () => {
  it('hides unseen enemies', () => {
    const v = viewFor(createMatch({ seed: 'fog' }), 0);
    expect(v.enemies).toEqual([]);
    expect(v.own.every((u) => u.side === 0)).toBe(true);
  });
  it('plays to an end, the same way every time for one seed', () => {
    const a = playOut('same'), b = playOut('same');
    expect(a.m.winner).not.toBeNull();
    expect(a.log).toEqual(b.log);
  }, 30000); // Two whole matches: slow on a busy machine.
  it('records frames for every rover and keeps everyone on the map', () => {
    const m = createMatch({ seed: 'frames' });
    const r = resolveTurn(m, [planTurn(viewFor(m, 0), 'easy').orders, planTurn(viewFor(m, 1), 'easy').orders]);
    expect(r.battle.frames.length).toBe(r.battle.frameCount * r.battle.unitIds.length * FRAME_SIZE);
    expect(r.battle.frameCount).toBeGreaterThan(170);
    expect(r.battle.frames.every(Number.isFinite)).toBe(true);
    for (const u of rovers(m, 0)) expect(Math.abs(u.x)).toBeLessThan(800);
  });
  it('can be won with the rocket', () => {
    const m = createMatch({ seed: 'rocket' });
    m.sides[0].ascent = 190;
    m.sides[0].ch4 = 100;
    const o = emptyOrders();
    o.ascent = 100;
    resolveTurn(m, [o, emptyOrders()]);
    expect(m.winner).toBe(0);
    expect(m.reason).toBe('ascent');
  });
  it('works out a battle well inside the time budget', () => {
    const m = createMatch({ seed: 'speed' });
    resolveTurn(m, [emptyOrders(), emptyOrders()]);
    const t = performance.now();
    resolveTurn(m, [planTurn(viewFor(m, 0), 'easy').orders, planTurn(viewFor(m, 1), 'easy').orders]);
    expect(performance.now() - t).toBeLessThan(250);
  });
});

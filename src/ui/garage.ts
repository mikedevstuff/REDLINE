/** The Garage screen: pick a part, move a slider, watch the curves. */
import { Design, STOCK, TREADS, Tread, WEAPONS, WeaponId, cloneDesign, costOf, knockLimit, massBreakdown, massOf, ottoEfficiency, radiated, redline, shaftPoint, specOf, traction, wheelForce, curve } from '../sim/vehicle';
import type { PartName } from '../render/rover';
import type { Tagged } from '../render/garage';
import { START_PARTS } from '../sim/game';
import { LIMITS, MAX_GEARS, fleetExtra, freeName, isStock, startingFleet } from '../game/workshop';
import { FIRM, Fact, SAND, SLIDER_TIP, factsOf, heatOf, through, warnings } from './facts';
import { chart, niceTicks } from './chart';
import { fill, h, n0 } from './dom';

export interface GarageHost {
  designs: Design[];
  slot: number;
  /** In a match, only rovers built from now on change. */
  inMatch: boolean;
  part: PartName | null;
  open: boolean;
  pickSlot(i: number): void;
  pickPart(p: PartName | null): void;
  setOpen(on: boolean): void;
  changed(): void;
  drive(): void;
  done(): void;
}

const PARTS: PartName[] = ['power', 'tanks', 'gearbox', 'wheels', 'armor', 'radiator', 'turret'];
export const partName = (p: PartName, d: Design): string => ({
  power: d.drive === 'methane' ? 'Engine' : 'Motor', tanks: d.drive === 'methane' ? 'Fuel tanks' : 'Battery', gearbox: 'Gearbox', wheels: 'Tires',
  armor: 'Armor', radiator: 'Radiators', turret: 'Weapon', chassis: 'Chassis',
})[p];
const MASS_OF: Record<string, PartName> = {
  Engine: 'power', 'Motor and inverter': 'power', 'Methane and oxygen': 'tanks', Tanks: 'tanks', Battery: 'tanks', Gearbox: 'gearbox', Tires: 'wheels',
  Armor: 'armor', Radiators: 'radiator', Weapon: 'turret', Chassis: 'chassis',
};
const ABOUT: Record<PartName, (d: Design) => string> = {
  power: (d) => (d.drive === 'methane'
    ? 'Cut open and slowed down. Blue is fresh methane and oxygen, orange is burning, brown is exhaust. The gap left at the top is the compression ratio.'
    : 'Magnets on the rotor chase the field in the copper. Full torque from a standstill, and very little heat, but every kilowatt has to come out of the battery.'),
  tanks: (d) => (d.drive === 'methane' ? 'Two oxygen tanks for each methane tank, because there is nothing outside to burn it with.' : 'Heavy, quiet and cool. Refills from the power your base puts in the bank, not from the methane plant.'),
  gearbox: () => 'Each pair of gears is drawn at its true ratio. The gold pair is the final drive.',
  wheels: () => 'Six driven wheels. How far they sink decides how much of the engine is wasted plowing.',
  armor: () => 'What gets through depends on the weapon and the face it hits. Under 16 mm, splinters get in too.',
  radiator: () => 'The panels are drawn at their real area. They glow when they are too small for the engine.',
  turret: () => 'Range, punch and rate of fire. It also decides what your rover is for.',
  chassis: () => 'Rails, rocker arms and electronics. It grows with everything it has to carry.',
};

export class GarageUi {
  readonly root = h('div', { class: 'garage' });
  private head = h('header', { class: 'ghead' });
  private left = h('section', { class: 'panel gleft', 'aria-label': 'Part' });
  private right = h('section', { class: 'panel gright', 'aria-label': 'Curves' });
  private foot = h('section', { class: 'panel gfoot', 'aria-label': 'Numbers' });
  private tags = h('div', { class: 'gtags' });
  private tagEls = new Map<string, HTMLElement>();
  private body = h('div');
  private notes = h('div');
  private table = false;
  private late = 0;

  constructor(private host: GarageHost) {
    this.root.append(this.tags, this.head, this.left, this.right, this.foot);
    this.refresh();
  }
  private get d(): Design {
    return this.host.designs[this.host.slot];
  }
  private get stock(): Design {
    return STOCK[this.host.slot];
  }
  insets(): { l: number; r: number; b: number } {
    if (innerWidth < 900) return { l: 0, r: 0, b: 0 };
    const [l, r, f] = [this.left, this.right, this.foot].map((e) => e.getBoundingClientRect());
    return { l: l.right, r: innerWidth - r.left, b: innerHeight - f.top - 40 };
  }

  refresh(): void {
    this.drawHead();
    this.drawLeft();
    this.drawNumbers();
  }
  /** After a slider moves: everything but the slider itself. */
  private live(): void {
    this.host.changed();
    this.drawNotes();
    clearTimeout(this.late);
    // Curves are quick to compute but slow to lay out, so they follow a moment behind a fast drag.
    this.late = window.setTimeout(() => this.drawNumbers(), 40);
  }

  // ---------------------------------------------------------------- top

  private drawHead(): void {
    const { designs, slot } = this.host;
    const name = h('input', { class: 'gname', value: this.d.name, maxlength: 12, 'aria-label': 'Design name', spellcheck: 'false', tip: '<b>Name</b><p>Click to rename this design. Up to 12 letters.</p>' }) as HTMLInputElement;
    name.addEventListener('change', () => {
      this.d.name = name.value = freeName(name.value, slot, designs);
      this.host.changed();
      this.drawHead();
    });
    name.addEventListener('keydown', (e) => e.key === 'Enter' && name.blur());
    fill(this.head,
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Designs' }, designs.map((d, i) => h('button', { 'aria-pressed': String(i === slot), onclick: () => {
        this.host.pickSlot(i);
        this.refresh();
      } }, d.name))),
      name,
      h('div', { class: 'grow' }),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'View' }, ([[true, 'Apart'], [false, 'Together']] as const).map(([v, t]) => h('button', { 'aria-pressed': String(this.host.open === v), onclick: () => {
        this.host.setOpen(v);
        this.drawHead();
      } }, t))),
      h('button', { class: 'btn', onclick: () => this.host.done() }, this.host.inMatch ? 'Back to the match' : 'Done'),
      h('button', { class: 'btn go', onclick: () => this.host.drive(), tip: '<b>Test drive</b><p>Runs your design beside the stock one across deep sand and up a hill, using the same driving code as the battles.</p>' }, 'Test drive'));
  }

  // ---------------------------------------------------------------- left: one part

  private pick(p: PartName | null): void {
    this.host.pickPart(p);
    this.drawLeft();
    this.placeSel();
  }
  private slider(key: keyof typeof LIMITS, label: string, unit: string, get: () => number, set: (v: number) => void, digits = 0, tipKey: string = key): HTMLElement {
    const [lo, hi, step] = LIMITS[key];
    const out = h('output', null) as HTMLOutputElement;
    const input = h('input', { type: 'range', min: lo, max: hi, step, value: get(), 'aria-label': label }) as HTMLInputElement;
    const row = h('label', { class: 'gslide', tip: SLIDER_TIP(this.d)[tipKey] }, h('span', null, label), out, input);
    const show = () => {
      out.textContent = `${get().toFixed(digits)}${unit}`;
      input.style.setProperty('--p', `${((get() - lo) / (hi - lo)) * 100}%`);
    };
    input.addEventListener('input', () => {
      set(+input.value);
      show();
      this.live();
      row.dataset.tip = SLIDER_TIP(this.d)[tipKey];
      const box = document.getElementById('tip')!;
      if (box.classList.contains('on') && row.matches(':hover')) box.innerHTML = row.dataset.tip;
    });
    show();
    return row;
  }
  private choice<T extends string>(label: string, list: [T, string, string][], get: () => T, set: (v: T) => void): HTMLElement {
    return h('div', { class: 'gchoice' }, label ? h('div', { class: 'cap' }, label) : null, h('div', { class: 'gpick', role: 'group', 'aria-label': label }, list.map(([v, name, tip]) => h('button', {
      'aria-pressed': String(get() === v), tip, onclick: () => {
        set(v);
        this.host.changed();
        this.refresh();
      },
    }, name))));
  }

  private drawLeft(): void {
    const d = this.d, p = this.host.part, s = (k: keyof Design & keyof typeof LIMITS, label: string, unit: string, digits = 0) =>
      this.slider(k, label, unit, () => d[k] as number, (v) => ((d[k] as number) = v), digits);
    const kids: (HTMLElement | null)[] = [];
    if (!p) {
      kids.push(h('h2', null, 'Choose a part'), this.massList());
    } else {
      kids.push(h('div', { class: 'gtitle' }, h('h2', null, partName(p, d)), h('button', { class: 'btn small', onclick: () => this.pick(null) }, 'All parts')), h('p', { class: 'dim gabout' }, ABOUT[p](d)));
      if (p === 'power') {
        kids.push(this.choice('Drive', [
          ['methane', 'Methane engine', '<b>Methane piston engine</b><p>Range and sustained power from fuel your own Sabatier plant makes. Runs hot, needs gears, carries its own oxygen.</p>'],
          ['electric', 'Battery-electric', '<b>Battery-electric</b><p>All its torque at once, cool and hard to spot. Heavy for its range. Fires a railgun faster too.</p>'],
        ], () => d.drive, (v) => {
          d.drive = v;
          // Start the other drive with gearing that suits it.
          const like = STOCK.find((x) => x.drive === v)!;
          d.gears = [...(this.stock.drive === v ? this.stock : like).gears];
          d.final = (this.stock.drive === v ? this.stock : like).final;
          if (v === 'methane' && d.fuel < LIMITS.fuel[0]) d.fuel = 30;
        }));
        if (d.drive === 'methane') kids.push(s('bore', 'Bore', ' mm'), s('stroke', 'Stroke', ' mm'), s('cylinders', 'Cylinders', ''), s('compression', 'Compression', ' : 1', 1));
        else kids.push(s('motorKw', 'Motor', ' kW'));
      } else if (p === 'tanks') kids.push(d.drive === 'methane' ? s('fuel', 'Methane', ' kg') : s('batteryKwh', 'Battery', ' kWh'));
      else if (p === 'gearbox') {
        kids.push(...d.gears.map((_, i) => this.slider('gear', `Gear ${i + 1}`, '', () => d.gears[i], (v) => (d.gears[i] = v), 2, 'gear')), s('final', 'Final drive', '', 1));
        const act = (label: string, off: boolean, fn: () => void, tip?: string) => h('button', { class: 'btn small', disabled: off, tip, onclick: () => {
          fn();
          this.host.changed();
          this.refresh();
        } }, label);
        kids.push(h('div', { class: 'gacts' },
          act('Add a gear', d.gears.length >= MAX_GEARS, () => d.gears.push(Math.max(LIMITS.gear[0], +(d.gears[d.gears.length - 1] / 1.5).toFixed(2)))),
          act('Remove one', d.gears.length < 2, () => d.gears.pop()),
          act('Space evenly', d.gears.length < 3, () => {
            const g = [...d.gears].sort((a, b) => b - a), n = g.length - 1;
            d.gears = g.map((_, i) => +(g[0] * (g[n] / g[0]) ** (i / n)).toFixed(2));
          }, '<b>Space evenly</b><p>Keeps the first and last gear and makes every step between them the same proportion, so revs drop equally at each shift.</p>')));
      } else if (p === 'wheels') {
        kids.push(s('tireR', 'Radius', ' m', 2), s('tireW', 'Width', ' m', 2), this.choice<Tread>('Tread', [
          ['mesh', 'Mesh', '<b>Woven spring mesh</b><p>Lightest and rolls easiest. The most ordinary grip on sand.</p>'],
          ['cleat', 'Cleats', '<b>Cleated band</b><p>8% more grip on rock, 14% more on sand, 30% more rolling drag.</p>'],
          ['paddle', 'Paddles', '<b>Sand paddles</b><p>34% more grip on loose sand, 8% less on rock, 60% more drag. A dune specialist.</p>'],
        ], () => d.tread, (v) => (d.tread = v)));
      } else if (p === 'armor') kids.push(s('armorFront', 'Front', ' mm'), s('armorSide', 'Sides', ' mm'));
      else if (p === 'radiator') kids.push(s('radiator', 'Panel area', ' m²', 1));
      else if (p === 'turret') {
        kids.push(this.choice<WeaponId>('', Object.values(WEAPONS).map((w) => [w.id, w.name.replace('30 mm a', 'A').replace('98 mm m', 'M').replace('Guided m', 'M'), `<b>${w.name}</b><p>${w.damage} damage every ${w.reload} s out to ${w.range} m. Defeats about ${w.pen} mm of armor. ${w.mass} kg, ${w.cost} parts.${w.indirect ? ' Lobs shells over hills at anything your side can see.' : ''}${w.id === 'rail' ? ' Reloads 22% faster on an electric rover.' : ''}</p>`]), () => d.weapon, (v) => (d.weapon = v)));
      }
    }
    kids.push(this.notes);
    fill(this.body, kids);
    if (!this.body.isConnected) fill(this.left, this.body);
    this.drawNotes();
  }

  private massList(): HTMLElement {
    const d = this.d, sum = new Map<PartName, number>();
    for (const m of massBreakdown(d)) sum.set(MASS_OF[m.part], (sum.get(MASS_OF[m.part]) ?? 0) + m.kg);
    const most = Math.max(...sum.values());
    return h('div', { class: 'gmass' }, [...PARTS, 'chassis' as PartName].map((p) => {
      const kg = sum.get(p) ?? 0;
      return h('button', { disabled: p === 'chassis', onclick: () => this.pick(p) }, h('span', null, partName(p, d)), h('span', { class: 'num' }, `${n0(kg)} kg`), h('i', { style: `width:${(kg / most) * 100}%` }));
    }));
  }

  /** The part's own table, warnings, and what this does to a new match. */
  private drawNotes(): void {
    const d = this.d, p = this.host.part, kids: (HTMLElement | null)[] = [];
    if (p === 'armor' || p === 'turret') {
      const list = p === 'armor' ? through(d) : through({ ...STOCK[1] });
      kids.push(h('table', { class: 'gtable' }, h('caption', null, p === 'armor' ? 'Damage that gets through to you' : 'Damage to a stock Drover'),
        h('tr', null, h('th', null, 'Weapon'), h('th', null, 'Front'), h('th', null, 'Side'), h('th', { tip: 'What the weapon is rated for. Thin plate can take more than this, because splinters get in too.' }, 'Rated')),
        list.map((w) => h('tr', { class: p === 'turret' && WEAPONS[d.weapon].name === w.name ? 'on' : '' }, h('td', null, w.name), [w.front, w.side, w.full].map((v) => h('td', { class: 'num' }, v.toFixed(0)))))));
    }
    if (p === 'power' && d.drive === 'methane') kids.push(h('p', { class: 'dim' }, `Turns up to ${n0(redline(d))} rpm. Knocks above ${knockLimit(d).toFixed(1)} : 1. An ideal engine at ${d.compression} : 1 would turn ${(ottoEfficiency(d.compression) * 100).toFixed(0)}% of its fuel into work. This one manages ${(Math.max(...specOf(d).table.map((q) => q.eff)) * 100).toFixed(0)}% at best.`));
    kids.push(...warnings(d).map((w) => h('p', { class: 'alarm galarm' }, w)));
    const plain = isStock(d, this.host.slot), extra = fleetExtra(this.host.designs), go = startingFleet(this.host.designs, START_PARTS);
    kids.push(h('div', { class: 'gfair' },
      this.host.inMatch ? h('p', { class: 'dim' }, 'Changes apply to rovers you build from now on. Those already in the field stay as they are.')
        : h('p', { class: 'dim', tip: '<b>Fair start</b><p>You start with two rovers from the second slot, one from the first and one from the third. If your designs cost more than the stock four, the difference comes out of your 60 starting parts. If they cost less, you keep it. If 60 parts cannot cover it, your second rover from slot two stays behind and you get its cost back. If that is not enough, the slot three rover stays too, then the slot one rover.</p>' }, extra === 0 ? 'You start a match with 60 parts.' : go.slots.length < 4 ? h('b', null, `Your starting four cost ${n0(extra)} parts more than stock, and you have 60 to spend. You start with ${['', 'one rover', 'two rovers', 'three rovers'][go.slots.length]} and ${n0(go.parts)} parts.`) : `Your starting four cost ${n0(Math.abs(extra))} parts ${extra > 0 ? 'more' : 'less'} than stock, so you start with ${n0(60 - extra)} parts, not 60.`),
      plain ? null : h('button', { class: 'btn small', onclick: () => {
        Object.assign(d, cloneDesign(this.stock), { name: d.name });
        this.host.changed();
        this.refresh();
      } }, `Reset to stock ${this.stock.name}`)));
    fill(this.notes, kids);
  }

  // ---------------------------------------------------------------- numbers and curves

  private drawNumbers(): void {
    const mine = factsOf(this.d), was = new Map<string, Fact>(factsOf(this.stock).map((f) => [f.id, f]));
    fill(this.foot, mine.map((f) => {
      const s = was.get(f.id)!, diff = f.value - s.value, step = 0.5 * 10 ** -f.digits;
      const shown = Math.abs(diff) < step || (f.show === s.show) ? '' : `${diff > 0 ? '+' : '−'}${Math.abs(diff).toLocaleString('en-US', { minimumFractionDigits: f.digits, maximumFractionDigits: f.digits })}`;
      const val = h('b', { class: 'num' });
      val.innerHTML = `${f.show}${f.show === 'no limit' ? '' : ` <small>${f.unit}</small>`}`;
      return h('div', { class: 'fact', tabindex: 0, tip: f.tip }, h('span', null, f.label), val, h('em', { class: shown ? (diff * f.better > 0 ? 'good' : 'warn') : 'dim' }, shown || ' '));
    }));
    const keep = this.right.scrollTop;
    fill(this.right,
      h('div', { class: 'gtitle' }, h('div', { class: 'key' }, h('span', null, h('i', { class: 'k-mine' }), this.d.name), h('span', null, h('i', { class: 'k-stock' }), `stock ${this.stock.name}`)),
        h('button', { class: 'btn small', 'aria-pressed': String(this.table), onclick: () => {
          this.table = !this.table;
          this.drawNumbers();
        } }, this.table ? 'Curves' : 'Table')),
      this.table ? this.numbersTable() : [this.shaftChart(), this.pushChart()]);
    this.right.scrollTop = keep;
  }

  private numbersTable(): HTMLElement {
    const d = this.d, top = redline(d), e = d.drive === 'methane';
    const rows = Array.from({ length: 13 }, (_, i) => shaftPoint(d, Math.max(e ? 700 : 100, (top * (i + 1)) / 13)));
    return h('table', { class: 'gtable' }, h('caption', null, 'At full throttle'),
      h('tr', null, ['rpm', 'N·m', 'kW', e ? 'm/s piston' : 'heat kW', 'work %'].map((t) => h('th', null, t))),
      rows.map((q) => h('tr', null, [n0(q.rpm), n0(q.torque), n0(q.power / 1000), e ? q.pistonSpeed.toFixed(1) : ((q.power / Math.max(0.05, q.eff)) * q.coolant / 1000).toFixed(1), (q.eff * 100).toFixed(0)].map((t) => h('td', { class: 'num' }, t)))));
  }

  private shaftChart(): HTMLElement {
    const d = this.d, s = this.stock;
    const a = curve(d, 70), b = curve(s, 70);
    const heat = (q: { power: number; eff: number; coolant: number }) => (q.eff > 0.02 ? ((q.power / q.eff) * q.coolant) / 1000 : 0);
    const high = (f: (q: (typeof a)[0]) => number) => Math.max(...a.map(f), ...b.map(f)) * 1.12;
    const spec = specOf(d), shed = radiated(d.radiator, spec.tLimit, 12) / 1000;
    const xMax = Math.max(redline(d), redline(s));
    const tMax = high((q) => q.torque), pMax = high((q) => q.power / 1000), hMax = Math.max(high(heat), shed * 1.15);
    const tall = innerHeight < 800 ? 60 : 82;
    const pair = (f: (q: (typeof a)[0]) => number) => [
      { pts: b.map((q) => [q.rpm, f(q)] as [number, number]), kind: 'stock' as const }, { pts: a.map((q) => [q.rpm, f(q)] as [number, number]), kind: 'mine' as const }];
    return chart({
      width: 344, x: [0, xMax], xTicks: niceTicks(xMax, 4), xLabel: 'rpm',
      panes: [
        { title: 'Torque, N&middot;m', height: tall, max: tMax, ticks: niceTicks(tMax, 3), unit: '', lines: pair((q) => q.torque) },
        { title: 'Power, kW', height: tall, max: pMax, ticks: niceTicks(pMax, 3), unit: '', lines: pair((q) => q.power / 1000) },
        { title: 'Heat into the coolant, kW', height: tall * 0.75, max: hMax, ticks: niceTicks(hMax, 2), unit: '', lines: [...pair(heat), { pts: [[0, shed], [xMax, shed]], kind: 'limit', label: 'most the radiators can shed', at: xMax * 0.3 }] },
      ],
      idle: 'Move along the curves to read them.',
      read: (rpm) => {
        if (rpm > redline(d)) return `<b>${n0(rpm)} rpm</b> is past this ${d.drive === 'methane' ? "engine's" : "motor's"} redline.`;
        const q = shaftPoint(d, Math.max(d.drive === 'methane' ? 700 : 60, rpm));
        return `<b>${n0(q.rpm)} rpm:</b> ${n0(q.torque)} N&middot;m, ${n0(q.power / 1000)} kW, ${n0(heat(q))} kW of heat. ${d.drive === 'methane' ? `Fills ${(q.ve * 100).toFixed(0)}% of each cylinder, piston at ${q.pistonSpeed.toFixed(1)} m/s, ` : ''}${(q.eff * 100).toFixed(0)}% of the ${d.drive === 'methane' ? 'fuel' : 'charge'} becomes work.`;
      },
    });
  }

  private pushChart(): HTMLElement {
    const d = this.d, spec = specOf(d), m = spec.mass, W = m * 3.71;
    const xMax = 90;
    const gears = d.gears.map((_, g) => {
      const pts: [number, number][] = [];
      for (let k = 0; k <= 90; k += 1.5) {
        const f = wheelForce(spec, g, k / 3.6);
        if (f.force <= 0 && k > 0) break;
        pts.push([k, f.force / 1000]);
      }
      return pts;
    });
    const sand = traction(d, m, SAND), firm = traction(d, m, FIRM);
    const hill = (grade: number) => { const c = 1 / Math.sqrt(1 + grade * grade); return (W * grade * c + traction(d, m, FIRM, c).drag) / 1000; };
    const flat = (v: number): [number, number][] => [[0, v], [xMax, v]];
    const grip = sand.max / 1000;
    const max = Math.max(hill(0.35) * 1.25, Math.min(Math.max(...gears.map((g) => g[0]?.[1] ?? 0)), grip * 1.7) * 1.1, grip * 1.15);
    const at = (g: [number, number][]) => g[Math.min(g.length - 1, Math.floor(g.length * 0.72))]?.[0] ?? 0;
    return chart({
      width: 344, x: [0, xMax], xTicks: [0, 20, 40, 60, 80], xLabel: 'km/h',
      panes: [{
        title: 'Push at the wheels in each gear, kN', height: innerHeight < 800 ? 110 : 150, max, ticks: niceTicks(max, 4), unit: '',
        lines: [
          { pts: flat(firm.drag / 1000), kind: 'ref', label: 'flat, firm ground', at: 0, below: true },
          { pts: flat(hill(0.35)), kind: 'ref', label: '35% hill', at: xMax },
          { pts: flat(grip), kind: 'limit', label: 'wheels spin above this on sand', at: xMax },
          ...gears.map((g, i) => ({ pts: g, kind: 'mine' as const, label: `${i + 1}`, at: at(g) })),
        ],
      }],
      idle: 'Where a gear crosses a dashed line is the fastest it can go there.',
      read: (k) => {
        const f = d.gears.map((_, g) => ({ g, ...wheelForce(spec, g, k / 3.6) })).sort((p, q) => q.force - p.force)[0];
        if (f.force <= 0) return `<b>${n0(k)} km/h:</b> beyond the last gear.`;
        const spare = Math.max(0, Math.min(f.force, firm.max) - firm.drag) / W;
        return `<b>${n0(k)} km/h, gear ${f.g + 1}:</b> ${(f.force / 1000).toFixed(1)} kN at ${n0(f.rpm)} rpm. Holds this speed up a ${(100 * spare / Math.sqrt(Math.max(0.01, 1 - spare * spare))).toFixed(0)}% slope${f.force > sand.max ? ', but would spin its wheels on sand' : ''}.`;
      },
    });
  }

  // ---------------------------------------------------------------- labels pinned to the 3D parts

  private placeSel(): void {
    this.tagEls.forEach((el, id) => el.setAttribute('aria-pressed', String(id === this.host.part)));
  }
  place(list: Tagged[]): void {
    const seen = new Set<string>(), box = this.insets();
    const put: [number, number][] = [];
    for (const t of [...list].sort((a, b) => +(b.id === this.host.part) - +(a.id === this.host.part))) {
      const key = t.text ? `${t.id}:${t.text}` : t.id;
      if (t.id === 'chassis') continue;
      seen.add(key);
      let el = this.tagEls.get(key);
      const text = t.text ?? partName(t.id as PartName, this.d);
      if (!el) {
        el = t.text ? h('span', { class: 'gcall' }, text) : h('button', { class: 'gtag', onclick: () => this.pick(this.host.part === t.id ? null : (t.id as PartName)) }, text);
        this.tagEls.set(key, el);
        this.tags.append(el);
        this.placeSel();
      } else if (el.textContent !== text) el.textContent = text;
      // A label under a panel would only show through it.
      const on = t.on && t.x > box.l + 24 && t.x < innerWidth - box.r - 24 && t.y < innerHeight - box.b;
      el.style.visibility = on ? '' : 'hidden';
      // Labels that would land on each other step down out of the way.
      let y = Math.max(t.y, 104);
      if (on) {
        for (let k = 0; k < 4; k++) {
          const hit = put.find(([px, py]) => Math.abs(px - t.x) < 84 && Math.abs(py - y) < 28);
          if (!hit) break;
          y = hit[1] + 29;
        }
        put.push([t.x, y]);
      }
      el.style.transform = `translate(${t.x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, ${t.id === 'gearbox' ? '20%' : '-120%'})`;
    }
    for (const [k, el] of this.tagEls) if (!seen.has(k)) {
      el.remove();
      this.tagEls.delete(k);
    }
  }
}

export { heatOf, massOf, costOf, TREADS };

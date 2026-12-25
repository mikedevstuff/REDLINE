/** The test drive: your design and the stock one, side by side on the same sand and the same hill. */
import * as THREE from 'three';
import type { Battlefield } from '../render/battlefield';
import { ROVER_SCALE } from '../render/battlefield';
import { COURSE, PROVING_SEED, Run, Trial } from '../sim/proving';
import { terrainFor } from '../sim/map';
import { Design, T_LIMIT } from '../sim/vehicle';
import { FRAME, FRAME_SIZE } from '../sim/types';
import { GAP, L, R, chart } from './chart';
import { ICON, fill, h, n0, pct, svg } from './dom';

const SPEED_H = 78, GROUND_H = 40, WIDTH = 420;

export function verdict(d: Design, a: Run, b: Run, same: boolean): string {
  if (same) return `This is the stock ${d.name}, so both drive alike: ${a.top === null ? 'neither makes the hill' : `${a.top.toFixed(1)} s to the top`}. Change something and come back.`;
  const tell = (r: Run) => (r.reached < 5 ? 'never pulled out of the sand' : r.top === null && r.sand !== null ? (r.reached < COURSE.sand + 8 ? 'could not start up the hill' : `stuck ${n0(r.reached - COURSE.sand)} m up the hill`) : r.top === null ? `stopped after ${n0(r.reached)} m` : `reached the top in ${r.top.toFixed(1)} s`);
  const why: string[] = [];
  if (a.reached < 5) why.push('First gear cannot push harder than the sand drags. Try a shorter final drive, more torque or less mass.');
  else {
    if (a.cut) why.push(`It overheated and lost most of its power${b.cut ? ', and so did the stock one' : ''}.`);
    if (a.slipSand > b.slipSand + 0.15) why.push(`Its wheels spun more on the sand, up to ${pct(a.slipSand)} slip.`);
    else if (a.slipSand < b.slipSand - 0.15) why.push(`It dug in cleanly, with ${pct(a.slipSand)} slip at worst against ${pct(b.slipSand)}.`);
    if (a.sand === null) why.push('It never got as far as the hill.');
    else if (a.climb !== null && b.climb !== null && Math.abs(a.climb - b.climb) > 0.8) why.push(`It climbed at ${n0(a.climb * 3.6)} km/h from a standing start. Stock managed ${n0(b.climb * 3.6)}.`);
    else if (a.climb === null && b.climb !== null) why.push(`${a.cut ? '' : 'From a standstill it needs more push at the wheels or more grip. '}Stock climbed at ${n0(b.climb * 3.6)} km/h.`);
    if (Math.abs(a.used - b.used) > 0.04) why.push(`It used ${pct(a.used)} of its ${d.drive === 'methane' ? 'tank' : 'battery'}. Stock used ${pct(b.used)}.`);
  }
  if (!why.filter(Boolean).length) why.push(`Little between them on the sand or the hill.`);
  return `Yours ${tell(a)}. Stock ${tell(b)}. ${why.filter(Boolean).slice(0, 3).join(' ')}`;
}

export class ProvingUi {
  readonly root = h('div', { class: 'garage' });
  private cards = [h('div', { class: 'panel gcar' }), h('div', { class: 'panel gcar' })];
  private names = [h('span', { class: 'gcall us' }, 'Yours'), h('span', { class: 'gcall' }, 'Stock')];
  private dots: SVGCircleElement[] = [];
  private say = h('p', { class: 'gverdict', role: 'status' });
  private play = h('button', { class: 'iconbtn', 'aria-label': 'Play or pause' });
  private speeds = h('div', { class: 'seg', role: 'group', 'aria-label': 'Speed' });
  private was: boolean | null = null;
  private ground: (s: number) => number;
  private done = false;

  constructor(private field: Battlefield, private trial: Trial, private design: Design, private same: boolean, readonly leave: () => void) {
    const T = terrainFor(PROVING_SEED), hx = Math.cos(COURSE.heading), hz = Math.sin(COURSE.heading);
    const y0 = T.at(COURSE.x, COURSE.z);
    this.ground = (s) => T.at(COURSE.x + hx * s, COURSE.z + hz * s) - y0;
    const lines = [0, 1].map((k) => {
      const F = trial.battle.frames, pts: [number, number][] = [[0, 0]];
      for (let f = 0; f < trial.battle.frameCount; f++) {
        const s = this.dist(f, k);
        if (s > pts[pts.length - 1][0] + 1.5 && s < COURSE.length) pts.push([s, F[(f * 2 + k) * FRAME_SIZE + FRAME.speed] * 3.6]);
      }
      return pts;
    });
    const top = Math.max(60, ...lines.flat().map((p) => p[1])) * 1.1;
    const steps = Array.from({ length: 70 }, (_, i) => (i / 69) * COURSE.length);
    const g = steps.map((s) => [s, this.ground(s)] as [number, number]);
    this.gMax = Math.max(...g.map((p) => p[1])) * 1.15;
    this.gMin = Math.min(...g.map((p) => p[1]));
    const at = (pts: [number, number][], x: number) => pts.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a));
    const graph = chart({
      width: WIDTH, x: [0, COURSE.length], xTicks: [0, 100, 200, 300], xLabel: 'meters', mark: { x: COURSE.sand, label: 'stop' },
      panes: [
        { title: 'Speed, km/h', height: SPEED_H, max: top, ticks: [0, 20, 40, 60].filter((t) => t < top), unit: '', lines: [{ pts: lines[1], kind: 'stock' }, { pts: lines[0], kind: 'mine' }] },
        { title: 'The course: loose sand, a stop, then a 1 in 3 hill', height: GROUND_H, max: this.gMax, min: this.gMin, ticks: [0, 20].filter((t) => t < this.gMax), unit: '', lines: [{ pts: g, kind: 'ref' }] },
      ],
      idle: 'Solid is yours, dashed is stock.',
      read: (x) => `<b>${n0(x)} m:</b> yours ${lines[0][lines[0].length - 1][0] < x - 4 ? 'stopped' : `${n0(at(lines[0], x)[1])} km/h`}, stock ${lines[1][lines[1].length - 1][0] < x - 4 ? 'stopped' : `${n0(at(lines[1], x)[1])} km/h`}.`,
    });
    const el = graph.querySelector('svg')!;
    this.dots = [1, 0].map((k) => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('r', '4.5');
      c.setAttribute('class', k ? 'd-stock' : 'd-mine');
      el.append(c);
      return c;
    }).reverse();
    this.play.addEventListener('click', () => {
      if (!field.playing && field.time >= trial.battle.duration - 0.01) field.seek(0);
      field.playing = !field.playing;
    });
    this.drawSpeeds();
    const mid = h('div', { class: 'panel gcar' }, this.say, graph, h('div', { class: 'gacts' }, this.play, this.speeds, h('div', { class: 'grow' }), h('button', { class: 'btn go', onclick: leave }, 'Back to the Garage')));
    this.root.append(...this.names, h('header', { class: 'ghead' }, h('h1', null, `Proving ground: ${design.name}`)), h('div', { class: 'gtwo' }, this.cards[0], mid, this.cards[1]));
    this.names.forEach((n) => (n.style.pointerEvents = 'none'));
  }
  private gMax = 1;
  private gMin = 0;

  private dist(f: number, k: number): number {
    const F = this.trial.battle.frames, p = (f * 2 + k) * FRAME_SIZE, u = this.trial.battle.units[k];
    return Math.hypot(F[p + FRAME.x] - u.x, F[p + FRAME.z] - u.z);
  }
  private drawSpeeds(): void {
    fill(this.speeds, [0.5, 1, 2].map((s) => h('button', { 'aria-pressed': String(this.field.speed === s), onclick: () => {
      this.field.speed = s;
      this.drawSpeeds();
    } }, s === 0.5 ? '½×' : `${s}×`)));
  }

  update(camera: THREE.Camera): void {
    const f = this.field, units = [...f.units.values()], end = f.time >= this.trial.battle.duration - 0.05;
    if (this.was !== f.playing) {
      this.was = f.playing;
      fill(this.play, svg(f.playing ? ICON.pause : end ? ICON.again : ICON.play));
    }
    if (end && !this.done) {
      this.done = true;
      this.say.textContent = verdict(this.design, this.trial.runs[0], this.trial.runs[1], this.same);
    } else if (!end && !this.say.textContent) this.say.textContent = 'Same start, same sand, a stop at the line, then the same hill.';
    const v = new THREE.Vector3();
    units.forEach((u, k) => {
      const lim = T_LIMIT[u.design.drive];
      const row = (n: string, val: string, cls = '') => h('div', { class: `kv ${cls}` }, h('span', null, n), h('span', null, val));
      fill(this.cards[k], h('h2', { class: k ? '' : 'us' }, k ? u.design.name : `Your ${u.design.name}`),
        row('Speed', `${n0(u.speed * 3.6)} km/h`), row('Gear', String(u.gear + 1)), row('Shaft', `${n0(u.rpm)} rpm, ${pct(u.load)} load`),
        row('Wheel slip', pct(u.slip), u.slip > 0.3 ? 'warn' : ''), row(u.design.drive === 'methane' ? 'Coolant' : 'Motor', `${n0(u.tempK - 273)} °C of ${lim - 273}`, u.hot ? 'them' : u.tempK > lim - 20 ? 'warn' : ''),
        row(u.design.drive === 'methane' ? 'Methane left' : 'Charge left', u.design.drive === 'methane' ? `${u.store.toFixed(1)} kg` : `${u.store.toFixed(1)} kWh`),
        h('div', { class: 'cap' }, u.hot ? 'Overheated: power cut to 38% or less' : u.slip > 0.5 ? 'Digging itself in' : u.slip > 0.3 ? 'Wheels spinning' : u.speed < 0.3 && f.time > 3 && !end ? 'Stuck' : ' '));
      v.set(u.x, terrainFor(PROVING_SEED).at(u.x, u.z) + 2.9 * ROVER_SCALE, u.z).project(camera);
      this.names[k].style.transform = `translate(${((v.x + 1) / 2) * innerWidth}px, ${((1 - v.y) / 2) * innerHeight}px) translate(-50%, -100%)`;
      this.names[k].style.visibility = v.z < 1 ? '' : 'hidden';
      const st = this.trial.battle.units[k], s = Math.min(COURSE.length, Math.hypot(u.x - st.x, u.z - st.z));
      const top = SPEED_H + GAP + GAP - 4;
      this.dots[k].setAttribute('cx', String(L + (s / COURSE.length) * (WIDTH - L - R)));
      this.dots[k].setAttribute('cy', String(top + GROUND_H - ((this.ground(s) - this.gMin) / (this.gMax - this.gMin)) * GROUND_H));
    });
  }
}

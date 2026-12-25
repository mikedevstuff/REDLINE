import type { Battlefield, UnitState } from '../render/battlefield';
import type { BattleEvent } from '../sim/types';
import { specOf } from '../sim/vehicle';
import { ICON, fill, h, svg } from './dom';
import { eventText } from './words';

export interface BattleHost {
  field: Battlefield;
  auto: boolean;
  setAuto(on: boolean): void;
  finish(): void;
  watched(): UnitState | null;
}

/** Playback controls, commentary, and the dashboard of the rover being watched. */
export class BattleView {
  private reel = h('section', { class: 'panel reel', 'aria-label': 'Battle playback' });
  private feed = h('div', { class: 'feed', 'aria-live': 'polite' });
  private gaugeBox = h('div', { class: 'panel gauge' });
  private gauge = h('canvas', { width: 416, height: 210 }) as HTMLCanvasElement;
  private playBtn = h('button', { class: 'iconbtn', 'aria-label': 'Play or pause' });
  private track = h('div', { class: 'track', role: 'slider', 'aria-label': 'Battle time', tabindex: 0 });
  private done = h('div', { class: 'done' });
  private head = h('div', { class: 'head' });
  private right = h('div', { style: 'display:flex;gap:8px;align-items:center' });
  private lines: { el: HTMLElement; until: number }[] = [];
  private wasPlaying: boolean | null = null;

  constructor(private host: BattleHost) {}

  mount(root: HTMLElement): void {
    const b = this.host.field.battle!;
    this.gaugeBox.append(this.gauge);
    const marks = b.events.filter((e) => e.k === 'kill' || e.k === 'capture' || e.k === 'wreck' || (e.k === 'hit' && e.damage > 4)).map((e) => {
      const side = e.k === 'capture' || e.k === 'wreck' ? e.side : (e as { from: string }).from.startsWith('M') ? 0 : 1;
      const m = h('div', { class: `ev s${side}` });
      m.style.left = `${(e.t / b.duration) * 100}%`;
      m.style.height = e.k === 'kill' ? '13px' : e.k === 'capture' || e.k === 'wreck' ? '9px' : '4px';
      return m;
    });
    fill(this.track, marks, this.done, this.head);
    const seek = (e: PointerEvent) => {
      const r = this.track.getBoundingClientRect();
      this.clearFeed();
      this.host.field.seek(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * b.duration);
    };
    this.track.addEventListener('pointerdown', (e) => {
      this.track.setPointerCapture(e.pointerId);
      const was = this.host.field.playing;
      this.host.field.playing = false;
      seek(e);
      const move = (ev: PointerEvent) => seek(ev);
      const up = () => {
        this.track.removeEventListener('pointermove', move);
        this.host.field.playing = was && this.host.field.time < b.duration;
      };
      this.track.addEventListener('pointermove', move);
      this.track.addEventListener('pointerup', up, { once: true });
    });
    this.track.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowLeft' ? -2 : e.key === 'ArrowRight' ? 2 : 0;
      if (!d) return;
      e.stopPropagation();
      this.clearFeed();
      this.host.field.seek(this.host.field.time + d);
    });
    this.playBtn.addEventListener('click', () => this.toggle());
    this.renderRight();
    fill(this.reel, this.playBtn, this.track, this.right);
    root.append(this.feed, this.gaugeBox, this.reel);
    this.update();
  }

  private renderRight(): void {
    const f = this.host.field;
    fill(this.right,
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Speed' }, [0.5, 1, 2].map((s) => h('button', {
        'aria-pressed': String(f.speed === s), onclick: () => {
          f.speed = s;
          this.renderRight();
        },
      }, s === 0.5 ? '½×' : `${s}×`))),
      h('button', { class: 'btn small', 'aria-pressed': String(this.host.auto), tip: '<b>Camera</b><p>Auto follows the action. Drag the view at any time to take over, and press this to hand it back.</p>', onclick: () => this.host.setAuto(!this.host.auto) }, svg(ICON.eye), this.host.auto ? ' Auto' : ' Free'),
      h('button', { class: 'btn small go', onclick: () => this.host.finish() }, 'Report'));
  }
  refresh(): void {
    this.renderRight();
  }

  toggle(): void {
    const f = this.host.field;
    if (!f.battle) return;
    if (!f.playing && f.time >= f.battle.duration - 0.01) {
      this.clearFeed();
      f.seek(0);
    }
    f.playing = !f.playing;
  }

  say(e: BattleEvent): void {
    const t = eventText(e, (id) => {
      const u = this.host.field.units.get(id);
      return !u ? id : u.fixed ? 'base gun' : `${id} ${u.design.name}`;
    });
    if (!t) return;
    // Never name an enemy the player has not seen.
    if (!this.host.field.reveal && (e.k === 'retreat' || e.k === 'dry') && !this.seen(e.unit)) return;
    const el = h('p', { class: t.side === 0 ? 'us' : t.side === 1 ? 'them' : '' }, t.text);
    this.feed.append(el);
    this.lines.push({ el, until: this.host.field.time + 9 });
    while (this.lines.length > 6) this.lines.shift()!.el.remove();
  }
  private seen(id: string): boolean {
    const u = this.host.field.units.get(id);
    return !!u && this.host.field.isVisible(u);
  }
  private clearFeed(): void {
    this.lines.forEach((l) => l.el.remove());
    this.lines = [];
  }

  update(): void {
    const f = this.host.field, b = f.battle;
    if (!b) return;
    const p = `${(f.time / b.duration) * 100}%`;
    this.done.style.width = p;
    this.head.style.left = p;
    if (this.wasPlaying !== f.playing) {
      this.wasPlaying = f.playing;
      fill(this.playBtn, svg(f.playing ? ICON.pause : f.time >= b.duration - 0.01 ? ICON.again : ICON.play));
    }
    while (this.lines.length && this.lines[0].until < f.time) this.lines.shift()!.el.remove();
    this.drawGauge(this.host.watched());
  }

  /** Rev counter and temperature for one rover, from the simulation's own numbers. */
  private drawGauge(u: UnitState | null): void {
    this.gaugeBox.style.display = u ? '' : 'none';
    if (!u) return;
    const c = this.gauge.getContext('2d')!;
    const W = 416, H = 210;
    c.clearRect(0, 0, W, H);
    const spec = specOf(u.design);
    const ink = '#f2eadf', dim = 'rgba(242,234,223,.4)', hot = '#f07c4e';
    const font = (n: number, w = 600) => `${w} ${n}px Bahnschrift, "DIN Alternate", "Roboto Condensed", "Liberation Sans Narrow", "Arial Narrow", sans-serif`;
    const dial = (cx: number, cy: number, r: number, v: number, redFrom: number, big: string, small: string) => {
      const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, at = (k: number) => a0 + (a1 - a0) * Math.max(0, Math.min(1.03, k));
      c.lineWidth = 3;
      c.strokeStyle = dim;
      c.beginPath();
      c.arc(cx, cy, r, a0, at(redFrom));
      c.stroke();
      c.strokeStyle = hot;
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, r - 1.5, at(redFrom), a1);
      c.stroke();
      c.lineWidth = 2;
      for (let i = 0; i <= 10; i++) {
        const a = at(i / 10), q = i % 2 ? 6 : 12;
        c.strokeStyle = i / 10 >= redFrom ? hot : ink;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
        c.lineTo(cx + Math.cos(a) * (r - 5 - q), cy + Math.sin(a) * (r - 5 - q));
        c.stroke();
      }
      const a = at(v);
      c.strokeStyle = v >= redFrom ? hot : ink;
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(cx - Math.cos(a) * 10, cy - Math.sin(a) * 10);
      c.lineTo(cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14));
      c.stroke();
      c.textAlign = 'center';
      c.fillStyle = v >= redFrom ? hot : ink;
      c.font = font(27);
      c.fillText(big, cx, cy + r * 0.62);
      c.fillStyle = '#b9aa9a';
      c.font = font(19, 500);
      c.fillText(small, cx, cy + r * 0.62 + 22);
    };
    c.textAlign = 'left';
    c.fillStyle = u.side === 0 ? '#a9cfe2' : hot;
    c.font = font(25);
    c.fillText(`${u.id} ${u.design.name}`, 0, 22);
    c.textAlign = 'right';
    c.fillStyle = u.slip > 0.3 ? '#eebb5c' : '#b9aa9a';
    c.font = font(21, 500);
    c.fillText(u.slip > 0.12 ? `wheel slip ${Math.round(u.slip * 100)}%` : `${(u.speed * 3.6).toFixed(0)} km/h, gear ${u.gear + 1}`, W, 22);
    const top = u.design.drive === 'methane' ? spec.redline * 1.12 : spec.redline * 1.05;
    dial(108, 128, 88, u.rpm / top, spec.redline / top, String(Math.round(u.rpm / 10) * 10), 'rpm');
    const lo = 215, hi = spec.tLimit * 1.08;
    dial(312, 128, 74, (u.tempK - lo) / (hi - lo), (spec.tLimit - lo) / (hi - lo), `${Math.round(u.tempK - 273)} °C`, u.hot ? 'power cut' : 'coolant');
  }
}

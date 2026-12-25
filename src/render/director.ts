import type { Battlefield, UnitState } from './battlefield';
import type { Rig } from './rig';
import type { BattleEvent } from '../sim/types';

const WEIGHT: Partial<Record<BattleEvent['k'], number>> = { kill: 10, capture: 5, wreck: 6, hit: 3, fire: 1.4, retreat: 1.5, overheat: 2, bogged: 2 };

/** Points the camera. The battle is already worked out, so it can be in place before something happens. */
export class Director {
  private until = 0;
  private focus = '';
  watching: string | null = null;

  constructor(private field: Battlefield, private rig: Rig) {}

  reset(): void {
    this.until = 0;
    this.focus = '';
  }

  private visible(id: string): UnitState | null {
    const u = this.field.units.get(id);
    return u && (u.side === 0 || this.field.isVisible(u)) ? u : null;
  }

  update(dt: number): void {
    const b = this.field.battle;
    if (!b) return;
    const t = this.field.time;
    if (t >= this.until || t < this.until - 14) this.pick(t);
    const u = this.focus ? this.field.units.get(this.focus) : null;
    if (u) this.rig.go({ x: u.x + Math.cos(u.heading) * u.speed * 1.2, z: u.z + Math.sin(u.heading) * u.speed * 1.2, yaw: this.rig.view.yaw + dt * 0.035 });
  }

  private pick(t: number): void {
    const b = this.field.battle!;
    let best: { id: string; other: string | null; score: number; t: number } | null = null;
    for (const e of b.events) {
      if (e.t < t || e.t > t + 7) continue;
      const w = WEIGHT[e.k];
      if (!w) continue;
      const ids = 'from' in e ? ['to' in e ? e.to : e.from, e.from] : 'unit' in e ? [e.unit] : [];
      if (e.k === 'capture' || e.k === 'wreck') {
        const near = [...this.field.units.values()].filter((u) => u.side === e.side && u.hp > 0 && this.visible(u.id)).sort((p, q) => q.speed - p.speed)[0];
        if (near) ids.push(near.id);
      }
      const shown = ids.map((i) => this.visible(i)).filter((x): x is UnitState => !!x);
      if (!shown.length) continue;
      const mine = shown.find((x) => x.side === 0) ?? shown[0];
      const score = w - (e.t - t) * 0.35 + (mine.id === this.focus ? 0.8 : 0);
      if (!best || score > best.score) best = { id: mine.id, other: ids.find((i) => i !== mine.id) ?? null, score, t: e.t };
    }
    if (!best) {
      const u = [...this.field.units.values()].filter((x) => x.side === 0 && !x.fixed && x.hp > 0).sort((p, q) => q.speed - p.speed)[0];
      if (!u) return;
      best = { id: u.id, other: null, score: 0, t };
    }
    const u = this.field.units.get(best.id)!;
    const o = best.other ? this.field.units.get(best.other) : null;
    const changed = this.focus !== best.id;
    this.focus = this.watching = best.id;
    this.until = t + (best.score > 2 ? Math.max(4, best.t - t + 2.5) : 4);
    if (!changed) return;
    // Stand behind and to one side, looking past the rover at whatever it faces.
    const face = o ? Math.atan2(o.z - u.z, o.x - u.x) : u.heading;
    const cut = Math.hypot(this.rig.view.x - u.x, this.rig.view.z - u.z) > 260;
    this.rig.go({ x: u.x, z: u.z, yaw: face + Math.PI + (u.side === 0 ? 0.55 : -0.55), pitch: 0.24, dist: o ? 84 : 66 }, cut);
  }
}

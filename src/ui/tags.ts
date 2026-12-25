import * as THREE from 'three';
import { SITES } from '../sim/map';
import { Battlefield, ROVER_SCALE, UnitState } from '../render/battlefield';
import { ICON, h, svg } from './dom';

/** Labels pinned to things in the world. */
export class Tags {
  private root = document.getElementById('tags')!;
  private sites = new Map<string, { el: HTMLElement; note: HTMLElement }>();
  private units = new Map<string, { el: HTMLElement; hp: HTMLElement; name: HTMLElement }>();
  onSite: (id: string) => void = () => {};
  onUnit: (id: string) => void = () => {};
  onHover: (site: string | null) => void = () => {};
  private v = new THREE.Vector3();
  hidden = false;

  constructor(private field: Battlefield) {
    for (const s of SITES) {
      const note = h('small');
      const el = h('div', {
        class: 'tag site nn',
        onclick: () => this.onSite(s.id),
        onpointerenter: () => this.onHover(s.id),
        onpointerleave: () => this.onHover(null),
      }, h('div', { class: 'in' }, h('span', { class: 'nm' }, svg(ICON[s.kind]), s.id), note));
      this.root.append(el);
      this.sites.set(s.id, { el, note });
    }
  }

  setNote(id: string, text: string): void {
    const n = this.sites.get(id)!.note;
    if (n.textContent !== text) n.textContent = text;
  }

  setTip(id: string, html: string): void {
    const el = this.sites.get(id)!.el;
    if (el.dataset.tip !== html) el.dataset.tip = html;
  }

  update(camera: THREE.PerspectiveCamera, selected: string | null, hover: string | null, ghosts: Set<string>): void {
    this.root.style.display = this.hidden ? 'none' : '';
    if (this.hidden) return;
    const T = this.field.ground.terrain;
    const w = innerWidth, hgt = innerHeight;
    const place = (el: HTMLElement, x: number, y: number, z: number, far: number) => {
      this.v.set(x, y, z);
      const d = camera.position.distanceTo(this.v);
      this.v.project(camera);
      const py = (-this.v.y * 0.5 + 0.5) * hgt;
      const on = this.v.z < 1 && Math.abs(this.v.x) < 1.05 && py > 84 && py < hgt + 30 && d < far;
      el.style.display = on ? '' : 'none';
      if (on) {
        el.style.transform = `translate(${((this.v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-this.v.y * 0.5 + 0.5) * hgt).toFixed(1)}px)`;
        el.style.zIndex = String(Math.max(1, 3000 - Math.round(d)));
      }
    };
    for (const s of SITES) {
      const t = this.sites.get(s.id)!;
      const o = this.field.owners[s.id];
      const cls = `tag site ${o === 0 ? 'n0' : o === 1 ? 'n1' : 'nn'}${hover === s.id ? ' hover' : ''}`;
      if (t.el.className !== cls) t.el.className = cls;
      place(t.el, s.x, T.at(s.x, s.z) + (s.kind === 'relay' ? 40 : 28), s.z, 2600);
    }
    const seen = new Set<string>();
    for (const u of this.field.units.values()) {
      if (!this.field.isVisible(u)) continue;
      seen.add(u.id);
      let t = this.units.get(u.id);
      if (!t) {
        const hp = h('i'), name = h('span');
        const el = h('div', { class: 'tag unit', onclick: () => this.onUnit(u.id) }, h('div', { class: 'in' }, name, h('div', { class: 'hp' }, hp)));
        this.root.append(el);
        t = { el, hp, name };
        this.units.set(u.id, t);
      }
      const label = this.label(u);
      if (t.name.textContent !== label) t.name.textContent = label;
      t.hp.style.width = `${Math.round((u.hp / u.maxHp) * 100)}%`;
      const cls = `tag unit n${u.side}${selected === u.id ? ' sel' : ''}${ghosts.has(u.id) ? ' ghost' : ''}`;
      if (t.el.className !== cls) t.el.className = cls;
      place(t.el, u.x, T.at(u.x, u.z) + 3.3 * ROVER_SCALE, u.z, 1700);
    }
    for (const [id, t] of this.units) if (!seen.has(id)) {
      t.el.remove();
      this.units.delete(id);
    }
  }
  private label(u: UnitState): string {
    return u.fixed ? 'Base gun' : `${u.id} ${u.design.name}`;
  }
}

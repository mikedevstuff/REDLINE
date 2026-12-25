import * as THREE from 'three';
import { Design, sustainedLoad } from '../sim/vehicle';
import { clamp } from '../sim/terrain';
import { Builder } from './build';
import { ROVER_SCALE, litMaterial } from './battlefield';
import { Cutaway, engineCutaway, gearCutaway, motorCutaway } from './cutaway';
import { PartName, RoverModel, roverModel } from './rover';
import type { Stage } from './stage';

export interface Tagged { id: string; text?: string; x: number; y: number; on: boolean }
interface Piece { name: PartName; mesh: THREE.Object3D; home: THREE.Vector3; out: THREE.Vector3; mat: THREE.MeshStandardMaterial; heat: { value: number }; tip: THREE.Vector3 }

/** Where the camera looks, in rover metres, and from how far. */
const LOOK: Record<PartName | 'all', { at: [number, number, number]; dist: number; yaw?: number; pitch?: number }> = {
  all: { at: [0, 1.85, 0], dist: 28 },
  chassis: { at: [0, 1, 0], dist: 18 }, power: { at: [0, 0, 0], dist: 9 }, gearbox: { at: [0, 0, 0], dist: 9 },
  tanks: { at: [-1.6, 1.6, 0], dist: 17 }, armor: { at: [1, 1.9, 0], dist: 20 }, radiator: { at: [-0.9, 1.4, 0.6], dist: 18 },
  turret: { at: [0.7, 2.7, 0], dist: 18 }, wheels: { at: [0.2, 0.6, 0.9], dist: 19 },
};
const CUT_SCALE = 5.4;

/** The rover on its stand: apart, together, or opened up to show the works. */
/** Not quite centered on the part, so the rest of the rover stays in the picture. */
const FOLLOW = new THREE.Vector3(0.7, 0.95, 0.6);

export class GarageView {
  readonly group = new THREE.Group();
  /** 0 together, 1 fully apart. */
  private open = 0;
  wantOpen = 1;
  private pieces: Piece[] = [];
  private lines: THREE.LineSegments;
  private cut: Cutaway | null = null;
  private cutKind = '';
  private angle = 0;
  part: PartName | null = null;
  private model: RoverModel | null = null;
  private yaw = 0.9;
  private pitch = 0.2;
  private dist = 30;
  private want = { yaw: 0.9, pitch: 0.2, dist: 28 };
  private look = new THREE.Vector3(0, 3, 0);
  private lookTo = new THREE.Vector3(0, 3, 0);
  private pointers = new Map<number, [number, number]>();
  private pinch = 0;
  active = false;
  lastInput = 0;
  /** Room taken by panels on each edge, px. */
  inset = { l: 0, r: 0, b: 0 };
  /** Shaft speed for the cutaway, turns a second. */
  pace = 0.5;

  constructor(private stage: Stage, canvas: HTMLElement) {
    this.lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf2eadf, transparent: true, opacity: 0.34 }));
    this.lines.frustumCulled = false;
    const b = new Builder();
    b.tube(5.1, 5.1, 0.1, [0.2, 0.185, 0.17], 0, -0.02, 0, 'y', 48);
    b.tube(5.2, 5.2, 0.06, [0.32, 0.3, 0.27], 0, -0.05, 0, 'y', 48);
    for (const z of [1, -1]) b.box(6.4, 0.03, 0.5, [0.27, 0.25, 0.23], 0, 0.035, z * 1.25);
    const stand = new THREE.Mesh(b.geometry(), litMaterial({ uHeat: { value: 0 }, uLamp: { value: 1 } }, { roughness: 0.85, metalness: 0.1 }));
    stand.receiveShadow = true;
    this.group.scale.setScalar(ROVER_SCALE);
    this.group.add(stand, this.lines);
    this.group.visible = false;
    stage.scene.add(this.group);

    canvas.addEventListener('pointerdown', (e) => this.active && this.pointers.set(e.pointerId, [e.clientX, e.clientY]));
    canvas.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p || !this.active) return;
      const dx = e.clientX - p[0], dy = e.clientY - p[1];
      this.pointers.set(e.pointerId, [e.clientX, e.clientY]);
      this.lastInput = performance.now();
      if (this.pointers.size === 2) {
        const [a, c] = [...this.pointers.values()], d = Math.hypot(a[0] - c[0], a[1] - c[1]);
        if (this.pinch) this.zoom(this.pinch / d);
        this.pinch = d;
        return;
      }
      this.want.yaw += dx * 0.006;
      this.want.pitch = clamp(this.want.pitch + dy * 0.004, 0.02, 1.3);
    });
    const drop = (e: PointerEvent) => {
      this.pointers.delete(e.pointerId);
      this.pinch = 0;
    };
    canvas.addEventListener('pointerup', drop);
    canvas.addEventListener('pointercancel', drop);
    canvas.addEventListener('wheel', (e) => this.active && this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0014)), { passive: true });
  }
  private zoom(k: number): void {
    this.lastInput = performance.now();
    this.want.dist = clamp(this.want.dist * k, 7, 60);
  }

  enter(x: number, y: number, z: number): void {
    this.active = this.group.visible = true;
    this.group.position.set(x, y + 0.1, z);
    this.group.rotation.y = 0;
    this.open = 0;
    this.select(null);
    this.yaw = 1.75;
    this.want.yaw = 1.05;
    this.pitch = this.want.pitch = 0.17;
    this.dist = 30;
    this.look.copy(this.lookTo);
  }
  leave(): void {
    this.active = this.group.visible = false;
    this.pointers.clear();
    this.stage.camera.clearViewOffset();
    this.viewKey = '';
  }

  setDesign(d: Design): void {
    const m = roverModel(d, 0);
    if (m !== this.model) {
      this.model = m;
      for (const p of this.pieces) {
        this.group.remove(p.mesh);
        p.mat.dispose();
      }
      this.pieces = [];
      const add = (name: PartName, geo: THREE.BufferGeometry, home: THREE.Vector3, out: THREE.Vector3, tip: THREE.Vector3, hubs?: [number, number, number][]) => {
        const heat = { value: 0 }, mat = litMaterial({ uHeat: heat, uLamp: { value: 2.4 } });
        const holder = new THREE.Group();
        if (hubs) for (const h of hubs) {
          const w = new THREE.Mesh(geo, mat);
          w.position.set(...h);
          w.castShadow = w.receiveShadow = true;
          holder.add(w);
        } else {
          const w = new THREE.Mesh(geo, mat);
          w.castShadow = w.receiveShadow = true;
          holder.add(w);
        }
        this.group.add(holder);
        this.pieces.push({ name, mesh: holder, home, out, mat, heat, tip });
      };
      const zero = new THREE.Vector3();
      for (const p of m.parts) {
        const home = p.name === 'turret' ? new THREE.Vector3(...m.turretAt) : zero.clone();
        const s = p.geo.boundingBox ?? (p.geo.computeBoundingBox(), p.geo.boundingBox!);
        const tip = s.getCenter(new THREE.Vector3());
        tip.y = s.max.y;
        if (p.name === 'gearbox') tip.y = s.min.y - 0.05;
        if (p.name === 'radiator') { // Its wings go to both sides.
          const [l, r] = [1, -1].map((side) => halfOf(p.geo, side));
          add('radiator', l, home, new THREE.Vector3(-0.35, 0.1, 1.25), new THREE.Vector3(tip.x, tip.y, s.max.z));
          add('radiator', r, home, new THREE.Vector3(-0.35, 0.1, -1.25), new THREE.Vector3(tip.x, tip.y, s.min.z));
        } else add(p.name, p.geo, home, new THREE.Vector3(...p.explode), tip);
      }
      for (const s of [1, -1]) {
        const hubs = m.hubs.filter((h) => Math.sign(h[2]) === s);
        add('wheels', m.wheel, zero, new THREE.Vector3(0, 0, s * 0.95), new THREE.Vector3(1.42, d.tireR * 2, s * Math.abs(hubs[0][2])), hubs);
      }
    }
    const glow = clamp(1.15 - sustainedLoad(d), 0, 1);
    for (const p of this.pieces) if (p.name === 'radiator') p.heat.value = glow;
    this.buildCut(d);
  }

  private design: Design | null = null;
  private buildCut(d: Design): void {
    this.design = d;
    const kind = this.part === 'power' ? JSON.stringify([d.drive, d.bore, d.stroke, d.cylinders, d.compression, d.motorKw]) : this.part === 'gearbox' ? JSON.stringify([d.gears, d.final]) : '';
    if (kind === this.cutKind) return;
    this.cutKind = kind;
    const had = !!this.cut;
    if (this.cut) {
      this.group.remove(this.cut.group);
      this.cut.dispose();
      this.cut = null;
    }
    if (!kind) return;
    this.cut = this.part === 'gearbox' ? gearCutaway(d) : d.drive === 'methane' ? engineCutaway(d) : motorCutaway(d);
    const k = CUT_SCALE / ROVER_SCALE;
    this.cut.group.scale.setScalar(k);
    this.cut.group.position.copy(this.cut.mid).multiplyScalar(-k).add(new THREE.Vector3(0, 2.1, 0));
    this.group.add(this.cut.group);
    // A bigger engine is seen from further back, so it stays between the panels.
    if (this.want.dist < this.cutDist() || had) this.want.dist = this.cutDist();
  }
  private cutDist(): number {
    return this.cut ? clamp(this.cut.size * CUT_SCALE * 4.1, 8, 60) : 20;
  }

  select(part: PartName | null): void {
    const was = this.part;
    this.part = part;
    if (this.design) this.buildCut(this.design);
    const f = LOOK[part ?? 'all'];
    this.lookTo.set(...f.at).multiplyScalar(ROVER_SCALE);
    if (this.cut) {
      this.lookTo.set(0, 2.1 * ROVER_SCALE, 0);
      this.want.dist = this.cutDist();
      // The cut face looks along +z.
      this.want.yaw = Math.PI / 2 - 0.38;
      this.want.pitch = 0.16;
    } else {
      this.want.dist = f.dist;
      if (was === 'power' || was === 'gearbox') this.want.yaw = 1.05;
    }
  }
  get inside(): boolean {
    return !!this.cut;
  }

  private viewKey = '';
  update(dt: number): void {
    if (!this.active) return;
    const k = 1 - Math.exp(-dt * 5.5), cam = this.stage.camera;
    this.open += (this.wantOpen - this.open) * k;
    this.yaw += (this.want.yaw - this.yaw) * k;
    this.pitch += (this.want.pitch - this.pitch) * k;
    this.dist += (this.want.dist - this.dist) * k;
    if (this.part && !this.cut) { // Follow the part as it slides out.
      const p = this.pieces.find((q) => q.name === this.part);
      if (p) this.lookTo.copy(p.tip).add(p.home).addScaledVector(p.out, this.open * 1.12).multiply(FOLLOW).setY(this.lookTo.y - 0.35).multiplyScalar(ROVER_SCALE);
    }
    this.look.lerp(this.lookTo, k);
    const seg: number[] = [];
    const spread = 1.12;
    for (const p of this.pieces) {
      p.mesh.position.copy(p.home).addScaledVector(p.out, this.open * spread);
      p.mesh.visible = !this.cut;
      const on = this.part === p.name;
      p.mat.color.setScalar(!this.part || on ? 1 : 0.45);
      if (!this.cut && p.out.lengthSq() > 0) {
        const c = p.tip.clone();
        if (p.name !== 'wheels' && p.name !== 'radiator') c.y -= 0.2;
        const a = p.home.clone().add(c), b = a.clone().addScaledVector(p.out, this.open * spread);
        if (this.open > 0.05) seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    this.lines.geometry.dispose();
    this.lines.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    this.lines.visible = seg.length > 0;
    if (this.cut) {
      this.angle += dt * this.pace * Math.PI * 2;
      this.cut.turn(this.angle);
    }
    const o = this.group.position, c = Math.cos(this.pitch);
    // Panels leave less room on a short window, so stand further back.
    const dist = this.dist * clamp((0.75 * innerHeight) / Math.max(200, innerHeight - this.inset.b - 58), 1, 1.5);
    const t = this.look.clone().add(o);
    cam.position.set(t.x + Math.cos(this.yaw) * c * dist, Math.max(o.y + 0.7, t.y + Math.sin(this.pitch) * dist), t.z + Math.sin(this.yaw) * c * dist);
    cam.lookAt(t);
    const key = `${innerWidth}:${innerHeight}:${this.inset.l}:${this.inset.r}:${this.inset.b}`;
    if (key !== this.viewKey) {
      this.viewKey = key;
      cam.setViewOffset(innerWidth, innerHeight, (this.inset.r - this.inset.l) / 2, (this.inset.b - 58) / 2, innerWidth, innerHeight);
    }
    cam.updateMatrixWorld();
  }
  get focus(): THREE.Vector3 {
    return this.group.position;
  }

  /** Where each label belongs on screen, px. */
  tags(): Tagged[] {
    const cam = this.stage.camera, v = new THREE.Vector3();
    const put = (id: string, text?: string): Tagged => {
      v.project(cam);
      return { id, text, x: (v.x * 0.5 + 0.5) * innerWidth, y: (0.5 - v.y * 0.5) * innerHeight, on: v.z < 1 };
    };
    if (this.cut) return this.cut.callouts.map((c, i) => {
      v.copy(c.at);
      this.cut!.group.localToWorld(v);
      return put(`c${i}`, c.text);
    });
    const seen = new Set<string>();
    const out: Tagged[] = [];
    // The nearer of two mirrored parts carries the label.
    const near = [...this.pieces].sort((a, b) => (Math.sin(this.yaw) > 0 ? b.tip.z - a.tip.z : a.tip.z - b.tip.z));
    for (const p of near) {
      if (seen.has(p.name)) continue;
      seen.add(p.name);
      v.copy(p.tip).add(p.mesh.position);
      this.group.localToWorld(v);
      out.push(put(p.name));
    }
    return out;
  }
}

/** Splits a mirrored part down the middle. */
function halfOf(g: THREE.BufferGeometry, side: number): THREE.BufferGeometry {
  const out = new THREE.BufferGeometry(), p = g.attributes.position as THREE.BufferAttribute;
  const keep: number[] = [];
  for (let i = 0; i < p.count; i += 3) if ((p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) * side > 0) keep.push(i, i + 1, i + 2);
  for (const [name, a] of Object.entries(g.attributes) as [string, THREE.BufferAttribute][]) {
    const arr = new Float32Array(keep.length * a.itemSize);
    keep.forEach((i, k) => {
      for (let c = 0; c < a.itemSize; c++) arr[k * a.itemSize + c] = a.array[i * a.itemSize + c];
    });
    out.setAttribute(name, new THREE.BufferAttribute(arr, a.itemSize));
  }
  return out;
}

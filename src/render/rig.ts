import * as THREE from 'three';
import { HALF, clamp } from '../sim/terrain';

/** Orbit camera: drag to turn, right-drag or arrow keys to slide, wheel to zoom. Works by touch too. */
export class Rig {
  target = new THREE.Vector3();
  yaw = 0;
  pitch = 0.5;
  dist = 400;
  private want = { x: 0, z: 0, yaw: 0, pitch: 0.5, dist: 400 };
  private now = { x: 0, z: 0, y: 0 };
  private keys = new Set<string>();
  private pointers = new Map<number, { x: number; y: number }>();
  private pinch = 0;
  /** ms timestamp of the last touch of the controls. */
  lastInput = 0;
  moved = 0;
  enabled = true;
  ease = 9;
  onUserMove: () => void = () => {};

  constructor(private camera: THREE.PerspectiveCamera, private el: HTMLElement, private ground: (x: number, z: number) => number) {
    el.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      el.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.moved = 0;
      this.pinch = 0;
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p || !this.enabled) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      if (this.moved > 4) this.touch();
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.pinch) this.zoom(this.pinch / d);
        this.pinch = d;
        this.slide(dx * 0.5, dy * 0.5);
      } else if (e.buttons & 6 || e.shiftKey) this.slide(dx, dy);
      else {
        this.want.yaw += dx * 0.005;
        this.want.pitch = clamp(this.want.pitch + dy * 0.004, 0.06, 1.45);
      }
    });
    const drop = (e: PointerEvent) => {
      this.pointers.delete(e.pointerId);
      this.pinch = 0;
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (!this.enabled) return;
      this.touch();
      this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016));
    }, { passive: false });
    window.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.closest?.('input,select,textarea')) return;
      if (/^(Arrow|Key[WASDQE]$)/.test(e.code)) this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  private touch() {
    this.lastInput = performance.now();
    this.onUserMove();
  }
  private zoom(k: number) {
    this.want.dist = clamp(this.want.dist * k, 26, 3000);
  }
  private slide(dx: number, dy: number) {
    const k = this.want.dist * 0.0011;
    const c = Math.cos(this.want.yaw), s = Math.sin(this.want.yaw);
    // The camera sits at +yaw from its target, so "right" on screen is (-s, c) turned a quarter.
    this.want.x = clamp(this.want.x + (dx * s - dy * c) * k, -HALF, HALF);
    this.want.z = clamp(this.want.z + (-dx * c - dy * s) * k, -HALF, HALF);
  }

  /** Move to a view. `cut` jumps there at once. */
  go(v: Partial<{ x: number; z: number; yaw: number; pitch: number; dist: number }>, cut = false): void {
    Object.assign(this.want, v);
    // Take the short way round.
    while (this.want.yaw - this.yaw > Math.PI) this.yaw += Math.PI * 2;
    while (this.want.yaw - this.yaw < -Math.PI) this.yaw -= Math.PI * 2;
    if (cut) {
      this.yaw = this.want.yaw;
      this.pitch = this.want.pitch;
      this.dist = this.want.dist;
      this.now.x = this.want.x;
      this.now.z = this.want.z;
      this.now.y = this.ground(this.now.x, this.now.z);
    }
  }
  /** The closest view from this angle that keeps every point inside a box on screen (0..1, y down). */
  fit(points: { x: number; z: number }[], yaw: number, pitch: number, box: { l: number; r: number; t: number; b: number }) {
    const fy = Math.tan((this.camera.fov * Math.PI) / 360), fx = fy * this.camera.aspect;
    const c = Math.cos(pitch), s = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
    // Screen axes on the ground: right, and away from the camera.
    const flat = points.map((p) => ({ r: p.x * sy - p.z * cy, f: -(p.x * cy + p.z * sy), y: this.ground(p.x, p.z) }));
    const x0 = box.l * 2 - 1, x1 = box.r * 2 - 1, y0 = 1 - box.b * 2, y1 = 1 - box.t * 2;
    let r = 0, f = 0, dist = 1400;
    for (let i = 0; i < 60; i++) {
      let a = 9, b = -9, lo = 9, hi = -9;
      const ty = this.ground(this.groundX(r, f, cy, sy), this.groundZ(r, f, cy, sy)) + 4;
      for (const p of flat) {
        const dy = p.y - ty, df = p.f - f, depth = dist + df * c - dy * s;
        const px = (p.r - r) / (depth * fx), py = (df * s + dy * c) / (depth * fy);
        a = Math.min(a, px); b = Math.max(b, px); lo = Math.min(lo, py); hi = Math.max(hi, py);
      }
      const k = Math.max((b - a) / (x1 - x0), (hi - lo) / (y1 - y0));
      r += ((a + b) / 2 - (x0 + x1) / 2) * dist * fx * 0.7;
      f += (((lo + hi) / 2 - (y0 + y1) / 2) * dist * fy * 0.7) / Math.max(0.3, s);
      dist *= 1 + (k - 1) * 0.6;
    }
    return { x: this.groundX(r, f, cy, sy), z: this.groundZ(r, f, cy, sy), yaw, pitch, dist: clamp(dist, 300, 3000) };
  }
  private groundX = (r: number, f: number, cy: number, sy: number) => r * sy - f * cy;
  private groundZ = (r: number, f: number, cy: number, sy: number) => -r * cy - f * sy;

  get view() {
    return { ...this.want };
  }

  update(dt: number): void {
    if (this.enabled && this.keys.size) {
      const step = dt * 620;
      const has = (...k: string[]) => k.some((x) => this.keys.has(x));
      if (has('ArrowUp', 'KeyW')) this.slide(0, step);
      if (has('ArrowDown', 'KeyS')) this.slide(0, -step);
      if (has('ArrowLeft', 'KeyA')) this.slide(step, 0);
      if (has('ArrowRight', 'KeyD')) this.slide(-step, 0);
      if (has('KeyQ')) this.want.yaw += dt * 1.3;
      if (has('KeyE')) this.want.yaw -= dt * 1.3;
      this.touch();
    }
    const k = 1 - Math.exp(-dt * this.ease);
    this.yaw += (this.want.yaw - this.yaw) * k;
    this.pitch += (this.want.pitch - this.pitch) * k;
    this.dist += (this.want.dist - this.dist) * k;
    this.now.x += (this.want.x - this.now.x) * k;
    this.now.z += (this.want.z - this.now.z) * k;
    this.now.y += (this.ground(this.now.x, this.now.z) - this.now.y) * Math.min(1, k * 0.7);
    this.target.set(this.now.x, this.now.y + 4, this.now.z);
    const c = Math.cos(this.pitch);
    const p = this.camera.position;
    p.set(this.target.x + Math.cos(this.yaw) * c * this.dist, this.target.y + Math.sin(this.pitch) * this.dist, this.target.z + Math.sin(this.yaw) * c * this.dist);
    const floor = this.ground(p.x, p.z) + 5;
    if (p.y < floor) p.y = floor;
    this.camera.lookAt(this.target);
  }
}

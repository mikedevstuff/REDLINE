import * as THREE from 'three';
import { SITES, Site, site } from '../sim/map';
import { ASCENT_GOAL, supplied } from '../sim/economy';
import { angleDiff } from '../sim/battle';
import { Battle, BattleEvent, FRAME, FRAME_DT, FRAME_SIZE, MatchState, Side, TurnReport, Unit } from '../sim/types';
import { Design } from '../sim/vehicle';
import { Ground } from './ground';
import { Stage } from './stage';
import { Effects, DustSheets } from './effects';
import { air, patch } from './air';
import { Builder } from './build';
import { beaconGeometry, padOffset, rocketGeometry, structureFor } from './structures';
import { PartName, RoverModel, roverModel } from './rover';

/** Rovers are drawn this much larger than life so they read from command height. */
export const ROVER_SCALE = 2.1;
export const SIDE_COLOR = ['#a9cfe2', '#ef6a3a'] as const;
export const SIDE_HEX = [0xa9cfe2, 0xef6a3a] as const;
const BEACON: [THREE.Color, THREE.Color, THREE.Color] = [new THREE.Color(0.9, 3.4, 6), new THREE.Color(8, 1.3, 0.25), new THREE.Color(0.5, 0.42, 0.34)];

export interface UnitState {
  id: string; side: Side; design: Design; fixed: boolean; maxHp: number;
  x: number; z: number; heading: number; speed: number; rpm: number; load: number; slip: number; tempK: number;
  hp: number; turret: number; gear: number; seen: boolean; store: number; hot: boolean;
}

const HEAT = { head: 'attribute float glow; varying float vGlow;', body: 'vGlow = glow;' };
const GLOW_FINAL = /* glsl */ `
  if (vGlow > 1.5) gl_FragColor.rgb += vec3(2.6, 0.32, 0.05) * uHeat * uHeat;
  else gl_FragColor.rgb += diffuseColor.rgb * vGlow * uLamp;
`;

export function litMaterial(uniforms: { uHeat: { value: number }; uLamp: { value: number } }, opts: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.25, ...opts }), {
    key: 'lit', uniforms, vertexHead: HEAT.head, vertexBody: HEAT.body,
    head: 'varying float vGlow; uniform float uHeat; uniform float uLamp;', final: GLOW_FINAL,
  });
}

const GHOST_WHEEL = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
const PLAIN_WHEEL = patch(new THREE.MeshLambertMaterial({ color: 0x3a3532 }), { key: 'plain' });
const UNDER_GEO = new THREE.PlaneGeometry(5.6, 4).rotateX(-Math.PI / 2);
const UNDER_MAT = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -30,
  vertexShader: 'varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'varying vec2 vP; void main(){ vec2 q = vP * vP; float a = (1.0 - smoothstep(0.25, 1.0, sqrt(q.x * q.x + q.y * q.y))) * 0.72; gl_FragColor = vec4(0.03, 0.014, 0.012, a); }',
});

/** One rover on the battlefield: hull, turret and six turning wheels. */
class RoverView {
  readonly group = new THREE.Group();
  readonly body: THREE.Mesh;
  readonly turret: THREE.Mesh;
  readonly wheels: THREE.InstancedMesh;
  /** Plain wheels: they throw the shadow, and stand in for the detailed ones from far away. */
  readonly simple: THREE.InstancedMesh;
  readonly heat = { uHeat: { value: 0 }, uLamp: { value: 3.2 } };
  readonly model: RoverModel;
  private roll = [0, 0, 0, 0, 0, 0];
  private bounce = 0;
  private travel = 0;
  dustDebt = 0;

  constructor(readonly id: string, readonly side: Side, readonly design: Design, readonly fixed: boolean) {
    const model = roverModel(design, side);
    this.model = model;
    const mat = litMaterial(this.heat);
    this.body = new THREE.Mesh(merge(model, (n) => n !== 'turret' && n !== 'wheels'), mat);
    this.turret = new THREE.Mesh(merge(model, (n) => n === 'turret'), mat);
    this.turret.position.set(...model.turretAt);
    this.wheels = new THREE.InstancedMesh(model.wheel, mat, 6);
    const drum = new THREE.CylinderGeometry(design.tireR, design.tireR, design.tireW, 12).rotateX(Math.PI / 2);
    this.simple = new THREE.InstancedMesh(drum, GHOST_WHEEL, 6);
    this.simple.instanceMatrix = this.wheels.instanceMatrix;
    this.wheels.frustumCulled = this.simple.frustumCulled = false;
    for (const m of [this.body, this.turret, this.wheels, this.simple]) {
      m.castShadow = m !== this.wheels;
      m.receiveShadow = true;
      this.group.add(m);
    }
    // Soft contact shade, so a rover sits on the ground even where the sun does not reach.
    const under = new THREE.Mesh(UNDER_GEO, UNDER_MAT);
    under.position.y = 0.12;
    under.renderOrder = 1;
    under.visible = !fixed;
    this.group.add(under);
    this.group.scale.setScalar(fixed ? 2.8 : ROVER_SCALE);
    if (fixed) {
      this.wheels.visible = this.simple.visible = false;
      this.body.visible = false;
    }
  }

  place(u: UnitState, ground: Ground, dt: number, time: number): void {
    const t = ground.terrain;
    const hx = Math.cos(u.heading), hz = Math.sin(u.heading);
    const L = 3.4, W = 2.4;
    const f = t.at(u.x + hx * L, u.z + hz * L), b = t.at(u.x - hx * L, u.z - hz * L);
    const r = t.at(u.x - hz * W, u.z + hx * W), l = t.at(u.x + hz * W, u.z - hx * W);
    const fwd = new THREE.Vector3(hx * 2 * L, f - b, hz * 2 * L).normalize();
    const right = new THREE.Vector3(-hz * 2 * W, r - l, hx * 2 * W).normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd).normalize();
    right.crossVectors(fwd, up);
    this.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fwd, up, right));
    const rough = Math.min(1, u.speed / 14);
    this.bounce = Math.sin(time * 7.3 + this.travel * 0.2) * 0.06 * rough;
    // Wheels that spin in soft ground dig themselves a hole, and climb out of it as they bite.
    const hole = u.slip > 0.35 && u.speed < 6 ? Math.min(1, u.slip) * 0.95 : 0;
    this.dug += (hole - this.dug) * (1 - Math.exp(-dt * (hole > this.dug ? 0.5 : 0.9)));
    this.group.position.set(u.x, (f + b + r + l) / 4 + (this.fixed ? 5 : 0) - this.dug, u.z);
    this.body.position.y = this.bounce;
    this.body.rotation.set(Math.sin(time * 5.1) * 0.012 * rough, 0, Math.sin(time * 6.2) * 0.014 * rough + u.load * 0.02 * (u.speed > 1 ? 1 : 0));
    this.turret.position.y = this.model.turretAt[1] + this.bounce;
    this.turret.rotation.y = -angleDiff(u.heading, u.turret);
    const spin = (u.speed / Math.max(0.12, 1 - u.slip)) / (u.design.tireR * ROVER_SCALE);
    this.travel += u.speed * dt;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
    this.model.hubs.forEach((h, i) => {
      this.roll[i] -= spin * dt;
      q.setFromAxisAngle(Z, this.roll[i]);
      const wx = u.x + (hx * h[0] - hz * h[2]) * ROVER_SCALE, wz = u.z + (hz * h[0] + hx * h[2]) * ROVER_SCALE;
      // Each wheel rides its own bit of ground.
      const flat = this.group.position.y + (fwd.y * h[0] + right.y * h[2]) * ROVER_SCALE;
      const lift = Math.max(-0.2, Math.min(0.24, (t.at(wx, wz) - flat) / ROVER_SCALE));
      m.compose(new THREE.Vector3(h[0], h[1] + lift, h[2]), q, new THREE.Vector3(1, 1, 1));
      this.wheels.setMatrixAt(i, m);
    });
    this.wheels.instanceMatrix.needsUpdate = true;
    const limit = u.design.drive === 'methane' ? 500 : 348, cool = u.design.drive === 'methane' ? 400 : 305;
    this.heat.uHeat.value = Math.max(0, Math.min(1.15, (u.tempK - cool) / (limit - cool)));
  }
  detail(camera: THREE.Camera): void {
    if (this.fixed) return;
    const far = camera.position.distanceTo(this.group.position) > 270;
    this.wheels.visible = !far;
    this.simple.material = far ? PLAIN_WHEEL : GHOST_WHEEL;
  }
  private dug = 0;
  dispose() {
    this.simple.geometry.dispose();
    this.simple.dispose();
    (this.body.material as THREE.Material).dispose();
    this.wheels.dispose();
  }
}

const mergedCache = new WeakMap<RoverModel, Map<string, THREE.BufferGeometry>>();
function merge(m: RoverModel, keep: (n: PartName) => boolean): THREE.BufferGeometry {
  const key = keep('turret') ? 'turret' : 'body';
  let c = mergedCache.get(m);
  if (!c) mergedCache.set(m, (c = new Map()));
  let g = c.get(key);
  if (g) return g;
  const b = new Builder();
  for (const p of m.parts) {
    if (!keep(p.name)) continue;
    const at = p.geo.attributes;
    for (const [name, list] of [['position', b.pos], ['normal', b.nor], ['color', b.col], ['glow', b.glow]] as [string, number[]][]) {
      const a = at[name].array as Float32Array;
      for (let i = 0; i < a.length; i++) list.push(a[i]);
    }
  }
  g = b.geometry();
  c.set(key, g);
  return g;
}

interface Flying { weapon: string; a: THREE.Vector3; to: [number, number]; t0: number; tof: number; trail: number }

export interface RibbonSpec { points: [number, number][]; color: number; width: number; dash: number; arrow: boolean; alpha: number }

export class Battlefield {
  readonly ground: Ground;
  readonly effects: Effects;
  private sheets: DustSheets;
  private works = new THREE.Group();
  private beacons: THREE.InstancedMesh;
  private rockets: THREE.InstancedMesh;
  private launch: { side: Side; t: number } | null = null;
  private views = new Map<string, RoverView>();
  private wrecks = new THREE.Group();
  private wreckMat: THREE.MeshStandardMaterial;
  private ribbons: THREE.Mesh;
  private rings: THREE.Mesh;
  private worksMat = { uHeat: { value: 0 }, uLamp: { value: 3.4 } };
  /** Live state of each rover being shown. */
  units = new Map<string, UnitState>();
  owners: Record<string, Side | null> = {};
  private smokes: { x: number; z: number; until: number; next: number }[] = [];
  // ---- playback
  battle: Battle | null = null;
  time = 0;
  playing = false;
  speed = 1;
  private cursor = 0;
  private flying: Flying[] = [];
  /** Show rovers the player's side cannot see. */
  reveal = false;
  onEvent: (e: BattleEvent) => void = () => {};
  onEnd: () => void = () => {};
  private ended = false;
  private ownersBefore: Record<string, Side | null> = {};

  constructor(private stage: Stage) {
    const q = stage.settings;
    this.ground = new Ground(q.shade, q.rocks);
    this.effects = new Effects(q.particles);
    this.sheets = new DustSheets(q.sheets);
    const lit = litMaterial(this.worksMat);
    this.beacons = new THREE.InstancedMesh(beaconGeometry(), patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
      key: 'beacon', vertexHead: HEAT.head, vertexBody: HEAT.body, head: 'varying float vGlow;',
      final: `if (vGlow > 0.5) gl_FragColor.rgb = vColor.rgb * (0.75 + 0.25 * sin(uTime * 2.4 + vWorld.x));`,
    }), SITES.length);
    this.beacons.frustumCulled = false;
    this.rockets = new THREE.InstancedMesh(rocketGeometry(), lit, 2);
    this.rockets.castShadow = true;
    this.rockets.frustumCulled = false;
    this.works.userData.mat = lit;
    this.wreckMat = litMaterial({ uHeat: { value: 0 }, uLamp: { value: 0 } }, { color: 0x1c1816, roughness: 0.95, metalness: 0 });
    const ribbonMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: air.uTime }, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
      vertexShader: `attribute vec4 rgba; attribute vec3 lane; varying vec4 vC; varying vec3 vL; void main(){ vC = rgba; vL = lane; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uTime; varying vec4 vC; varying vec3 vL; void main(){
        float dash = vL.z > 0.0 ? smoothstep(0.0, 0.08, 0.62 - fract((vL.x - uTime * 14.0) / vL.z)) : 1.0;
        float edge = 1.0 - smoothstep(0.55, 1.0, abs(vL.y));
        gl_FragColor = vec4(vC.rgb, vC.a * max(dash, 0.16) * edge); }`,
    });
    this.ribbons = new THREE.Mesh(new THREE.BufferGeometry(), ribbonMat);
    this.rings = new THREE.Mesh(new THREE.BufferGeometry(), ribbonMat);
    for (const r of [this.ribbons, this.rings]) {
      r.frustumCulled = false;
      r.renderOrder = 3;
    }
    stage.scene.add(this.ground.group, this.works, this.beacons, this.rockets, this.wrecks, this.ribbons, this.rings, this.effects.group, this.sheets.mesh);
  }

  /** Put a match on the ground. Rebuilds the terrain only when the map changes. */
  load(state: MatchState): void {
    if (this.ground.seed !== state.seed) {
      this.ground.load(state.seed);
      this.works.children.forEach((c) => (c as THREE.Mesh).geometry.dispose());
      this.works.clear();
      for (const s of SITES) {
        const m = new THREE.Mesh(structureFor(s, this.ground.terrain), this.works.userData.mat as THREE.Material);
        m.castShadow = m.receiveShadow = true;
        this.works.add(m);
      }
      const m = new THREE.Matrix4();
      SITES.forEach((s, i) => {
        const [x, z] = beaconAt(s);
        m.makeTranslation(x, this.ground.terrain.at(x, z), z);
        this.beacons.setMatrixAt(i, m);
      });
      this.beacons.instanceMatrix.needsUpdate = true;
    }
    this.clearWrecks();
    this.effects.clear();
    this.smokes = [];
    this.launch = null;
    this.setRockets(state);
    this.showState(state, 0);
  }

  private setRockets(state: MatchState): void {
    const m = new THREE.Matrix4();
    ([0, 1] as Side[]).forEach((s) => {
      const hq = SITES[s === 0 ? 0 : SITES.length - 1];
      const [dx, dz] = padOffset(hq);
      const up = this.launch?.side === s ? 1.6 * this.launch.t ** 2 : 0;
      m.makeTranslation(hq.x + dx, this.ground.terrain.at(hq.x + dx, hq.z + dz) + 0.8 + up, hq.z + dz);
      this.rockets.setMatrixAt(s, m);
    });
    this.rockets.instanceMatrix.needsUpdate = true;
    this.rockets.userData.fill = state.sides.map((s) => s.ascent / ASCENT_GOAL);
  }
  startLaunch(side: Side): void {
    this.launch = { side, t: 0 };
  }

  private setOwners(o: Record<string, Side | null>): void {
    this.owners = o;
    SITES.forEach((s, i) => {
      const w = o[s.id];
      this.beacons.setColorAt(i, BEACON[w === null || w === undefined ? 2 : w]);
    });
    if (this.beacons.instanceColor) this.beacons.instanceColor.needsUpdate = true;
  }

  private view(u: { id: string; side: Side; design: Design; fixed: boolean }): RoverView {
    let v = this.views.get(u.id);
    const key = JSON.stringify(u.design);
    if (v && JSON.stringify(v.design) !== key) {
      this.stage.scene.remove(v.group);
      v.dispose();
      v = undefined;
    }
    if (!v) {
      v = new RoverView(u.id, u.side, u.design, u.fixed);
      this.views.set(u.id, v);
      this.stage.scene.add(v.group);
    }
    return v;
  }

  /** Show the board between battles, as one side knows it. */
  showState(state: MatchState, side: Side): void {
    this.battle = null;
    this.playing = false;
    this.flying = [];
    this.setOwners(Object.fromEntries(Object.entries(state.sites).map(([k, v]) => [k, v.owner])));
    this.setRockets(state);
    const intel = state.sides[side].intel;
    this.units.clear();
    for (const u of state.units) {
      const mine = u.side === side;
      const memo = intel[u.id];
      if (!mine && !u.fixed && !this.reveal && (!memo || memo.turn < state.turn - 1)) continue;
      this.units.set(u.id, stateOf(u));
    }
    this.syncViews();
  }

  private syncViews(): void {
    for (const [id, v] of this.views) {
      if (this.units.has(id)) continue;
      this.stage.scene.remove(v.group);
      v.dispose();
      this.views.delete(id);
    }
    for (const u of this.units.values()) this.view(u);
  }

  // ---------------------------------------------------------------- playback

  startBattle(report: TurnReport, ownersBefore: Record<string, Side | null>): void {
    this.battle = report.battle;
    this.ownersBefore = { ...ownersBefore };
    this.tracked = 0;
    this.seek(0);
    this.playing = true;
  }

  seek(t: number): void {
    const b = this.battle;
    if (!b) return;
    this.effects.clear();
    this.flying = [];
    this.smokes = [];
    this.ended = false;
    this.time = Math.max(0, Math.min(b.duration, t));
    this.cursor = 0;
    const owners = { ...this.ownersBefore };
    this.clearWrecks(b.units[0] ? 'battle' : undefined);
    this.units.clear();
    for (const u of b.units) this.units.set(u.id, stateOf(u));
    while (this.cursor < b.events.length && b.events[this.cursor].t <= this.time) {
      const e = b.events[this.cursor++];
      if (e.k === 'capture') owners[e.site] = e.side;
      if (e.k === 'kill') {
        const u = this.units.get(e.to);
        if (u) this.addWreck(u, e.x, e.z, true);
      }
    }
    this.setOwners(owners);
    this.syncViews();
    this.trackTo(this.time);
    this.sample();
  }

  /** Presses in every track up to `t`, so skipping ahead still leaves the marks. */
  private trackTo(t: number): void {
    const b = this.battle!;
    const n = b.unitIds.length, F = b.frames;
    const end = Math.min(b.frameCount - 1, Math.floor(t / FRAME_DT));
    let used = 0;
    for (let f = Math.max(1, this.tracked + 1); f <= end; f++) {
      b.unitIds.forEach((id, k) => {
        const p = (f * n + k) * FRAME_SIZE, o = p - n * FRAME_SIZE;
        const s = this.units.get(id);
        if (!s || s.fixed || F[p + FRAME.hp] <= 0) return;
        const x0 = F[o + FRAME.x], z0 = F[o + FRAME.z], x1 = F[p + FRAME.x], z1 = F[p + FRAME.z];
        const d = Math.hypot(x1 - x0, z1 - z0);
        if (d < 0.1) return;
        const a = Math.atan2(z1 - z0, x1 - x0);
        this.trackMark((x0 + x1) / 2, (z0 + z1) / 2, a, d + 0.8, s, F[p + FRAME.slip]);
        used += 2;
      });
      if (used > 440) {
        this.ground.flushStamps(this.stage.renderer);
        used = 0;
      }
    }
    this.ground.flushStamps(this.stage.renderer);
    this.tracked = Math.max(this.tracked, end);
  }
  private tracked = 0;
  private trackMark(x: number, z: number, heading: number, len: number, u: UnitState, slip: number): void {
    const hx = Math.cos(heading), hz = Math.sin(heading), hub = this.views.get(u.id)?.model.hubs[0][2] ?? 1;
    for (const s of [1, -1]) {
      const off = s * Math.abs(hub) * ROVER_SCALE;
      this.ground.stamp(x - hz * off, z + hx * off, heading, len, Math.max(1.3, u.design.tireW * ROVER_SCALE * 1.7), 0.62 + 0.38 * Math.min(1, slip * 3));
    }
  }

  private sample(): void {
    const b = this.battle;
    if (!b) return;
    const n = b.unitIds.length;
    const f = Math.min(b.frameCount - 1, this.time / FRAME_DT);
    const i0 = Math.floor(f), i1 = Math.min(b.frameCount - 1, i0 + 1), k = f - i0;
    const F = b.frames;
    b.unitIds.forEach((id, u) => {
      const s = this.units.get(id);
      if (!s) return;
      const p = (i0 * n + u) * FRAME_SIZE, q = (i1 * n + u) * FRAME_SIZE;
      const mix = (c: number) => F[p + c] + (F[q + c] - F[p + c]) * k;
      s.x = mix(FRAME.x);
      s.z = mix(FRAME.z);
      s.heading = F[p + FRAME.heading] + angleDiff(F[p + FRAME.heading], F[q + FRAME.heading]) * k;
      s.speed = mix(FRAME.speed);
      s.rpm = mix(FRAME.rpm);
      s.load = mix(FRAME.load);
      s.slip = mix(FRAME.slip);
      s.tempK = mix(FRAME.temp);
      s.hp = F[p + FRAME.hp];
      s.turret = F[p + FRAME.turret] + angleDiff(F[p + FRAME.turret], F[q + FRAME.turret]) * k;
      s.gear = F[p + FRAME.gear];
      s.seen = F[p + FRAME.seen] > 0;
      s.store = mix(FRAME.store);
      s.hot = F[p + FRAME.hot] > 0;
    });
  }

  private muzzle(id: string): THREE.Vector3 {
    const v = this.views.get(id), u = this.units.get(id);
    if (!v || !u) return new THREE.Vector3();
    v.group.updateMatrixWorld();
    return v.turret.localToWorld(new THREE.Vector3(...v.model.muzzle));
  }

  isVisible(u: UnitState): boolean {
    return u.hp > 0 && (u.side === 0 || u.fixed || this.reveal || u.seen);
  }

  private play(e: BattleEvent): void {
    const T = this.ground.terrain;
    if (e.k === 'fire') {
      const a = this.muzzle(e.from);
      const u = this.units.get(e.from);
      const dx = Math.cos(u?.turret ?? 0), dz = Math.sin(u?.turret ?? 0);
      const end = new THREE.Vector3(e.tx, T.at(e.tx, e.tz) + (e.hit ? 3 : 0.5), e.tz);
      if (e.weapon === 'cannon') {
        this.effects.flash(a, dx, dz, 0.9);
        this.effects.bolt(a, end, 0.34, 0.16, new THREE.Color(9, 4.4, 1.3));
      } else if (e.weapon === 'rail') {
        this.effects.flash(a, dx, dz, 1.4);
        this.effects.bolt(a, end, 0.62, 0.5, new THREE.Color(5, 8, 12));
      } else {
        this.effects.flash(a, dx, dz, 1.3);
        this.flying.push({ weapon: e.weapon, a, to: [e.tx, e.tz], t0: e.t, tof: e.tof, trail: 0 });
      }
    } else if (e.k === 'hit') {
      this.effects.impact(e.x, T.at(e.x, e.z), e.z, e.weapon === 'cannon' ? 0.7 : 1.5, true);
    } else if (e.k === 'miss') {
      this.effects.impact(e.x, T.at(e.x, e.z), e.z, e.weapon === 'cannon' ? 0.55 : 1.3, false);
      if (e.weapon !== 'cannon') this.ground.stamp(e.x, e.z, 0, 13, 13, 0, 0.75);
    } else if (e.k === 'kill') {
      const u = this.units.get(e.to);
      this.effects.explosion(e.x, T.at(e.x, e.z), e.z);
      this.ground.stamp(e.x, e.z, 0, 30, 30, 0, 1);
      if (u) this.addWreck(u, e.x, e.z, true);
    } else if (e.k === 'capture') {
      this.setOwners({ ...this.owners, [e.site]: e.side });
    } else if (e.k === 'wreck') {
      const s = site(e.site);
      for (let i = 0; i < 4; i++) this.effects.impact(s.x + (Math.random() - 0.5) * 14, T.at(s.x, s.z) + 2, s.z + (Math.random() - 0.5) * 14, 1.3, true);
      this.smokes.push({ x: s.x + 3, z: s.z, until: e.t + 60, next: 0 });
    }
    this.onEvent(e);
  }

  private addWreck(u: UnitState, x: number, z: number, fresh: boolean): void {
    if (u.fixed) return;
    const model = roverModel(u.design, u.side);
    const m = new THREE.Mesh(merge(model, (n) => n !== 'turret' && n !== 'wheels'), this.wreckMat);
    m.position.set(x, this.ground.terrain.at(x, z) - 0.8, z);
    m.rotation.set(0.12, -u.heading, 0.16);
    m.scale.setScalar(ROVER_SCALE);
    m.userData.id = u.id;
    m.userData.battle = fresh;
    this.wrecks.add(m);
    if (this.wrecks.children.length > 14) this.wrecks.remove(this.wrecks.children[0]);
    if (fresh) this.smokes.push({ x, z, until: this.time + 40, next: 0 });
  }
  private clearWrecks(only?: string): void {
    for (const c of [...this.wrecks.children]) if (!only || c.userData.battle) this.wrecks.remove(c);
  }
  /** After a battle its wrecks become part of the landscape. */
  keepWrecks(): void {
    this.wrecks.children.forEach((c) => (c.userData.battle = false));
  }

  // ---------------------------------------------------------------- per frame

  update(dt: number): void {
    air.uTime.value += dt;
    const step = this.playing ? dt * this.speed : 0;
    if (this.battle && this.playing) {
      this.time = Math.min(this.battle.duration, this.time + step);
      this.sample();
      while (this.cursor < this.battle.events.length && this.battle.events[this.cursor].t <= this.time) this.play(this.battle.events[this.cursor++]);
      if (this.time >= this.battle.duration && !this.ended) {
        this.ended = true;
        this.playing = false;
        this.onEnd();
      }
    }
    const frozen = this.battle !== null && !this.playing && !this.ended;
    const fx = frozen ? 0 : Math.min(0.06, this.battle && this.playing ? step : dt);
    const T = this.ground.terrain;
    for (const u of this.units.values()) {
      const v = this.views.get(u.id);
      if (!v) continue;
      v.group.visible = this.isVisible(u);
      v.place(u, this.ground, step, this.battle ? this.time : 0);
      v.detail(this.stage.camera);
      if (step > 0 && (u.speed > 0.6 || u.slip > 0.3) && u.hp > 0 && !u.fixed) {
        const hx = Math.cos(u.heading), hz = Math.sin(u.heading);
        if (u.speed > 0.6) this.trackMark(u.x - hx * 3, u.z - hz * 3, u.heading, Math.max(1.6, u.speed * step + 1.1), u, u.slip);
        if (v.group.visible) {
          const soft = T.softAt(u.x, u.z);
          v.dustDebt += step * (u.speed * 0.42 + u.slip * 11) * (0.5 + soft) * (this.stage.settings.particles / 900);
          while (v.dustDebt > 1) {
            v.dustDebt -= 1;
            // How much faster the tread moves than the ground under it.
            const fling = Math.min(26, (u.speed + 1) / Math.max(0.05, 1 - u.slip) - u.speed);
            const s = Math.random() < 0.5 ? 1 : -1, off = s * 2.4;
            this.effects.wheelDust(u.x - hx * 3.4 - hz * off, T.at(u.x, u.z), u.z - hz * 3.4 + hx * off, -hx * fling, -hz * fling, Math.min(1, u.speed / 16 + u.slip * 0.45), soft);
          }
        }
      }
      if (u.hot && v.group.visible && Math.random() < fx * 14) this.effects.steam(u.x, T.at(u.x, u.z) + 5, u.z, 1);
    }

    for (const f of this.flying) {
      const k = Math.min(1, (this.time - f.t0) / f.tof);
      if (k >= 1) continue;
      const x = f.a.x + (f.to[0] - f.a.x) * k, z = f.a.z + (f.to[1] - f.a.z) * k;
      const end = T.at(f.to[0], f.to[1]) + 2;
      const arc = f.weapon === 'mortar' ? (28 + 40 * f.tof) * 4 * k * (1 - k) : 9 * Math.sin(k * Math.PI);
      const y = f.a.y + (end - f.a.y) * k + arc;
      this.effects.add({ x, y, z, size: f.weapon === 'missile' ? 3 : 1.8, grow: 0, life: 0.09, color: [1, 0.7, 0.36], alpha: 1, shine: 16, drag: 0 });
      f.trail += step * (f.weapon === 'missile' ? 42 : 16);
      while (f.trail > 1) {
        f.trail -= 1;
        this.effects.add({ x, y, z, size: 1.1, grow: 1.7, life: 1.7, color: [0.55, 0.47, 0.42], alpha: 0.34, drag: 1 });
      }
    }
    this.flying = this.flying.filter((f) => this.time - f.t0 < f.tof);

    for (const s of this.smokes) {
      s.next -= fx;
      if (s.next <= 0) {
        s.next = 0.24;
        this.effects.smoke(s.x, T.at(s.x, s.z) + 3, s.z, 0.8);
      }
    }
    // Boil-off from a fuelled rocket: how full it is can be read from across the map.
    const fill = (this.rockets.userData.fill as number[]) ?? [0, 0];
    ([0, 1] as Side[]).forEach((s) => {
      if (Math.random() < fx * 7 * fill[s]) {
        const hq = SITES[s === 0 ? 0 : SITES.length - 1], [dx, dz] = padOffset(hq);
        this.effects.steam(hq.x + dx, T.at(hq.x + dx, hq.z + dz) + 9 + Math.random() * 7, hq.z + dz, 1.3);
      }
    });
    if (this.launch) {
      this.launch.t += dt;
      const hq = SITES[this.launch.side === 0 ? 0 : SITES.length - 1], [dx, dz] = padOffset(hq);
      const y = T.at(hq.x + dx, hq.z + dz) + 1.6 * this.launch.t ** 2;
      const m = new THREE.Matrix4().makeTranslation(hq.x + dx, y + 0.8, hq.z + dz);
      this.rockets.setMatrixAt(this.launch.side, m);
      this.rockets.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 4; i++) this.effects.add({ x: hq.x + dx, y: y - 1, z: hq.z + dz, vx: (Math.random() - 0.5) * 6, vy: -26, vz: (Math.random() - 0.5) * 6, size: 3.4, grow: 5, life: 0.5, color: [0.7, 0.8, 1], alpha: 1, shine: 13, drag: 0 });
      if (this.launch.t < 7) for (let i = 0; i < 3; i++) {
        const a = Math.random() * 6.28;
        this.effects.add({ x: hq.x + dx, y: T.at(hq.x + dx, hq.z + dz) + 2, z: hq.z + dz, vx: Math.cos(a) * 30, vy: 3, vz: Math.sin(a) * 30, size: 7, grow: 9, life: 4, color: [0.55, 0.32, 0.18], alpha: 0.5, drag: 1 });
      }
    }
    this.effects.update(fx, this.stage.camera);
    this.sheets.update((x, z) => (Math.abs(x) < 800 && Math.abs(z) < 800 ? T.at(x, z) : 0));
    this.ground.flushStamps(this.stage.renderer);
  }

  // ---------------------------------------------------------------- lines on the ground

  setRibbons(list: RibbonSpec[]): void {
    this.ribbons.geometry.dispose();
    this.ribbons.geometry = this.ribbonGeometry(list);
    this.ribbons.visible = list.length > 0;
  }
  setRings(list: { x: number; z: number; r: number; color: number; alpha: number; dash?: number; width?: number }[]): void {
    this.rings.geometry.dispose();
    this.rings.geometry = this.ribbonGeometry(list.map((c) => ({
      points: Array.from({ length: 49 }, (_, i) => [c.x + Math.cos((i / 48) * 6.2832) * c.r, c.z + Math.sin((i / 48) * 6.2832) * c.r] as [number, number]),
      color: c.color, width: c.width ?? 1.4, dash: c.dash ?? 0, arrow: false, alpha: c.alpha,
    })));
    this.rings.visible = list.length > 0;
  }

  private ribbonGeometry(list: RibbonSpec[]): THREE.BufferGeometry {
    const pos: number[] = [], rgba: number[] = [], lane: number[] = [], idx: number[] = [];
    const T = this.ground.terrain;
    const col = new THREE.Color();
    for (const r of list) {
      // Resample so the ribbon hugs the ground.
      const pts: [number, number][] = [];
      for (let i = 0; i < r.points.length; i++) {
        const [x, z] = r.points[i];
        if (i) {
          const [px, pz] = r.points[i - 1];
          const n = Math.ceil(Math.hypot(x - px, z - pz) / 7);
          for (let k = 1; k < n; k++) pts.push([px + ((x - px) * k) / n, pz + ((z - pz) * k) / n]);
        }
        pts.push([x, z]);
      }
      if (pts.length < 2) continue;
      col.set(r.color).multiplyScalar(1.5);
      let run = 0;
      const base = pos.length / 3;
      const tip = r.arrow ? 16 : 0;
      let total = 0;
      for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      for (let i = 0; i < pts.length; i++) {
        const [x, z] = pts[i];
        const [ax, az] = pts[Math.max(0, i - 1)], [bx, bz] = pts[Math.min(pts.length - 1, i + 1)];
        if (i) run += Math.hypot(x - ax, z - az);
        const l = Math.hypot(bx - ax, bz - az) || 1;
        const nx = -(bz - az) / l, nz = (bx - ax) / l;
        const left = total - run;
        const w = r.arrow && left < tip ? Math.max(0.1, (left / tip) * r.width * 3.2) : r.width;
        for (const s of [1, -1]) {
          const qx = x + nx * w * s, qz = z + nz * w * s;
          pos.push(qx, Math.max(T.at(qx, qz), T.at(x, z) - 0.5) + 1.3, qz);
          rgba.push(col.r, col.g, col.b, r.alpha);
          lane.push(run, s, r.arrow && left < tip ? 0 : r.dash);
        }
        if (i) {
          const k = base + i * 2;
          idx.push(k - 2, k - 1, k, k - 1, k + 1, k);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('rgba', new THREE.Float32BufferAttribute(rgba, 4));
    g.setAttribute('lane', new THREE.Float32BufferAttribute(lane, 3));
    g.setIndex(idx);
    return g;
  }

  /** Lines joining supplied sites, for both sides. */
  supplyRibbons(state: MatchState): RibbonSpec[] {
    const out: RibbonSpec[] = [];
    for (const side of [0, 1] as Side[]) {
      const chain = supplied(state, side);
      for (const id of chain) for (const l of site(id).links) {
        if (!chain.has(l) || l < id) continue;
        const a = site(id), b = site(l);
        out.push({ points: [[a.x, a.z], [b.x, b.z]], color: SIDE_HEX[side], width: 0.9, dash: 0, arrow: false, alpha: 0.34 });
      }
    }
    return out;
  }
}

export const beaconAt = (s: Site): [number, number] => (s.kind === 'hq' ? [s.x + (s.x < 0 ? 12 : -12), s.z + (s.x < 0 ? -4 : 4)] : [s.x - 15, s.z - 15]);

export function stateOf(u: Unit): UnitState {
  return {
    id: u.id, side: u.side, design: u.design, fixed: u.fixed, maxHp: u.maxHp, x: u.x, z: u.z, heading: u.heading, speed: 0,
    rpm: u.design.drive === 'methane' ? 900 : 0, load: 0, slip: 0, tempK: u.tempK, hp: u.hp, turret: u.heading, gear: 0, seen: true, store: u.store, hot: false,
  };
}

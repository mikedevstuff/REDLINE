import * as THREE from 'three';
import { AIR_GLSL, air } from './air';

/** Dust, smoke, fire and sparks: one pool, one draw call. */
const VERT = /* glsl */ `
attribute vec4 aPos;   // xyz, size
attribute vec4 aLook;  // rgb, alpha
attribute vec2 aKind;  // spin, brightness (above 0 shines by itself)
varying vec2 vUv; varying vec4 vLook; varying float vShine; varying vec3 vWorld2; varying vec2 vSunSide;
void main(){
  vUv = uv; vLook = aLook; vShine = aKind.y; vWorld2 = aPos.xyz;
  vec4 mv = viewMatrix * vec4(aPos.xyz, 1.0);
  float c = cos(aKind.x), s = sin(aKind.x);
  vec2 q = mat2(c, s, -s, c) * position.xy * aPos.w;
  vec3 sunView = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
  vSunSide = sunView.xy;
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
uniform sampler2D uPuff;
varying vec2 vUv; varying vec4 vLook; varying float vShine; varying vec3 vWorld2; varying vec2 vSunSide;
void main(){
  vec4 p = texture2D(uPuff, vUv);
  float a = p.a * vLook.a;
  if (a < 0.004) discard;
  vec2 d = (vUv - 0.5) * 2.0;
  float side = 0.55 + 0.45 * dot(d, normalize(vSunSide + 1e-4)) + (p.r - 0.5) * 0.9;
  vec3 look = normalize(vWorld2 - cameraPosition);
  float through = pow(max(dot(look, uSunDir), 0.0), 5.0);
  vec3 light = uSunCol * (0.16 + 0.34 * clamp(side, 0.0, 1.2) + 0.7 * through) + skyColor(vec3(0.0, 0.7, 0.7)) * 0.7;
  vec3 c = mix(vLook.rgb * light, vLook.rgb * vShine * (0.6 + p.r), step(0.001, vShine));
  if (vShine < 0.001) c = throughAir(c, cameraPosition, vWorld2);
  gl_FragColor = vec4(c, a);
}`;

function puffTexture(): THREE.DataTexture {
  const n = 64, data = new Uint8Array(n * n * 4);
  const val = (x: number, y: number) => {
    let s = 0;
    for (let o = 1; o <= 4; o++) {
      const f = 2 ** o * 1.4;
      s += Math.sin(x * f * 3.1 + Math.cos(y * f * 2.7 + o) * 1.7) * Math.cos(y * f * 2.9 + Math.sin(x * f * 2.3 + o * 2) * 1.5) / 2 ** (o - 1);
    }
    return s;
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / n * 2 - 1, y = (j + 0.5) / n * 2 - 1;
    const v = val(x, y), r = Math.hypot(x, y) + v * 0.13;
    const a = Math.max(0, Math.min(1, (1 - r) * 1.5));
    const k = (j * n + i) * 4;
    data[k] = data[k + 1] = data[k + 2] = Math.max(0, Math.min(255, 128 + v * 60));
    data[k + 3] = a * a * (3 - 2 * a) * 255;
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export interface Puff {
  x: number; y: number; z: number;
  vx?: number; vy?: number; vz?: number;
  size: number; grow?: number;
  life: number;
  color: [number, number, number];
  alpha: number;
  shine?: number;
  /** Fraction of speed lost each second. Mars air barely slows dust. */
  drag?: number;
  gravity?: number;
}

interface Live extends Required<Puff> { age: number; spin: number; turn: number }

export class Effects {
  readonly group = new THREE.Group();
  private live: Live[] = [];
  private mesh: THREE.Mesh;
  private geo: THREE.InstancedBufferGeometry;
  private pos: THREE.InstancedBufferAttribute;
  private look: THREE.InstancedBufferAttribute;
  private kind: THREE.InstancedBufferAttribute;
  private order: { l: Live; d: number }[] = [];
  private bolts: { a: THREE.Vector3; b: THREE.Vector3; w: number; age: number; life: number; col: THREE.Color }[] = [];
  private boltMesh: THREE.InstancedMesh;

  constructor(readonly max: number) {
    const quad = new THREE.PlaneGeometry(1, 1);
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.index = quad.index;
    this.geo.setAttribute('position', quad.attributes.position);
    this.geo.setAttribute('uv', quad.attributes.uv);
    const mk = (n: number) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    this.geo.setAttribute('aPos', (this.pos = mk(4)));
    this.geo.setAttribute('aLook', (this.look = mk(4)));
    this.geo.setAttribute('aKind', (this.kind = mk(2)));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { ...air, uPuff: { value: puffTexture() } },
      vertexShader: 'uniform vec3 uSunDir;\n' + VERT, fragmentShader: AIR_GLSL + FRAG,
    });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.group.add(this.mesh);

    this.boltMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 48);
    this.boltMesh.setColorAt(0, new THREE.Color());
    this.boltMesh.frustumCulled = false;
    this.boltMesh.renderOrder = 6;
    this.group.add(this.boltMesh);
  }

  add(p: Puff): void {
    if (this.live.length >= this.max) this.live.shift();
    this.live.push({
      vx: 0, vy: 0, vz: 0, grow: 1, shine: 0, drag: 0.6, gravity: 0, ...p,
      age: 0, spin: Math.random() * 6.28, turn: (Math.random() - 0.5) * 0.5,
    });
  }

  /** A streak of light from a to b. */
  bolt(a: THREE.Vector3, b: THREE.Vector3, width: number, life: number, color: THREE.Color): void {
    if (this.bolts.length >= 48) this.bolts.shift();
    this.bolts.push({ a: a.clone(), b: b.clone(), w: width, age: 0, life, col: color });
  }

  clear(): void {
    this.live.length = 0;
    this.bolts.length = 0;
  }
  get count(): number {
    return this.live.length;
  }

  /** Wind blows along +x, +z a little, stronger in dust. */
  update(dt: number, camera: THREE.Camera): void {
    const wind = 1.6 + 7 * air.uDust.value;
    let keep = 0;
    for (const l of this.live) {
      l.age += dt;
      if (l.age >= l.life) continue;
      const k = Math.exp(-l.drag * dt);
      l.vx = l.vx * k + wind * 0.82 * (1 - k);
      l.vz = l.vz * k + wind * 0.57 * (1 - k);
      l.vy = l.vy * k - l.gravity * dt;
      l.x += l.vx * dt;
      l.y += l.vy * dt;
      l.z += l.vz * dt;
      l.size += l.grow * dt;
      l.spin += l.turn * dt;
      this.live[keep++] = l;
    }
    this.live.length = keep;
    const c = camera.position;
    this.order.length = 0;
    for (const l of this.live) this.order.push({ l, d: (l.x - c.x) ** 2 + (l.y - c.y) ** 2 + (l.z - c.z) ** 2 });
    this.order.sort((a, b) => b.d - a.d);
    const P = this.pos.array as Float32Array, L = this.look.array as Float32Array, K = this.kind.array as Float32Array;
    this.order.forEach(({ l }, i) => {
      const t = l.age / l.life;
      const fade = Math.min(1, t * 9) * (1 - t) ** 1.3;
      P.set([l.x, l.y, l.z, l.size], i * 4);
      L.set([l.color[0], l.color[1], l.color[2], l.alpha * fade], i * 4);
      K.set([l.spin, l.shine * (1 - t)], i * 2);
    });
    this.geo.instanceCount = this.live.length;
    for (const a of [this.pos, this.look, this.kind]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, this.live.length * a.itemSize);
      a.needsUpdate = true;
    }

    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), dir = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), col = new THREE.Color();
    this.bolts = this.bolts.filter((b) => (b.age += dt) < b.life);
    this.bolts.forEach((b, i) => {
      dir.copy(b.b).sub(b.a);
      const len = dir.length();
      q.setFromUnitVectors(X, dir.normalize());
      const f = 1 - b.age / b.life;
      m.compose(b.a.clone().add(b.b).multiplyScalar(0.5), q, new THREE.Vector3(len, b.w * (0.4 + f), b.w * (0.4 + f)));
      this.boltMesh.setMatrixAt(i, m);
      this.boltMesh.setColorAt(i, col.copy(b.col).multiplyScalar(f * f));
    });
    this.boltMesh.count = this.bolts.length;
    this.boltMesh.visible = this.bolts.length > 0;
    this.boltMesh.instanceMatrix.needsUpdate = true;
    if (this.boltMesh.instanceColor) this.boltMesh.instanceColor.needsUpdate = true;
  }

  // ---- ready-made effects

  wheelDust(x: number, y: number, z: number, vx: number, vz: number, amount: number, soft: number): void {
    const s = 2 + amount * 2.6;
    this.add({
      x: x + (Math.random() - 0.5) * 3, y: y + 0.6, z: z + (Math.random() - 0.5) * 3,
      vx: vx * 0.45 + (Math.random() - 0.5) * 2, vy: 1.2 + Math.random() * 2.2 * amount + Math.hypot(vx, vz) * 0.13 * Math.random(), vz: vz * 0.45 + (Math.random() - 0.5) * 2,
      size: s, grow: 3.4 + amount * 3.4, life: 2.6 + Math.random() * 2.6, color: [0.52, 0.285, 0.15],
      alpha: (0.12 + 0.24 * amount) * (0.6 + 0.6 * soft), drag: 1.0, gravity: 0.12,
    });
  }
  flash(p: THREE.Vector3, dx: number, dz: number, power: number): void {
    this.add({ x: p.x, y: p.y, z: p.z, vx: dx * 6, vz: dz * 6, size: 3.2 * power, grow: 22 * power, life: 0.13, color: [1, 0.72, 0.38], alpha: 1, shine: 14 * power, drag: 0 });
    for (let i = 0; i < 3 * power; i++) {
      this.add({ x: p.x, y: p.y, z: p.z, vx: dx * (6 + Math.random() * 14), vy: Math.random() * 2, vz: dz * (6 + Math.random() * 14), size: 1.6 * power, grow: 5, life: 1.1 + Math.random(), color: [0.4, 0.33, 0.28], alpha: 0.3, drag: 2 });
    }
  }
  impact(x: number, y: number, z: number, power: number, metal: boolean): void {
    if (metal) {
      this.add({ x, y: y + 2.5, z, size: 3 * power, grow: 16, life: 0.16, color: [1, 0.8, 0.5], alpha: 1, shine: 12 * power, drag: 0 });
      for (let i = 0; i < 7 * power; i++) {
        this.add({ x, y: y + 2.5, z, vx: (Math.random() - 0.5) * 26, vy: 3 + Math.random() * 14, vz: (Math.random() - 0.5) * 26, size: 0.55, grow: -0.3, life: 0.6 + Math.random() * 0.7, color: [1, 0.55, 0.2], alpha: 1, shine: 9, drag: 0.2, gravity: 11 });
      }
    }
    for (let i = 0; i < 6 * power; i++) {
      this.add({ x: x + (Math.random() - 0.5) * 2, y: y + 0.5, z: z + (Math.random() - 0.5) * 2, vx: (Math.random() - 0.5) * 7, vy: 4 + Math.random() * 10 * power, vz: (Math.random() - 0.5) * 7, size: 2, grow: 4.5, life: 1.6 + Math.random() * 1.6, color: [0.42, 0.22, 0.12], alpha: 0.42, drag: 0.8, gravity: 3.71 });
    }
  }
  explosion(x: number, y: number, z: number): void {
    this.add({ x, y: y + 3, z, size: 12, grow: 80, life: 0.22, color: [1, 0.82, 0.55], alpha: 1, shine: 22, drag: 0 });
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * 6.28, s = 3 + Math.random() * 11;
      this.add({ x, y: y + 2, z, vx: Math.cos(a) * s, vy: 4 + Math.random() * 11, vz: Math.sin(a) * s, size: 4, grow: 8, life: 0.5 + Math.random() * 0.7, color: [1, 0.42, 0.12], alpha: 0.9, shine: 7, drag: 1.7 });
    }
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * 6.28, s = 8 + Math.random() * 24;
      this.add({ x, y: y + 2, z, vx: Math.cos(a) * s, vy: 8 + Math.random() * 22, vz: Math.sin(a) * s, size: 0.7 + Math.random(), grow: -0.2, life: 1.5 + Math.random() * 1.8, color: [1, 0.5, 0.16], alpha: 1, shine: 7, drag: 0.1, gravity: 9 });
    }
    // A ring of dust, thrown flat because there is so little air to stop it.
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * 6.28;
      this.add({ x, y: y + 1, z, vx: Math.cos(a) * 25, vy: 1.4, vz: Math.sin(a) * 25, size: 5, grow: 8, life: 2.4 + Math.random(), color: [0.5, 0.275, 0.15], alpha: 0.42, drag: 1.5 });
    }
    for (let i = 0; i < 14; i++) this.smoke(x, y + 2 + i * 1.4, z, 1.5);
  }
  smoke(x: number, y: number, z: number, power: number): void {
    this.add({ x: x + (Math.random() - 0.5) * 2, y, z: z + (Math.random() - 0.5) * 2, vx: 0.4, vy: 4 + Math.random() * 3 * power, vz: 0.3, size: 2.6 * power, grow: 3.2 * power, life: 5 + Math.random() * 4, color: [0.055, 0.047, 0.044], alpha: 0.62, drag: 0.45 });
  }
  steam(x: number, y: number, z: number, power: number): void {
    this.add({ x, y, z, vx: (Math.random() - 0.5) * 3, vy: 3 + Math.random() * 3, vz: (Math.random() - 0.5) * 3, size: 1.3 * power, grow: 4 * power, life: 1.6 + Math.random(), color: [0.75, 0.78, 0.8], alpha: 0.32, drag: 0.7 });
  }
}

/** Sheets of blowing dust that close in with a storm. */
export class DustSheets {
  readonly mesh: THREE.InstancedMesh;
  private seeds: number[][] = [];
  private mat: THREE.ShaderMaterial;
  constructor(count: number) {
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...air, uPuff: { value: puffTexture() }, uAmount: { value: 0 } },
      vertexShader: `varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 c = modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
        vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); vec4 mv = viewMatrix * c; mv.xy += position.xy * s; vP = c.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `${AIR_GLSL} uniform sampler2D uPuff; uniform float uAmount; varying vec2 vUv; varying vec3 vP;
        void main(){ float a = texture2D(uPuff, vUv).a; float near = smoothstep(25.0, 130.0, distance(vP, cameraPosition));
          vec3 l = normalize(vP - cameraPosition); float mu = pow(max(dot(l, uSunDir), 0.0), 4.0);
          vec3 c = vec3(0.50, 0.285, 0.155) * (0.7 + 1.5 * mu);
          gl_FragColor = vec4(throughAir(c, cameraPosition, vP), a * near * uAmount); }`,
    });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.mat, count);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    for (let i = 0; i < count; i++) this.seeds.push([Math.random() * 1900, Math.random() * 1900 - 950, 90 + Math.random() * 170, Math.random()]);
  }
  update(ground: (x: number, z: number) => number): void {
    const d = air.uDust.value;
    this.mat.uniforms.uAmount.value = 0.035 + 0.24 * d * d;
    const t = air.uTime.value, m = new THREE.Matrix4();
    this.seeds.forEach(([a, across, size, r], i) => {
      const along = ((a + t * (5 + 26 * d) * (0.7 + r * 0.6)) % 1900) - 950;
      const x = along * 0.82 - across * 0.57, z = along * 0.57 + across * 0.82;
      m.makeScale(size * 1.7, size * (0.28 + 0.4 * d), 1);
      m.setPosition(x, ground(x, z) + size * 0.12, z);
      this.mesh.setMatrixAt(i, m);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

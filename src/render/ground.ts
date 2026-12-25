import * as THREE from 'three';
import { CELL, GRID, HALF, Terrain, WORLD, fbm, noise } from '../sim/terrain';
import { SITES, terrainFor } from '../sim/map';
import { air, patch } from './air';
import { rocksFor } from './rocks';
import { Rng } from '../sim/rng';
import type { BakeReply, BakeRequest } from './bake.worker';

/** One small tiling texture carries all fine ground detail: a normal (rg), grit (b) and slow variation (a). */
function detailTexture(size: number): THREE.DataTexture {
  const h = new Float32Array(size * size);
  const tile = (x: number, z: number, f: number, seed: number) => {
    // Blend four copies so the edges meet.
    const u = x / size, v = z / size;
    const n = (a: number, b: number) => fbm(a * f, b * f, seed, 4);
    return (n(u, v) * (1 - u) + n(u - 1, v) * u) * (1 - v) + (n(u, v - 1) * (1 - u) + n(u - 1, v - 1) * u) * v;
  };
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) h[j * size + i] = tile(i, j, 16, 5) * 1.1 + Math.max(0, tile(i, j, 42, 9)) * 0.9;
  const data = new Uint8Array(size * size * 4);
  const at = (i: number, j: number) => h[((j + size) % size) * size + ((i + size) % size)];
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const k = (j * size + i) * 4;
    data[k] = 127.5 + Math.max(-1, Math.min(1, (at(i - 1, j) - at(i + 1, j)) * 2.6)) * 127;
    data[k + 1] = 127.5 + Math.max(-1, Math.min(1, (at(i, j - 1) - at(i, j + 1)) * 2.6)) * 127;
    data[k + 2] = 127.5 + Math.max(-1, Math.min(1, h[j * size + i] * 1.3)) * 127;
    data[k + 3] = 127.5 + Math.max(-1, Math.min(1, tile(i, j, 4, 21) * 2)) * 127;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

const GROUND_HEAD = /* glsl */ `
uniform sampler2D uDetail;
uniform sampler2D uTracks;
uniform sampler2D uSight;
uniform float uSightOn;
uniform sampler2D uLand;
uniform float uLandOn;
uniform float uTrackTexel;
varying float vSoft;
varying vec3 vUp;
vec4 dA; vec4 dB; float gSteep; float gTrack; vec2 gTrackN; float gFade;
float band(float y, float fine) {
  return sin(y * 0.21) * 0.5 + sin(y * 0.55 + 1.7) * 0.34 + (sin(y * 1.31 + 0.4) * 0.26 + sin(y * 3.1 + 0.4) * 0.16) * fine;
}
`;

const GROUND_COLOR = /* glsl */ `
  float gDist = distance(cameraPosition, vWorld);
  gFade = 1.0 - smoothstep(110.0, 620.0, gDist);
  dA = texture2D(uDetail, vWorld.xz / 19.0);
  dB = texture2D(uDetail, vWorld.zx / 143.0 + 0.37);
  vec4 dC = texture2D(uDetail, vWorld.xz / 900.0);
  vec3 upN = normalize(vUp);
  gSteep = 1.0 - upN.y;
  // On steep faces, lay the texture across the face instead of dropping it from above.
  if (gSteep > 0.05) {
    float wx = smoothstep(0.35, 0.65, abs(upN.x) / (abs(upN.x) + abs(upN.z)));
    vec4 face = mix(texture2D(uDetail, vWorld.xy / 23.0), texture2D(uDetail, vWorld.zy / 23.0), wx);
    dA = mix(dA, face, smoothstep(0.05, 0.16, gSteep));
  }
  float steep = smoothstep(0.045, 0.16, gSteep + (dB.b - 0.5) * 0.05);
  float vary = dC.a * 0.65 + dB.a * 0.35;
  vec3 dustC = mix(vec3(0.43, 0.195, 0.088), vec3(0.56, 0.30, 0.155), smoothstep(0.3, 0.72, vary));
  vec3 darkC = vec3(0.135, 0.078, 0.058);
  float strata = band(vWorld.y + (dB.b - 0.5) * 7.0 + dC.b * 26.0 + dC.a * 14.0, 1.0 - smoothstep(260.0, 1100.0, gDist));
  vec3 rockC = mix(vec3(0.21, 0.098, 0.056), vec3(0.55, 0.335, 0.205), smoothstep(-0.7, 0.8, strata));
  // Dark basalt sand gathers in long tongues between the dunes.
  float basalt = smoothstep(0.56, 0.74, dC.b * 0.6 + dB.a * 0.4 + vSoft * 0.12 - steep * 0.3);
  vec3 c = mix(dustC, darkC, basalt * 0.8);
  c = mix(c, rockC, steep * 0.92);
  c *= 0.74 + 0.52 * dA.b * mix(1.0, 0.8, steep);
  c *= 0.86 + 0.28 * dB.b;
  vec2 tuv = vWorld.xz / 1600.0 + 0.5;
  gTrack = 0.0; gTrackN = vec2(0.0);
  float burn = 0.0;
  if (tuv.x > 0.0 && tuv.y > 0.0 && tuv.x < 1.0 && tuv.y < 1.0) {
    vec4 tr = texture2D(uTracks, tuv);
    gTrack = tr.r; burn = tr.g;
    float tx = texture2D(uTracks, tuv + vec2(uTrackTexel, 0.0)).r;
    float tz = texture2D(uTracks, tuv + vec2(0.0, uTrackTexel)).r;
    gTrackN = vec2(tx - gTrack, tz - gTrack);
  }
  // Tracks are dark because the wheels turn over the bright dust on top, as real rover tracks do.
  c = mix(c, c * vec3(0.42, 0.40, 0.42), gTrack * 0.8);
  c = mix(c, vec3(0.035, 0.028, 0.026), burn * 0.85);
  diffuseColor.rgb = c;
`;

const GROUND_NORMAL = /* glsl */ `
  {
    vec3 up = normalize(vUp);
    vec2 tilt = (dA.rg - 0.5) * mix(0.4, 0.85, smoothstep(0.03, 0.15, gSteep)) * mix(0.2, 1.0, gFade);
    tilt += (dB.rg - 0.5) * mix(0.16, 0.42, gFade);
    // Wind ripples on soft ground.
    float along = vWorld.x * 0.82 + vWorld.z * 0.57 + (dB.b - 0.5) * 26.0 + (dA.a - 0.5) * 3.0;
    float w = 6.2831 / 6.4;
    float rip = cos(along * w) * smoothstep(0.35, 0.8, vSoft) * gFade * (1.0 - gTrack);
    tilt += vec2(0.82, 0.57) * rip * 0.34;
    tilt += gTrackN * 1.6;
    vec3 n = normalize(up + vec3(tilt.x, 0.0, tilt.y));
    normal = normalize((viewMatrix * vec4(n, 0.0)).xyz);
  }
`;

const GROUND_FINAL = /* glsl */ `
  // Streamers of dust running low across the ground.
  {
    vec2 flow = vWorld.xz * vec2(0.0062, 0.0062);
    float drift = uTime * mix(0.010, 0.05, uDust);
    vec2 wd = vec2(0.82, 0.57);
    vec2 pr = vec2(dot(flow, wd), dot(flow, vec2(-wd.y, wd.x)) * 3.4);
    float s1 = texture2D(uDetail, pr * 0.55 - vec2(drift, 0.0)).a;
    float s2 = texture2D(uDetail, pr * 1.3 - vec2(drift * 2.2, 0.31)).b;
    float s = smoothstep(0.55, 0.95, s1 * 0.72 + s2 * 0.42);
    float amount = mix(0.10, 0.5, uDust) * s * smoothstep(20.0, 160.0, gDist);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.62, 0.36, 0.2) * (0.35 + 0.75 * shade.r), amount);
  }
  if (uLandOn > 0.001) {
    // The planning map: quieter ground, with each side's land washed and edged in its color.
    vec2 land = texture2D(uLand, vWorld.xz / 1600.0 + 0.5).rg;
    float grey = dot(gl_FragColor.rgb, vec3(0.3, 0.55, 0.15));
    vec3 calm = mix(gl_FragColor.rgb, vec3(grey) * vec3(1.12, 0.94, 0.80), 0.5) * 0.72;
    vec2 inside = smoothstep(0.44, 0.56, land);
    vec2 rimD = abs(land - 0.5) / max(fwidth(land), vec2(1e-4));
    vec2 rim = 1.0 - smoothstep(0.8, 2.0, rimD);
    vec2 glow = inside * (1.0 - smoothstep(0.5, 0.95, land));
    calm = mix(calm, calm * 0.75 + vec3(0.09, 0.16, 0.20), inside.r * 0.55 + glow.r * 0.25);
    calm = mix(calm, calm * 0.75 + vec3(0.24, 0.085, 0.045), inside.g * 0.55 + glow.g * 0.25);
    calm = mix(calm, vec3(0.42, 0.66, 0.80), rim.r * 0.75);
    calm = mix(calm, vec3(0.90, 0.32, 0.17), rim.g * 0.75);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, calm, uLandOn);
  }
  if (uSightOn > 0.001) {
    vec2 suv = vWorld.xz / 1600.0 + 0.5;
    float see = texture2D(uSight, suv).r;
    float edge = smoothstep(0.15, 0.5, see) * (1.0 - smoothstep(0.5, 0.85, see));
    vec3 lit = gl_FragColor.rgb * 1.16 + vec3(0.035, 0.05, 0.058);
    vec3 dim = gl_FragColor.rgb * vec3(0.44, 0.42, 0.45);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(dim, lit, smoothstep(0.25, 0.7, see)) + vec3(0.30, 0.42, 0.48) * edge * 0.35, uSightOn);
  }
`;

const TRACK_SIZE = 2048;

export class Ground {
  readonly group = new THREE.Group();
  terrain!: Terrain;
  seed = '';
  private inner?: THREE.Mesh;
  private outer?: THREE.Mesh;
  private rocks: THREE.InstancedMesh[] = [];
  private mat: THREE.MeshLambertMaterial;
  private rockMat: THREE.MeshLambertMaterial;
  private worker = new Worker(new URL('./bake.worker.ts', import.meta.url), { type: 'module' });
  private bakeId = 0;
  private waiting: ((ok: boolean) => void)[] = [];
  private tracks: THREE.WebGLRenderTarget;
  private stampScene = new THREE.Scene();
  private stampCam = new THREE.OrthographicCamera(-HALF, HALF, HALF, -HALF, -10, 10);
  private stamps: THREE.InstancedMesh;
  private stampCount = 0;
  private wiped = false;
  private sight: THREE.DataTexture;
  private land: THREE.DataTexture;
  private uniforms;
  rockCount: number;

  constructor(private shadeSize: number, rockCount: number) {
    this.rockCount = rockCount;
    this.tracks = new THREE.WebGLRenderTarget(TRACK_SIZE, TRACK_SIZE, {
      format: THREE.RGFormat, type: THREE.UnsignedByteType, depthBuffer: false, minFilter: THREE.LinearFilter,
    });
    this.sight = new THREE.DataTexture(new Uint8Array(128 * 128), 128, 128, THREE.RedFormat);
    this.sight.magFilter = this.sight.minFilter = THREE.LinearFilter;
    this.land = new THREE.DataTexture(new Uint8Array(128 * 128 * 2), 128, 128, THREE.RGFormat);
    this.land.magFilter = this.land.minFilter = THREE.LinearFilter;
    this.uniforms = {
      uDetail: { value: detailTexture(256) },
      uTracks: { value: this.tracks.texture },
      uTrackTexel: { value: 1 / TRACK_SIZE },
      uSight: { value: this.sight },
      uSightOn: { value: 0 },
      uLand: { value: this.land },
      uLandOn: { value: 0 },
    };
    this.mat = patch(new THREE.MeshLambertMaterial(), {
      key: 'ground', uniforms: this.uniforms,
      vertexHead: 'attribute float soft; varying float vSoft; varying vec3 vUp;',
      vertexBody: 'vSoft = soft; vUp = normal;',
      head: GROUND_HEAD, color: GROUND_COLOR, normal: GROUND_NORMAL, final: GROUND_FINAL,
    });
    this.rockMat = patch(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), {
      key: 'rock', uniforms: { uDetail: this.uniforms.uDetail }, head: 'uniform sampler2D uDetail;',
      color: `{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * 0.7) / 7.0); diffuseColor.rgb *= 0.6 + 0.8 * g.b;
        float top = smoothstep(0.2, 0.9, normalize(cross(dFdx(vWorld), dFdy(vWorld))).y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.235, 0.115), top * 0.6); }`,
      normal: `{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * vec2(0.7, -0.6)) / 9.0); vec2 t = (g.rg - 0.5) * 1.1; normal = normalize(normal + (viewMatrix * vec4(t.x, 0.0, t.y, 0.0)).xyz); }`,
    });
    this.worker.onmessage = (e: MessageEvent<BakeReply>) => {
      if (e.data.id !== this.bakeId) return;
      const { data, size } = e.data;
      const tex = new THREE.DataTexture(data, size, size, THREE.RGFormat);
      tex.magFilter = tex.minFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      air.uShade.value?.dispose();
      air.uShade.value = tex;
      air.uHasShade.value = 1;
      this.waiting.splice(0).forEach((f) => f(true));
    };
    // One soft square per wheel mark; a round one for scorches.
    const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const stampMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending,
      blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `varying vec2 vUv; varying vec3 vC; void main(){ vUv = uv; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vC; void main(){ vec2 p = abs(vUv-0.5)*2.0;
        float sq = smoothstep(1.0,0.7,p.y) * smoothstep(1.0, 0.8, p.x); float ro = smoothstep(1.0,0.15,length(p));
        gl_FragColor = vec4(vC.r*sq, vC.g*ro, 0.0, 1.0); }`,
    });
    this.stamps = new THREE.InstancedMesh(geo, stampMat, 512);
    this.stamps.setColorAt(0, new THREE.Color());
    this.stamps.frustumCulled = false;
    this.stampScene.add(this.stamps);
    this.stampCam.position.set(0, 5, 0);
    this.stampCam.up.set(0, 0, 1);
    this.stampCam.lookAt(0, 0, 0);
    // Match world +x to texture +u and world +z to texture +v.
    this.stampCam.left = HALF;
    this.stampCam.right = -HALF;
    this.stampCam.updateProjectionMatrix();
  }

  load(seed: string): void {
    if (seed === this.seed) return;
    this.seed = seed;
    this.terrain = terrainFor(seed);
    this.wiped = false;
    for (const m of [this.inner, this.outer, ...this.rocks]) {
      if (!m) continue;
      this.group.remove(m);
      m.geometry.dispose();
    }
    this.rocks = [];
    this.buildInner();
    this.buildOuter();
    this.buildRocks();
  }

  private buildInner() {
    const t = this.terrain;
    const g = new THREE.PlaneGeometry(WORLD, WORLD, GRID - 1, GRID - 1).rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    const n = g.attributes.normal as THREE.BufferAttribute;
    const soft = new Float32Array(p.count);
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setY(i, t.at(x, z));
      v.set(t.raw(x - CELL, z) - t.raw(x + CELL, z), 2 * CELL, t.raw(x, z - CELL) - t.raw(x, z + CELL)).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
      soft[i] = t.softAt(x, z);
    }
    g.setAttribute('soft', new THREE.BufferAttribute(soft, 1));
    g.deleteAttribute('uv');
    g.computeBoundingSphere();
    this.inner = new THREE.Mesh(g, this.mat);
    this.inner.receiveShadow = true;
    this.group.add(this.inner);
  }

  /** The crater wall and the plains beyond it, coarse because they are far away. */
  private buildOuter() {
    const t = this.terrain;
    const A = 224, R = 22;
    const pos: number[] = [], nor: number[] = [], soft: number[] = [], idx: number[] = [];
    for (let r = 0; r <= R; r++) {
      for (let a = 0; a <= A; a++) {
        const th = (a / A) * Math.PI * 2;
        const c = Math.cos(th), s = Math.sin(th);
        const edge = (HALF - 5) / Math.max(Math.abs(c), Math.abs(s));
        const f = r / R;
        const d = edge + (5200 - edge) * Math.pow(f, 2.3);
        const x = c * d, z = s * d;
        const e = 14 + f * 60;
        pos.push(x, t.raw(x, z) - (r === 0 ? 1.2 : 0), z);
        const v = new THREE.Vector3(t.raw(x - e, z) - t.raw(x + e, z), 2 * e, t.raw(x, z - e) - t.raw(x, z + e)).normalize();
        nor.push(v.x, v.y, v.z);
        soft.push(0.2);
        if (r < R && a < A) {
          const k = r * (A + 1) + a;
          idx.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('soft', new THREE.Float32BufferAttribute(soft, 1));
    g.setIndex(idx);
    this.outer = new THREE.Mesh(g, this.mat);
    this.outer.frustumCulled = false;
    this.group.add(this.outer);
  }

  private buildRocks() {
    const list = rocksFor(this.seed, this.terrain, this.rockCount);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    for (let kind = 0; kind < 3; kind++) {
      for (const big of [false, true]) {
        const mine = list.filter((r) => r.kind === kind && r.r > 4 === big);
        if (!mine.length) continue;
        const g = rockGeometry(kind + (big ? 2 : 0), big ? 2 : 0);
        const mesh = new THREE.InstancedMesh(g, this.rockMat, mine.length);
        mine.forEach((r, i) => {
          q.setFromAxisAngle(up, r.turn);
          m.compose(new THREE.Vector3(r.x, this.terrain.at(r.x, r.z) - r.r * 0.12, r.z), q, new THREE.Vector3(r.r, r.r * r.tall, r.r * 0.86));
          mesh.setMatrixAt(i, m);
          const v = 0.75 + 0.5 * (noise(r.x * 0.4, r.z * 0.4, 3) * 0.5 + 0.5);
          mesh.setColorAt(i, c.setRGB(0.3 * v, 0.165 * v, 0.108 * v));
        });
        mesh.receiveShadow = true;
        mesh.computeBoundingSphere();
        this.rocks.push(mesh);
        this.group.add(mesh);
      }
    }
  }

  /** Re-bakes sunlight for a new sun position. Resolves when the new shadows are showing. */
  bake(): Promise<boolean> {
    const s = air.uSunDir.value;
    const req: BakeRequest = { id: ++this.bakeId, seed: this.seed, sun: [s.x, s.y, s.z], size: this.shadeSize, rocks: this.rockCount };
    this.worker.postMessage(req);
    return new Promise((r) => this.waiting.push(r));
  }

  /** Presses a wheel mark into the ground. */
  stamp(x: number, z: number, heading: number, length: number, width: number, depth: number, burn = 0) {
    if (this.stampCount >= 512) return;
    const m = new THREE.Matrix4().makeRotationY(-heading);
    m.scale(new THREE.Vector3(length, 1, width));
    m.setPosition(x, 0, z);
    this.stamps.setMatrixAt(this.stampCount, m);
    this.stamps.setColorAt(this.stampCount, new THREE.Color(depth, burn, 0));
    this.stampCount++;
  }

  flushStamps(renderer: THREE.WebGLRenderer) {
    if (this.wiped && !this.stampCount) return;
    const old = renderer.getRenderTarget(), auto = renderer.autoClear;
    renderer.setRenderTarget(this.tracks);
    renderer.autoClear = false;
    if (!this.wiped) {
      renderer.setClearColor(0, 1);
      renderer.clear(true, false, false);
      this.wiped = true;
    }
    if (this.stampCount) {
      this.stamps.count = this.stampCount;
      this.stamps.instanceMatrix.needsUpdate = true;
      this.stamps.instanceColor!.needsUpdate = true;
      renderer.render(this.stampScene, this.stampCam);
    }
    this.stampCount = 0;
    renderer.setRenderTarget(old);
    renderer.autoClear = auto;
  }

  /** Washes the ground around each held site in its owner's color. Null turns it off. */
  showLand(owners: Record<string, 0 | 1 | null> | null) {
    this.uniforms.uLandOn.value = owners ? 1 : 0;
    if (!owners) return;
    const d = this.land.image.data as unknown as Uint8Array, n = 128;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * WORLD - HALF, z = ((j + 0.5) / n) * WORLD - HALF;
      // Sites pull on the land around them; the nearest one wins, as far as its reach.
      const pull = [0, 0, 0];
      for (const s of SITES) {
        const o = owners[s.id], p = Math.max(0, 1 - Math.hypot(x - s.x, z - s.z) / 260);
        const k = o === null ? 2 : o;
        pull[k] = Math.max(pull[k], p) + 0.35 * Math.min(pull[k], p);
      }
      for (const k of [0, 1]) {
        const v = 0.5 + (pull[k] - Math.max(0.42, pull[1 - k], pull[2] * 0.9)) * 2.2;
        d[(j * n + i) * 2 + k] = Math.max(0, Math.min(255, v * 255));
      }
    }
    this.land.needsUpdate = true;
  }

  /** Shades the ground by what can be seen from a point: the real line of sight the rules use. */
  showSight(from: { x: number; z: number; eye: number; range: number } | null) {
    if (!from) {
      this.uniforms.uSightOn.value = 0;
      return;
    }
    const d = this.sight.image.data as unknown as Uint8Array;
    const n = 128, t = this.terrain;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * WORLD - HALF, z = ((j + 0.5) / n) * WORLD - HALF;
      const r = Math.hypot(x - from.x, z - from.z);
      d[j * n + i] = r < from.range && t.sees(from.x, from.z, from.eye, x, z, 3) ? 255 : 0;
    }
    this.sight.needsUpdate = true;
    this.uniforms.uSightOn.value = 1;
  }

  dispose() {
    this.worker.terminate();
  }
}

/** A wind-cut boulder: a lump, chipped by a handful of flat planes. */
function rockGeometry(seed: number, detail: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const rng = new Rng(`rock${seed}`);
  const cuts = Array.from({ length: detail ? 11 : 4 }, () => {
    const a = rng.range(0, 6.283), y = rng.range(-0.35, 0.95), r = Math.sqrt(1 - y * y);
    return { n: new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), d: rng.range(0.58, 0.86) };
  });
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + 0.24 * noise(v.x * 1.7 + seed * 9, v.y * 1.7 + v.z * 2.1, 40 + seed));
    for (const c of cuts) {
      const over = v.dot(c.n) - c.d;
      if (over > 0) v.addScaledVector(c.n, -over * 0.93);
    }
    if (detail) v.multiplyScalar(1 + 0.05 * noise(v.x * 6 + seed, v.y * 6 + v.z * 5, 70 + seed));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}

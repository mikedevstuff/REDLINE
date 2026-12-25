import * as THREE from 'three';
import { air, makeSky } from './air';

export type Quality = 'shared' | 'high';

export interface QualitySettings {
  name: string;
  samples: number;
  maxPixels: number;
  shadow: number;
  shade: number;
  rocks: number;
  particles: number;
  sheets: number;
  fps: number;
}

export const QUALITY: Record<Quality, QualitySettings> = {
  shared: { name: 'Shared GPU', samples: 2, maxPixels: 1920 * 1080, shadow: 1024, shade: 1024, rocks: 2600, particles: 900, sheets: 26, fps: 60 },
  high: { name: 'High', samples: 4, maxPixels: 2560 * 1440, shadow: 2048, shade: 1536, rocks: 6500, particles: 2200, sheets: 60, fps: 120 },
};

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

/** Owns the renderer, the final image and the frame budget. */
export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 2, 9000);
  readonly sun = new THREE.DirectionalLight(0xffffff, 1);
  readonly sky = makeSky();
  private fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
  private main!: THREE.WebGLRenderTarget;
  private bloom: THREE.WebGLRenderTarget[] = [];
  private quad: THREE.Mesh;
  private quadScene = new THREE.Scene();
  private quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private down: THREE.ShaderMaterial;
  private up: THREE.ShaderMaterial;
  private final: THREE.ShaderMaterial;
  settings: QualitySettings;
  /** Share of full resolution being drawn, 0.5 to 1. */
  scale = 1;
  private slow = 0;
  private fast = 0;
  adaptive = true;
  /** 1 fades the picture to black. */
  fade = 0;
  stats = { triangles: 0, calls: 0, ms: 16, fps: 0 };
  private cssW = 1;
  private cssH = 1;

  constructor(canvas: HTMLCanvasElement, quality: Quality) {
    this.settings = QUALITY[quality];
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.info.autoReset = false;

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(this.settings.shadow, this.settings.shadow);
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.25;
    this.scene.add(this.sun, this.sun.target, this.fill, this.sky);

    this.down = new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, cut: { value: 0 } }, vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D t; uniform vec2 px; uniform float cut; varying vec2 vUv;
        vec3 g(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(cut, cut + 0.9, l + (1.0 - step(0.001, cut)) * 10.0); }
        void main(){ gl_FragColor = vec4((g(vec2(-1,-1)) + g(vec2(1,-1)) + g(vec2(-1,1)) + g(vec2(1,1))) * 0.25, 1.0); }`,
    });
    this.up = new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, px: { value: new THREE.Vector2() } }, vertexShader: FULL, depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      fragmentShader: `uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
        void main(){ vec3 c = texture2D(t, vUv).rgb * 4.0;
          for (int i=0;i<4;i++){ vec2 o = i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1); c += texture2D(t, vUv + o*px*1.5).rgb * 2.0; c += texture2D(t, vUv + (o + o.yx)*px*1.5).rgb; }
          gl_FragColor = vec4(c / 16.0 * 0.72, 1.0); }`,
    });
    this.final = new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, b: { value: null }, res: { value: new THREE.Vector2() }, time: air.uTime, fade: { value: 0 }, expo: air.uExposure, bars: { value: 0 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D t; uniform sampler2D b; uniform vec2 res; uniform float time; uniform float fade; uniform float expo; uniform float bars; varying vec2 vUv;
        vec3 film(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
        void main(){
          vec3 c = texture2D(t, vUv).rgb + texture2D(b, vUv).rgb * 0.16;
          vec2 q = vUv - 0.5;
          c *= 1.0 - dot(q, q) * 0.62;
          c = film(c * expo);
          // Grade: cool, slightly lifted shadows against warm light.
          float l = dot(c, vec3(0.3, 0.59, 0.11));
          c = mix(c, vec3(l), 0.06);
          c += vec3(-0.008, 0.0, 0.016) * (1.0 - smoothstep(0.0, 0.35, l));
          c = pow(max(c, 0.0), vec3(1.0 / 2.2));
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
          c += (hash(gl_FragCoord.xy) - 0.5) * 0.022;
          float bar = step(bars, vUv.y) * step(vUv.y, 1.0 - bars);
          gl_FragColor = vec4(c * bar * (1.0 - fade), 1.0);
        }`,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.final);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
    this.resize();
  }

  setSun(azimuth: number, elevation: number, dust: number): void {
    const c = Math.cos(elevation);
    air.uSunDir.value.set(Math.cos(azimuth) * c, Math.sin(elevation), Math.sin(azimuth) * c);
    air.uDust.value = dust;
    this.applyLight();
  }
  applyLight(): void {
    const d = air.uDust.value;
    air.uSunCol.value.setRGB(3.6, 2.62, 1.82).multiplyScalar(1 - 0.82 * d * d);
    this.sun.color.copy(air.uSunCol.value);
    this.sun.intensity = 2.3;
    this.fill.color.setRGB(0.62 + 0.12 * d, 0.47 + 0.02 * d, 0.46 - 0.1 * d);
    this.fill.groundColor.setRGB(0.36, 0.19, 0.11);
    this.fill.intensity = 1.05 + 0.9 * d;
    air.uExposure.value = 0.98 + 0.35 * d;
  }

  /** Keeps the live shadow map tight around what the camera is looking at. */
  aimShadow(focus: THREE.Vector3, radius: number): void {
    const s = this.sun.shadow.camera;
    if (Math.abs(s.right - radius) > 1) {
      s.left = s.bottom = -radius;
      s.right = s.top = radius;
      s.near = 10;
      s.far = 1400;
      s.updateProjectionMatrix();
    }
    this.sun.target.position.copy(focus);
    this.sun.position.copy(focus).addScaledVector(air.uSunDir.value, 700);
    this.sun.target.updateMatrixWorld();
  }

  /** Hands the picture's video memory back while nothing is being drawn. `rest(false)` takes it again. */
  rest(on: boolean): void {
    this.resting = on;
    this.renderer.domElement.style.visibility = on ? 'hidden' : '';
    if (!on) return this.resize();
    this.renderer.setSize(8, 8, false);
    this.allocate();
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null;
  }
  private resting = false;
  resize(): void {
    if (this.resting) return;
    const w = Math.max(320, window.innerWidth), h = Math.max(240, window.innerHeight);
    this.cssW = w;
    this.cssH = h;
    const want = w * h * Math.min(window.devicePixelRatio || 1, 2) ** 2;
    const k = Math.sqrt(Math.min(want, this.settings.maxPixels) / (w * h));
    const W = Math.round(w * k), H = Math.round(h * k);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(W, H, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.allocate();
  }
  private allocate(): void {
    const size = this.renderer.getSize(new THREE.Vector2()).multiplyScalar(this.scale).round();
    this.main?.dispose();
    this.bloom.forEach((b) => b.dispose());
    this.main = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: this.settings.samples });
    this.bloom = [];
    let w = size.x, h = size.y;
    for (let i = 0; i < 5; i++) {
      w = Math.max(2, Math.round(w / 2));
      h = Math.max(2, Math.round(h / 2));
      this.bloom.push(new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false }));
    }
  }

  setQuality(q: Quality): void {
    this.settings = QUALITY[q];
    this.sun.shadow.mapSize.set(this.settings.shadow, this.settings.shadow);
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null;
    this.scale = 1;
    this.resize();
  }

  /** Lowers or raises resolution to hold frame rate. Only called while running at full speed. */
  adapt(ms: number): void {
    this.stats.ms += (ms - this.stats.ms) * 0.08;
    if (!this.adaptive) return;
    const target = 1000 / 58;
    if (this.stats.ms > target * 1.28) this.slow++;
    else this.slow = Math.max(0, this.slow - 1);
    if (this.stats.ms < target * 1.04) this.fast++;
    else this.fast = 0;
    const old = this.scale;
    if (this.slow > 24) this.scale = Math.max(0.5, this.scale - 0.1);
    else if (this.fast > 420) this.scale = Math.min(1, this.scale + 0.1);
    if (old !== this.scale) {
      this.slow = this.fast = 0;
      this.allocate();
    }
  }

  private pass(mat: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null): void {
    this.quad.material = mat;
    this.renderer.setRenderTarget(to);
    this.renderer.render(this.quadScene, this.quadCam);
  }

  render(bars = 0): void {
    const r = this.renderer;
    r.info.reset();
    r.setRenderTarget(this.main);
    r.setClearColor(0, 1);
    r.autoClear = true;
    r.render(this.scene, this.camera);
    this.stats.triangles = r.info.render.triangles;
    this.stats.calls = r.info.render.calls;
    r.autoClear = false;
    let src = this.main;
    this.bloom.forEach((b, i) => {
      this.down.uniforms.t.value = src.texture;
      this.down.uniforms.px.value.set(1 / src.width, 1 / src.height);
      this.down.uniforms.cut.value = i === 0 ? 1.1 : 0;
      this.pass(this.down, b);
      src = b;
    });
    for (let i = this.bloom.length - 1; i > 0; i--) {
      this.up.uniforms.t.value = this.bloom[i].texture;
      this.up.uniforms.px.value.set(1 / this.bloom[i].width, 1 / this.bloom[i].height);
      this.pass(this.up, this.bloom[i - 1]);
    }
    this.final.uniforms.t.value = this.main.texture;
    this.final.uniforms.b.value = this.bloom[0].texture;
    this.final.uniforms.fade.value = this.fade;
    this.final.uniforms.bars.value = bars;
    this.pass(this.final, null);
    r.autoClear = true;
  }

  /** Estimated video memory in MB, counted from what is actually allocated. */
  memory(): { targets: number; textures: number; geometry: number; total: number } {
    const MB = 1024 * 1024;
    const px = this.main.width * this.main.height;
    const out = this.renderer.getSize(new THREE.Vector2());
    let targets = px * 8 + px * this.settings.samples * 12 + out.x * out.y * 4 * 3;
    for (const b of this.bloom) targets += b.width * b.height * 8;
    targets += this.settings.shadow ** 2 * 4;
    let textures = 2048 * 2048 * 2 + this.settings.shade ** 2 * 2 + 256 * 256 * 4 * 1.33 + 64 * 64 * 4 * 2 + 128 * 128;
    let geometry = 0;
    const seen = new Set<THREE.BufferGeometry>();
    this.scene.traverse((o) => {
      const m = o as THREE.InstancedMesh;
      if (!m.geometry || seen.has(m.geometry)) return;
      seen.add(m.geometry);
      for (const a of Object.values(m.geometry.attributes)) geometry += (a as THREE.BufferAttribute).array?.byteLength ?? 0;
      geometry += m.geometry.index?.array.byteLength ?? 0;
      if (m.isInstancedMesh) geometry += m.instanceMatrix.array.byteLength + (m.instanceColor?.array.byteLength ?? 0);
    });
    textures += 0;
    // Browsers and drivers add a fixed overhead of their own.
    return { targets: targets / MB, textures: textures / MB, geometry: geometry / MB, total: (targets + textures + geometry) / MB + 60 };
  }
  get aspect(): number {
    return this.cssW / this.cssH;
  }
}

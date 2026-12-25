import * as THREE from 'three';

/** Light and air shared by everything on screen. One set of uniforms, so the whole scene always agrees. */
export const air = {
  uSunDir: { value: new THREE.Vector3(0.8, 0.22, -0.55).normalize() },
  uSunCol: { value: new THREE.Color(3.5, 2.55, 1.75) },
  uDust: { value: 0.1 },
  uTime: { value: 0 },
  uShade: { value: null as THREE.Texture | null },
  uHasShade: { value: 0 },
  uExposure: { value: 1 },
};

/** Martian air: butterscotch haze away from the sun, a cold blue glow around it. Fine dust scatters blue light forward. */
export const AIR_GLSL = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform float uDust;
uniform float uTime;
vec3 skyColor(vec3 d) {
  float up = max(d.y, 0.0);
  vec3 zen = mix(vec3(0.115, 0.072, 0.056), vec3(0.23, 0.125, 0.066), uDust);
  vec3 hor = mix(vec3(0.60, 0.345, 0.205), vec3(0.50, 0.265, 0.13), uDust);
  vec3 c = mix(hor, zen, pow(up, 0.46));
  float mu = max(dot(d, uSunDir), 0.0);
  float around = 0.5 + 0.5 * dot(normalize(d.xz + 1e-4), normalize(uSunDir.xz));
  c *= mix(0.62, 1.12, around);
  float clear = 1.0 - 0.75 * uDust;
  c += vec3(0.10, 0.17, 0.25) * pow(mu, 7.0) * clear;
  c += vec3(0.42, 0.56, 0.72) * pow(mu, 60.0) * 0.9 * clear;
  c += vec3(0.9, 0.8, 0.62) * pow(mu, 12.0) * 0.35 * uDust;
  return c;
}
float airDepth(vec3 from, vec3 to) {
  vec3 v = to - from;
  float len = length(v);
  float fall = 0.0042;
  float dy = v.y * fall;
  float k = abs(dy) < 1e-3 ? 1.0 : (1.0 - exp(-dy)) / dy;
  float base = mix(0.00022, 0.0019, uDust * uDust);
  return base * len * exp(-max(from.y, -40.0) * fall) * k;
}
vec3 throughAir(vec3 c, vec3 from, vec3 to) {
  float t = 1.0 - exp(-airDepth(from, to));
  vec3 d = normalize(to - from);
  d.y = max(d.y, 0.015);
  return mix(c, skyColor(normalize(d)), t);
}
`;

const SHADE_GLSL = /* glsl */ `
uniform sampler2D uShade;
uniform float uHasShade;
vec2 shadeAt(vec3 p) {
  vec2 uv = p.xz / 1600.0 + 0.5;
  if (uHasShade < 0.5 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(1.0);
  // Baked shade ends at the edge of the map, so fade it out before a straight line shows.
  vec2 rim = min(uv, 1.0 - uv);
  return mix(vec2(1.0), texture2D(uShade, uv).rg, smoothstep(0.0, 0.05, min(rim.x, rim.y)));
}
`;

const lightsBegin = THREE.ShaderChunk.lights_fragment_begin.replace(
  /getDirectionalLightInfo\(\s*directionalLight,\s*(?:geometryPosition,\s*)?directLight\s*\);/,
  (m) => `${m}\n\t\tdirectLight.color *= bakedSun;`,
);
if (!lightsBegin.includes('bakedSun')) console.warn('Redline: baked shadows could not be attached to the light shader.');

export interface Patch {
  uniforms?: Record<string, { value: unknown }>;
  vertexHead?: string;
  vertexBody?: string;
  head?: string;
  /** Runs after the base color is known. May change diffuseColor. */
  color?: string;
  /** Runs after the normal is known. May change `normal`. */
  normal?: string;
  /** Runs just before air is applied. May change outgoing light in gl_FragColor. */
  final?: string;
  key: string;
}

/** Gives any lit Three.js material baked sun shadows and Martian air. */
export function patch<T extends THREE.Material>(mat: T, p: Patch): T {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, air, p.uniforms ?? {});
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld;\n${p.vertexHead ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
        #endif
        vWorld = (modelMatrix * wp0).xyz;
        ${p.vertexBody ?? ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld;\n${AIR_GLSL}\n${SHADE_GLSL}\n${p.head ?? ''}`)
      .replace('#include <map_fragment>', `#include <map_fragment>\nvec2 shade = shadeAt(vWorld);\nfloat bakedSun = shade.r;`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${p.color ?? ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${p.normal ?? ''}`)
      .replace('#include <lights_fragment_begin>', lightsBegin)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>\nreflectedLight.indirectDiffuse *= shade.g;`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${p.final ?? ''}\ngl_FragColor.rgb = throughAir(gl_FragColor.rgb, cameraPosition, vWorld);`);
  };
  mat.customProgramCacheKey = () => p.key;
  return mat;
}

export function makeSky(): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: air,
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }`,
    fragmentShader: `${AIR_GLSL}
      varying vec3 vDir;
      float h1(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        vec3 c = skyColor(d);
        float mu = dot(d, uSunDir);
        float clear = 1.0 - 0.94 * smoothstep(0.35, 0.9, uDust);
        c += vec3(9.0, 8.6, 8.0) * smoothstep(0.999955, 0.999985, mu) * clear;
        // Thin, high ice cloud streaks.
        vec2 q = d.xz / (d.y + 0.12);
        float s = sin(q.x * 2.3 + sin(q.y * 1.1) * 1.6) * sin(q.y * 3.7 + q.x * 0.9);
        c += vec3(0.07, 0.075, 0.085) * smoothstep(0.25, 1.0, s) * smoothstep(0.05, 0.4, d.y) * (1.0 - uDust) * (0.35 + max(mu, 0.0));
        // The first stars, away from the sun.
        vec3 cell = floor(d * 190.0);
        float star = step(0.9988, h1(cell)) * smoothstep(0.35, 0.9, d.y) * smoothstep(0.55, -0.3, mu);
        c += vec3(0.5, 0.48, 0.45) * star * (1.0 - uDust);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), mat);
  m.frustumCulled = false;
  m.renderOrder = -10;
  return m;
}

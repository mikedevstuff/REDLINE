import * as THREE from 'three';

export type RGB = [number, number, number];

/** Collects simple shapes into one mesh, with a color and a glow amount on every corner. */
export class Builder {
  pos: number[] = [];
  nor: number[] = [];
  col: number[] = [];
  glow: number[] = [];
  private m = new THREE.Matrix4();
  private stack: THREE.Matrix4[] = [];

  push(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): this {
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    return this;
  }
  pop(): this {
    this.m = this.stack.pop()!;
    return this;
  }
  add(g: THREE.BufferGeometry, color: RGB, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, glow = 0): this {
    const src = g.index ? g.toNonIndexed() : g;
    const local = this.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    const nm = new THREE.Matrix3().getNormalMatrix(local);
    const p = src.attributes.position, n = src.attributes.normal;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p as THREE.BufferAttribute, i).applyMatrix4(local);
      this.pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n as THREE.BufferAttribute, i).applyMatrix3(nm).normalize();
      this.nor.push(v.x, v.y, v.z);
      this.col.push(...color);
      this.glow.push(glow);
    }
    return this;
  }
  box(w: number, h: number, d: number, color: RGB, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, glow = 0, bevel?: number): this {
    return this.add(bevel === undefined && Math.min(w, h, d) < 0.13 ? new THREE.BoxGeometry(w, h, d) : chamferBox(w, h, d, bevel ?? Math.min(w, h, d) * 0.14), color, x, y, z, rx, ry, rz, glow);
  }
  /** A cylinder lying along the given axis. */
  tube(r1: number, r2: number, len: number, color: RGB, x = 0, y = 0, z = 0, axis: 'x' | 'y' | 'z' = 'y', sides = 14, glow = 0): this {
    const g = new THREE.CylinderGeometry(r2, r1, len, sides, 1);
    return this.add(g, color, x, y, z, axis === 'z' ? Math.PI / 2 : 0, 0, axis === 'x' ? -Math.PI / 2 : 0, glow);
  }
  capsule(r: number, len: number, color: RGB, x = 0, y = 0, z = 0, axis: 'x' | 'y' | 'z' = 'x', sides = 14): this {
    return this.add(new THREE.CapsuleGeometry(r, len, 4, sides), color, x, y, z, axis === 'z' ? Math.PI / 2 : 0, 0, axis === 'x' ? -Math.PI / 2 : 0);
  }
  /** A thin strut between two points. */
  strut(a: [number, number, number], b: [number, number, number], r: number, color: RGB, sides = 6): this {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const len = A.distanceTo(B);
    const g = new THREE.CylinderGeometry(r, r, len, sides, 1, true);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
    const mid = A.add(B).multiplyScalar(0.5);
    return this.add(g, color, mid.x, mid.y, mid.z);
  }
  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('glow', new THREE.Float32BufferAttribute(this.glow, 1));
    g.computeBoundingSphere();
    return g;
  }
}

/** A box with cut corners: 44 triangles that catch light on every edge. */
export function chamferBox(w: number, h: number, d: number, c: number): THREE.BufferGeometry {
  const X = w / 2, Y = h / 2, Z = d / 2;
  c = Math.min(c, X * 0.98, Y * 0.98, Z * 0.98);
  const pos: number[] = [];
  const quad = (a: number[], b: number[], e: number[], f: number[]) => {
    // Turn every face outward from the middle.
    const n = new THREE.Vector3().crossVectors(
      new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), new THREE.Vector3(e[0] - a[0], e[1] - a[1], e[2] - a[2]));
    const mid = new THREE.Vector3((a[0] + e[0]) / 2, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2);
    if (n.dot(mid) < 0) pos.push(...a, ...e, ...b, ...a, ...f, ...e);
    else pos.push(...a, ...b, ...e, ...a, ...e, ...f);
  };
  for (const s of [1, -1]) {
    quad([s * X, Y - c, Z - c], [s * X, -Y + c, Z - c], [s * X, -Y + c, -Z + c], [s * X, Y - c, -Z + c]);
    quad([X - c, s * Y, Z - c], [-X + c, s * Y, Z - c], [-X + c, s * Y, -Z + c], [X - c, s * Y, -Z + c]);
    quad([X - c, Y - c, s * Z], [-X + c, Y - c, s * Z], [-X + c, -Y + c, s * Z], [X - c, -Y + c, s * Z]);
    for (const u of [1, -1]) {
      quad([s * X, u * (Y - c), Z - c], [s * (X - c), u * Y, Z - c], [s * (X - c), u * Y, -Z + c], [s * X, u * (Y - c), -Z + c]);
      quad([s * X, Y - c, u * (Z - c)], [s * (X - c), Y - c, u * Z], [s * (X - c), -Y + c, u * Z], [s * X, -Y + c, u * (Z - c)]);
      quad([X - c, s * Y, u * (Z - c)], [X - c, s * (Y - c), u * Z], [-X + c, s * (Y - c), u * Z], [-X + c, s * Y, u * (Z - c)]);
      for (const v of [1, -1]) {
        const a = [s * X, u * (Y - c), v * (Z - c)], b = [s * (X - c), u * Y, v * (Z - c)], e = [s * (X - c), u * (Y - c), v * Z];
        quad(a, b, e, e);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

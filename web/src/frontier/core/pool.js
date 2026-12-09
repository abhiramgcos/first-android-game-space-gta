// InstancedPool — many copies of one mesh in a single draw call, with allocate/free slots.
//   const pool = new InstancedPool(geometry, material, 300, { colors: true, parent: ctx.scene });
//   const i = pool.alloc();                         // -1 when full
//   pool.setTransform(i, position, quaternion, scale);   // scale: number or {x,y,z}
//   pool.setColor(i, color);                        // needs { colors: true }
//   pool.free(i);
//   pool.commit();                                  // once per frame after all writes (uploads only if changed)
// opts.trim: commit() also trims mesh.count to the highest live slot, so idle capacity costs no GPU work (0 = no draw at all).
import * as THREE from 'three/webgpu';

const _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _q = new THREE.Quaternion();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export class InstancedPool {
  constructor(geometry, material, capacity, opts = {}) {
    this.capacity = capacity;
    this.mesh = new THREE.InstancedMesh(geometry, material, capacity);
    this.mesh.frustumCulled = false;          // instances spread everywhere; bounding sphere would be wrong
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.free_ = new Int32Array(capacity);
    this.freeCount = capacity;
    for (let i = 0; i < capacity; i++) { this.free_[i] = capacity - 1 - i; this.mesh.setMatrixAt(i, ZERO); }
    this.live = 0;
    this.trim = !!opts.trim;
    if (this.trim) { this.used = new Uint8Array(capacity); this.maxIdx = -1; this.mesh.count = 0; }
    if (opts.colors) {
      const white = new THREE.Color(1, 1, 1);
      for (let i = 0; i < capacity; i++) this.mesh.setColorAt(i, white);
    }
    this.dirtyM = true; this.dirtyC = !!opts.colors;
    if (opts.parent) opts.parent.add(this.mesh);
    if (opts.name) this.mesh.name = opts.name;
  }
  alloc() {
    if (this.freeCount === 0) return -1;
    this.live++;
    const i = this.free_[--this.freeCount];
    if (this.trim) { this.used[i] = 1; if (i > this.maxIdx) this.maxIdx = i; }
    return i;
  }
  free(i) {
    if (i < 0) return;
    this.mesh.setMatrixAt(i, ZERO);
    this.free_[this.freeCount++] = i;
    this.live--;
    this.dirtyM = true;
    if (this.trim) this.used[i] = 0;
  }
  setTransform(i, position, quaternion, scale) {
    if (typeof scale === 'number') _s.set(scale, scale, scale);
    else if (scale) _s.set(scale.x, scale.y, scale.z);
    else _s.set(1, 1, 1);
    _m.compose(position, quaternion || _q.identity(), _s);
    this.mesh.setMatrixAt(i, _m);
    this.dirtyM = true;
  }
  setMatrix(i, matrix) { this.mesh.setMatrixAt(i, matrix); this.dirtyM = true; }
  hide(i) { this.mesh.setMatrixAt(i, ZERO); this.dirtyM = true; }
  setColor(i, color) { this.mesh.setColorAt(i, color); this.dirtyC = true; }
  commit() {
    if (this.trim) {
      let m = this.maxIdx;
      while (m >= 0 && !this.used[m]) m--;
      this.maxIdx = m; this.mesh.count = m + 1;
    }
    if (this.dirtyM) { this.mesh.instanceMatrix.needsUpdate = true; this.dirtyM = false; }
    if (this.dirtyC && this.mesh.instanceColor) { this.mesh.instanceColor.needsUpdate = true; this.dirtyC = false; }
  }
  clear() {
    for (let i = 0; i < this.capacity; i++) { this.mesh.setMatrixAt(i, ZERO); this.free_[i] = this.capacity - 1 - i; }
    this.freeCount = this.capacity; this.live = 0; this.dirtyM = true;
    if (this.trim) { this.used.fill(0); this.maxIdx = -1; this.mesh.count = 0; }
  }
  dispose() {
    if (this.mesh.parent) this.mesh.parent.remove(this.mesh);
    this.mesh.dispose();
  }
}

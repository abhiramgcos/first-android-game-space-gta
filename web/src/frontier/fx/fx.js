// Frontier FX: explosions, sparks, muzzle flashes, smoke, debris, shockwaves, shield hits, engine glow,
// re-entry / hyperspace full-view effects and trauma-based camera shake.
//
// Six meshes, each hidden while it has nothing to draw (so ≤ 6 draw calls, usually fewer):
//   glow   additive soft spheres (InstancedPool): fireballs, flashes, embers, sparks, muzzle flashes, engine trails
//   smoke  alpha-blended soft puffs (InstancedPool); per-instance alpha is packed into instanceColor (r shade, g alpha, b warmth)
//   debris lit tumbling chunks (InstancedPool); instanceColor above 1 glows (hot metal cooling down)
//   rings  additive shockwave rings (InstancedPool)
//   shield the player's hexagonal shield flash (one mesh, follows ctx.player)
//   veil   camera child: re-entry plasma sheath + heat streaks, hyperspace tunnel + flash (one mesh, animated on the GPU)
// Particle state lives in typed arrays (struct of arrays); spawning and update() allocate nothing.
// Instance matrices / colours are written straight into the InstancedMesh buffers; mesh.count follows the
// highest live slot so idle capacity costs no vertex work.
import * as THREE from 'three/webgpu';
import {
  float, vec2, vec3, vec4, uniform, attribute, varying, positionGeometry, normalView, normalWorld,
  positionViewDirection, instanceColor, texture, screenUV, smoothstep, mix, sin, cos, fract, abs, pow, step,
  atan, dot, max
} from 'three/tsl';
import { InstancedPool } from '../core/pool.js';

const GLOW_CAP = 768, SMOKE_CAP = 256, DEBRIS_CAP = 160, RING_CAP = 48;
const RE_STREAKS = 72, HY_STREAKS = 180;
const TAU = Math.PI * 2;

// Own RNG so effects never consume the seeded gameplay stream (ctx.rng).
let _seed = 0x2f6b1a3d | 0;
function rnd() {
  _seed = (_seed + 0x6D2B79F5) | 0;
  let t = Math.imul(_seed ^ (_seed >>> 15), 1 | _seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const rr = (a, b) => a + (b - a) * rnd();
let _dx = 0, _dy = 0, _dz = 0;   // rndDir() output
function rndDir() {
  const z = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - z * z);
  _dx = r * Math.cos(a); _dy = r * Math.sin(a); _dz = z;
}

// Colour ramps (HDR, linear): t = 0 … 1 over the particle's life.
function ramp(stops, n) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    let k = 0;
    while (k < stops.length - 2 && stops[k + 1][0] < t) k++;
    const a = stops[k], b = stops[k + 1], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
    for (let c = 1; c <= 3; c++) out[i * 3 + c - 1] = a[c] + (b[c] - a[c]) * u;
  }
  return out;
}
const RAMP_N = 64;
const FIRE = ramp([[0, 7.0, 6.3, 5.0], [0.07, 6.2, 4.4, 1.7], [0.2, 4.4, 2.1, 0.5], [0.42, 2.2, 0.68, 0.13], [0.68, 0.75, 0.15, 0.03], [1, 0, 0, 0]], RAMP_N);
const EMBER = ramp([[0, 5.0, 3.7, 1.7], [0.3, 3.6, 1.6, 0.32], [0.7, 1.7, 0.38, 0.06], [1, 0, 0, 0]], RAMP_N);

// Unit icosphere (detail 1), indexed, normal = position: 42 vertices / 80 triangles.
function softSphereGeometry() {
  const src = new THREE.IcosahedronGeometry(1, 1), p = src.getAttribute('position');
  const map = new Map(), pos = [], idx = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const key = Math.round(x * 1e4) + ',' + Math.round(y * 1e4) + ',' + Math.round(z * 1e4);
    let j = map.get(key);
    if (j === undefined) { j = pos.length / 3; map.set(key, j); pos.push(x, y, z); }
    idx.push(j);
  }
  src.dispose();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.slice(), 3));
  g.setIndex(idx);
  return g;
}

// Irregular flat-shaded chunk (20 triangles).
function chunkGeometry() {
  const g = new THREE.IcosahedronGeometry(1, 0), p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const h = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    const k = 0.62 + 0.5 * (h - Math.floor(h));             // same vertex → same jitter (closed surface)
    p.setXYZ(i, x * k, y * k * 0.62, z * k);
  }
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}

// Flat ring in the XY plane (normal +Z), radial brightness profile in vertex colours.
function ringGeometry() {
  const SEG = 48, radii = [0.3, 0.84, 0.95, 1.0], bright = [0, 0.35, 1, 0];
  const pos = [], col = [], idx = [];
  for (let r = 0; r < radii.length; r++) for (let s = 0; s < SEG; s++) {
    const a = s / SEG * TAU;
    pos.push(Math.cos(a) * radii[r], Math.sin(a) * radii[r], 0);
    col.push(bright[r], bright[r], bright[r]);
  }
  for (let r = 0; r < radii.length - 1; r++) for (let s = 0; s < SEG; s++) {
    const a = r * SEG + s, b = r * SEG + (s + 1) % SEG, c = a + SEG, d = b + SEG;
    idx.push(a, b, d, a, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

// Hexagon edge texture, one lattice tile of √3 × 3 (circumradius-1 hexes) → sample with uv = (x / √3, y / 3).
function hexTexture(size) {
  const data = new Uint8Array(size * size * 4), W = Math.sqrt(3), H = 3;
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    const x = (px + 0.5) / size * W, y = (py + 0.5) / size * H;
    let d1 = 1e9, d2 = 1e9;
    for (let j = -1; j <= 3; j++) for (let i = -1; i <= 2; i++) {
      const cx = i * W + ((j & 1) ? W / 2 : 0), cy = j * 1.5, dx = x - cx, dy = y - cy, d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    const v = Math.max(0, 1 - (Math.sqrt(d2) - Math.sqrt(d1)) / 0.26);
    const k = (py * size + px) * 4;
    data[k] = data[k + 1] = data[k + 2] = Math.round(255 * v * v); data[k + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true; tex.needsUpdate = true;
  return tex;
}

// Camera-space geometry for the veil: a dome (unit hemisphere around −Z) + streak quads whose positions are
// computed in the vertex shader. aA = (angle, radius, phase, speed); aB = (side, end, kind, rnd), kind 0 dome / 1 re-entry / 2 hyperspace.
function veilGeometry() {
  const dome = new THREE.SphereGeometry(1, 40, 12, 0, TAU, 0, Math.PI * 0.5);
  dome.rotateX(-Math.PI / 2);
  const dp = dome.getAttribute('position'), di = dome.getIndex();
  const nd = dp.count, ns = RE_STREAKS + HY_STREAKS, nv = nd + ns * 4;
  const pos = new Float32Array(nv * 3), aA = new Float32Array(nv * 4), aB = new Float32Array(nv * 4);
  pos.set(dp.array.subarray(0, nd * 3));
  const idx = [];
  for (let i = 0; i < di.count; i++) idx.push(di.getX(i));
  for (let s = 0; s < ns; s++) {
    const hy = s >= RE_STREAKS;
    const ang = rnd() * TAU;
    const rad = hy ? 2 + 26 * Math.sqrt(rnd()) : 2.6 + 7 * rnd();
    const ph = rnd(), sp = 0.6 + 0.8 * rnd(), rn = rnd();
    for (let c = 0; c < 4; c++) {
      const v = nd + s * 4 + c;
      pos[v * 3 + 2] = -1;                                   // non-zero dummy (the shader replaces it)
      aA[v * 4] = ang; aA[v * 4 + 1] = rad; aA[v * 4 + 2] = ph; aA[v * 4 + 3] = sp;
      aB[v * 4] = c === 0 || c === 3 ? -1 : 1; aB[v * 4 + 1] = c >= 2 ? 1 : 0; aB[v * 4 + 2] = hy ? 2 : 1; aB[v * 4 + 3] = rn;
    }
    const b = nd + s * 4;
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  dome.dispose();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aA', new THREE.BufferAttribute(aA, 4));
  g.setAttribute('aB', new THREE.BufferAttribute(aB, 4));
  g.setIndex(idx);
  return g;
}

// Writes a matrix whose local Z axis is (dx,dy,dz)·len and X/Y axes have length w (orthonormal basis).
function writeAxisMatrix(m, o, x, y, z, dx, dy, dz, w, len) {
  let hx = 0, hy = 1, hz = 0;
  if (dy > 0.9 || dy < -0.9) { hx = 1; hy = 0; }
  let ux = hy * dz - hz * dy, uy = hz * dx - hx * dz, uz = hx * dy - hy * dx;
  const il = 1 / Math.sqrt(ux * ux + uy * uy + uz * uz);
  ux *= il; uy *= il; uz *= il;
  const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
  m[o] = ux * w; m[o + 1] = uy * w; m[o + 2] = uz * w; m[o + 3] = 0;
  m[o + 4] = vx * w; m[o + 5] = vy * w; m[o + 6] = vz * w; m[o + 7] = 0;
  m[o + 8] = dx * len; m[o + 9] = dy * len; m[o + 10] = dz * len; m[o + 11] = 0;
  m[o + 12] = x; m[o + 13] = y; m[o + 14] = z; m[o + 15] = 1;
}
function writeScaleMatrix(m, o, x, y, z, s) {
  m[o] = s; m[o + 1] = 0; m[o + 2] = 0; m[o + 3] = 0;
  m[o + 4] = 0; m[o + 5] = s; m[o + 6] = 0; m[o + 7] = 0;
  m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = s; m[o + 11] = 0;
  m[o + 12] = x; m[o + 13] = y; m[o + 14] = z; m[o + 15] = 1;
}
// Upload only the live prefix of an instanced buffer.
function markRange(attr, n, itemSize) {
  attr.clearUpdateRanges();
  attr.addUpdateRange(0, Math.max(1, n) * itemSize);
}

const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _c = new THREE.Color();

export function createFX(ctx) {
  const scene = ctx.scene, camera = ctx.camera;
  const Q = ctx.isPhone ? 0.75 : 1;                          // particle-count quality
  const root = new THREE.Group(); root.name = 'fx'; scene.add(root);

  // ================= materials & meshes =================
  const sphereGeo = softSphereGeometry();

  // glow: additive soft sphere — brightness falls off toward the silhouette, so a sphere reads as a soft blob
  // and a stretched one as a soft streak, from any view angle (no billboarding).
  const glowMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  glowMat.colorNode = vec3(pow(abs(dot(normalView, positionViewDirection)), 1.7));
  const glow = new InstancedPool(sphereGeo, glowMat, GLOW_CAP, { colors: true, parent: root, name: 'fx-glow' });
  glow.mesh.renderOrder = 6;

  // smoke: normal blending, data in instanceColor (r shade, g alpha, b warmth = fire-lit orange)
  const smokeMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
  {
    const ndv = abs(dot(normalView, positionViewDirection));
    const soft = smoothstep(0.0, 0.9, ndv);
    const gray = instanceColor.r.mul(normalWorld.y.mul(0.28).add(0.86));
    const warm = vec3(1.0, 0.42, 0.12).mul(instanceColor.r.mul(4.0));
    smokeMat.fragmentNode = vec4(mix(vec3(gray), warm, instanceColor.b), instanceColor.g.mul(soft));
  }
  const smoke = new InstancedPool(sphereGeo, smokeMat, SMOKE_CAP, { colors: true, parent: root, name: 'fx-smoke' });
  smoke.mesh.renderOrder = 5;

  // debris: lit chunks; the part of instanceColor above 1 is emissive
  const debrisMat = new THREE.MeshLambertNodeMaterial({ flatShading: true });
  debrisMat.emissiveNode = max(instanceColor.sub(1.0), vec3(0.0)).mul(1.5);
  const debris = new InstancedPool(chunkGeometry(), debrisMat, DEBRIS_CAP, { colors: true, parent: root, name: 'fx-debris' });

  // rings
  const ringMat = new THREE.MeshBasicNodeMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  const rings = new InstancedPool(ringGeometry(), ringMat, RING_CAP, { colors: true, parent: root, name: 'fx-rings' });
  rings.mesh.renderOrder = 7;

  // shield flash
  const uHit = uniform(0), uRipple = uniform(0), uHitDir = uniform(new THREE.Vector3(0, 0, -1));
  const uHT = uniform(new THREE.Vector3(1, 0, 0)), uHB = uniform(new THREE.Vector3(0, 1, 0)), uShieldCol = uniform(new THREE.Color(0.45, 1.5, 3.2));
  const shieldMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  const hexTex = hexTexture(128);
  {
    const d = positionGeometry;                                       // unit sphere direction (local)
    const cosH = dot(d, uHitDir);
    const spot = smoothstep(0.2, 1.0, cosH);
    const ring = float(1).sub(smoothstep(0.0, 0.17, abs(float(1).sub(cosH).sub(uRipple))));
    const huv = vec2(dot(d, uHT).mul(5.0 / Math.sqrt(3)), dot(d, uHB).mul(5.0 / 3));
    const hex = texture(hexTex, huv).r;
    const rim = pow(float(1).sub(abs(dot(normalView, positionViewDirection))), 2.5);
    const k = spot.mul(spot).mul(hex.mul(1.8).add(0.28)).add(ring.mul(hex.mul(0.9).add(0.55))).add(rim.mul(0.32));
    shieldMat.colorNode = vec3(uShieldCol).mul(k.mul(uHit));
  }
  const shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 18), shieldMat);
  shieldMesh.name = 'fx-shield'; shieldMesh.visible = false; shieldMesh.frustumCulled = false; shieldMesh.renderOrder = 8;
  root.add(shieldMesh);

  // veil (camera child)
  const uRe = uniform(0), uHy = uniform(0), uFlash = uniform(0), uT = uniform(0), uFlick = uniform(1);
  const uReTr = uniform(0), uHyTr = uniform(0), uReLen = uniform(3), uHyLen = uniform(2), uReW = uniform(0.05), uHyW = uniform(0.05);
  const uDomeR = uniform(Math.max(3, (camera.near || 0.3) * 8));
  const uFlashCol = uniform(new THREE.Color(1.5, 1.75, 2.3));
  const veilMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  {
    const aA = attribute('aA', 'vec4'), aB = attribute('aB', 'vec4');
    const isStreak = step(0.5, aB.z), isHy = step(1.5, aB.z);
    // streaks: fly from zFar toward the camera, wrap around (fade in at the far end)
    const inten = mix(uRe, uHy, isHy);
    const prog = fract(aA.z.add(mix(uReTr, uHyTr, isHy).mul(aA.w)));
    const zHead = mix(mix(float(-60), float(-420), isHy), mix(float(3), float(10), isHy), prog);
    const len = mix(uReLen, uHyLen, isHy).mul(aA.w.mul(0.5).add(0.5));
    const w = mix(uReW, uHyW, isHy).mul(step(0.002, inten)).mul(aB.x);
    const ca = cos(aA.x), sa = sin(aA.x);
    const streakPos = vec3(ca.mul(aA.y).sub(sa.mul(w)), sa.mul(aA.y).add(ca.mul(w)), zHead.sub(aB.y.mul(len)));
    veilMat.positionNode = mix(positionGeometry.mul(uDomeR), streakPos, isStreak);
    const vProg = varying(prog, 'vFxProg');
    const head = float(1).sub(aB.y);
    const ends = smoothstep(0.0, 0.22, vProg).mul(float(1).sub(smoothstep(0.9, 1.0, vProg)));
    const reS = mix(vec3(2.4, 0.85, 0.24), vec3(3.0, 2.2, 1.2), aB.w).mul(uRe);
    const hyS = mix(vec3(0.5, 0.95, 3.0), vec3(2.4, 2.7, 3.2), aB.w).mul(uHy.mul(1.3));
    const streakCol = mix(reS, hyS, isHy).mul(head.mul(head)).mul(float(1).sub(aB.x.mul(aB.x))).mul(ends);
    // dome: plasma tongues around the screen rim + glow ahead (re-entry), tunnel glow + vignette (hyperspace), flash
    const g = positionGeometry, cosA = g.z.negate(), e = float(1).sub(cosA);
    const ang = atan(g.y, g.x.add(1e-4));
    const tong = sin(ang.mul(7).add(uT.mul(2.3))).mul(sin(ang.mul(12).sub(uT.mul(3.4)).add(e.mul(5)))).mul(0.5).add(0.5);
    const flow = sin(e.mul(20).sub(uT.mul(14)).add(ang.mul(3))).mul(0.5).add(0.5);
    const vTong = varying(tong, 'vFxTong'), vFlow = varying(flow, 'vFxFlow'), vCos = varying(max(cosA, 0.0), 'vFxCos');
    const edge = smoothstep(0.35, 1.3, screenUV.sub(0.5).mul(2.0).length());
    const reDome = mix(vec3(1.0, 0.3, 0.06), vec3(1.8, 1.15, 0.55), vTong).mul(edge.mul(vTong.mul(vFlow).mul(1.3).add(0.4)))
      .add(vec3(0.8, 0.42, 0.16).mul(pow(vCos, 6).mul(0.3)))
      .mul(uRe.mul(uFlick));
    const hyDome = vec3(0.4, 0.7, 1.5).mul(pow(vCos, 14).mul(uHy.mul(uHy).mul(1.8).add(0.1)).add(edge.mul(0.25))).mul(uHy);
    const domeCol = reDome.add(hyDome).add(vec3(uFlashCol).mul(uFlash));
    veilMat.colorNode = mix(domeCol, streakCol, isStreak);
  }
  const veil = new THREE.Mesh(veilGeometry(), veilMat);
  veil.name = 'fx-veil'; veil.frustumCulled = false; veil.visible = false; veil.renderOrder = 20;
  camera.add(veil);

  // ================= particle state (struct of arrays, indexed by instance slot) =================
  const F = (n) => new Float32Array(n);
  // glow
  const gM = glow.mesh.instanceMatrix.array, gCol = glow.mesh.instanceColor.array;
  const gLive = new Int32Array(GLOW_CAP); let gN = 0, gHwm = 0;
  const gPx = F(GLOW_CAP), gPy = F(GLOW_CAP), gPz = F(GLOW_CAP), gVx = F(GLOW_CAP), gVy = F(GLOW_CAP), gVz = F(GLOW_CAP);
  const gCx = F(GLOW_CAP), gCy = F(GLOW_CAP), gCz = F(GLOW_CAP);   // carried velocity (no drag): sticks to a moving ship
  const gAge = F(GLOW_CAP), gLife = F(GLOW_CAP), gS0 = F(GLOW_CAP), gS1 = F(GLOW_CAP), gDrag = F(GLOW_CAP), gGrav = F(GLOW_CAP);
  const gR = F(GLOW_CAP), gG = F(GLOW_CAP), gB = F(GLOW_CAP), gStr = F(GLOW_CAP), gAx = F(GLOW_CAP), gAy = F(GLOW_CAP), gAz = F(GLOW_CAP), gLen = F(GLOW_CAP);
  const gKind = new Uint8Array(GLOW_CAP), gCurve = new Uint8Array(GLOW_CAP), gFade = new Uint8Array(GLOW_CAP);
  // smoke
  const sM = smoke.mesh.instanceMatrix.array, sCol = smoke.mesh.instanceColor.array;
  const sLive = new Int32Array(SMOKE_CAP); let sN = 0, sHwm = 0;
  const sPx = F(SMOKE_CAP), sPy = F(SMOKE_CAP), sPz = F(SMOKE_CAP), sVx = F(SMOKE_CAP), sVy = F(SMOKE_CAP), sVz = F(SMOKE_CAP);
  const sAge = F(SMOKE_CAP), sLife = F(SMOKE_CAP), sS0 = F(SMOKE_CAP), sS1 = F(SMOKE_CAP), sDrag = F(SMOKE_CAP), sBuoy = F(SMOKE_CAP);
  const sSh0 = F(SMOKE_CAP), sSh1 = F(SMOKE_CAP), sAlpha = F(SMOKE_CAP), sWarm = F(SMOKE_CAP);
  // debris
  const dM = debris.mesh.instanceMatrix.array, dCol = debris.mesh.instanceColor.array;
  const dLive = new Int32Array(DEBRIS_CAP); let dN = 0, dHwm = 0;
  const dPx = F(DEBRIS_CAP), dPy = F(DEBRIS_CAP), dPz = F(DEBRIS_CAP), dVx = F(DEBRIS_CAP), dVy = F(DEBRIS_CAP), dVz = F(DEBRIS_CAP);
  const dQx = F(DEBRIS_CAP), dQy = F(DEBRIS_CAP), dQz = F(DEBRIS_CAP), dQw = F(DEBRIS_CAP), dWx = F(DEBRIS_CAP), dWy = F(DEBRIS_CAP), dWz = F(DEBRIS_CAP);
  const dAge = F(DEBRIS_CAP), dLife = F(DEBRIS_CAP), dSize = F(DEBRIS_CAP), dSx = F(DEBRIS_CAP), dSy = F(DEBRIS_CAP), dSz = F(DEBRIS_CAP);
  const dR = F(DEBRIS_CAP), dG = F(DEBRIS_CAP), dB = F(DEBRIS_CAP), dHeat = F(DEBRIS_CAP);
  // rings
  const rM = rings.mesh.instanceMatrix.array, rCol = rings.mesh.instanceColor.array;
  const rLive = new Int32Array(RING_CAP); let rN = 0, rHwm = 0;
  const rPx = F(RING_CAP), rPy = F(RING_CAP), rPz = F(RING_CAP), rUx = F(RING_CAP), rUy = F(RING_CAP), rUz = F(RING_CAP);
  const rVx = F(RING_CAP), rVy = F(RING_CAP), rVz = F(RING_CAP), rNx = F(RING_CAP), rNy = F(RING_CAP), rNz = F(RING_CAP);
  const rAge = F(RING_CAP), rLife = F(RING_CAP), rS0 = F(RING_CAP), rS1 = F(RING_CAP), rR = F(RING_CAP), rG = F(RING_CAP), rB = F(RING_CAP);

  // ================= shared per-call scratch =================
  let T = 0;                                       // fx clock (s)
  let gravX = 0, gravY = 0, gravZ = 0, onPlanet = false;
  let camX = 0, camY = 0, camZ = 0, camFx = 0, camFy = 0, camFz = -1, _dist = 0, _behind = false;
  let ivx = 0, ivy = 0, ivz = 0;                   // carrier velocity found by carrierVel()
  let tR = 1, tG = 1, tB = 1, hasTint = false;    // tint from readTint()
  const counts = { glow: 0, smoke: 0, debris: 0, rings: 0, shield: false, veil: false };

  function readCamera() {
    const e = camera.matrixWorld.elements;
    camX = e[12]; camY = e[13]; camZ = e[14];
    camFx = -e[8]; camFy = -e[9]; camFz = -e[10];
    const l = Math.sqrt(camFx * camFx + camFy * camFy + camFz * camFz) || 1;
    camFx /= l; camFy /= l; camFz /= l;
  }
  // distance to the camera and "behind the camera by more than `margin`"
  function camInfo(p, margin) {
    readCamera();
    const dx = p.x - camX, dy = p.y - camY, dz = p.z - camZ;
    _dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    _behind = dx * camFx + dy * camFy + dz * camFz < -margin;
  }
  const lodFor = (d, near, far) => (d <= near ? 1 : d >= far ? 0.25 : 1 - 0.75 * (d - near) / (far - near));

  // velocity of the ship (player or enemy) whose hull contains p — so flashes stick to fast-moving ships
  function carrierVel(p, slack) {
    ivx = ivy = ivz = 0;
    const pl = ctx.player;
    if (pl && pl.position && pl.velocity && pl.alive !== false) {
      const dx = p.x - pl.position.x, dy = p.y - pl.position.y, dz = p.z - pl.position.z, r = (pl.radius || 2.6) * 2.5 + slack;
      if (dx * dx + dy * dy + dz * dz < r * r) { ivx = pl.velocity.x; ivy = pl.velocity.y; ivz = pl.velocity.z; return true; }
    }
    const list = ctx.enemies && ctx.enemies.list;
    if (list) {
      for (let i = 0; i < list.length; i++) {
        const en = list[i];
        if (!en || !en.position || !en.velocity) continue;
        const dx = p.x - en.position.x, dy = p.y - en.position.y, dz = p.z - en.position.z, r = (en.radius || 3) * 1.6 + slack;
        if (dx * dx + dy * dy + dz * dz < r * r) { ivx = en.velocity.x; ivy = en.velocity.y; ivz = en.velocity.z; return true; }
      }
    }
    return false;
  }
  function readTint(c) {
    hasTint = false;
    if (c === undefined || c === null) return;
    if (typeof c === 'number') { _c.setHex(c); c = _c; }
    else if (typeof c === 'string') { _c.set(c); c = _c; }
    if (typeof c.r !== 'number') return;
    const m = Math.max(c.r, c.g, c.b);
    if (!(m > 0)) return;
    tR = c.r / m; tG = c.g / m; tB = c.b / m; hasTint = true;
  }

  // ================= spawning =================
  function gNew(x, y, z, life, s0, s1) {
    const i = glow.alloc();
    if (i < 0) return -1;
    gLive[gN++] = i;
    if (i >= gHwm) { gHwm = i + 1; glow.mesh.count = gHwm; }
    glow.mesh.visible = true;
    gPx[i] = x; gPy[i] = y; gPz[i] = z; gVx[i] = 0; gVy[i] = 0; gVz[i] = 0; gCx[i] = 0; gCy[i] = 0; gCz[i] = 0;
    gAge[i] = 0; gLife[i] = life; gS0[i] = s0; gS1[i] = s1; gDrag[i] = 0; gGrav[i] = 0;
    gR[i] = 1; gG[i] = 1; gB[i] = 1; gStr[i] = 0; gLen[i] = 0; gKind[i] = 0; gCurve[i] = 0; gFade[i] = 1;
    return i;
  }
  function sNew(x, y, z, life, s0, s1, steal) {
    let i = smoke.alloc();
    if (i < 0) {
      if (!steal || sN === 0) return -1;
      let best = 0, bk = -1;                                          // recycle the most-faded puff
      for (let k = 0; k < sN; k++) { const j = sLive[k], f = sAge[j] / sLife[j]; if (f > best) { best = f; bk = k; } }
      if (bk < 0) return -1;
      i = sLive[bk];
      smoke.hide(i);                                                  // in case the new puff starts delayed
    } else {
      sLive[sN++] = i;
      if (i >= sHwm) { sHwm = i + 1; smoke.mesh.count = sHwm; }
    }
    smoke.mesh.visible = true;
    sPx[i] = x; sPy[i] = y; sPz[i] = z; sVx[i] = 0; sVy[i] = 0; sVz[i] = 0;
    sAge[i] = 0; sLife[i] = life; sS0[i] = s0; sS1[i] = s1; sDrag[i] = 0.6; sBuoy[i] = 0;
    sSh0[i] = 0.14; sSh1[i] = 0.26; sAlpha[i] = 0.55; sWarm[i] = 0;
    return i;
  }
  function dNew(x, y, z, life, size) {
    const i = debris.alloc();
    if (i < 0) return -1;
    dLive[dN++] = i;
    if (i >= dHwm) { dHwm = i + 1; debris.mesh.count = dHwm; }
    debris.mesh.visible = true;
    dPx[i] = x; dPy[i] = y; dPz[i] = z; dVx[i] = 0; dVy[i] = 0; dVz[i] = 0;
    dQx[i] = 0; dQy[i] = 0; dQz[i] = 0; dQw[i] = 1; dWx[i] = 0; dWy[i] = 0; dWz[i] = 0;
    dAge[i] = 0; dLife[i] = life; dSize[i] = size; dSx[i] = 1; dSy[i] = 1; dSz[i] = 1;
    dR[i] = 0.32; dG[i] = 0.33; dB[i] = 0.36; dHeat[i] = 0;
    return i;
  }
  function rNew(x, y, z, life, s0, s1, nx, ny, nz) {
    const i = rings.alloc();
    if (i < 0) return -1;
    rLive[rN++] = i;
    if (i >= rHwm) { rHwm = i + 1; rings.mesh.count = rHwm; }
    rings.mesh.visible = true;
    rPx[i] = x; rPy[i] = y; rPz[i] = z; rAge[i] = 0; rLife[i] = life; rS0[i] = s0; rS1[i] = s1;
    rR[i] = 2.4; rG[i] = 1.6; rB[i] = 1.0;
    // basis: u, v span the ring plane, n = normal
    let hx = 0, hy = 1, hz = 0;
    if (ny > 0.9 || ny < -0.9) { hx = 1; hy = 0; }
    let ux = hy * nz - hz * ny, uy = hz * nx - hx * nz, uz = hx * ny - hy * nx;
    const il = 1 / Math.sqrt(ux * ux + uy * uy + uz * uz);
    ux *= il; uy *= il; uz *= il;
    rUx[i] = ux; rUy[i] = uy; rUz[i] = uz;
    rVx[i] = ny * uz - nz * uy; rVy[i] = nz * ux - nx * uz; rVz[i] = nx * uy - ny * ux;
    rNx[i] = nx; rNy[i] = ny; rNz[i] = nz;
    return i;
  }

  // ring normal: horizontal on the ground, otherwise roughly facing the camera with a random tilt
  function ringAt(x, y, z, R, life, cr, cg, cb, delay) {
    let nx, ny, nz;
    const w = ctx.world;
    if (onPlanet && w && w.heightAt && y - w.heightAt(x, z) < R * 0.6 + 3) { nx = 0; ny = 1; nz = 0; }
    else {
      nx = camX - x; ny = camY - y; nz = camZ - z;
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      rndDir();
      nx = nx / l + _dx * 0.55; ny = ny / l + _dy * 0.55; nz = nz / l + _dz * 0.55;
      const l2 = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= l2; ny /= l2; nz /= l2;
    }
    const i = rNew(x, y, z, life, R * 0.25, R, nx, ny, nz);
    if (i < 0) return;
    rR[i] = cr; rG[i] = cg; rB[i] = cb; rAge[i] = -(delay || 0);
  }

  function explosion(pos, scale, color) {
    if (!pos) return;
    scale = scale > 0 ? Math.min(scale, 40) : 1;
    camInfo(pos, 0);
    if (_dist > 7000) return;
    const sq = Math.sqrt(scale), R = 3.2 * Math.pow(scale, 0.85);
    const lod = lodFor(_dist, 220 + 30 * scale, 2400) * Q;
    const lifeK = 0.85 + 0.15 * sq;
    readTint(color);
    carrierVel(pos, R);
    const cvx = ivx * 0.4, cvy = ivy * 0.4, cvz = ivz * 0.4;
    const x0 = pos.x, y0 = pos.y, z0 = pos.z;

    // flash
    let i = gNew(x0, y0, z0, 0.14 + 0.025 * scale, R * 0.9, R * 1.6);
    if (i >= 0) {
      gCurve[i] = 1; gFade[i] = 2; gVx[i] = cvx; gVy[i] = cvy; gVz[i] = cvz;
      if (hasTint) { gR[i] = 3.2 + 1.8 * tR; gG[i] = 3.2 + 1.8 * tG; gB[i] = 3.2 + 1.8 * tB; } else { gR[i] = 5.0; gG[i] = 4.5; gB[i] = 3.6; }
    }
    // white-hot core
    i = gNew(x0, y0, z0, 0.38 * lifeK, R * 0.35, R * 0.75);
    if (i >= 0) { gKind[i] = 1; gR[i] = 1.0; gCurve[i] = 1; gVx[i] = cvx; gVy[i] = cvy; gVz[i] = cvz; gDrag[i] = 2; gGrav[i] = -0.12; }
    // fireball blobs
    const nFire = Math.max(3, Math.round((5 + 3 * sq) * Math.max(0.5, lod)));
    for (let k = 0; k < nFire; k++) {
      rndDir();
      const off = R * 0.28 * rnd(), sp = R * rr(1.1, 2.6);
      i = gNew(x0 + _dx * off, y0 + _dy * off, z0 + _dz * off, rr(0.5, 0.95) * lifeK, R * rr(0.22, 0.4), R * rr(0.55, 0.95));
      if (i < 0) break;
      gKind[i] = 1; gR[i] = rr(0.45, 0.7); gCurve[i] = 1; gDrag[i] = 3.5; gGrav[i] = -0.15;
      gVx[i] = _dx * sp + cvx; gVy[i] = _dy * sp + cvy; gVz[i] = _dz * sp + cvz;
      gAge[i] = -rr(0, 0.05 * sq);
    }
    // energy blobs in the tint colour
    if (hasTint) {
      for (let k = 0; k < 3; k++) {
        rndDir();
        const sp = R * rr(1.5, 3);
        i = gNew(x0, y0, z0, rr(0.3, 0.5) * lifeK, R * 0.3, R * rr(0.7, 1.0));
        if (i < 0) break;
        gR[i] = tR * 2.6; gG[i] = tG * 2.6; gB[i] = tB * 2.6; gCurve[i] = 1; gFade[i] = 2; gDrag[i] = 4;
        gVx[i] = _dx * sp + cvx; gVy[i] = _dy * sp + cvy; gVz[i] = _dz * sp + cvz;
      }
    }
    // embers: fast streaks that arc down on planets
    const nEmb = Math.round((10 + 6 * sq) * lod);
    for (let k = 0; k < nEmb; k++) {
      rndDir();
      const sp = R * rr(3, 9) * rr(0.6, 1.2);
      i = gNew(x0, y0, z0, rr(0.5, 1.3) * lifeK, rr(0.1, 0.22) * (0.7 + 0.3 * sq), 0.06);
      if (i < 0) break;
      gKind[i] = 2; gR[i] = rr(0.7, 1.2); gDrag[i] = 1.2; gGrav[i] = 0.55; gStr[i] = 0.03;
      gVx[i] = _dx * sp + cvx; gVy[i] = _dy * sp + cvy + (onPlanet ? sp * 0.25 : 0); gVz[i] = _dz * sp + cvz;
    }
    // smoke (thinner and shorter in space)
    const nSmoke = Math.round((3 + 2 * sq) * lod * (onPlanet ? 1 : 0.6));
    for (let k = 0; k < nSmoke; k++) {
      rndDir();
      const off = R * 0.45 * rnd();
      const j = sNew(x0 + _dx * off, y0 + _dy * off, z0 + _dz * off, rr(1.8, 3.2) * lifeK * (onPlanet ? 1 : 0.6), R * 0.35, R * rr(1.1, 1.6), true);
      if (j < 0) break;
      const sp = R * rr(0.3, 0.8);
      sVx[j] = _dx * sp + cvx * 0.6; sVy[j] = _dy * sp + cvy * 0.6; sVz[j] = _dz * sp + cvz * 0.6;
      sAge[j] = -rr(0.08, 0.28); sDrag[j] = 1.2; sBuoy[j] = onPlanet ? 1.4 : 0;
      sSh0[j] = 0.1; sSh1[j] = rr(0.18, 0.28); sAlpha[j] = onPlanet ? 0.72 : 0.42; sWarm[j] = 1;
    }
    // chain blasts across big hulls (gunship+), delayed
    const nSub = scale >= 4 ? Math.floor(scale / 2.5) : 0;
    for (let s = 0; s < nSub; s++) {
      rndDir();
      const off = R * rr(0.4, 1.1), sx = x0 + _dx * off, sy = y0 + _dy * off, sz = z0 + _dz * off, del = rr(0.12, 0.9), r2 = R * rr(0.35, 0.55);
      i = gNew(sx, sy, sz, 0.12, r2 * 0.9, r2 * 1.5);
      if (i >= 0) { gAge[i] = -del; gCurve[i] = 1; gFade[i] = 2; gR[i] = 5.5; gG[i] = 4.8; gB[i] = 3.8; }
      for (let k = 0; k < 3; k++) {
        rndDir();
        const sp = r2 * rr(1.2, 2.4);
        i = gNew(sx, sy, sz, rr(0.45, 0.8), r2 * 0.3, r2 * rr(0.6, 1.0));
        if (i < 0) break;
        gKind[i] = 1; gR[i] = rr(0.55, 0.8); gCurve[i] = 1; gDrag[i] = 3.5; gGrav[i] = -0.15; gAge[i] = -del;
        gVx[i] = _dx * sp; gVy[i] = _dy * sp; gVz[i] = _dz * sp;
      }
      for (let k = 0; k < Math.round(5 * lod); k++) {
        rndDir();
        const sp = r2 * rr(4, 9);
        i = gNew(sx, sy, sz, rr(0.5, 1.1), rr(0.12, 0.25), 0.06);
        if (i < 0) break;
        gKind[i] = 2; gR[i] = rr(0.7, 1.1); gDrag[i] = 1.2; gGrav[i] = 0.55; gStr[i] = 0.03; gAge[i] = -del;
        gVx[i] = _dx * sp; gVy[i] = _dy * sp; gVz[i] = _dz * sp;
      }
    }
    // automatic shockwave for gunship-size and bigger
    if (scale >= 2) {
      const k = hasTint ? 2.2 : 0;
      ringAt(x0, y0, z0, R * 3.2, 0.5 + 0.04 * scale, hasTint ? tR * k + 0.6 : 2.4, hasTint ? tG * k + 0.5 : 1.6, hasTint ? tB * k + 0.4 : 1.0, 0.02);
    }
    if (api.autoShake) {
      // gentle: enemies / world already add their own shake for kills; this mostly covers close blasts
      const k = 0.2 * sq / (1 + (_dist / (25 + 12 * scale)) * (_dist / (25 + 12 * scale)));
      if (k > 0.03) shake(Math.min(0.4, k));
    }
  }

  function sparks(pos, normal, color, count) {
    if (!pos) return;
    camInfo(pos, 20);
    if (_dist > 650 || (_behind && _dist > 25)) return;
    const n = Math.max(1, Math.round((count > 0 ? count : 8) * lodFor(_dist, 60, 650) * Q));
    let cr = 4.0, cg = 2.8, cb = 1.3;
    readTint(color);
    if (hasTint) { cr = tR * 3.6 + 0.4; cg = tG * 3.6 + 0.4; cb = tB * 3.6 + 0.4; }
    carrierVel(pos, 2);
    let nx = 0, ny = 0, nz = 0, hasN = false;
    if (normal && (normal.x || normal.y || normal.z)) {
      const l = Math.sqrt(normal.x * normal.x + normal.y * normal.y + normal.z * normal.z);
      nx = normal.x / l; ny = normal.y / l; nz = normal.z / l; hasN = true;
    }
    for (let k = 0; k < n; k++) {
      rndDir();
      let dx = _dx, dy = _dy, dz = _dz;
      if (hasN) {
        dx = nx + _dx * 0.8; dy = ny + _dy * 0.8; dz = nz + _dz * 0.8;
        const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        dx /= l; dy /= l; dz /= l;
      }
      const sp = rr(35, 110);
      const i = gNew(pos.x, pos.y, pos.z, rr(0.12, 0.32), rr(0.07, 0.14), 0.04);
      if (i < 0) break;
      gVx[i] = dx * sp; gVy[i] = dy * sp; gVz[i] = dz * sp; gCx[i] = ivx; gCy[i] = ivy; gCz[i] = ivz;
      gDrag[i] = 2.5; gGrav[i] = 0.5; gStr[i] = 0.032; gR[i] = cr; gG[i] = cg; gB[i] = cb;
    }
    const i = gNew(pos.x, pos.y, pos.z, 0.08, rr(0.5, 0.8), 1.3);
    if (i >= 0) { gR[i] = cr * 0.7 + 0.9; gG[i] = cg * 0.7 + 0.9; gB[i] = cb * 0.7 + 0.9; gFade[i] = 2; gCx[i] = ivx; gCy[i] = ivy; gCz[i] = ivz; }
  }

  function muzzle(pos, dir, color, vel) {
    if (!pos) return;
    camInfo(pos, 30);
    if (_dist > 550 || (_behind && _dist > 30)) return;
    readTint(color);
    if (!hasTint) { tR = 0.4; tG = 0.9; tB = 1; }
    if (vel) { ivx = vel.x; ivy = vel.y; ivz = vel.z; } else carrierVel(pos, 3);
    let dx = 0, dy = 0, dz = -1;
    if (dir && (dir.x || dir.y || dir.z)) {
      const l = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z);
      dx = dir.x / l; dy = dir.y / l; dz = dir.z / l;
    }
    let i = gNew(pos.x + dx * 0.9, pos.y + dy * 0.9, pos.z + dz * 0.9, 0.065, 0.42, 0.3);
    if (i >= 0) {
      gR[i] = tR * 2.6 + 0.7; gG[i] = tG * 2.6 + 0.7; gB[i] = tB * 2.6 + 0.7;
      gAx[i] = dx; gAy[i] = dy; gAz[i] = dz; gLen[i] = 3.2; gCx[i] = ivx; gCy[i] = ivy; gCz[i] = ivz;
    }
    i = gNew(pos.x, pos.y, pos.z, 0.05, 0.55, 0.25);
    if (i >= 0) { gR[i] = tR * 1.5 + 1.6; gG[i] = tG * 1.5 + 1.6; gB[i] = tB * 1.5 + 1.6; gFade[i] = 2; gCx[i] = ivx; gCy[i] = ivy; gCz[i] = ivz; }
  }

  function smokeFx(pos, scale) {
    if (!pos) return;
    scale = scale > 0 ? Math.min(scale, 30) : 1;
    camInfo(pos, 0);
    if (_dist > 1600) return;
    const n = scale < 1.5 ? 1 : 2;
    const lk = 0.8 + 0.2 * Math.sqrt(scale);
    for (let k = 0; k < n; k++) {
      rndDir();
      const off = 0.3 * scale * rnd();
      const j = sNew(pos.x + _dx * off, pos.y + _dy * off, pos.z + _dz * off, rr(1.6, 2.6) * lk, 0.5 * scale, rr(1.6, 2.2) * scale, true);
      if (j < 0) return;
      const sp = 0.6 * scale;
      sVx[j] = _dx * sp; sVy[j] = _dy * sp; sVz[j] = _dz * sp;
      sBuoy[j] = onPlanet ? 1.6 : 0; sDrag[j] = 0.8;
      sSh0[j] = rr(0.12, 0.17); sSh1[j] = rr(0.22, 0.3); sAlpha[j] = onPlanet ? 0.6 : 0.4;
    }
  }

  function debrisFx(pos, count, color, size) {
    if (!pos) return;
    camInfo(pos, 0);
    if (_dist > 950) return;
    const n = Math.round((count > 0 ? Math.min(count, 60) : 6) * lodFor(_dist, 150, 950) * Q);
    const sz = size > 0 ? size : 1;
    let br = 0.32, bg = 0.33, bb = 0.36;
    if (color !== undefined && color !== null) {
      readTint(color);
      if (hasTint) { br = 0.18 + tR * 0.42; bg = 0.18 + tG * 0.42; bb = 0.18 + tB * 0.42; }
    }
    carrierVel(pos, 4);
    for (let k = 0; k < n; k++) {
      rndDir();
      const i = dNew(pos.x, pos.y, pos.z, onPlanet ? rr(2.4, 4.0) : rr(3, 5), rr(0.25, 0.75) * sz);
      if (i < 0) break;
      const sp = rr(10, 34) * (0.8 + 0.2 * sz);
      dVx[i] = _dx * sp + ivx * 0.5; dVy[i] = _dy * sp + ivy * 0.5 + (onPlanet ? rr(6, 14) : 0); dVz[i] = _dz * sp + ivz * 0.5;
      rndDir();
      const w = rr(2, 10);
      dWx[i] = _dx * w; dWy[i] = _dy * w; dWz[i] = _dz * w;
      rndDir();                                                     // random initial orientation
      const ha = rnd() * Math.PI, sh = Math.sin(ha);
      dQx[i] = _dx * sh; dQy[i] = _dy * sh; dQz[i] = _dz * sh; dQw[i] = Math.cos(ha);
      dSx[i] = rr(0.7, 1.4); dSy[i] = rr(0.6, 1.3); dSz[i] = rr(0.7, 1.5);
      const v = rr(0.75, 1.15);
      dR[i] = br * v; dG[i] = bg * v; dB[i] = bb * v; dHeat[i] = rr(0.6, 1.0);
    }
  }

  function shockwave(pos, scale, color) {
    if (!pos) return;
    scale = scale > 0 ? Math.min(scale, 40) : 1;
    camInfo(pos, 0);
    if (_dist > 5000) return;
    const R = 3.2 * Math.pow(scale, 0.85);
    readTint(color);
    const cr = hasTint ? tR * 2.6 + 0.3 : 2.4, cg = hasTint ? tG * 2.6 + 0.3 : 1.6, cb = hasTint ? tB * 2.6 + 0.3 : 1.0;
    ringAt(pos.x, pos.y, pos.z, R * 3.4, 0.45 + 0.05 * scale, cr, cg, cb, 0);
    const i = gNew(pos.x, pos.y, pos.z, 0.12, R * 0.6, R * 1.1);
    if (i >= 0) { gR[i] = cr * 0.8; gG[i] = cg * 0.8; gB[i] = cb * 0.8; gFade[i] = 2; gCurve[i] = 1; }
  }

  // ----- shield -----
  let shT = 0, shDur = 0.45;
  const shCenter = new THREE.Vector3();
  function shieldHit(pos, normal) {
    const pl = ctx.player;
    const c = pl && pl.position ? pl.position : pos;
    if (!c) return;
    // hit direction in the shield's local frame (ship space, before the ellipsoid scale)
    if (pos && (pos.x !== c.x || pos.y !== c.y || pos.z !== c.z)) _v.set(pos.x - c.x, pos.y - c.y, pos.z - c.z);
    else if (normal) _v.set(-normal.x, -normal.y, -normal.z);
    else _v.set(0, 0, -1);
    if (_v.lengthSq() < 1e-8) _v.set(0, 0, -1);
    if (pl && pl.quaternion) _v.applyQuaternion(_q.copy(pl.quaternion).invert());
    const r = (pl && pl.radius) || 2.6;
    _v.x /= r * 1.3; _v.y /= r * 0.85; _v.z /= r * 1.6;
    _v.normalize();
    uHitDir.value.copy(_v);
    // tangent frame around the hit point for the hex pattern
    if (Math.abs(_v.y) < 0.9) uHT.value.set(0, 1, 0).cross(_v).normalize(); else uHT.value.set(1, 0, 0).cross(_v).normalize();
    uHB.value.copy(_v).cross(uHT.value);
    shT = shDur; shCenter.set(c.x, c.y, c.z);
    shieldMesh.visible = true;
    syncShield();
    if (pos) sparks(pos, normal || null, 0x5fe3ff, 5);
  }
  function syncShield() {
    const pl = ctx.player;
    const r = (pl && pl.radius) || 2.6;
    if (pl && pl.position) shieldMesh.position.copy(pl.position); else shieldMesh.position.copy(shCenter);
    if (pl && pl.quaternion) shieldMesh.quaternion.copy(pl.quaternion);
    shieldMesh.scale.set(r * 1.3, r * 0.85, r * 1.6);
    const k = shT / shDur;
    uHit.value = k * k * 1.15;
    uRipple.value = (1 - k) * 1.7;
  }

  // ----- engines -----
  const engCache = new WeakMap();
  function engineState(m, object) {
    let st = engCache.get(m);
    if (st) return st;
    // engine position in the object's space (assumes the engine hierarchy under the ship is static)
    const local = m.position.clone();
    for (let n = m.parent; n && n !== object; n = n.parent) local.multiply(n.scale).applyQuaternion(n.quaternion).add(n.position);
    if (!m.geometry || !m.geometry.boundingSphere) { if (m.geometry && m.geometry.computeBoundingSphere) m.geometry.computeBoundingSphere(); }
    const br = m.geometry && m.geometry.boundingSphere ? m.geometry.boundingSphere.radius : 0.5;
    // trail colour: the flame's brightest vertex colour if it is vertex-coloured (its material colour is then
    // usually a per-frame brightness multiplier), else the material colour, else cyan
    let r = 0.5, g = 1.4, b = 2.0;
    const mat = m.material, vc = m.geometry && m.geometry.getAttribute ? m.geometry.getAttribute('color') : null;
    if (mat && mat.vertexColors && vc) {
      let best = -1;
      for (let i = 0; i < vc.count; i++) {
        const cr = vc.getX(i), cg = vc.getY(i), cb = vc.getZ(i), l = cr + cg + cb;
        if (l > best) { best = l; r = cr; g = cg; b = cb; }
      }
    } else if (mat && mat.color) { r = mat.color.r; g = mat.color.g; b = mat.color.b; }
    st = {
      local, sx: m.scale.x, sy: m.scale.y, sz: m.scale.z,
      size: Math.max(0.15, br * Math.max(m.scale.x, m.scale.y)),
      r, g, b, ph: rnd() * 100, acc: rnd()
    };
    engCache.set(m, st);
    return st;
  }
  function engineGlow(object, intensity) {
    if (!object || !object.userData) return;
    const eng = object.userData.engines;
    if (!eng) return;
    const k = intensity > 0 ? Math.min(intensity, 2) : 0;
    const dt = (ctx.time && ctx.time.dt) || 1 / 60;
    const n = eng.length !== undefined ? eng.length : 1;
    let emit = k > 0.05 && object.visible !== false && glow.live < GLOW_CAP * 0.7;
    let rate = 0;
    if (emit) {
      const op = object.position;
      const dx = op.x - camX, dy = op.y - camY, dz = op.z - camZ, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > 700 * 700) emit = false;
      else rate = (8 + 14 * k) * (d2 > 250 * 250 ? 0.35 : 1) * Q;
    }
    const topLevel = !object.parent || object.parent === scene || object.parent.isScene;
    for (let j = 0; j < n; j++) {
      const m = eng.length !== undefined ? eng[j] : eng;
      if (!m || !m.scale) continue;
      const st = engineState(m, object);
      const fl = 1 + 0.07 * Math.sin(T * 41 + st.ph) + 0.05 * Math.sin(T * 67.3 + st.ph * 1.7);
      const w = (0.7 + 0.35 * k) * fl, l = (0.55 + 1.1 * k) * fl;
      m.scale.set(st.sx * w, st.sy * w, st.sz * l);
      if (!emit) continue;
      st.acc += dt * rate;
      while (st.acc >= 1) {
        st.acc -= 1;
        if (topLevel) _v.copy(st.local).multiply(object.scale).applyQuaternion(object.quaternion).add(object.position);
        else _v.copy(st.local).applyMatrix4(object.matrixWorld);
        // trail drifts backwards (+Z of the ship) and stays in world space
        _q.copy(object.quaternion);
        const bx = 2 * (_q.x * _q.z + _q.w * _q.y), by = 2 * (_q.y * _q.z - _q.w * _q.x), bz = 1 - 2 * (_q.x * _q.x + _q.y * _q.y);
        rndDir();
        const j0 = st.size * 0.3;
        const i = gNew(_v.x + _dx * j0, _v.y + _dy * j0, _v.z + _dz * j0, rr(0.25, 0.4), st.size * rr(0.6, 0.9), st.size * 0.12);
        if (i < 0) { st.acc = 0; break; }
        const sp = 4 + 8 * k;
        gVx[i] = bx * sp; gVy[i] = by * sp; gVz[i] = bz * sp; gDrag[i] = 2;
        const b = 0.32 * Math.min(1, k);
        gR[i] = st.r * b; gG[i] = st.g * b; gB[i] = st.b * b;
      }
    }
  }

  // ----- full-view effects -----
  let reTarget = 0, reCur = 0, hyTarget = 0, hyCur = 0, flash = 0, hyPeak = 0;
  function reentry(k) { reTarget = k > 0 ? Math.min(1, k) : 0; }
  function hyperspace(k) {
    const v = k > 0 ? Math.min(1, k) : 0;
    if (v >= 0.97 && hyTarget < 0.97) flash = Math.max(flash, 1);            // the jump itself
    else if (v === 0 && hyPeak > 0.8) flash = Math.max(flash, 0.55);          // dropping out of hyperspace
    if (v === 0) hyPeak = 0; else hyPeak = Math.max(hyPeak, v);
    hyTarget = v;
  }
  function flashFx(color, strength) {
    if (color) { readTint(color); if (hasTint) uFlashCol.value.setRGB(tR * 2, tG * 2, tB * 2); }
    else uFlashCol.value.setRGB(1.5, 1.75, 2.3);
    flash = Math.max(flash, strength > 0 ? strength : 1);
  }

  // ----- shake -----
  let trauma = 0;
  const shakeOffset = new THREE.Vector3(), shakeRot = new THREE.Vector3();
  function shake(amount) { if (amount > 0) trauma = Math.min(1, trauma + amount); }

  // ================= update =================
  function update(dt, c) {
    if (c && c !== ctx) ctx = c;
    if (!(dt > 0)) return;
    if (dt > 0.1) dt = 0.1;
    T += dt;
    readCamera();
    const w = ctx.world;
    gravX = gravY = gravZ = 0;
    if (w && w.gravityAt) {
      _v.set(camX, camY, camZ);
      w.gravityAt(_v, _v);
      gravX = _v.x || 0; gravY = _v.y || 0; gravZ = _v.z || 0;
    }
    onPlanet = gravX * gravX + gravY * gravY + gravZ * gravZ > 0.25;
    updGlow(dt);
    updSmoke(dt);
    updDebris(dt, w);
    updRings(dt);
    updShield(dt);
    updVeil(dt);
    updShake(dt);
    counts.glow = gN; counts.smoke = sN; counts.debris = dN; counts.rings = rN; counts.shield = shieldMesh.visible; counts.veil = veil.visible;
  }

  function updGlow(dt) {
    const ax = gravX * dt, ay = gravY * dt, az = gravZ * dt, m = gM, col = gCol;
    let hw = 0;
    for (let k = gN - 1; k >= 0; k--) {
      const i = gLive[k];
      const a = gAge[i] + dt;
      gAge[i] = a;
      if (a < 0) { if (i >= hw) hw = i + 1; continue; }              // delayed: stays hidden (zero matrix)
      const L = gLife[i];
      if (a >= L) { glow.free(i); gLive[k] = gLive[--gN]; continue; }
      if (i >= hw) hw = i + 1;
      const t = a / L;
      let vx = gVx[i], vy = gVy[i], vz = gVz[i];
      const dr = gDrag[i];
      if (dr !== 0) { const f = 1 / (1 + dr * dt); vx *= f; vy *= f; vz *= f; }
      const gr = gGrav[i];
      if (gr !== 0) { vx += ax * gr; vy += ay * gr; vz += az * gr; }
      gVx[i] = vx; gVy[i] = vy; gVz[i] = vz;
      const x = (gPx[i] += (vx + gCx[i]) * dt), y = (gPy[i] += (vy + gCy[i]) * dt), z = (gPz[i] += (vz + gCz[i]) * dt);
      let e = t;
      const cv = gCurve[i];
      if (cv === 1) { const u = 1 - t; e = 1 - u * u * u; }
      const s = gS0[i] + (gS1[i] - gS0[i]) * e;
      const o3 = i * 3, kd = gKind[i];
      if (kd === 0) {
        const u = 1 - t, fp = gFade[i], f = fp === 1 ? u : fp === 2 ? u * u : u * u * u;
        col[o3] = gR[i] * f; col[o3 + 1] = gG[i] * f; col[o3 + 2] = gB[i] * f;
      } else {
        const lut = kd === 1 ? FIRE : EMBER, li = ((t * (RAMP_N - 1)) | 0) * 3, b = gR[i];
        col[o3] = lut[li] * b; col[o3 + 1] = lut[li + 1] * b; col[o3 + 2] = lut[li + 2] * b;
      }
      const o = i * 16, st = gStr[i];
      if (st !== 0) {
        const sp2 = vx * vx + vy * vy + vz * vz;
        if (sp2 > 1e-6) {
          const sp = Math.sqrt(sp2), inv = 1 / sp;
          writeAxisMatrix(m, o, x, y, z, vx * inv, vy * inv, vz * inv, s, s + sp * st);
        } else writeScaleMatrix(m, o, x, y, z, s);
      } else if (gLen[i] !== 0) writeAxisMatrix(m, o, x, y, z, gAx[i], gAy[i], gAz[i], s, s * gLen[i]);
      else writeScaleMatrix(m, o, x, y, z, s);
    }
    gHwm = hw;
    finishPool(glow, gN, hw);
  }

  function updSmoke(dt) {
    const m = sM, col = sCol;
    let hw = 0;
    for (let k = sN - 1; k >= 0; k--) {
      const i = sLive[k];
      const a = sAge[i] + dt;
      sAge[i] = a;
      if (a < 0) { if (i >= hw) hw = i + 1; continue; }
      const L = sLife[i];
      if (a >= L) { smoke.free(i); sLive[k] = sLive[--sN]; continue; }
      if (i >= hw) hw = i + 1;
      const t = a / L;
      const f = 1 / (1 + sDrag[i] * dt);
      let vx = sVx[i] * f, vy = sVy[i] * f, vz = sVz[i] * f;
      const bu = sBuoy[i];
      if (bu !== 0) { const k = 0.25 * bu * dt; vx -= gravX * k; vy -= gravY * k; vz -= gravZ * k; }
      sVx[i] = vx; sVy[i] = vy; sVz[i] = vz;
      const x = (sPx[i] += vx * dt), y = (sPy[i] += vy * dt), z = (sPz[i] += vz * dt);
      const u = 1 - t, e = 1 - u * u;
      writeScaleMatrix(m, i * 16, x, y, z, sS0[i] + (sS1[i] - sS0[i]) * e);
      const o3 = i * 3, wm = sWarm[i] * (t < 0.22 ? 1 - t / 0.22 : 0);
      col[o3] = sSh0[i] + (sSh1[i] - sSh0[i]) * t;
      col[o3 + 1] = sAlpha[i] * (t < 0.1 ? t * 10 : 1) * u * Math.sqrt(u);
      col[o3 + 2] = wm * wm;
    }
    sHwm = hw;
    finishPool(smoke, sN, hw);
  }

  function updDebris(dt, w) {
    const m = dM, col = dCol;
    const ground = onPlanet && w && w.heightAt;
    const hz = w && w.hazardLevel !== null && w.hazardLevel !== undefined ? w.hazardLevel : -Infinity;
    const drag = 1 / (1 + (onPlanet ? 0.5 : 0.15) * dt);
    let hw = 0;
    for (let k = dN - 1; k >= 0; k--) {
      const i = dLive[k];
      const a = dAge[i] + dt;
      dAge[i] = a;
      const L = dLife[i];
      if (a >= L) { debris.free(i); dLive[k] = dLive[--dN]; continue; }
      let vx = (dVx[i] + gravX * dt) * drag, vy = (dVy[i] + gravY * dt) * drag, vz = (dVz[i] + gravZ * dt) * drag;
      let x = dPx[i] + vx * dt, y = dPy[i] + vy * dt, z = dPz[i] + vz * dt;
      const size = dSize[i];
      if (ground) {
        const gh = w.heightAt(x, z) + size * 0.4;
        if (y < gh) {
          y = gh;
          if (vy < 0) vy = -vy * 0.35;
          vx *= 0.6; vz *= 0.6;
          dWx[i] *= 0.7; dWy[i] *= 0.7; dWz[i] *= 0.7;
        }
      }
      if (y < hz) { debris.free(i); dLive[k] = dLive[--dN]; continue; }     // sank into water / lava
      if (i >= hw) hw = i + 1;
      dVx[i] = vx; dVy[i] = vy; dVz[i] = vz; dPx[i] = x; dPy[i] = y; dPz[i] = z;
      // integrate orientation: q += 0.5 * (w ⊗ q) * dt
      let qx = dQx[i], qy = dQy[i], qz = dQz[i], qw = dQw[i];
      const wx = dWx[i] * 0.5 * dt, wy = dWy[i] * 0.5 * dt, wz = dWz[i] * 0.5 * dt;
      const nx = qx + wx * qw + wy * qz - wz * qy, ny = qy + wy * qw + wz * qx - wx * qz;
      const nz = qz + wz * qw + wx * qy - wy * qx, nw = qw - wx * qx - wy * qy - wz * qz;
      const il = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
      qx = nx * il; qy = ny * il; qz = nz * il; qw = nw * il;
      dQx[i] = qx; dQy[i] = qy; dQz[i] = qz; dQw[i] = qw;
      const t = a / L, sh = t > 0.75 ? (1 - t) * 4 : 1, s = size * sh;
      const sx = s * dSx[i], sy = s * dSy[i], sz = s * dSz[i];
      const x2 = qx + qx, y2 = qy + qy, z2 = qz + qz, xx = qx * x2, xy = qx * y2, xz = qx * z2;
      const yy = qy * y2, yz = qy * z2, zz = qz * z2, wx2 = qw * x2, wy2 = qw * y2, wz2 = qw * z2;
      const o = i * 16;
      m[o] = (1 - (yy + zz)) * sx; m[o + 1] = (xy + wz2) * sx; m[o + 2] = (xz - wy2) * sx; m[o + 3] = 0;
      m[o + 4] = (xy - wz2) * sy; m[o + 5] = (1 - (xx + zz)) * sy; m[o + 6] = (yz + wx2) * sy; m[o + 7] = 0;
      m[o + 8] = (xz + wy2) * sz; m[o + 9] = (yz - wx2) * sz; m[o + 10] = (1 - (xx + yy)) * sz; m[o + 11] = 0;
      m[o + 12] = x; m[o + 13] = y; m[o + 14] = z; m[o + 15] = 1;
      const hk = a < 1.1 ? 1 - a / 1.1 : 0, h = dHeat[i] * hk * hk, o3 = i * 3;
      col[o3] = dR[i] + h * 3.2; col[o3 + 1] = dG[i] + h * 1.15; col[o3 + 2] = dB[i] + h * 0.3;
    }
    dHwm = hw;
    finishPool(debris, dN, hw);
  }

  function updRings(dt) {
    const m = rM, col = rCol;
    let hw = 0;
    for (let k = rN - 1; k >= 0; k--) {
      const i = rLive[k];
      const a = rAge[i] + dt;
      rAge[i] = a;
      if (a < 0) { if (i >= hw) hw = i + 1; continue; }
      const L = rLife[i];
      if (a >= L) { rings.free(i); rLive[k] = rLive[--rN]; continue; }
      if (i >= hw) hw = i + 1;
      const t = a / L, u = 1 - t, e = 1 - u * u * u, s = rS0[i] + (rS1[i] - rS0[i]) * e, o = i * 16;
      m[o] = rUx[i] * s; m[o + 1] = rUy[i] * s; m[o + 2] = rUz[i] * s; m[o + 3] = 0;
      m[o + 4] = rVx[i] * s; m[o + 5] = rVy[i] * s; m[o + 6] = rVz[i] * s; m[o + 7] = 0;
      m[o + 8] = rNx[i] * s; m[o + 9] = rNy[i] * s; m[o + 10] = rNz[i] * s; m[o + 11] = 0;
      m[o + 12] = rPx[i]; m[o + 13] = rPy[i]; m[o + 14] = rPz[i]; m[o + 15] = 1;
      const f = u * u, o3 = i * 3;
      col[o3] = rR[i] * f; col[o3 + 1] = rG[i] * f; col[o3 + 2] = rB[i] * f;
    }
    rHwm = hw;
    finishPool(rings, rN, hw);
  }

  function finishPool(pool, live, hw) {
    const mesh = pool.mesh;
    mesh.count = Math.max(1, hw);
    mesh.visible = live > 0;
    if (live > 0) { pool.dirtyM = true; pool.dirtyC = true; }
    if (pool.dirtyM) markRange(mesh.instanceMatrix, hw, 16);
    if (pool.dirtyC) markRange(mesh.instanceColor, hw, 3);
    pool.commit();
  }

  function updShield(dt) {
    if (shT <= 0) { shieldMesh.visible = false; return; }
    shT -= dt;
    if (shT <= 0) { shT = 0; shieldMesh.visible = false; uHit.value = 0; return; }
    syncShield();
  }

  function updVeil(dt) {
    const a = 1 - Math.exp(-dt * 10);
    reCur += (reTarget - reCur) * a; if (reCur < 0.002 && reTarget === 0) reCur = 0;
    hyCur += (hyTarget - hyCur) * a; if (hyCur < 0.002 && hyTarget === 0) hyCur = 0;
    flash *= Math.exp(-dt * 3.2); if (flash < 0.004) flash = 0;
    const active = reCur > 0 || hyCur > 0 || flash > 0;
    veil.visible = active;
    if (!active) { uReTr.value = 0; uHyTr.value = 0; return; }
    uT.value = T;
    uRe.value = reCur; uHy.value = hyCur; uFlash.value = flash;
    uFlick.value = 0.82 + 0.12 * Math.sin(T * 37) * Math.sin(T * 23.7) + 0.1 * rnd();
    uReTr.value += dt * (70 + 150 * reCur) / 63;
    uHyTr.value += dt * (30 + 1900 * hyCur * hyCur) / 430;
    uReLen.value = 3 + 9 * reCur; uReW.value = 0.05 + 0.05 * reCur;
    uHyLen.value = 1.5 + 110 * hyCur * hyCur; uHyW.value = 0.035 + 0.1 * hyCur;
  }

  function updShake(dt) {
    trauma = Math.max(0, trauma - dt * 1.25);
    const floor = Math.max(reCur * 0.34, hyCur * hyCur * 0.26);
    const tr = Math.max(trauma, floor), s = tr * tr;
    if (s <= 0) { shakeOffset.set(0, 0, 0); shakeRot.set(0, 0, 0); api.shakeRoll = 0; return; }
    const n1 = Math.sin(T * 23.1 + 0.3) * 0.6 + Math.sin(T * 37.7 + 1.9) * 0.4;
    const n2 = Math.sin(T * 26.3 + 4.1) * 0.6 + Math.sin(T * 41.9 + 0.7) * 0.4;
    const n3 = Math.sin(T * 21.7 + 2.6) * 0.6 + Math.sin(T * 33.1 + 5.3) * 0.4;
    const n4 = Math.sin(T * 19.3 + 3.3) * 0.6 + Math.sin(T * 29.9 + 1.1) * 0.4;
    const n5 = Math.sin(T * 24.9 + 5.9) * 0.6 + Math.sin(T * 35.3 + 2.2) * 0.4;
    shakeOffset.set(n1 * 0.7 * s, n2 * 0.7 * s, n3 * 0.7 * s);
    shakeRot.set(n4 * 0.035 * s, n5 * 0.035 * s, n1 * 0.07 * s);
    api.shakeRoll = shakeRot.z;
  }

  // ================= clear / dispose =================
  function clear() {
    for (let k = 0; k < gN; k++) glow.free(gLive[k]);
    for (let k = 0; k < sN; k++) smoke.free(sLive[k]);
    for (let k = 0; k < dN; k++) debris.free(dLive[k]);
    for (let k = 0; k < rN; k++) rings.free(rLive[k]);
    gN = sN = dN = rN = 0;
    gHwm = sHwm = dHwm = rHwm = 0;
    finishPool(glow, 0, 0); finishPool(smoke, 0, 0); finishPool(debris, 0, 0); finishPool(rings, 0, 0);
    shT = 0; shieldMesh.visible = false; uHit.value = 0;
    trauma = 0; shakeOffset.set(0, 0, 0); shakeRot.set(0, 0, 0); api.shakeRoll = 0;
    counts.glow = counts.smoke = counts.debris = counts.rings = 0; counts.shield = false;
    // reentry()/hyperspace() are state-driven by main (it sets them every step) and are left as they are.
  }
  function dispose() {
    clear();
    glow.dispose(); smoke.dispose(); debris.dispose(); rings.dispose();
    root.remove(shieldMesh); camera.remove(veil); scene.remove(root);
    shieldMesh.geometry.dispose(); veil.geometry.dispose(); sphereGeo.dispose();
    glowMat.dispose(); smokeMat.dispose(); debrisMat.dispose(); ringMat.dispose(); shieldMat.dispose(); veilMat.dispose(); hexTex.dispose();
  }

  const api = {
    explosion, sparks, muzzle, smoke: smokeFx, debris: debrisFx, shockwave, shieldHit, engineGlow,
    reentry, hyperspace, flash: flashFx,
    shake, shakeOffset, shakeRoll: 0, shakeRot,
    update, clear, dispose,
    autoShake: true,     // big/near explosions add camera trauma by themselves
    counts,              // live counts per pool (updated in update)
    get live() { return gN + sN + dN + rN; },
    get trauma() { return trauma; },
    get reentryLevel() { return reCur; },
    get hyperspaceLevel() { return hyCur; },
    _meshes: [glow.mesh, smoke.mesh, debris.mesh, rings.mesh, shieldMesh, veil]   // for tests / perf overlays
  };
  return api;
}

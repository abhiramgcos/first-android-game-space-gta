// Frontier weapons: pooled bolts & homing missiles for every shooter (player and enemies).
//   fireBolt(owner, origin, dir, spec)            spec { speed, damage, life, color: THREE.Color (HDR), size, homing 0..1, target }
//   fireMissile(owner, origin, dir, target, spec)  spec { speed, maxSpeed, accel, turnRate, damage, splash, life, color }
//   update(dt, ctx), clear(), count / boltCount / missileCount / incoming (enemy missiles homing on the player)
// owner: 'player' or the Enemy object that fired. Projectiles are tested as segments (previous → current position)
// against ctx.world.raycast, ctx.player (enemy shots) and ctx.enemies.list (player shots). Player bolts can also
// shoot down enemy missiles and enemy homing bolts (orbs). Only player shots damage world obstacles (so enemy fire never scores for the player).
// Rendering: 3 draw calls (bolts, missile bodies, missile tails), all state in typed arrays — no per-frame allocations.
// Each pool's mesh.count is trimmed to the highest live slot, so idle capacity costs no GPU vertex work.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { segPointDist2, leadTarget, clamp } from '../core/util.js';

const BOLT_CAP = 300, MISSILE_CAP = 40, SPLASH_CAP = 64;
const WORLD_TEST_DIST = 14;          // bolts raycast the world every ~14 units of travel (and always before a hit / expiry)
const BOLT_TURN = 2.4;               // rad/s of steering at homing = 1 (enemy orbs at 0.55 → 1.3 rad/s: dodgeable)
const MISSILE_ARM = 0.12;            // s before a missile starts to steer
const REACQUIRE_EVERY = 0.25;        // s between re-acquire attempts after the target died
const COS_REACQUIRE = Math.cos(40 * Math.PI / 180);
const SMOKE_EVERY = 0.065, SMOKE_RANGE2 = 1400 * 1400;
const MISSILE_HIT_R = 1.6;           // proximity fuse added to the target radius
const MISSILE_SHOOT_R = 1.7;         // how fat an enemy missile is for player bolts
const ORB_SHOOT_K = 0.5;             // enemy homing bolts (orbs) can be shot down: radius = size × 0.5

// ---------- geometry helpers (build time only) ----------
function prep(geo, r, g, b) {
  const out = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(out.attributes)) if (k !== 'position' && k !== 'normal') out.deleteAttribute(k);
  if (!out.attributes.normal) out.computeVertexNormals();
  const n = out.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}
// vertex colour = base colour × f(z) (used for tails that fade toward the tip)
function fadeZ(geo, z0, z1, pow) {
  const p = geo.attributes.position, c = geo.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const k = Math.pow(1 - clamp((p.getZ(i) - z0) / (z1 - z0), 0, 1), pow);
    c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k);
  }
  return geo;
}
const V2 = (x, y) => new THREE.Vector2(x, y);

// Bolt: unit length along +Z (head at +0.5), bright teardrop core + soft halo. Vertex colours scale the instance colour.
function boltGeometry() {
  const core = new THREE.LatheGeometry([V2(0, -0.5), V2(0.075, -0.3), V2(0.11, 0.25), V2(0.06, 0.44), V2(0, 0.5)], 6);
  core.rotateX(Math.PI / 2);
  const halo = new THREE.LatheGeometry([V2(0, -0.62), V2(0.22, -0.2), V2(0.3, 0.2), V2(0, 0.64)], 6);
  halo.rotateX(Math.PI / 2);
  return mergeGeometries([prep(core, 1.45, 1.45, 1.45), prep(halo, 0.3, 0.3, 0.3)]);
}

// Missile body (faces −Z like every ship), ~2.2 long.
function missileGeometry() {
  const parts = [];
  const body = new THREE.CylinderGeometry(0.15, 0.15, 1.5, 8); body.rotateX(Math.PI / 2);
  parts.push(prep(body, 0.86, 0.88, 0.92));
  const nose = new THREE.ConeGeometry(0.15, 0.46, 8); nose.rotateX(-Math.PI / 2); nose.translate(0, 0, -0.98);
  parts.push(prep(nose, 0.95, 0.35, 0.12));
  const band = new THREE.CylinderGeometry(0.162, 0.162, 0.16, 8); band.rotateX(Math.PI / 2); band.translate(0, 0, -0.4);
  parts.push(prep(band, 0.95, 0.35, 0.12));
  const finA = new THREE.BoxGeometry(0.62, 0.035, 0.34); finA.translate(0, 0, 0.58);
  const finB = new THREE.BoxGeometry(0.035, 0.62, 0.34); finB.translate(0, 0, 0.58);
  parts.push(prep(finA, 0.4, 0.42, 0.46), prep(finB, 0.4, 0.42, 0.46));
  const nozzle = new THREE.CylinderGeometry(0.15, 0.11, 0.14, 8); nozzle.rotateX(Math.PI / 2); nozzle.translate(0, 0, 0.82);
  parts.push(prep(nozzle, 0.2, 0.2, 0.22));
  return mergeGeometries(parts);
}

// Missile exhaust: base at z = 0, tip at z = +1 (behind the missile), fades toward the tip. Additive.
function tailGeometry() {
  const outer = new THREE.ConeGeometry(0.34, 1, 8, 1, true); outer.rotateX(Math.PI / 2); outer.translate(0, 0, 0.5);
  const inner = new THREE.ConeGeometry(0.15, 0.7, 6, 1, true); inner.rotateX(Math.PI / 2); inner.translate(0, 0, 0.35);
  const flare = new THREE.IcosahedronGeometry(0.3, 0); flare.translate(0, 0, 0.04);
  return mergeGeometries([
    fadeZ(prep(outer, 0.55, 0.55, 0.55), 0, 1, 1.4),
    fadeZ(prep(inner, 1.3, 1.3, 1.3), 0, 0.7, 1.1),
    prep(flare, 1.1, 1.1, 1.1)
  ]);
}

export function createWeapons(ctx) {
  const scene = ctx.scene;
  const additive = { vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false };
  const boltPool = new InstancedPool(boltGeometry(), new THREE.MeshBasicMaterial(additive), BOLT_CAP, { colors: true, parent: scene, name: 'bolts' });
  const bodyPool = new InstancedPool(missileGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.45 }),
    MISSILE_CAP, { colors: true, parent: scene, name: 'missiles' });
  const tailMat = new THREE.MeshBasicMaterial(Object.assign({ side: THREE.DoubleSide }, additive));
  const tailPool = new InstancedPool(tailGeometry(), tailMat, MISSILE_CAP, { colors: true, parent: scene, name: 'missileTails' });

  // ---------- bolt state (struct of arrays, indexed by pool slot) ----------
  const bPos = new Float64Array(BOLT_CAP * 3), bPrev = new Float64Array(BOLT_CAP * 3), bTest = new Float64Array(BOLT_CAP * 3);
  const bVel = new Float64Array(BOLT_CAP * 3), bQuat = new Float64Array(BOLT_CAP * 4);
  const bLife = new Float64Array(BOLT_CAP), bAge = new Float64Array(BOLT_CAP), bDmg = new Float64Array(BOLT_CAP);
  const bSize = new Float64Array(BOLT_CAP), bLen = new Float64Array(BOLT_CAP), bSpeed = new Float64Array(BOLT_CAP);
  const bHoming = new Float64Array(BOLT_CAP), bTravel = new Float64Array(BOLT_CAP);
  const bPlayer = new Uint8Array(BOLT_CAP), bSpark = new Uint8Array(BOLT_CAP), bKill = new Uint8Array(BOLT_CAP);
  const bPierce = new Uint8Array(BOLT_CAP), bIgnore = new Array(BOLT_CAP).fill(null);   // campaign gear: piercing bolts
  const orbs = new Int32Array(BOLT_CAP);          // slots of enemy homing bolts (shootable)
  let nOrb = 0;
  const bOwner = new Array(BOLT_CAP).fill(null), bTarget = new Array(BOLT_CAP).fill(null);
  const bActive = new Int32Array(BOLT_CAP);
  let nB = 0;

  // ---------- missile state (indexed by body-pool slot) ----------
  const mPos = new Float64Array(MISSILE_CAP * 3), mPrev = new Float64Array(MISSILE_CAP * 3), mDir = new Float64Array(MISSILE_CAP * 3);
  const mSpeed = new Float64Array(MISSILE_CAP), mMax = new Float64Array(MISSILE_CAP), mAccel = new Float64Array(MISSILE_CAP);
  const mTurn = new Float64Array(MISSILE_CAP), mLife = new Float64Array(MISSILE_CAP), mAge = new Float64Array(MISSILE_CAP);
  const mDmg = new Float64Array(MISSILE_CAP), mSplash = new Float64Array(MISSILE_CAP), mSmoke = new Float64Array(MISSILE_CAP);
  const mReacq = new Float64Array(MISSILE_CAP);
  const mTail = new Int32Array(MISSILE_CAP), mPlayer = new Uint8Array(MISSILE_CAP), mSeek = new Uint8Array(MISSILE_CAP);
  const mRolled = new Uint8Array(MISSILE_CAP);    // campaign gear: point-defense intercept rolled for this missile
  const mOwner = new Array(MISSILE_CAP).fill(null), mTarget = new Array(MISSILE_CAP).fill(null);
  const mActive = new Int32Array(MISSILE_CAP);
  let nM = 0, incoming = 0;

  // ---------- scratch (module-level, reused) ----------
  const _p = new THREE.Vector3(), _o = new THREE.Vector3(), _d = new THREE.Vector3(), _s = new THREE.Vector3();
  const _n = new THREE.Vector3(), _hp = new THREE.Vector3(), _aim = new THREE.Vector3(), _boom = new THREE.Vector3();
  const _q = new THREE.Quaternion();
  const P0 = { x: 0, y: 0, z: 0 }, P1 = { x: 0, y: 0, z: 0 }, PM = { x: 0, y: 0, z: 0 };
  const hit = { dist: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), ref: null };
  const ZERO_V = new THREE.Vector3(), AXIS_Z = new THREE.Vector3(0, 0, 1), AXIS_NZ = new THREE.Vector3(0, 0, -1);
  const splashE = new Array(SPLASH_CAP).fill(null), splashD = new Float64Array(SPLASH_CAP);
  const EMPTY = {};
  const DEF_PLAYER_BOLT = new THREE.Color(0.35, 2.4, 3.2), DEF_ENEMY_BOLT = new THREE.Color(3.4, 0.55, 0.45);
  const SPARKS = [new THREE.Color(0.7, 2.3, 3.0), new THREE.Color(1.7, 1.6, 3.6), new THREE.Color(3.0, 1.0, 0.45)];  // player, plasma, enemy
  const EXPLO_PLAYER = new THREE.Color(3.2, 1.6, 0.6), EXPLO_ENEMY = new THREE.Color(3.3, 0.8, 0.4);
  const TAIL_PLAYER = new THREE.Color(3.1, 1.9, 0.85), TAIL_ENEMY = new THREE.Color(3.4, 0.65, 0.35);
  const BODY_PLAYER = new THREE.Color(1, 1, 1), BODY_ENEMY = new THREE.Color(1, 0.55, 0.5);
  let hitSfxCd = 0, boomSfxCd = 0, step = 0;

  // ---------- helpers ----------
  // Distance along segment p0→p1 where it enters the sphere (c, r); clamped to the segment.
  function segEntry(p0, p1, c, r) {
    const dx = p1.x - p0.x, dy = p1.y - p0.y, dz = p1.z - p0.z;
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len < 1e-9) return 0;
    const wx = c.x - p0.x, wy = c.y - p0.y, wz = c.z - p0.z;
    const b = (wx * dx + wy * dy + wz * dz) / len;
    const cc = wx * wx + wy * wy + wz * wz - r * r;
    if (cc <= 0) return 0;
    const disc = b * b - cc;
    const t = disc > 0 ? b - Math.sqrt(disc) : b;
    return t < 0 ? 0 : t > len ? len : t;
  }
  // Rotate unit vector c toward unit vector t by at most maxAng; result in `out`.
  function rotateToward(cx, cy, cz, tx, ty, tz, maxAng, out) {
    const dot = cx * tx + cy * ty + cz * tz;
    const cs = Math.cos(maxAng);
    if (dot >= cs) return out.set(tx, ty, tz);
    let px = tx - cx * dot, py = ty - cy * dot, pz = tz - cz * dot;
    let pl = Math.sqrt(px * px + py * py + pz * pz);
    if (pl < 1e-6) {               // target straight behind: any perpendicular will do
      if (Math.abs(cy) < 0.9) { px = -cz; py = 0; pz = cx; } else { px = 0; py = cz; pz = -cy; }
      pl = Math.sqrt(px * px + py * py + pz * pz) || 1;
    }
    const sn = Math.sin(maxAng);
    return out.set(cx * cs + px / pl * sn, cy * cs + py / pl * sn, cz * cs + pz / pl * sn);
  }

  function writeBolt(s) {
    const i3 = s * 3, i4 = s * 4;
    const len = Math.min(bLen[s], bSpeed[s] * bAge[s] + 0.9);      // the streak grows out of the muzzle
    const h = 0.5 * len / (bSpeed[s] || 1);
    _p.set(bPos[i3] - bVel[i3] * h, bPos[i3 + 1] - bVel[i3 + 1] * h, bPos[i3 + 2] - bVel[i3 + 2] * h);
    _q.set(bQuat[i4], bQuat[i4 + 1], bQuat[i4 + 2], bQuat[i4 + 3]);
    _s.set(bSize[s], bSize[s], len);
    boltPool.setTransform(s, _p, _q, _s);
  }
  function setBoltQuat(s, dx, dy, dz) {
    _d.set(dx, dy, dz);
    _q.setFromUnitVectors(AXIS_Z, _d);
    const i4 = s * 4;
    bQuat[i4] = _q.x; bQuat[i4 + 1] = _q.y; bQuat[i4 + 2] = _q.z; bQuat[i4 + 3] = _q.w;
  }
  function releaseBolt(k) {
    const s = bActive[k];
    boltPool.free(s);
    bOwner[s] = null; bTarget[s] = null; bIgnore[s] = null; bPierce[s] = 0;
    if (bPlayer[s] === 0 && bHoming[s] > 0) for (let j = 0; j < nOrb; j++) if (orbs[j] === s) { orbs[j] = orbs[--nOrb]; break; }
    bKill[s] = 0; bHoming[s] = 0;
    bActive[k] = bActive[--nB];
  }

  function writeMissile(m) {
    const i3 = m * 3;
    _d.set(mDir[i3], mDir[i3 + 1], mDir[i3 + 2]);
    _q.setFromUnitVectors(AXIS_NZ, _d);
    _p.set(mPos[i3], mPos[i3 + 1], mPos[i3 + 2]);
    bodyPool.setTransform(m, _p, _q, 1);
    // exhaust behind the nozzle, flickering, longer when fast
    const fl = 0.85 + 0.3 * Math.abs(Math.sin(mAge[m] * 61 + m * 1.7));
    const len = (1.6 + 1.6 * clamp(mSpeed[m] / 300, 0, 1)) * fl;
    _p.set(mPos[i3] - mDir[i3] * 0.9, mPos[i3 + 1] - mDir[i3 + 1] * 0.9, mPos[i3 + 2] - mDir[i3 + 2] * 0.9);
    _s.set(1, 1, len);
    tailPool.setTransform(mTail[m], _p, _q, _s);
  }
  function releaseMissile(k) {
    const m = mActive[k];
    bodyPool.free(m); tailPool.free(mTail[m]);
    mOwner[m] = null; mTarget[m] = null;
    mActive[k] = mActive[--nM];
  }

  // ---------- firing ----------
  function fireBolt(owner, origin, dir, spec) {
    if (!origin || !dir) return -1;
    spec = spec || EMPTY;
    const isPlayer = owner === 'player';
    let s = boltPool.alloc();
    if (s < 0) {
      // full: recycle the bolt closest to expiring
      let best = -1, bl = Infinity;
      for (let k = 0; k < nB; k++) { const t = bActive[k]; if (bLife[t] < bl) { bl = bLife[t]; best = t; } }
      if (best < 0) return -1;
      s = best;
      if (bPlayer[s] === 0 && bHoming[s] > 0) for (let j = 0; j < nOrb; j++) if (orbs[j] === s) { orbs[j] = orbs[--nOrb]; break; }
    } else bActive[nB++] = s;

    let dx = dir.x, dy = dir.y, dz = dir.z;
    const dl = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dl < 1e-9) { dx = 0; dy = 0; dz = -1; } else { dx /= dl; dy /= dl; dz /= dl; }
    const speed = spec.speed > 0 ? spec.speed : (isPlayer ? 450 : 280);
    const i3 = s * 3;
    bPos[i3] = bPrev[i3] = bTest[i3] = origin.x;
    bPos[i3 + 1] = bPrev[i3 + 1] = bTest[i3 + 1] = origin.y;
    bPos[i3 + 2] = bPrev[i3 + 2] = bTest[i3 + 2] = origin.z;
    bVel[i3] = dx * speed; bVel[i3 + 1] = dy * speed; bVel[i3 + 2] = dz * speed;
    bSpeed[s] = speed;
    bLife[s] = spec.life > 0 ? spec.life : (isPlayer ? 1.7 : 2.6);
    bAge[s] = 0; bTravel[s] = 0;
    bDmg[s] = spec.damage != null ? spec.damage : (isPlayer ? 10 : 8);
    bSize[s] = spec.size > 0 ? spec.size : 1;
    bLen[s] = clamp(speed * 0.011, 1.4, 6.5) * (0.7 + 0.3 * bSize[s]);
    bHoming[s] = spec.homing > 0 ? Math.min(1, spec.homing) : 0;
    bTarget[s] = bHoming[s] > 0 && spec.target ? spec.target : null;
    bOwner[s] = owner || null;
    bPlayer[s] = isPlayer ? 1 : 0;
    bSpark[s] = isPlayer ? (bSize[s] > 1.2 ? 1 : 0) : 2;
    bKill[s] = 0; bIgnore[s] = null;
    bPierce[s] = isPlayer && ctx.gear ? Math.min(8, ctx.gear.K.pierce | 0) : 0;
    if (!isPlayer && bHoming[s] > 0) orbs[nOrb++] = s;
    boltPool.setColor(s, spec.color || (isPlayer ? DEF_PLAYER_BOLT : DEF_ENEMY_BOLT));
    if (s >= boltPool.mesh.count) boltPool.mesh.count = s + 1;
    setBoltQuat(s, dx, dy, dz);
    writeBolt(s);
    return s;
  }

  function fireMissile(owner, origin, dir, target, spec) {
    if (!origin || !dir) return -1;
    spec = spec || EMPTY;
    const m = bodyPool.alloc();
    if (m < 0) return -1;
    const t = tailPool.alloc();
    if (t < 0) { bodyPool.free(m); return -1; }
    const isPlayer = owner === 'player';
    let dx = dir.x, dy = dir.y, dz = dir.z;
    const dl = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dl < 1e-9) { dx = 0; dy = 0; dz = -1; } else { dx /= dl; dy /= dl; dz /= dl; }
    const i3 = m * 3;
    mPos[i3] = mPrev[i3] = origin.x; mPos[i3 + 1] = mPrev[i3 + 1] = origin.y; mPos[i3 + 2] = mPrev[i3 + 2] = origin.z;
    mDir[i3] = dx; mDir[i3 + 1] = dy; mDir[i3 + 2] = dz;
    mSpeed[m] = spec.speed > 0 ? spec.speed : (isPlayer ? 120 : 90);
    mMax[m] = spec.maxSpeed > 0 ? spec.maxSpeed : (isPlayer ? 330 : 230);
    mAccel[m] = spec.accel > 0 ? spec.accel : 280;
    mTurn[m] = spec.turnRate > 0 ? spec.turnRate : (isPlayer ? 3.3 : 1.9);
    mLife[m] = spec.life > 0 ? spec.life : (isPlayer ? 4.5 : 6);
    mDmg[m] = spec.damage != null ? spec.damage : (isPlayer ? 60 : 22);
    mSplash[m] = spec.splash > 0 ? spec.splash : (isPlayer ? 16 : 10);
    mAge[m] = 0; mSmoke[m] = 0; mReacq[m] = 0;
    mOwner[m] = owner || null;
    mTarget[m] = target && target.position ? target : null;
    mSeek[m] = mTarget[m] ? 1 : 0;          // dumb-fired missiles fly straight
    mPlayer[m] = isPlayer ? 1 : 0; mRolled[m] = 0;
    mTail[m] = t;
    bodyPool.setColor(m, isPlayer ? BODY_PLAYER : BODY_ENEMY);
    tailPool.setColor(t, spec.color || (isPlayer ? TAIL_PLAYER : TAIL_ENEMY));
    mActive[nM++] = m;
    if (m >= bodyPool.mesh.count) bodyPool.mesh.count = m + 1;
    if (t >= tailPool.mesh.count) tailPool.mesh.count = t + 1;
    writeMissile(m);
    if (ctx.audio) ctx.audio.play('missile');
    return m;
  }

  // ---------- damage routing ----------
  function explode(m, px, py, pz, direct, worldRef, c) {
    const world = c.world, fx = c.fx, enemies = c.enemies, player = c.player;
    const dmg = mDmg[m], R = mSplash[m], isPlayer = mPlayer[m] === 1;
    _boom.set(px, py, pz);
    if (fx && fx.explosion) fx.explosion(_boom, isPlayer ? 1.15 : 1, isPlayer ? EXPLO_PLAYER : EXPLO_ENEMY);
    if (boomSfxCd <= 0 && c.audio) { c.audio.play('explosionS'); boomSfxCd = 0.05; }
    if (isPlayer) {
      if (worldRef != null && world && world.hitObstacle) world.hitObstacle(worldRef, dmg, _boom);
      const list = enemies && enemies.list;
      let ns = 0;
      if (list) {
        // collect first: enemies.damage may remove entries from the list
        for (let j = 0; j < list.length && ns < SPLASH_CAP; j++) {
          const e = list[j];
          if (!e || e.alive === false || !e.position) continue;
          if (e === direct) { splashE[ns] = e; splashD[ns++] = dmg; continue; }
          const ex = e.position.x - px, ey = e.position.y - py, ez = e.position.z - pz;
          const d = Math.sqrt(ex * ex + ey * ey + ez * ez) - (e.radius || 2);
          if (d < R) { splashE[ns] = e; splashD[ns++] = dmg * 0.6 * (1 - Math.max(0, d) / R); }
        }
      }
      for (let j = 0; j < ns; j++) { if (enemies.damage) enemies.damage(splashE[j], splashD[j], _boom, 'player'); splashE[j] = null; }
      if (c.gear) c.gear.onMissileExplode(_boom, dmg, R);            // clusters, stuns, fire
    } else if (player && player.alive !== false && player.position && player.damage) {
      if (c.gear) c.gear.incomingKind = 'missile';
      if (direct === player) player.damage(dmg, _boom, mOwner[m]);
      else {
        const ex = player.position.x - px, ey = player.position.y - py, ez = player.position.z - pz;
        const d = Math.sqrt(ex * ex + ey * ey + ez * ez) - (player.radius || 2.6);
        if (d < R) player.damage(dmg * 0.6 * (1 - Math.max(0, d) / R), _boom, mOwner[m]);
      }
      if (c.gear) c.gear.incomingKind = null;
    }
  }

  // ---------- update ----------
  function update(dt, c) {
    c = c || ctx;
    if (!(dt > 0)) return;
    step++;
    hitSfxCd -= dt; boomSfxCd -= dt;
    const world = c.world, player = c.player, enemies = c.enemies, fx = c.fx;
    const elist = enemies && enemies.list;
    const canRay = !!(world && world.raycast);
    const pAlive = !!(player && player.alive !== false && player.position);
    const cam = c.camera ? c.camera.position : null;

    // ===== bolts =====
    for (let k = 0; k < nB;) {
      const s = bActive[k], i3 = s * 3;
      if (bKill[s]) { releaseBolt(k); continue; }        // shot down earlier this step / last step
      bLife[s] -= dt; bAge[s] += dt;

      // homing: steer toward the target while it is alive and in front
      if (bHoming[s] > 0) {
        const tg = bTarget[s];
        if (tg && tg.alive !== false && tg.position) {
          const sp = bSpeed[s];
          const cx = bVel[i3] / sp, cy = bVel[i3 + 1] / sp, cz = bVel[i3 + 2] / sp;
          let tx = tg.position.x - bPos[i3], ty = tg.position.y - bPos[i3 + 1], tz = tg.position.z - bPos[i3 + 2];
          const tl = Math.sqrt(tx * tx + ty * ty + tz * tz);
          if (tl > 1e-3) {
            tx /= tl; ty /= tl; tz /= tl;
            if (cx * tx + cy * ty + cz * tz < 0.2) bTarget[s] = null;        // passed it: fly on straight
            else {
              rotateToward(cx, cy, cz, tx, ty, tz, bHoming[s] * BOLT_TURN * dt, _d);
              bVel[i3] = _d.x * sp; bVel[i3 + 1] = _d.y * sp; bVel[i3 + 2] = _d.z * sp;
              setBoltQuat(s, _d.x, _d.y, _d.z);
            }
          }
        } else bTarget[s] = null;
      }

      // move
      bPrev[i3] = bPos[i3]; bPrev[i3 + 1] = bPos[i3 + 1]; bPrev[i3 + 2] = bPos[i3 + 2];
      bPos[i3] += bVel[i3] * dt; bPos[i3 + 1] += bVel[i3 + 1] * dt; bPos[i3 + 2] += bVel[i3 + 2] * dt;
      bTravel[s] += bSpeed[s] * dt;
      P0.x = bPrev[i3]; P0.y = bPrev[i3 + 1]; P0.z = bPrev[i3 + 2];
      P1.x = bPos[i3]; P1.y = bPos[i3 + 1]; P1.z = bPos[i3 + 2];
      const rad = 0.35 * bSize[s];

      // entities
      let kind = 0, hitT = Infinity, hitE = null, hitM = -1;      // kind: 1 enemy, 2 player, 3 world, 4 enemy missile, 5 enemy orb, 6 ctx.shootables
      if (bPlayer[s] === 1) {
        if (elist) {
          for (let j = 0; j < elist.length; j++) {
            const e = elist[j];
            if (!e || e.alive === false || !e.position || e === bIgnore[s]) continue;
            const r = (e.radius || 2) + rad;
            if (segPointDist2(P0, P1, e.position) <= r * r) {
              const t = segEntry(P0, P1, e.position, r);
              if (t < hitT) { hitT = t; hitE = e; kind = 1; }
            }
          }
        }
        for (let j = 0; j < nM; j++) {
          const m = mActive[j];
          if (mPlayer[m] === 1) continue;
          PM.x = mPos[m * 3]; PM.y = mPos[m * 3 + 1]; PM.z = mPos[m * 3 + 2];
          const r = MISSILE_SHOOT_R + rad;
          if (segPointDist2(P0, P1, PM) <= r * r) {
            const t = segEntry(P0, P1, PM, r);
            if (t < hitT) { hitT = t; hitM = m; hitE = null; kind = 4; }
          }
        }
        for (let j = 0; j < nOrb; j++) {
          const o = orbs[j];
          if (bKill[o]) continue;
          PM.x = bPos[o * 3]; PM.y = bPos[o * 3 + 1]; PM.z = bPos[o * 3 + 2];
          const r = bSize[o] * ORB_SHOOT_K + rad;
          if (segPointDist2(P0, P1, PM) <= r * r) {
            const t = segEntry(P0, P1, PM, r);
            if (t < hitT) { hitT = t; hitM = o; hitE = null; kind = 5; }
          }
        }
        const sh = c.shootables;                     // [{ position, radius, alive, hit(dmg, point) }]
        if (sh) for (let j = 0; j < sh.length; j++) {
          const o = sh[j];
          if (!o.alive) continue;
          const r = o.radius + rad;
          if (segPointDist2(P0, P1, o.position) <= r * r) {
            const t = segEntry(P0, P1, o.position, r);
            if (t < hitT) { hitT = t; hitE = o; hitM = -1; kind = 6; }
          }
        }
      } else if (pAlive) {
        const r = (player.radius || 2.6) + rad;
        if (segPointDist2(P0, P1, player.position) <= r * r) { hitT = segEntry(P0, P1, player.position, r); kind = 2; }
      }
      if (bPlayer[s] !== 1 && c.friendlies) {          // Open Reach: convoy ships, defended platforms
        const fl = c.friendlies;
        for (let j = 0; j < fl.length; j++) {
          const o = fl[j];
          if (!o.alive) continue;
          const r = (o.radius || 6) + rad;
          if (segPointDist2(P0, P1, o.position) <= r * r) { const t = segEntry(P0, P1, o.position, r); if (t < hitT) { hitT = t; hitE = o; kind = 7; } }
        }
      }

      const expired = bLife[s] <= 0;
      // world: test the stretch travelled since the last world test (always before applying a hit / expiring)
      if (canRay && (kind !== 0 || expired || bTravel[s] >= WORLD_TEST_DIST)) {
        const ox = bTest[i3], oy = bTest[i3 + 1], oz = bTest[i3 + 2];
        let dx = P1.x - ox, dy = P1.y - oy, dz = P1.z - oz;
        const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (len > 1e-6) {
          _o.set(ox, oy, oz); _d.set(dx / len, dy / len, dz / len);
          hit.ref = null;
          if (world.raycast(_o, _d, len, hit)) {
            let worldFirst = true;
            if (kind !== 0) {
              // compare with the entity hit point, measured from the test origin
              const sl = bSpeed[s] * dt || 1;
              const ex = P0.x + (P1.x - P0.x) * hitT / sl - ox, ey = P0.y + (P1.y - P0.y) * hitT / sl - oy, ez = P0.z + (P1.z - P0.z) * hitT / sl - oz;
              worldFirst = hit.dist * hit.dist < ex * ex + ey * ey + ez * ez;
            }
            if (worldFirst) kind = 3;
          }
        }
        bTest[i3] = P1.x; bTest[i3 + 1] = P1.y; bTest[i3 + 2] = P1.z;
        bTravel[s] = 0;
      }

      if (kind !== 0) {
        const spark = SPARKS[bSpark[s]];
        if (kind === 3) {
          if (bPlayer[s] === 1 && hit.ref != null && world.hitObstacle) world.hitObstacle(hit.ref, bDmg[s], hit.point);
          if (bPlayer[s] === 1 && c.gear) c.gear.onBoltWorld(hit.point, bDmg[s]);
          if (fx && fx.sparks) fx.sparks(hit.point, hit.normal, spark, 4);
        } else {
          // entry point on the segment
          const sl = Math.sqrt((P1.x - P0.x) ** 2 + (P1.y - P0.y) ** 2 + (P1.z - P0.z) ** 2) || 1;
          const f = hitT / sl;
          _hp.set(P0.x + (P1.x - P0.x) * f, P0.y + (P1.y - P0.y) * f, P0.z + (P1.z - P0.z) * f);
          if (kind === 1) {
            _n.subVectors(_hp, hitE.position);
            if (_n.lengthSq() < 1e-8) _n.set(-bVel[i3], -bVel[i3 + 1], -bVel[i3 + 2]);
            _n.normalize();
            const dmg = c.gear ? c.gear.onBoltHit(hitE, bDmg[s], _hp) : bDmg[s];   // crits, burn, freeze, chain, splash, lifesteal
            if (bPlayer[s] === 1 && c.stats) c.stats.hits = (c.stats.hits | 0) + 1;
            if (enemies.damage) enemies.damage(hitE, dmg, _hp, 'player');
            if (fx && fx.sparks) fx.sparks(_hp, _n, spark, 5);
            if (hitSfxCd <= 0 && c.audio) { c.audio.play('hit'); hitSfxCd = 0.06; }
            if (bPierce[s] > 0) {                                          // piercing bolt: keep flying through
              bPierce[s]--; bIgnore[s] = hitE;
              writeBolt(s); k++;
              continue;
            }
          } else if (kind === 2) {
            const ow = bOwner[s];
            if (ow && ow.position) _o.copy(ow.position);
            else _o.set(P1.x - bVel[i3] * 0.5, P1.y - bVel[i3 + 1] * 0.5, P1.z - bVel[i3 + 2] * 0.5);
            if (player.damage) player.damage(bDmg[s], _o, ow);
          } else if (kind === 7) {
            hitE.hit(bDmg[s], _hp);
            if (fx && fx.sparks) fx.sparks(_hp, null, spark, 5);
          } else if (kind === 6) {
            // a mission part that can be shot (Open Reach: the Small Favor's release coupling)
            hitE.hit(bDmg[s], _hp);
            if (c.stats) c.stats.hits = (c.stats.hits | 0) + 1;
            if (fx && fx.sparks) fx.sparks(_hp, null, spark, 6);
            if (hitSfxCd <= 0 && c.audio) { c.audio.play('hit', { pitch: 1.5 }); hitSfxCd = 0.06; }
          } else if (kind === 5) {
            // orb shot down: flag it (released on its own turn, so the active list is never edited mid-loop)
            bKill[hitM] = 1; boltPool.hide(hitM);
            _boom.set(bPos[hitM * 3], bPos[hitM * 3 + 1], bPos[hitM * 3 + 2]);
            if (fx && fx.sparks) fx.sparks(_boom, null, SPARKS[2], 10);
            if (hitSfxCd <= 0 && c.audio) { c.audio.play('hit'); hitSfxCd = 0.06; }
          } else if (kind === 4) {
            // shot down: a harmless pop where the missile was
            for (let j = 0; j < nM; j++) if (mActive[j] === hitM) {
              if (fx && fx.explosion) { _boom.set(mPos[hitM * 3], mPos[hitM * 3 + 1], mPos[hitM * 3 + 2]); fx.explosion(_boom, 0.6, EXPLO_ENEMY); }
              if (boomSfxCd <= 0 && c.audio) { c.audio.play('explosionS'); boomSfxCd = 0.05; }
              releaseMissile(j);
              break;
            }
          }
        }
        releaseBolt(k);
        continue;
      }
      if (expired) { releaseBolt(k); continue; }
      writeBolt(s);
      k++;
    }

    // ===== missiles =====
    incoming = 0;
    for (let k = 0; k < nM;) {
      const m = mActive[k], i3 = m * 3, isPlayer = mPlayer[m] === 1;
      mAge[m] += dt; mLife[m] -= dt;

      let tg = mTarget[m];
      if (tg && (tg.alive === false || !tg.position)) tg = mTarget[m] = null;
      if (!tg && mSeek[m]) {                       // the target died: look for another one
        mReacq[m] -= dt;
        if (mReacq[m] <= 0) {
          mReacq[m] = REACQUIRE_EVERY;
          if (isPlayer) {
            if (enemies && enemies.nearestInCone) {
              _o.set(mPos[i3], mPos[i3 + 1], mPos[i3 + 2]); _d.set(mDir[i3], mDir[i3 + 1], mDir[i3 + 2]);
              const e = enemies.nearestInCone(_o, _d, COS_REACQUIRE, 900);
              tg = e && e.alive !== false ? e : null;
            }
          } else if (pAlive) tg = player;
          mTarget[m] = tg;
        }
      }
      if (tg && !isPlayer && tg === player) {
        incoming++;
        // campaign countermeasures: one point-defense roll per missile once it closes within 90 m
        if (c.gear && !mRolled[m] && pAlive) {
          const dx = mPos[i3] - player.position.x, dy = mPos[i3 + 1] - player.position.y, dz = mPos[i3 + 2] - player.position.z;
          if (dx * dx + dy * dy + dz * dz < 8100) {
            mRolled[m] = 1;
            if (c.gear.interceptRoll()) {
              _boom.set(mPos[i3], mPos[i3 + 1], mPos[i3 + 2]);
              if (fx && fx.explosion) fx.explosion(_boom, 0.5, EXPLO_ENEMY);
              if (fx && fx.sparks) fx.sparks(_boom, null, SPARKS[0], 8);
              if (boomSfxCd <= 0 && c.audio) { c.audio.play('explosionS'); boomSfxCd = 0.05; }
              releaseMissile(k);
              continue;
            }
          }
        }
      }

      // steer toward the lead point, limited by the turn rate
      if (tg && mAge[m] > MISSILE_ARM) {
        _o.set(mPos[i3], mPos[i3 + 1], mPos[i3 + 2]);
        leadTarget(_o, tg.position, tg.velocity || ZERO_V, Math.max(60, mSpeed[m]), _aim);
        let tx = _aim.x - _o.x, ty = _aim.y - _o.y, tz = _aim.z - _o.z;
        const tl = Math.sqrt(tx * tx + ty * ty + tz * tz);
        if (tl > 1e-3) {
          tx /= tl; ty /= tl; tz /= tl;
          rotateToward(mDir[i3], mDir[i3 + 1], mDir[i3 + 2], tx, ty, tz, mTurn[m] * dt, _d);
          const l = Math.sqrt(_d.x * _d.x + _d.y * _d.y + _d.z * _d.z) || 1;
          mDir[i3] = _d.x / l; mDir[i3 + 1] = _d.y / l; mDir[i3 + 2] = _d.z / l;
        }
      }
      mSpeed[m] = Math.min(mMax[m], mSpeed[m] + mAccel[m] * dt);

      // move
      const sp = mSpeed[m] * dt;
      mPrev[i3] = mPos[i3]; mPrev[i3 + 1] = mPos[i3 + 1]; mPrev[i3 + 2] = mPos[i3 + 2];
      mPos[i3] += mDir[i3] * sp; mPos[i3 + 1] += mDir[i3 + 1] * sp; mPos[i3 + 2] += mDir[i3 + 2] * sp;
      P0.x = mPrev[i3]; P0.y = mPrev[i3 + 1]; P0.z = mPrev[i3 + 2];
      P1.x = mPos[i3]; P1.y = mPos[i3 + 1]; P1.z = mPos[i3 + 2];

      // proximity fuse vs entities
      let boom = false, direct = null, bt = Infinity, wref = null;
      if (isPlayer) {
        if (elist) {
          for (let j = 0; j < elist.length; j++) {
            const e = elist[j];
            if (!e || e.alive === false || !e.position) continue;
            const r = (e.radius || 2) + MISSILE_HIT_R;
            if (segPointDist2(P0, P1, e.position) <= r * r) {
              const t = segEntry(P0, P1, e.position, r);
              if (t < bt) { bt = t; direct = e; boom = true; }
            }
          }
        }
      } else if (pAlive) {
        const r = (player.radius || 2.6) + 1.2;
        if (segPointDist2(P0, P1, player.position) <= r * r) { bt = segEntry(P0, P1, player.position, r); direct = player; boom = true; }
      }
      let bx = 0, by = 0, bz = 0;
      if (boom) {
        const f = sp > 1e-9 ? bt / sp : 0;
        bx = P0.x + (P1.x - P0.x) * f; by = P0.y + (P1.y - P0.y) * f; bz = P0.z + (P1.z - P0.z) * f;
      }
      // world
      if (canRay && sp > 1e-6) {
        _o.set(P0.x, P0.y, P0.z); _d.set(mDir[i3], mDir[i3 + 1], mDir[i3 + 2]);
        hit.ref = null;
        if (world.raycast(_o, _d, sp + 0.6, hit) && (!boom || hit.dist < bt)) {
          boom = true; direct = null; wref = hit.ref;
          bx = hit.point.x; by = hit.point.y; bz = hit.point.z;
        }
      }
      if (!boom && mLife[m] <= 0) { boom = true; bx = P1.x; by = P1.y; bz = P1.z; }     // air burst
      if (boom) { explode(m, bx, by, bz, direct, wref, c); releaseMissile(k); continue; }

      // smoke trail (throttled, skipped far from the camera)
      mSmoke[m] -= dt;
      if (mSmoke[m] <= 0) {
        mSmoke[m] = SMOKE_EVERY;
        if (fx && fx.smoke) {
          let near = true;
          if (cam) { const ex = cam.x - P1.x, ey = cam.y - P1.y, ez = cam.z - P1.z; near = ex * ex + ey * ey + ez * ez < SMOKE_RANGE2; }
          if (near) { _p.set(P1.x - mDir[i3] * 1.3, P1.y - mDir[i3 + 1] * 1.3, P1.z - mDir[i3 + 2] * 1.3); fx.smoke(_p, 0.55); }
        }
      }
      writeMissile(m);
      k++;
    }

    trimCounts();
    boltPool.commit(); bodyPool.commit(); tailPool.commit();
  }
  // draw only up to the highest live slot (pools hand out the lowest free slots first, so live slots stay compact)
  function trimCounts() {
    let mb = -1, mm = -1, mt = -1;
    for (let k = 0; k < nB; k++) if (bActive[k] > mb) mb = bActive[k];
    for (let k = 0; k < nM; k++) { const m = mActive[k]; if (m > mm) mm = m; if (mTail[m] > mt) mt = mTail[m]; }
    boltPool.mesh.count = mb + 1; bodyPool.mesh.count = mm + 1; tailPool.mesh.count = mt + 1;
  }

  function clear() {
    for (let k = 0; k < nB; k++) { const s = bActive[k]; bOwner[s] = null; bTarget[s] = null; }
    for (let k = 0; k < nM; k++) { const m = mActive[k]; mOwner[m] = null; mTarget[m] = null; }
    nB = 0; nM = 0; nOrb = 0; incoming = 0;
    bKill.fill(0); bHoming.fill(0);
    boltPool.clear(); bodyPool.clear(); tailPool.clear();
    trimCounts();
    boltPool.commit(); bodyPool.commit(); tailPool.commit();
  }
  trimCounts();

  return {
    fireBolt, fireMissile, update, clear,
    get count() { return nB + nM; },
    get boltCount() { return nB; },
    get missileCount() { return nM; },
    get incoming() { return incoming; },          // enemy missiles currently homing on the player (HUD warning)
    meshes: [boltPool.mesh, bodyPool.mesh, tailPool.mesh],
    dispose() { boltPool.dispose(); bodyPool.dispose(); tailPool.dispose(); }
  };
}

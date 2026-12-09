// Frontier campaign: the pilot on foot (first person). Used inside derelict interiors (world/interior.js) and on planet surfaces.
//   createAstronaut(ctx) -> { position, yaw, pitch, suit, o2, active, enter(env, pos, yaw), leave(), update(dt, input), placeCamera(cam), focus }
// env: { kind: 'interior' | 'surface', gravity, floorAt(x, z) -> y, collide(pos, r) (push out of walls/props), interactables: [] , o2Drain }
// input: steerX/steerY move (strafe / forward), lookX/lookY look (pixels dragged this step), jump (edge).
// interactables: { position: Vector3, radius, label, use(), done } — the one in front within reach becomes `focus` (USE button).
import * as THREE from 'three/webgpu';
import { clamp, damp } from '../core/util.js';

const EYE = 1.62, RADIUS = 0.38, WALK = 4.2, JUMP = 4.6, LOOK = 0.0052, REACH = 2.6;
export const O2_MAX = 150;

export function createAstronaut(ctx) {
  const position = new THREE.Vector3(), vel = new THREE.Vector3();
  const _f = new THREE.Vector3(), _r = new THREE.Vector3(), _d = new THREE.Vector3(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
  let env = null, onGround = false, bob = 0, hurtT = 0;
  // helmet flashlight (only on while walking)
  const lamp = new THREE.SpotLight(0xe8f4ff, 0, 34, 0.62, 0.55, 1.4);
  lamp.position.set(0.2, -0.1, 0);
  const lampTarget = new THREE.Object3D(); lampTarget.position.set(0, -0.2, -5);
  lamp.target = lampTarget;
  const A = {
    position, active: false, yaw: 0, pitch: 0, suit: 100, o2: O2_MAX, focus: null, speed: 0, env: null,
    enter, leave, update, placeCamera, hurt
  };

  function enter(e, pos, yaw) {
    env = e; A.env = e; A.active = true;
    position.copy(pos); vel.set(0, 0, 0);
    A.yaw = yaw || 0; A.pitch = 0; A.focus = null; A.suit = Math.max(A.suit, 40);
    onGround = false;
    const cam = ctx.camera;
    if (cam && !lamp.parent) { cam.add(lamp); cam.add(lampTarget); }
    lamp.intensity = e.fixed ? 0 : e.kind === 'interior' ? 70 : 12;          // pressurised, lit rooms (berth, cabin): helmet lamp off
  }
  function leave() {
    A.active = false; env = null; A.env = null; A.focus = null;
    lamp.intensity = 0;
    if (lamp.parent) { lamp.parent.remove(lamp); lampTarget.parent && lampTarget.parent.remove(lampTarget); }
  }
  function hurt(n) {
    A.suit = Math.max(0, A.suit - n); hurtT = 0.5;
    if (ctx.events) ctx.events.emit('playerHit', { amount: n, dir: null, shieldOnly: false });
  }

  function update(dt, inp) {
    if (!A.active || !env) return;
    // look
    A.yaw -= (inp.lookX || 0) * LOOK;
    A.pitch = clamp(A.pitch - (inp.lookY || 0) * LOOK, -1.35, 1.35);
    // move (relative to where you look, flattened)
    const fx = -Math.sin(A.yaw), fz = -Math.cos(A.yaw), rx = Math.cos(A.yaw), rz = -Math.sin(A.yaw);
    const mx = (inp.steerY || 0) * fx + (inp.steerX || 0) * rx, mz = (inp.steerY || 0) * fz + (inp.steerX || 0) * rz;
    const ml = Math.min(1, Math.hypot(mx, mz));
    const sp = WALK * (env.speedK || 1);
    const tx = ml > 0.01 ? mx / Math.hypot(mx, mz) * ml * sp : 0, tz = ml > 0.01 ? mz / Math.hypot(mx, mz) * ml * sp : 0;
    const grip = onGround ? 12 : 2.5;
    vel.x = damp(vel.x, tx, grip, dt); vel.z = damp(vel.z, tz, grip, dt);
    // gravity + jump
    const g = env.gravity || 9.8;
    if (onGround && inp.jump) { vel.y = JUMP * Math.sqrt(9.8 / Math.max(2, g)) * (env.jumpK || 1); onGround = false; if (ctx.audio) ctx.audio.play('jump', { pitch: 1.4, volume: 0.5 }); }
    vel.y -= g * dt;
    position.addScaledVector(vel, dt);
    // walls / props
    if (env.collide) env.collide(position, RADIUS);
    // floor
    const fy = env.floorAt(position.x, position.z);
    if (position.y <= fy) { position.y = fy; if (vel.y < 0) vel.y = 0; onGround = true; }
    else if (position.y > fy + 0.08) onGround = false;
    if (env.ceilingAt) { const cy = env.ceilingAt(position.x, position.z) - EYE - 0.1; if (position.y > cy) { position.y = cy; if (vel.y > 0) vel.y = 0; } }
    A.speed = Math.hypot(vel.x, vel.z);
    bob += dt * (onGround ? A.speed * 2.1 : 0);
    // suit: oxygen drains away from the ship, hazards burn
    A.o2 = Math.max(0, A.o2 - dt * (env.o2Drain == null ? 1 : env.o2Drain));
    if (A.o2 <= 0) { hurtT -= dt; if (hurtT <= 0) hurt(6); }
    if (env.hazardAt) { const hz = env.hazardAt(position); if (hz > 0) { hurtT -= dt; if (hurtT <= 0) hurt(hz * 0.5); } }
    // what is in front of me?
    _f.set(fx * Math.cos(A.pitch), Math.sin(A.pitch), fz * Math.cos(A.pitch));
    let best = null, bestS = -1;
    const list = env.interactables || [];
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (it.done) continue;
      _d.set(it.position.x - position.x, it.position.y - (position.y + EYE * 0.6), it.position.z - position.z);
      const dist = _d.length(), r = REACH + (it.radius || 0.6);
      if (dist > r) continue;
      const facing = dist > 0.01 ? _d.dot(_f) / dist : 1;
      if (facing < 0.25 && dist > 1.3 + (it.radius || 0)) continue;
      const s = facing * 2 - dist / r;
      if (s > bestS) { bestS = s; best = it; }
    }
    A.focus = best;
  }

  function placeCamera(cam) {
    const b = Math.sin(bob) * 0.045 * clamp(A.speed / WALK, 0, 1);
    cam.position.set(position.x, position.y + EYE + b, position.z);
    _e.set(A.pitch, A.yaw, Math.sin(bob * 0.5) * 0.006, 'YXZ');
    cam.quaternion.setFromEuler(_e);
    cam.up.set(0, 1, 0);
  }

  return A;
}

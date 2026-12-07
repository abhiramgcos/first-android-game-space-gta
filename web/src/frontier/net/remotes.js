// Remote pilots for Arena mode. Implements the Enemies API the weapons/player modules expect
// (list, damage, nearestInCone, update, clear, spawn), so player bolts and missiles hit other pilots
// unchanged; hits become claims sent to the server, which owns everyone's health.
import * as THREE from 'three/webgpu';
import { createPlayer } from '../entities/player.js';

const DELAY_MS = 110;            // render remote ships this far in the past for smooth interpolation
const MAX_EXTRAP_S = 0.25;

export function createRemotes(ctx) {
  const list = [];
  const byId = new Map();
  const pendingHits = new Map();   // targetId -> damage this network tick
  const markerGeo = new THREE.OctahedronGeometry(0.6, 0);
  const markerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.35, 0.45) });
  const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _d = new THREE.Vector3();

  function add(id, name) {
    let r = byId.get(id);
    if (r) { r.name = name || r.name; return r; }
    const puppet = createPlayer(ctx);          // same ship model as yours; never updated, we pose it directly
    const obj = puppet.object;
    const marker = new THREE.Mesh(markerGeo, markerMat);
    marker.position.set(0, 2.3, 0.6);
    obj.add(marker);
    obj.visible = false;
    r = { id, name: name || 'PILOT', isRemote: true, type: 'pilot', radius: 2.8, alive: false, hp: 200, maxHp: 200,
      isObjective: false, static: false, position: new THREE.Vector3(), velocity: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(), object: obj, marker, buf: [], kills: 0, deaths: 0, boost: false, flags: 0 };
    byId.set(id, r); list.push(r);
    return r;
  }
  function remove(id) {
    const r = byId.get(id); if (!r) return;
    byId.delete(id);
    const i = list.indexOf(r); if (i >= 0) list.splice(i, 1);
    if (r.object.parent) r.object.parent.remove(r.object);
  }
  function removeAll() { for (const r of list.slice()) remove(r.id); }

  // snapshot entry: [id,x,y,z,qx,qy,qz,qw,vx,vy,vz,f,hp,sh,alive]
  function ingest(e, now) {
    const r = byId.get(e[0]); if (!r) return;
    r.hp = e[12] + e[13];
    const alive = e[14] === 1;
    if (!alive) { r.alive = false; r.flags = 0; r.object.visible = false; r.buf.length = 0; return; }
    if (!r.alive) { r.buf.length = 0; r.position.set(e[1], e[2], e[3]); r.quaternion.set(e[4], e[5], e[6], e[7]); }
    r.alive = true; r.object.visible = true;
    const s = r.buf.length >= 10 ? r.buf.shift() : {};
    s.t = now; s.x = e[1]; s.y = e[2]; s.z = e[3]; s.qx = e[4]; s.qy = e[5]; s.qz = e[6]; s.qw = e[7];
    s.vx = e[8]; s.vy = e[9]; s.vz = e[10]; s.f = e[11];
    r.buf.push(s);
  }
  function teleport(id, x, y, z, qx, qy, qz, qw) {
    const r = byId.get(id); if (!r) return;
    r.buf.length = 0; r.position.set(x, y, z); r.quaternion.set(qx, qy, qz, qw);
  }

  function update(dt, c) {
    const now = performance.now(), rt = now - DELAY_MS;
    for (let k = 0; k < list.length; k++) {
      const r = list[k];
      if (!r.alive || r.buf.length === 0) continue;
      const b = r.buf;
      let i = b.length - 1;
      while (i > 0 && b[i].t > rt) i--;
      const s0 = b[i], s1 = b[i + 1];
      if (s1 && s0.t <= rt) {
        const a = Math.min(1, (rt - s0.t) / Math.max(1, s1.t - s0.t));
        r.position.set(s0.x + (s1.x - s0.x) * a, s0.y + (s1.y - s0.y) * a, s0.z + (s1.z - s0.z) * a);
        _qa.set(s0.qx, s0.qy, s0.qz, s0.qw); _qb.set(s1.qx, s1.qy, s1.qz, s1.qw);
        r.quaternion.slerpQuaternions(_qa, _qb, a);
        r.velocity.set(s1.vx, s1.vy, s1.vz);
        r.boost = (s1.f & 1) === 1; r.flags = s1.f;
      } else {
        const ex = Math.max(0, Math.min(MAX_EXTRAP_S, (rt - s0.t) / 1000));
        r.position.set(s0.x + s0.vx * ex, s0.y + s0.vy * ex, s0.z + s0.vz * ex);
        r.quaternion.set(s0.qx, s0.qy, s0.qz, s0.qw);
        r.velocity.set(s0.vx, s0.vy, s0.vz);
        r.boost = (s0.f & 1) === 1; r.flags = s0.f;
      }
      r.object.position.copy(r.position);
      r.object.quaternion.copy(r.quaternion);
      r.marker.rotation.y += dt * 3;
      const fx = (c || ctx).fx;
      if (fx && fx.engineGlow) fx.engineGlow(r.object, r.boost ? 1.6 : 0.8);
    }
  }

  // ---- Enemies API used by weapons.js / player.js ----
  function damage(e, amount, point, source) {
    if (!e || !e.isRemote || !e.alive || source !== 'player' || !(amount > 0)) return;
    pendingHits.set(e.id, (pendingHits.get(e.id) || 0) + amount);
  }
  function nearestInCone(origin, dir, cosAngle, maxDist) {
    let best = null, bd = maxDist;
    for (let i = 0; i < list.length; i++) {
      const r = list[i]; if (!r.alive) continue;
      _d.subVectors(r.position, origin);
      const d = _d.length(); if (d > bd || d < 1e-3) continue;
      if (_d.dot(dir) / d < cosAngle) continue;
      best = r; bd = d;
    }
    return best;
  }
  function drainHits(out) {
    out.length = 0;
    for (const [id, dmg] of pendingHits) out.push([id, Math.round(dmg * 10) / 10]);
    pendingHits.clear();
    return out;
  }

  return { list, byId, add, remove, removeAll, ingest, teleport, update, damage, nearestInCone, drainHits,
    clear() {}, spawn() { return null; }, count() { return list.length; } };
}

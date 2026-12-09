// Open Reach enemy behaviour overlays (docs/OPEN_REACH.md §6). Enemies spawned with opts.role get a readable "tell":
//   interceptor — paired engine flash for 0.7 s, then a straight dash (fighter model)
//   jammer      — unfolds a dish and paints a magenta line at what it is jamming; while it paints you, missile lock is blocked
//   tender      — a carrier whose projector cycles: shielded (ring lit, service bay shut) 6 s, exposed 4 s
// Called every step from game/openreach.js. No per-frame allocations.
import * as THREE from 'three/webgpu';
import { buildActor } from '../entities/oractors.js';

export function createBehaviors(ctx) {
  const dishes = new Map();      // enemy -> { dish, line }
  const rings = new Map();       // tender -> ring mesh
  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), FLASH = new THREE.Color(3, 1.6, 0.4);
  const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(2.6, 0.5, 2.2) });
  const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.6, 2.6), transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const B = { jammedPlayer: false };

  function dishFor(e) {
    let d = dishes.get(e);
    if (!d) {
      const dish = buildActor('dish'); ctx.scene.add(dish);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const line = new THREE.Line(g, lineMat); line.frustumCulled = false; ctx.scene.add(line);
      d = { dish, line, unfold: 0 };
      dishes.set(e, d);
    }
    return d;
  }
  function drop(map, e, d) { ctx.scene.remove(d.dish || d); if (d.line) { ctx.scene.remove(d.line); d.line.geometry.dispose(); } map.delete(e); }

  B.update = function (dt, jamTarget) {
    const list = ctx.enemies ? ctx.enemies.list : null;
    const p = ctx.player, fx = ctx.fx;
    B.jammedPlayer = false;
    // stale overlays
    for (const [e, d] of dishes) if (!e.alive) drop(dishes, e, d);
    for (const [e, r] of rings) if (!e.alive) { ctx.scene.remove(r); rings.delete(e); }
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (!e.alive || !e.role) continue;
      if (e.role === 'interceptor') {
        if (e.orT == null) e.orT = 3 + Math.random() * 3;
        e.orT -= dt;
        const d = p ? e.position.distanceTo(p.position) : 1e9;
        if (e.orT <= 0.7 && e.orT > 0) {                    // the tell: paired engine flash
          e.flash = 1;
          if (fx && fx.sparks && (Math.floor(e.orT * 20) % 3 === 0)) {
            _w.crossVectors(e.fwd, UP); if (_w.lengthSq() < 1e-4) _w.set(1, 0, 0); _w.normalize();
            for (const s of [-1, 1]) { _v.copy(e.position).addScaledVector(e.fwd, -2.6).addScaledVector(_w, s * 1.6); fx.sparks(_v, null, FLASH, 3); }
          }
        } else if (e.orT <= 0) {                            // the dash
          e.dashT = 0.55; e.dashV = 240;
          e.orT = d < 900 ? 4.5 + Math.random() * 3 : 8;
        }
      } else if (e.role === 'jammer') {
        const d = dishFor(e);
        d.unfold = Math.min(1, d.unfold + dt * 0.8);
        d.dish.position.copy(e.position); d.dish.position.y += 6;
        const tgt = jamTarget || (p && p.position);
        if (tgt) {
          d.dish.lookAt(tgt); d.dish.scale.setScalar(0.3 + 0.7 * d.unfold);
          const a = d.line.geometry.attributes.position.array;
          a[0] = d.dish.position.x; a[1] = d.dish.position.y; a[2] = d.dish.position.z; a[3] = tgt.x; a[4] = tgt.y; a[5] = tgt.z;
          d.line.geometry.attributes.position.needsUpdate = true;
          d.line.visible = d.unfold > 0.9 && e.position.distanceTo(tgt) < 1100;
          if (d.line.visible && !jamTarget && p) B.jammedPlayer = true;
        }
      } else if (e.role === 'tender') {
        let r = rings.get(e);
        if (!r) { r = new THREE.Mesh(new THREE.TorusGeometry(e.radius * 1.4, 1.6, 6, 40), ringMat); ctx.scene.add(r); rings.set(e, r); e.cyc = 0; e.hpLock = e.hp; }
        e.cyc += dt;
        const shielded = (e.cyc % 10) < 6;
        e.shielded = shielded;
        r.visible = shielded; r.position.copy(e.position); r.rotation.x = Math.PI / 2; r.rotation.z += dt;
        if (shielded) e.hp = Math.max(e.hp, e.hpLock);            // the projector soaks every hit
        else e.hpLock = e.hp;
      }
    }
    // jammed: no missile lock
    if (B.jammedPlayer && p) { p.lockTarget = null; p.lockProgress = 0; p.locked = false; }
  };
  B.clear = function () {
    for (const [e, d] of dishes) drop(dishes, e, d);
    for (const [e, r] of rings) { ctx.scene.remove(r); rings.delete(e); }
  };
  return B;
}

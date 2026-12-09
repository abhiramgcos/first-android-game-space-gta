// Frontier campaign gear at runtime: turns the fitted items' mods (game/inventory.js gearMods) into ship stats and abilities.
//   createGear(ctx) -> ctx.gear = { mods, set(mods), update(dt), reset(), onBoltHit(), onBoltWorld(), onMissileExplode(),
//                                   onPlayerDamage(), tryPhoenix(), interceptRoll(), ramDamage(), pwdurK, clear() }
// Only the campaign creates it; every hook in player / weapons / enemies / powers checks for ctx.gear first,
// so Endless runs and the Arena are unchanged.
// Status effects live on the enemy objects: burnT / burnDps (damage over time), slowT / slowK (movement), netT (stun).
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { leadTarget, clamp } from '../core/util.js';

const ARCS = 8, DRONE_CAP = 4;
const BURN_TIME = 3, SLOW_TIME = 2.5, TICK = 0.25;
const CHAIN_R = 150, AURA_R = 45, BOOST_AURA_R = 32;
const GOLD = new THREE.Color(3.4, 2.6, 0.6), FIRE = new THREE.Color(3.6, 1.2, 0.25), ICE = new THREE.Color(1.0, 2.4, 3.6);
const ARC_COL = new THREE.Color(1.4, 2.2, 4.0), GREEN = new THREE.Color(0.6, 3.2, 1.0), CYAN = new THREE.Color(0.4, 2.4, 3.4);
const DRONE_COL = { gun: new THREE.Color(0.5, 2.6, 3.4), laser: new THREE.Color(3.2, 0.7, 2.6), missile: new THREE.Color(3.2, 1.6, 0.4),
  repair: new THREE.Color(0.6, 3.2, 1.0), shield: new THREE.Color(0.6, 1.4, 3.6) };
const BOLT_COLORS = { plasma: new THREE.Color(1.1, 1.7, 4.4), rail: new THREE.Color(2.6, 3.2, 3.6), ion: new THREE.Color(1.2, 2.2, 4.2),
  fire: new THREE.Color(4.2, 1.6, 0.35), dragon: new THREE.Color(4.4, 2.2, 0.3) };

function prep(geo, r, g, b) {
  const out = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(out.attributes)) if (k !== 'position' && k !== 'normal') out.deleteAttribute(k);
  const n = out.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}

export function boltColorFor(name) { return BOLT_COLORS[name] || null; }

export function createGear(ctx) {
  const mods = {};
  const K = {};                     // normalised numbers read by the hooks
  const scene = ctx.scene;

  // ---------- visuals: lightning arcs (stretched additive cylinders) ----------
  const arcGeo = new THREE.CylinderGeometry(0.12, 0.12, 1, 5, 1, true);
  arcGeo.rotateX(Math.PI / 2); arcGeo.translate(0, 0, 0.5);
  const arcMat = new THREE.MeshBasicMaterial({ color: ARC_COL, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const arcs = [];
  for (let i = 0; i < ARCS; i++) { const m = new THREE.Mesh(arcGeo, arcMat); m.visible = false; m.frustumCulled = false; scene.add(m); arcs.push({ m, life: 0 }); }
  let arcRR = 0;
  const Z = new THREE.Vector3(0, 0, 1);
  function arc(a, b) {
    const o = arcs[arcRR]; arcRR = (arcRR + 1) % ARCS;
    _d.subVectors(b, a); const len = _d.length(); if (len < 0.5) return;
    o.m.position.copy(a); o.m.quaternion.setFromUnitVectors(Z, _d.multiplyScalar(1 / len));
    o.m.scale.set(1 + Math.random(), 1 + Math.random(), len); o.m.visible = true; o.life = 0.13;
  }

  // ---------- companion drones ----------
  const dGeo = mergeGeometries([
    prep(new THREE.OctahedronGeometry(0.55, 0), 1.4, 1.4, 1.4),
    prep((() => { const t = new THREE.TorusGeometry(0.95, 0.08, 4, 14); t.rotateX(Math.PI / 2); return t; })(), 0.8, 0.8, 0.8),
    prep(new THREE.BoxGeometry(2.2, 0.08, 0.3), 0.35, 0.38, 0.45)
  ]);
  const dronePool = new InstancedPool(dGeo, new THREE.MeshBasicMaterial({ vertexColors: true }), DRONE_CAP, { colors: true, parent: scene, name: 'gear-drones' });
  dronePool.mesh.count = 0;
  const drones = [];
  for (let i = 0; i < DRONE_CAP; i++) drones.push({ slot: -1, pos: new THREE.Vector3(), cd: Math.random(), on: false });
  const droneSpec = { speed: 560, damage: 4, life: 1.3, color: CYAN, size: 0.8, homing: 0.25, target: null };
  const droneMissile = { speed: 140, maxSpeed: 320, accel: 260, turnRate: 3.2, damage: 18, splash: 10, life: 4, color: null };

  // ---------- scratch ----------
  const _d = new THREE.Vector3(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _f = new THREE.Vector3(), _r = new THREE.Vector3(), _u = new THREE.Vector3();
  const _q = new THREE.Quaternion();
  const near = [];
  const bomblets = [];              // pending cluster blasts { pos, t, dmg, r }
  for (let i = 0; i < 24; i++) bomblets.push({ pos: new THREE.Vector3(), t: 0, dmg: 0, r: 0, on: false });
  let tickT = 0, regenAcc = 0, misAcc = 0, phoenixUsed = false, t = 0;
  const rnd = () => Math.random();

  const G = {
    mods, K, enabled: true, pwdurK: 1, boltColor: null,
    set, update, reset, clear,
    onBoltHit, onBoltWorld, onMissileExplode, onPlayerDamage, tryPhoenix, interceptRoll, ramDamage,
    incomingKind: null
  };

  function set(m) {
    for (const k in mods) delete mods[k];
    if (m) for (const k in m) mods[k] = m[k];
    const n = k => +mods[k] || 0;
    K.crit = clamp(n('crit'), 0, 0.75); K.critx = 2 + n('critx');
    K.burn = n('burn'); K.slow = clamp(n('slow'), 0, 0.7);
    K.chain = Math.round(n('chain')); K.chainPct = n('chainPct') || 0.5;
    K.pierce = Math.round(n('pierce')); K.splash = n('splash'); K.splashPct = n('splashPct') || 0.5;
    K.leech = n('leech'); K.execute = n('execute'); K.bossDmg = n('bossDmg'); K.firstStrike = n('firstStrike');
    K.cluster = Math.round(n('cluster')); K.misstun = n('misstun'); K.misburn = n('misburn'); K.misregen = n('misregen');
    K.dodge = clamp(n('dodge'), 0, 0.5); K.intercept = clamp(n('intercept'), 0, 0.85); K.thorns = n('thorns');
    K.mres = clamp(n('mres'), 0, 0.7); K.boostArmor = clamp(n('boostArmor'), 0, 0.8);
    K.ram = n('ram'); K.boostAura = n('boostAura'); K.aura = n('aura');
    K.killHeal = n('killHeal'); K.killShield = n('killShield'); K.phoenix = clamp(n('phoenix'), 0, 1);
    K.regen = n('regen'); K.luck = n('luck'); K.salvage = n('salvage'); K.credits = n('credits'); K.mats = n('mats'); K.radar = n('radar');
    K.drones = Math.min(DRONE_CAP, Math.round(n('drones'))); K.droneDmg = n('droneDmg') || 4; K.droneType = mods.droneType || 'gun';
    G.pwdurK = 1 + n('pwdur');
    G.boltColor = boltColorFor(mods.color);
    if (ctx.player && ctx.player.setGear) ctx.player.setGear(mods);
    layoutDrones();
  }
  function layoutDrones() {
    for (let i = 0; i < DRONE_CAP; i++) {
      const d = drones[i];
      const want = i < K.drones;
      if (want && d.slot < 0) { d.slot = dronePool.alloc(); d.pos.copy(ctx.player ? ctx.player.position : _v.set(0, 0, 0)); }
      if (!want && d.slot >= 0) { dronePool.free(d.slot); d.slot = -1; }
      d.on = want;
      if (d.slot >= 0) dronePool.setColor(d.slot, DRONE_COL[K.droneType] || CYAN);
    }
    dronePool.mesh.count = K.drones > 0 ? DRONE_CAP : 0;
    dronePool.commit();
  }

  // ---------- helpers ----------
  const E = () => ctx.enemies;
  const big = e => e.type === 'carrier' || e.type === 'gunship' || e.type === 'goldDrake' || e.type === 'leviathan' || e.tag === 'boss';
  function hurt(e, dmg, point, src) { const en = E(); if (en && en.damage && e && e.alive !== false) en.damage(e, dmg, point || e.position, src || 'player'); }
  function heal(hp) { const p = ctx.player; if (p && p.alive !== false && hp > 0) p.hull = Math.min(p.maxHull, p.hull + hp); }
  function nearby(pos, r, exclude, out) {
    out.length = 0;
    const list = E() ? E().list : null;
    if (!list) return out;
    const r2 = r * r;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (!e || e.alive === false || e === exclude) continue;
      if (e.position.distanceToSquared(pos) < r2) out.push(e);
    }
    return out;
  }

  // ---------- player bolt hits an enemy: returns the damage to apply (crits, execute, boss, first strike) ----------
  function onBoltHit(e, dmg, point) {
    if (!e || e.alive === false) return dmg;
    let k = 1, crit = false;
    if (K.crit > 0 && rnd() < K.crit) { k *= K.critx; crit = true; }
    if (K.execute > 0 && e.maxHp > 0 && e.hp < e.maxHp * 0.3) k *= 1 + K.execute;
    if (K.bossDmg > 0 && big(e)) k *= 1 + K.bossDmg;
    if (K.firstStrike > 0 && e.hp >= e.maxHp) k *= 1 + K.firstStrike;
    const d = dmg * k;
    const fx = ctx.fx;
    if (crit && fx && fx.sparks) fx.sparks(point, null, GOLD, 9);
    if (K.burn > 0) { e.burnT = BURN_TIME; e.burnDps = Math.max(e.burnDps || 0, d * K.burn); }
    if (K.slow > 0) { e.slowT = SLOW_TIME; e.slowK = Math.max(e.slowK || 0, K.slow); if (fx && fx.sparks && rnd() < 0.3) fx.sparks(point, null, ICE, 4); }
    if (K.leech > 0) heal(d * K.leech);
    if (K.chain > 0) {
      nearby(e.position, CHAIN_R, e, near);
      near.sort((a, b) => a.position.distanceToSquared(e.position) - b.position.distanceToSquared(e.position));
      let from = e.position;
      for (let i = 0; i < near.length && i < K.chain; i++) {
        const o = near[i];
        arc(from, o.position);
        hurt(o, d * K.chainPct, o.position);
        from = o.position;
      }
    }
    if (K.splash > 0) splash(point, d * K.splashPct, K.splash, e);
    return d;
  }
  // player bolt hits rock / ground: explosive bolts still go off
  function onBoltWorld(point, dmg) { if (K.splash > 0) splash(point, dmg * K.splashPct, K.splash, null); }
  function splash(point, dmg, r, exclude) {
    const fx = ctx.fx;
    if (fx && fx.explosion) fx.explosion(point, Math.min(1.2, r / 9), FIRE);
    nearby(point, r + 4, exclude, near);
    for (let i = 0; i < near.length; i++) hurt(near[i], dmg, point);
  }

  // ---------- player missile explodes ----------
  function onMissileExplode(point, dmg, r) {
    if (K.misstun > 0 || K.misburn > 0) {
      nearby(point, r + 4, null, near);
      for (let i = 0; i < near.length; i++) {
        const e = near[i];
        if (K.misstun > 0) e.netT = Math.max(e.netT || 0, e.type === 'carrier' || e.type === 'goldDrake' ? K.misstun * 0.35 : K.misstun);
        if (K.misburn > 0) { e.burnT = BURN_TIME; e.burnDps = Math.max(e.burnDps || 0, dmg * K.misburn * 0.5); }
      }
    }
    for (let i = 0; i < K.cluster; i++) {
      const b = bomblets.find(x => !x.on);
      if (!b) break;
      const a = rnd() * Math.PI * 2, s = (rnd() - 0.5) * 2, rr = r * (0.6 + rnd() * 0.9);
      b.pos.set(point.x + Math.cos(a) * rr, point.y + s * rr * 0.5, point.z + Math.sin(a) * rr);
      b.t = 0.12 + i * 0.07 + rnd() * 0.08; b.dmg = dmg * 0.3; b.r = r * 0.6; b.on = true;
    }
  }

  // ---------- incoming damage: returns what is left ----------
  function onPlayerDamage(amount, source, fromPoint) {
    const p = ctx.player;
    if (!(amount > 0) || source === 'hazard' || source === 'collision') return amount;
    if (K.dodge > 0 && rnd() < K.dodge) {
      if (ctx.fx && ctx.fx.sparks && p) ctx.fx.sparks(p.position, null, CYAN, 6);
      return 0;
    }
    if (K.mres > 0 && G.incomingKind === 'missile') amount *= 1 - K.mres;
    if (K.boostArmor > 0 && p && p.boosting) amount *= 1 - K.boostArmor;
    if (K.thorns > 0 && source && source.alive !== false && source.position && source.hp !== undefined) hurt(source, amount * K.thorns, source.position);
    return amount;
  }
  function tryPhoenix() {
    if (!(K.phoenix > 0) || phoenixUsed) return false;
    phoenixUsed = true;
    const p = ctx.player, fx = ctx.fx;
    if (fx && p) { if (fx.shockwave) { fx.shockwave(p.position, 3, GOLD); fx.shockwave(p.position, 1.6, FIRE); } if (fx.explosion) fx.explosion(p.position, 1.4, GOLD); }
    if (ctx.audio && ctx.audio.play) ctx.audio.play('upgrade');
    if (ctx.events) ctx.events.emit('notice', { text: 'PHOENIX: back from the dead', color: '#ffc53d' });
    return K.phoenix;
  }
  function interceptRoll() { return K.intercept > 0 && rnd() < K.intercept; }
  function ramDamage() { return K.ram; }

  // ---------- per step ----------
  function update(dt) {
    t += dt;
    const p = ctx.player, en = E();
    const alive = !!(p && p.alive !== false);
    // status effects on enemies (damage over time, slow decay)
    tickT -= dt;
    const tick = tickT <= 0;
    if (tick) tickT += TICK;
    if (en && en.list) {
      const list = en.list;
      for (let i = list.length - 1; i >= 0; i--) {
        const e = list[i];
        if (!e || e.alive === false) continue;
        if (e.slowT > 0) { e.slowT -= dt; if (e.slowT <= 0) { e.slowT = 0; e.slowK = 0; } }
        if (e.burnT > 0) {
          e.burnT -= dt;
          if (tick) {
            hurt(e, e.burnDps * TICK, e.position, 'dot');
            if (ctx.fx && ctx.fx.sparks && e.distP < 700) ctx.fx.sparks(e.position, null, FIRE, 3);
          }
          if (e.burnT <= 0) { e.burnT = 0; e.burnDps = 0; }
        }
      }
      // auras
      if (tick && alive) {
        const boostAura = p.boosting ? K.boostAura : 0;
        if (K.aura > 0 || boostAura > 0) {
          const R = Math.max(K.aura > 0 ? AURA_R : 0, boostAura > 0 ? BOOST_AURA_R : 0);
          nearby(p.position, R, null, near);
          for (let i = 0; i < near.length; i++) {
            const e = near[i], d = e.position.distanceTo(p.position);
            let dps = 0;
            if (K.aura > 0 && d < AURA_R + e.radius) dps += K.aura;
            if (boostAura > 0 && d < BOOST_AURA_R + e.radius) dps += boostAura;
            if (dps > 0) { hurt(e, dps * TICK, e.position, 'dot'); if (ctx.fx && ctx.fx.sparks) ctx.fx.sparks(e.position, null, FIRE, 2); }
          }
        }
      }
    }
    // cluster bomblets
    for (let i = 0; i < bomblets.length; i++) {
      const b = bomblets[i];
      if (!b.on) continue;
      b.t -= dt;
      if (b.t > 0) continue;
      b.on = false;
      if (ctx.fx && ctx.fx.explosion) ctx.fx.explosion(b.pos, 0.7, FIRE);
      nearby(b.pos, b.r + 3, null, near);
      for (let j = 0; j < near.length; j++) hurt(near[j], b.dmg, b.pos);
    }
    // missile reload
    if (alive && K.misregen > 0 && p.missiles < p.maxMissiles) {
      misAcc += K.misregen / 60 * dt;
      if (misAcc >= 1) { misAcc -= 1; p.missiles = Math.min(p.maxMissiles, p.missiles + 1); }
    } else misAcc = 0;
    // repair drone heals a little on top of the regen mods
    if (alive && K.drones > 0 && K.droneType === 'repair' && p.hull < p.maxHull) heal(1.5 * K.drones * dt);
    // arcs fade
    for (let i = 0; i < ARCS; i++) { const a = arcs[i]; if (a.life > 0) { a.life -= dt; if (a.life <= 0) a.m.visible = false; } }
    updateDrones(dt, p, alive);
  }

  function updateDrones(dt, p, alive) {
    if (!(K.drones > 0) || !p) return;
    p.forward(_f); p.right(_r); p.up(_u);
    const list = E() ? E().list : null;
    for (let i = 0; i < K.drones; i++) {
      const d = drones[i];
      if (d.slot < 0) continue;
      const a = t * 1.3 + i * Math.PI * 2 / K.drones;
      _v.copy(p.position).addScaledVector(_r, Math.cos(a) * 7).addScaledVector(_u, 2.6 + Math.sin(a * 2) * 0.9).addScaledVector(_f, -3 + Math.sin(a) * 2.5);
      d.pos.lerp(_v, 1 - Math.exp(-6 * dt));
      _q.setFromAxisAngle(_u, t * 3 + i);
      dronePool.setTransform(d.slot, d.pos, _q, alive ? 1 : 0.0001);
      if (!alive || !list || K.droneType === 'repair' || K.droneType === 'shield') continue;
      d.cd -= dt;
      if (d.cd > 0) continue;
      // nearest enemy within range
      let best = null, bd = 650 * 650;
      for (let j = 0; j < list.length; j++) {
        const e = list[j];
        if (!e || e.alive === false) continue;
        const d2 = e.position.distanceToSquared(d.pos);
        if (d2 < bd) { bd = d2; best = e; }
      }
      if (!best) { d.cd = 0.3; continue; }
      const W = ctx.weapons;
      if (!W) continue;
      if (K.droneType === 'missile') {
        d.cd = 3.2;
        _w.subVectors(best.position, d.pos).normalize();
        droneMissile.damage = K.droneDmg * 2.2;
        if (W.fireMissile) W.fireMissile('player', d.pos, _w, best, droneMissile);
      } else {
        const laser = K.droneType === 'laser';
        d.cd = laser ? 0.32 : 0.55;
        droneSpec.damage = K.droneDmg; droneSpec.color = DRONE_COL[K.droneType] || CYAN; droneSpec.size = laser ? 1.1 : 0.8;
        droneSpec.speed = laser ? 700 : 560; droneSpec.target = best;
        leadTarget(d.pos, best.position, best.velocity || _w.set(0, 0, 0), droneSpec.speed, _v);
        _w.subVectors(_v, d.pos).normalize();
        if (W.fireBolt) W.fireBolt('player', d.pos, _w, droneSpec);
      }
    }
    dronePool.commit();
  }

  function reset() {                // arriving somewhere new: phoenix is ready again, effects cleared
    phoenixUsed = false; misAcc = 0;
    for (const b of bomblets) b.on = false;
    for (const d of drones) if (d.slot >= 0 && ctx.player) d.pos.copy(ctx.player.position);
  }
  function clear() {
    for (const a of arcs) { a.life = 0; a.m.visible = false; }
    for (const b of bomblets) b.on = false;
  }

  // kill rewards
  if (ctx.events) ctx.events.on('enemyKilled', () => {
    if (!G.enabled || ctx.gear !== G) return;
    const p = ctx.player;
    if (!p || p.alive === false) return;
    if (K.killHeal > 0) heal(K.killHeal);
    if (K.killShield > 0) p.shield = Math.min(p.maxShield, p.shield + K.killShield);
  });

  set({});
  return G;
}

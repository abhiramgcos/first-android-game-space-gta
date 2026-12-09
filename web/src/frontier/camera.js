// Frontier camera rig: chase cam (default), cockpit cam, and a slow orbit for the menu.
import * as THREE from 'three/webgpu';
import { clamp, damp } from './core/util.js';

export function createCameraRig(ctx, cockpit) {
  const cam = ctx.camera;
  const off = new THREE.Vector3(), offWanted = new THREE.Vector3(), target = new THREE.Vector3();
  const fwd = new THREE.Vector3(), up = new THREE.Vector3(), smoothUp = new THREE.Vector3(0, 1, 0);
  const qInv = new THREE.Quaternion();
  let first = true, fov = 66, orbitA = 0, cockpitOn = false, aspect = 1;

  function setCockpit(on) {
    if (on === cockpitOn) return;
    cockpitOn = on;
    if (cockpit) { if (on) cam.add(cockpit.group); else cam.remove(cockpit.group); }
    if (ctx.player && ctx.player.setVisible) ctx.player.setVisible(!on);
  }

  function fovT0(dt, f) {
    fov = first ? f : damp(fov, f, 4, dt);
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
  return {
    snap() { first = true; },
    setAspect(a) { aspect = a; },
    get cockpit() { return cockpitOn; },
    update(dt, mode) {
      const p = ctx.player;
      if (!p) return;
      p.forward(fwd); p.up(up);
      const foot = ctx.astronaut && ctx.astronaut.active;
      const wantCockpit = !foot && (ctx.settings.cameraMode === 'cockpit' || !!ctx.forceCockpit) && mode !== 'menu' && mode !== 'over' && p.alive !== false;
      setCockpit(wantCockpit);
      if (foot) {                                   // campaign: the pilot walking about (first person)
        if (ctx.player.setVisible) ctx.player.setVisible(true);
        ctx.astronaut.placeCamera(cam);
        fovT0(dt, 72);
        first = false;
        return;
      }

      if (mode === 'menu') {
        // slow cinematic orbit around the parked ship
        orbitA += dt * 0.1;
        cam.position.set(p.position.x + Math.cos(orbitA) * 15, p.position.y + 4 + Math.sin(orbitA * 0.7) * 2, p.position.z + Math.sin(orbitA) * 15);
        cam.up.set(0, 1, 0);
        cam.lookAt(p.position.x - fwd.x * 6, p.position.y + 1, p.position.z - fwd.z * 6);
      } else if (cockpitOn) {
        off.set(0, 0.62, -0.9).applyQuaternion(p.quaternion);
        cam.position.copy(p.position).add(off);
        cam.quaternion.copy(p.quaternion);
        if (p.object && p.object.userData && p.object.userData.bank) cam.rotateZ(p.object.userData.bank * 0.6);
      } else {
        // chase: smooth the offset in ship space so rotation lags a little but translation never does
        const hover = p.mode === 'hover';
        const back = (hover ? 14 : 12.5) + (p.boosting ? 4 : 0) + clamp((p.speed || 0) / 150, 0, 1) * 2;
        offWanted.set(0, hover ? 4.4 : 3.4, back).applyQuaternion(p.quaternion);
        if (hover) offWanted.y = Math.max(offWanted.y, 3.6);       // stay above the ship when it pitches on planets
        if (first) off.copy(offWanted);
        else off.lerp(offWanted, 1 - Math.exp(-dt * (hover ? 6 : 7)));
        cam.position.copy(p.position).add(off);
        if (hover && ctx.world && ctx.world.heightAt) {
          const g = ctx.world.heightAt(cam.position.x, cam.position.z) + 2.5;
          if (cam.position.y < g) cam.position.y = g;
        }
        if (hover) smoothUp.set(0, 1, 0);
        else { smoothUp.lerp(up, first ? 1 : 1 - Math.exp(-dt * 3)); if (smoothUp.lengthSq() < 1e-6) smoothUp.set(0, 1, 0); smoothUp.normalize(); }
        target.copy(p.position).addScaledVector(fwd, 24).addScaledVector(up, 1.8);
        cam.up.copy(smoothUp);
        cam.lookAt(target);
      }

      // field of view widens with speed / boost; wider in portrait so the view isn't a keyhole
      let fovT = (cockpitOn ? 74 : 66) + (p.boosting ? 9 : 0) + clamp(((p.speed || 70) - 70) / 80, -0.5, 1) * 4;
      if (aspect < 1) fovT = Math.min(100, fovT / Math.max(0.55, aspect) * 0.75);
      fov = first ? fovT : damp(fov, fovT, 4, dt);
      if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = fov; cam.updateProjectionMatrix(); }

      // camera shake from fx
      const fx = ctx.fx;
      if (fx && fx.shakeOffset) {
        cam.position.add(fx.shakeOffset);
        if (fx.shakeRoll) cam.rotateZ(fx.shakeRoll);
      }
      first = false;
    }
  };
}

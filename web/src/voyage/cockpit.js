// Voyage — 3D cockpit attached to the camera (camera space: -Z forward, +Y up).
// Laid out for a landscape view (vertical fov ~62°, aspect ~2.2): dashboard across the
// bottom ~17% of the screen, slanted canopy pillars on the side edges, a thin top frame.
import * as THREE from 'three/webgpu';

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function radarTexture() {
  return canvasTex(128, 128, (x, w, h) => {
    x.fillStyle = '#03161c'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(95,227,255,0.85)'; x.lineWidth = 2;
    for (const r of [56, 38, 20]) { x.beginPath(); x.arc(64, 64, r, 0, Math.PI * 2); x.stroke(); }
    x.strokeStyle = 'rgba(95,227,255,0.4)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(8, 64); x.lineTo(120, 64); x.moveTo(64, 8); x.lineTo(64, 120); x.stroke();
    x.fillStyle = '#ffd25a';
    for (const [px, py] of [[84, 40], [40, 78], [92, 90]]) { x.beginPath(); x.arc(px, py, 3, 0, Math.PI * 2); x.fill(); }
  });
}

function barsTexture() {
  return canvasTex(128, 80, (x, w, h) => {
    x.fillStyle = '#03161c'; x.fillRect(0, 0, w, h);
    const vals = [0.8, 0.55, 0.95, 0.4, 0.7, 0.62, 0.85, 0.3];
    vals.forEach((v, i) => {
      x.fillStyle = i % 3 === 2 ? '#ffd25a' : '#5fe3ff';
      const bh = v * (h - 18);
      x.fillRect(8 + i * 14.5, h - 8 - bh, 9, bh);
    });
    x.strokeStyle = 'rgba(95,227,255,0.5)'; x.strokeRect(3, 3, w - 6, h - 6);
  });
}

// a box stretched between two points (used for pillars / frames)
function strut(a, b, thick, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.BoxGeometry(thick, len, thick * 0.8), mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

export function createCockpit() {
  const group = new THREE.Group();
  group.name = 'cockpit';

  const metal = new THREE.MeshStandardMaterial({ color: 0x161a23, metalness: 0.7, roughness: 0.38 });
  const metalLight = new THREE.MeshStandardMaterial({ color: 0x252b38, metalness: 0.6, roughness: 0.45 });
  const trimMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.6, 2.2) });
  const cyanTrim = new THREE.Color(0.3, 1.6, 2.2);
  const boostTrim = new THREE.Color(2.4, 1.1, 0.25);
  const redTrim = new THREE.Color(2.6, 0.25, 0.2);

  // ---- dashboard body: top face visible across the bottom of the screen ----
  const dash = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.4, 0.55), metal);
  dash.position.set(0, -0.78, -1.2);
  group.add(dash);
  // raised cowl in the middle (instrument hood), kept low so the centre view stays clear
  const cowl = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.32), metalLight);
  cowl.position.set(0, -0.56, -1.3);
  group.add(cowl);

  // glowing trim along the far top edge of the dash
  const trim = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.014, 0.014), trimMat);
  trim.position.set(0, -0.578, -1.47);
  group.add(trim);
  const cowlTrim = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.01, 0.01), trimMat);
  cowlTrim.position.set(0, -0.518, -1.46);
  group.add(cowlTrim);

  // ---- screens (tilted up toward the pilot) ----
  const screenGeo = new THREE.PlaneGeometry(1, 1);
  function screen(tex, x, w, h) {
    const holder = new THREE.Group();
    holder.position.set(x, -0.565, -1.3);
    holder.rotation.x = -Math.PI / 2 + 0.95;
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.15, 1.15, 1.15) });
    const m = new THREE.Mesh(screenGeo, mat);
    m.scale.set(w, h, 1);
    holder.add(m);
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.01), metalLight);
    bezel.position.z = -0.006;
    holder.add(bezel);
    group.add(holder);
    return holder;
  }
  const radarHolder = screen(radarTexture(), -0.85, 0.3, 0.3);
  screen(barsTexture(), 0.85, 0.36, 0.22);

  // radar sweep line rotating over the left screen
  const sweepPivot = new THREE.Group();
  sweepPivot.position.z = 0.003;
  const sweep = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.006, 0.002),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.4, 1.6) }));
  sweep.position.x = 0.07;
  sweepPivot.add(sweep);
  radarHolder.add(sweepPivot);

  // ---- rows of tiny indicator lights (3 blink groups share 3 materials) ----
  const lightGeo = new THREE.BoxGeometry(0.035, 0.012, 0.025);
  const lightCols = [new THREE.Color(0.3, 2.0, 0.6), new THREE.Color(2.2, 1.5, 0.2), new THREE.Color(0.3, 1.2, 2.4)];
  const lightMats = lightCols.map(c => new THREE.MeshBasicMaterial({ color: c.clone() }));
  for (const side of [-1, 1]) {
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 6; i++) {
        const m = new THREE.Mesh(lightGeo, lightMats[(i + row * 2) % 3]);
        m.position.set(side * (1.3 + i * 0.07), -0.574, -1.12 - row * 0.06);
        group.add(m);
      }
    }
  }
  // small warning lamp in the middle of the cowl (red when hull is critical)
  const warnMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 0.05, 0.05) });
  const warnLamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.014, 0.04), warnMat);
  warnLamp.position.set(0, -0.512, -1.24);
  group.add(warnLamp);

  // ---- canopy: slanted side pillars + thin top frame ----
  const pillarT = 0.075;
  const L0 = new THREE.Vector3(-1.95, -0.62, -1.3), L1 = new THREE.Vector3(-1.58, 0.95, -1.55);
  const R0 = new THREE.Vector3(1.95, -0.62, -1.3), R1 = new THREE.Vector3(1.58, 0.95, -1.55);
  group.add(strut(L0, L1, pillarT, metal));
  group.add(strut(R0, R1, pillarT, metal));
  // inner glow strips on the pillars
  const off = new THREE.Vector3(0.05, 0, 0.02);
  group.add(strut(L0.clone().add(off), L1.clone().add(off), 0.008, trimMat));
  group.add(strut(R0.clone().sub(new THREE.Vector3(0.05, 0, -0.02)), R1.clone().sub(new THREE.Vector3(0.05, 0, -0.02)), 0.008, trimMat));
  // top frame just at the top edge of the view
  group.add(strut(new THREE.Vector3(-1.62, 0.93, -1.55), new THREE.Vector3(1.62, 0.93, -1.55), 0.06, metal));
  // little corner gussets where pillars meet the frame
  group.add(strut(new THREE.Vector3(-1.62, 0.93, -1.55), new THREE.Vector3(-1.4, 0.83, -1.55), 0.04, metalLight));
  group.add(strut(new THREE.Vector3(1.62, 0.93, -1.55), new THREE.Vector3(1.4, 0.83, -1.55), 0.04, metalLight));

  group.traverse(o => { o.frustumCulled = false; });

  const tmp = new THREE.Color();
  let sweepAng = 0;

  function update(dt, st) {
    const t = st.t || 0;
    // radar sweep
    sweepAng -= dt * 2.6;
    sweepPivot.rotation.z = sweepAng;

    // blinking indicator groups
    for (let i = 0; i < 3; i++) {
      const on = Math.sin(t * (2.2 + i * 1.3) + i * 2.1) > -0.3;
      lightMats[i].color.copy(lightCols[i]).multiplyScalar(on ? 1 : 0.15);
    }

    // trim colour: cyan normally, orange while boosting, pulsing red at 1 hull
    if (st.hull === 1) {
      const p = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 9));
      tmp.copy(redTrim).multiplyScalar(p);
      warnMat.color.setRGB(2.8 * p, 0.2 * p, 0.15 * p);
    } else {
      tmp.copy(st.boost ? boostTrim : cyanTrim).multiplyScalar(0.85 + 0.25 * (st.speedFrac || 0));
      warnMat.color.setRGB(0.15, 0.05, 0.05);
    }
    if (st.damageFlash > 0) tmp.lerp(new THREE.Color(3, 0.6, 0.5), Math.min(1, st.damageFlash));
    trimMat.color.lerp(tmp, Math.min(1, dt * 8));
  }

  return { group, update };
}

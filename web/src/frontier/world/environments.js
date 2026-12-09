// Frontier planet environment presets (pure data). Colours are sRGB hex numbers (use `new THREE.Color(hex)`).
// Contract fields (docs/ARCHITECTURE.md §7): name, skyTop, skyHorizon, fogColor, fogNear, fogFar, sunColor, sunElevation,
// gravity, terrain { scale, height, roughness, ridges, plateaus }, palette, hazard, props, planetLook.
// Extra fields used by world/surface.js: sunAzimuth, sunIntensity, ambient*, traction, terrain.style/rim, weather, clouds,
// skyBody, wall, propColors. planetLook is a voyage/bodies.js painter def (stops are [t, hex] pairs).

export const ENV_IDS = ['desert', 'ice', 'lava', 'jungle', 'ocean', 'crystal'];

// ---------- recoloured variants (campaign planets: game/galaxy.js) ----------
// envVariant('desert', { hue: -14, sat: 1.15, light: 0.9 }, { gravity: 10, name: 'SCRAP WASTES' }) → a deep copy of the preset with
// every colour hue-shifted (degrees) and its saturation / lightness scaled. The sunlight keeps its colour; id stays the base id
// (terrain style, props, ambience and power-up themes still follow the base type).
function hexToHsl(hex) {
  const r = ((hex >> 16) & 255) / 255, g = ((hex >> 8) & 255) / 255, b = (hex & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}
function hslToRgb(h, s, l) {
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
}
function shiftRgb(r, g, b, v) {          // floats 0..1+ (HDR-ish values keep their brightness ratio)
  const m = Math.max(r, g, b, 1e-6), k = m > 1 ? m : 1;
  const hex = (Math.round(Math.min(1, r / k) * 255) << 16) | (Math.round(Math.min(1, g / k) * 255) << 8) | Math.round(Math.min(1, b / k) * 255);
  const [h, s, l] = hexToHsl(hex);
  const o = hslToRgb(h + (v.hue || 0) / 360, Math.min(1, s * (v.sat ?? 1)), Math.min(1, l * (v.light ?? 1)));
  return [o[0] * k, o[1] * k, o[2] * k];
}
function shiftHex(hex, v) {
  const [h, s, l] = hexToHsl(hex);
  const o = hslToRgb(h + (v.hue || 0) / 360, Math.min(1, s * (v.sat ?? 1)), Math.min(1, l * (v.light ?? 1)));
  return (Math.round(o[0] * 255) << 16) | (Math.round(o[1] * 255) << 8) | Math.round(o[2] * 255);
}
const COLOR_KEYS = { skyTop: 1, skyHorizon: 1, fogColor: 1, ambientSky: 1, ambientGround: 1, wall: 1, slope: 1, slope2: 1, crater: 1,
  lake: 1, shore: 1, glow: 1, glow2: 1, color: 1, under: 1, desert: 1, rock: 1, sandbags: 1, concrete: 1, foliage: 1, accent: 1 };
const STOP_KEYS = { height: 1, stops: 1, ocean: 1, land: 1, moon: 1 };
const SKIP_KEYS = { props: 1, terrain: 1, hazard: 1 };     // numbers in here are weights / sizes, not colours
function recolor(o, v) {
  if (Array.isArray(o)) return o.map(e => recolor(e, v));
  if (!o || typeof o !== 'object') return o;
  const out = {};
  for (const k in o) {
    const val = o[k];
    if (SKIP_KEYS[k]) out[k] = val && typeof val === 'object' ? JSON.parse(JSON.stringify(val)) : val;
    else if (COLOR_KEYS[k] && typeof val === 'number') out[k] = shiftHex(val, v);
    else if (STOP_KEYS[k] && Array.isArray(val)) out[k] = val.map(([t, hex]) => [t, typeof hex === 'number' ? shiftHex(hex, v) : hex]);
    else if ((k === 'c' || k === 'emissive') && Array.isArray(val) && val.length === 3) out[k] = shiftRgb(val[0], val[1], val[2], v);
    else out[k] = recolor(val, v);
  }
  return out;
}
export function envVariant(baseId, variant, extra) {
  const base = ENVIRONMENTS[baseId] || ENVIRONMENTS.desert;
  const v = variant || {};
  const same = !(v.hue || 0) && (v.sat ?? 1) === 1 && (v.light ?? 1) === 1;
  const env = same ? JSON.parse(JSON.stringify(base)) : recolor(base, v);
  env.sunColor = base.sunColor;                     // the sun keeps its own colour
  env.id = base.id;
  if (extra) for (const k in extra) if (extra[k] != null) env[k] = extra[k];
  return env;
}

export const ENVIRONMENTS = {
  desert: {
    id: 'desert', name: 'DUNE WASTES',
    skyTop: 0xa8603a, skyHorizon: 0xf1c08a, fogColor: 0xdfa46e, fogNear: 150, fogFar: 1250,
    sunColor: 0xffe0b0, sunIntensity: 3.1, sunElevation: 0.7, sunAzimuth: 2.3,
    ambientSky: 0xffcf9c, ambientGround: 0x7a3c22, ambientIntensity: 1.05,
    gravity: 9, traction: 1,
    terrain: { style: 'dunes', scale: 1 / 420, height: 110, roughness: 0.45, ridges: 0.15, plateaus: 0.8, rim: 235 },
    palette: {
      // [world height, colour] ramp; slope colours replace it on steep faces (cliff strata bands for mesas)
      height: [[-30, 0x6e2c14], [6, 0xa9481f], [24, 0xc8692f], [48, 0xd8874a], [70, 0xc77a44], [100, 0xa65a34], [150, 0x9a5232], [260, 0xc28c66]],
      slope: 0x8a3c20, slope2: 0x5e2614, slopeLo: 0.16, slopeHi: 0.42, strata: 1, jitter: 0.07, noise: 9,
      crater: 0x2e1a10, shore: null, glow: null
    },
    hazard: null,
    weather: { kind: 'dust', color: 0xe8b47c, count: 240, size: 2.6, opacity: 0.2, box: 190, wind: [17, 0.6, 7], flutter: 1.5 },
    clouds: { color: 0xf4cfa2, opacity: 0.4, height: 345, cover: 0.5, scale: 1500 },
    skyBody: { dir: [-0.55, 0.32, -0.77], size: 0.085, color: 0xe0cbb8 },
    wall: 0xffa060,
    propColors: { rock: 0xa65a34, sandbags: 0xb09a6c, concrete: 0x9a8a72, foliage: 0x6a7a3a, accent: 0xff60c0 },
    props: { bunker: 3, barricade: 5, sandbags: 5, tankWreck: 5, crashedHull: 1, commTower: 2, fuelTank: 4, rock: 5, hoodoo: 4, cactus: 3 },
    planetLook: {
      paint: 'mars', stops: [[0, 0x4e1c0c], [0.35, 0x9c3f1b], [0.6, 0xcf7a3a], [0.82, 0xe6ad6e], [1, 0xf6d9a6]],
      atmo: { c: [1.0, 0.6, 0.32], p: 2.4, s: 1.5, k: 1.035 }, clouds: false, emissive: null,
      moon: [[0, 0x3a302a], [0.6, 0x7a6c60], [1, 0xa89a8c]]
    }
  },

  ice: {
    id: 'ice', name: 'FROZEN REACH',
    skyTop: 0x4f86c4, skyHorizon: 0xdcecf8, fogColor: 0xc6dbea, fogNear: 90, fogFar: 980,
    sunColor: 0xeaf4ff, sunIntensity: 2.7, sunElevation: 0.32, sunAzimuth: 0.6,
    ambientSky: 0xd2e8ff, ambientGround: 0x5a7a98, ambientIntensity: 1.25,
    gravity: 8, traction: 0.35,                 // slippery: lower hover friction
    terrain: { style: 'glacier', scale: 1 / 400, height: 170, roughness: 0.55, ridges: 0.8, plateaus: 0.1, rim: 270 },
    palette: {
      height: [[-30, 0x5e9cc4], [2.5, 0x86c4e2], [5, 0xcfe6f4], [12, 0xeaf2f8], [60, 0xf2f6fa], [120, 0xdde8f2], [260, 0xffffff]],
      slope: 0x6a86a6, slope2: 0x8cc6e6, slopeLo: 0.2, slopeHi: 0.5, strata: 0, jitter: 0.05, noise: 6,
      crater: 0x4a5a6a, lake: 0x7cc0e4, shore: null, glow: null
    },
    hazard: null,
    weather: { kind: 'snow', color: 0xffffff, count: 300, size: 0.5, opacity: 0.9, box: 120, wind: [-7, -11, 4], flutter: 1.2 },
    clouds: { color: 0xf4f8ff, opacity: 0.62, height: 340, cover: 0.46, scale: 1300 },
    skyBody: { dir: [0.4, 0.5, -0.76], size: 0.06, color: 0xc8d8f0 },
    wall: 0x80e0ff,
    propColors: { rock: 0x6a7e94, sandbags: 0x9aa4a8, concrete: 0xa8b0b4, foliage: 0x2a5a4a, accent: 0x80f0ff },
    props: { bunker: 3, barricade: 4, sandbags: 4, tankWreck: 4, crashedHull: 1, commTower: 2, fuelTank: 3, rock: 4, iceSpike: 6, pine: 4 },
    planetLook: {
      paint: 'earth', sea: 0.5, clouds: true, emissive: null,
      ocean: [[0, 0xa4d8f2], [0.5, 0x72acd8], [1, 0x3c6c9c]],
      land: [[0, 0xe8f2fa], [0.4, 0xcadced], [0.7, 0xa6bccf], [1, 0xffffff]], desert: 0xd8e6f2,
      atmo: { c: [0.62, 0.86, 1.0], p: 2.2, s: 1.8, k: 1.035 },
      moon: [[0, 0x5c6470], [0.5, 0xaab4c0], [1, 0xe8eef4]]
    }
  },

  lava: {
    id: 'lava', name: 'MAGMA FIELDS',
    skyTop: 0x1c0504, skyHorizon: 0x8c2a0e, fogColor: 0x5e1a0a, fogNear: 70, fogFar: 900,
    sunColor: 0xffa070, sunIntensity: 1.9, sunElevation: 0.36, sunAzimuth: 4.1,
    ambientSky: 0xff6a3a, ambientGround: 0x3a0c04, ambientIntensity: 0.95,
    gravity: 11, traction: 1,
    terrain: { style: 'volcanic', scale: 1 / 400, height: 150, roughness: 0.8, ridges: 0.6, plateaus: 0.2, rim: 245 },
    palette: {
      height: [[-30, 0x2a0a04], [1.5, 0x3a1008], [4, 0x241e1c], [30, 0x2e2826], [70, 0x3a3432], [120, 0x4a4240], [260, 0x6a605a]],
      slope: 0x161212, slope2: 0x221a18, slopeLo: 0.2, slopeHi: 0.5, strata: 0, jitter: 0.09, noise: 8,
      crater: 0x0e0a08, shore: null, glow: 0xff5a14
    },
    hazard: { type: 'lava', damagePerSec: 40 },
    weather: { kind: 'ash', color: 0xff8a3a, count: 260, size: 0.42, opacity: 1, box: 130, wind: [5, 4, -3], flutter: 1.6, additive: true },
    clouds: { color: 0x3a1a14, opacity: 0.6, height: 330, cover: 0.44, scale: 1200, under: 0xff5a20 },
    skyBody: null,
    sunSize: 2.2,
    wall: 0xff6020,
    propColors: { rock: 0x2c2624, sandbags: 0x6a5a4a, concrete: 0x5a5450, foliage: 0x2a2a22, accent: 0xff6a20 },
    props: { bunker: 3, barricade: 4, sandbags: 4, tankWreck: 5, crashedHull: 1, commTower: 2, fuelTank: 4, rock: 4, basalt: 6, vent: 3 },
    planetLook: {
      paint: 'rocky', clouds: false, emissive: [1.0, 0.42, 0.12],
      stops: [[0, 0xffb040], [0.12, 0xe0500e], [0.22, 0x3c1008], [0.36, 0x1c1614], [0.7, 0x2e2826], [1, 0x4c4440]],
      atmo: { c: [1.0, 0.34, 0.14], p: 2.8, s: 1.3, k: 1.03 },
      moon: [[0, 0x221c1a], [0.6, 0x4e4440], [1, 0x7a6e66]]
    }
  },

  jungle: {
    id: 'jungle', name: 'TOXIC JUNGLE',
    skyTop: 0x2f7686, skyHorizon: 0xbcd8ae, fogColor: 0x86a884, fogNear: 70, fogFar: 860,
    sunColor: 0xfff2c4, sunIntensity: 2.8, sunElevation: 0.95, sunAzimuth: 5.3,
    ambientSky: 0xccf2c4, ambientGround: 0x284a1a, ambientIntensity: 1.1,
    gravity: 10, traction: 1,
    terrain: { style: 'hills', scale: 1 / 380, height: 120, roughness: 0.6, ridges: 0.4, plateaus: 0.1, rim: 210 },
    palette: {
      height: [[-30, 0x2a2a12], [0.5, 0x3c3c18], [3, 0x3a5e1a], [18, 0x2c7422], [45, 0x347026], [80, 0x4e6a34], [120, 0x6a6e52], [260, 0x8a8a76]],
      slope: 0x4a4636, slope2: 0x3a5a2a, slopeLo: 0.22, slopeHi: 0.52, strata: 0, jitter: 0.08, noise: 7,
      crater: 0x1e1a10, shore: 0x5a5a24, glow: null
    },
    hazard: { type: 'toxic', damagePerSec: 15 },
    weather: { kind: 'spores', color: 0xb8ff6a, count: 200, size: 0.34, opacity: 1, box: 120, wind: [2, 1.2, -1.5], flutter: 2.2, additive: true },
    clouds: { color: 0xdce8d2, opacity: 0.55, height: 340, cover: 0.48, scale: 1300 },
    skyBody: { dir: [-0.35, 0.42, 0.84], size: 0.16, color: 0xd6dcc4 },
    wall: 0x9aff60,
    propColors: { rock: 0x5a5a48, sandbags: 0x8a8a5a, concrete: 0x7a7c70, foliage: 0x2f8a3c, accent: 0x40ffd0 },
    props: { bunker: 3, barricade: 4, sandbags: 4, tankWreck: 4, crashedHull: 1, commTower: 2, fuelTank: 3, rock: 2, alienTree: 7, fern: 5, mushroom: 3 },
    planetLook: {
      paint: 'earth', sea: 0.47, clouds: true, emissive: null,
      ocean: [[0, 0x3c7a4e], [0.5, 0x22503a], [1, 0x0c2a1e]],
      land: [[0, 0x3e8e2c], [0.35, 0x2a6c1e], [0.6, 0x4a7a2a], [0.85, 0x6a7a4a], [1, 0xd0d8c0]], desert: 0x6a8e3c,
      atmo: { c: [0.55, 0.92, 0.6], p: 2.2, s: 1.8, k: 1.035 },
      moon: [[0, 0x3a3a34], [0.5, 0x8a8a7c], [1, 0xc8c8b8]]
    }
  },

  ocean: {
    id: 'ocean', name: 'ARCHIPELAGO',
    skyTop: 0x2766bc, skyHorizon: 0xc2e2f6, fogColor: 0xaad0e8, fogNear: 220, fogFar: 1550,
    sunColor: 0xfffaf0, sunIntensity: 3.2, sunElevation: 1.0, sunAzimuth: 1.4,
    ambientSky: 0xc4e2ff, ambientGround: 0x2a5a7a, ambientIntensity: 1.0,
    gravity: 9, traction: 1,
    terrain: { style: 'islands', scale: 1 / 360, height: 120, roughness: 0.5, ridges: 0.3, plateaus: 0.2, rim: 165 },
    palette: {
      height: [[-45, 0x0a2440], [-18, 0x184e6c], [-4, 0x3a8c98], [-0.5, 0xb8b088], [0.5, 0xe8d8a2], [4, 0xdcc890], [9, 0x5ea436], [40, 0x3a882a], [80, 0x6a7a56], [140, 0x8e8c7c], [260, 0xa8a49a]],
      slope: 0x5a5648, slope2: 0x6e6a58, slopeLo: 0.22, slopeHi: 0.5, strata: 0, jitter: 0.06, noise: 5,
      crater: 0x2a2620, shore: null, glow: null
    },
    hazard: { type: 'water', damagePerSec: 0, slow: 0.45 },
    weather: { kind: 'mist', color: 0xffffff, count: 110, size: 3.2, opacity: 0.12, box: 200, wind: [9, 0.5, 5], flutter: 1.0 },
    clouds: { color: 0xffffff, opacity: 0.75, height: 350, cover: 0.52, scale: 1500 },
    skyBody: { dir: [0.62, 0.22, -0.75], size: 0.22, color: 0xa8c0e8 },
    wall: 0x60e8ff,
    propColors: { rock: 0x6a665a, sandbags: 0xb4a684, concrete: 0x9a9a92, foliage: 0x3a9a3a, accent: 0xffe060 },
    props: { bunker: 3, barricade: 4, sandbags: 4, tankWreck: 3, crashedHull: 1, commTower: 2, fuelTank: 3, rock: 4, palm: 7 },
    planetLook: {
      paint: 'earth', sea: 0.6, clouds: true, emissive: null,
      ocean: [[0, 0x2a8ad0], [0.5, 0x1560a8], [1, 0x062a60]],
      land: [[0, 0x4a9a3a], [0.4, 0x3a7a2a], [0.7, 0x8a7a50], [1, 0xe0e0d0]], desert: 0xd8c890,
      atmo: { c: [0.35, 0.62, 1.0], p: 2.2, s: 2.2, k: 1.035 },
      moon: [[0, 0x3a3a3e], [0.5, 0x8c8c90], [1, 0xe0e0e0]]
    }
  },

  crystal: {
    id: 'crystal', name: 'CRYSTAL SPIRES',
    skyTop: 0x1a0a3c, skyHorizon: 0xa060cc, fogColor: 0x5c2c7e, fogNear: 110, fogFar: 1050,
    sunColor: 0xd4f2ff, sunIntensity: 2.4, sunElevation: 0.6, sunAzimuth: 3.3,
    ambientSky: 0xcaa2ff, ambientGround: 0x341a56, ambientIntensity: 1.15,
    gravity: 5, traction: 1,                    // low gravity: huge jumps
    terrain: { style: 'plateaus', scale: 1 / 420, height: 150, roughness: 0.5, ridges: 0.5, plateaus: 1, rim: 240 },
    palette: {
      height: [[-30, 0x1e1036], [5, 0x2c1a4c], [30, 0x46286e], [64, 0x5e3c90], [100, 0x7c5ab2], [140, 0x9a7cd0], [260, 0xc8b0f0]],
      slope: 0x2a163e, slope2: 0x40205a, slopeLo: 0.2, slopeHi: 0.48, strata: 0.6, jitter: 0.08, noise: 6,
      crater: 0x120a1c, shore: null, glow: 0xb060ff, glow2: 0x50e0ff
    },
    hazard: null,
    weather: { kind: 'glitter', color: 0xa0f0ff, count: 220, size: 0.3, opacity: 1, box: 120, wind: [1.5, 0.8, 1], flutter: 1.8, additive: true, twinkle: 3 },
    clouds: { color: 0xc49ae8, opacity: 0.38, height: 345, cover: 0.52, scale: 1400 },
    skyBody: { dir: [0.5, 0.36, 0.79], size: 0.2, color: 0xe070c0 },
    wall: 0xd080ff,
    propColors: { rock: 0x4a3466, sandbags: 0x8a7a9a, concrete: 0x7a7088, foliage: 0x7a4ab0, accent: 0x60f0ff },
    props: { bunker: 3, barricade: 4, sandbags: 4, tankWreck: 4, crashedHull: 1, commTower: 2, fuelTank: 3, rock: 3, crystal: 7, spire: 3 },
    planetLook: {
      paint: 'rocky', clouds: false, emissive: [0.5, 0.28, 0.85],
      stops: [[0, 0x150828], [0.3, 0x3a1a6a], [0.55, 0x6a3aaa], [0.75, 0xa070e0], [0.9, 0xd8b0ff], [1, 0x80f0ff]],
      atmo: { c: [0.78, 0.48, 1.0], p: 2.4, s: 1.7, k: 1.035 },
      moon: [[0, 0x2a2238], [0.5, 0x6a5a86], [1, 0xb8a8d8]]
    }
  }
};

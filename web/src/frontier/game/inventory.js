// Frontier campaign save: where you are, story progress, credits, gear (owned + fitted), materials. localStorage 'fr_campaign_v1'.
//   createInventory(store) -> { state, load(), save(), saveSoon(), reset(), has(), add(), addMat(), hasMats(), spendMats(),
//                               equip(), unequip(), equippedIn(), gearMods(), scrap(), canCraft(), craft(), seen() }
// Pure data + store; no three.js. gearMods() is what entities/gear.js applies to the ship.
import { ITEM, ITEMS, CAT, CATEGORIES, RECIPE, TIERS, randomItem } from './items.js';
import { START_LOCATION } from './galaxy.js';
import { GOOD, cargoCapacity, shipMods, itemSellPrice } from './trade.js';

const KEY = 'fr_campaign_v1';
const MAX_KEYS = { twin: 1, infboost: 1, veil: 1, phoenix: 1, chainPct: 1, splashPct: 1 };   // not summed
export const KEEP = { b_hyper: 1 };                                                          // never scrap the last one

function fresh() {
  return {
    v: 1, created: Date.now(), location: START_LOCATION, credits: 250,
    items: { c_pulse: 1, s_deflector: 1, r_pod: 1 },
    equipped: { cannon: 'c_pulse', shield: 's_deflector', rack: 'r_pod' },
    mats: {},
    goods: {},                     // trade goods in the cargo hold (game/trade.js)
    ship: {},                      // shipyard upgrade levels
    mission: 0, step: 0, prog: 0, done: {}, chapterSeen: 0, briefed: {},
    bosses: {}, visits: {}, fresh: {},
    // Open Reach (game/openreach.js): the active job, world flags (value = session they were set), people, play sessions
    job: null, flags: {}, people: {}, sessions: 0,
    stats: { kills: 0, salvaged: 0, deaths: 0, crafted: 0, time: 0 }
  };
}

export function createInventory(store) {
  let saveT = null;
  const inv = {
    state: fresh(),
    load() {
      try {
        const raw = store.get(KEY, '');
        if (raw) {
          const s = JSON.parse(raw);
          if (s && s.v === 1) inv.state = Object.assign(fresh(), s);
        }
      } catch (e) { /* corrupt save: start over */ }
      sanitize();
      return inv.state;
    },
    exists() { try { return !!store.get(KEY, ''); } catch (e) { return false; } },
    save() {
      if (saveT) { clearTimeout(saveT); saveT = null; }
      try { store.set(KEY, JSON.stringify(inv.state)); } catch (e) { /* storage full / blocked */ }
    },
    saveSoon() { if (!saveT) saveT = setTimeout(() => { saveT = null; inv.save(); }, 1500); },
    reset() { inv.state = fresh(); inv.save(); return inv.state; },

    has(id) { return (inv.state.items[id] | 0) > 0; },
    count(id) { return inv.state.items[id] | 0; },
    // returns true when the item is new to the collection
    add(id, n = 1) {
      if (!ITEM[id]) return false;
      const s = inv.state, isNew = !s.items[id];
      s.items[id] = (s.items[id] | 0) + n;
      if (isNew) s.fresh[id] = 1;
      // empty slot: fit it straight away
      const cat = ITEM[id].cat;
      if (!s.equipped[cat]) s.equipped[cat] = id;
      inv.saveSoon();
      return isNew;
    },
    addMat(id, n = 1) { const m = inv.state.mats; m[id] = (m[id] | 0) + n; inv.saveSoon(); return m[id]; },
    mat(id) { return inv.state.mats[id] | 0; },
    hasMats(needs) { for (const k in needs) if ((inv.state.mats[k] | 0) < needs[k]) return false; return true; },
    spendMats(needs) { for (const k in needs) inv.state.mats[k] = (inv.state.mats[k] | 0) - needs[k]; },

    equippedIn(cat) { return inv.state.equipped[cat] || null; },
    isEquipped(id) { const it = ITEM[id]; return !!it && inv.state.equipped[it.cat] === id; },
    equip(id) {
      const it = ITEM[id];
      if (!it || !inv.has(id)) return false;
      inv.state.equipped[it.cat] = id;
      delete inv.state.fresh[id];
      inv.save();
      return true;
    },
    unequip(cat) { if (inv.state.equipped[cat]) { delete inv.state.equipped[cat]; inv.save(); return true; } return false; },
    seen(id) { delete inv.state.fresh[id]; },

    // ---- cargo (trade goods) ----
    cargoCap() { return cargoCapacity(inv.state.ship); },
    cargoUsed() { let n = 0; const g = inv.state.goods; for (const k in g) n += g[k] | 0; return n; },
    good(id) { return inv.state.goods[id] | 0; },
    // returns how many fitted in the hold
    addGood(id, n = 1) {
      if (!GOOD[id]) return 0;
      const room = Math.max(0, inv.cargoCap() - inv.cargoUsed()), k = Math.min(room, n);
      if (k > 0) { inv.state.goods[id] = (inv.state.goods[id] | 0) + k; inv.saveSoon(); }
      return k;
    },
    removeGood(id, n = 1) {
      const have = inv.state.goods[id] | 0, k = Math.min(have, n);
      if (k > 0) { inv.state.goods[id] = have - k; if (!inv.state.goods[id]) delete inv.state.goods[id]; inv.saveSoon(); }
      return k;
    },
    // sell gear to a station: full value in credits (the last fitted copy stays)
    sellItem(id) {
      const it = ITEM[id], s = inv.state;
      if (!it || !inv.has(id)) return 0;
      if (s.equipped[it.cat] === id && s.items[id] <= 1) return 0;
      if (KEEP[id] && s.items[id] <= 1) return 0;
      s.items[id]--;
      if (s.items[id] <= 0) { delete s.items[id]; delete s.fresh[id]; }
      const v = itemSellPrice(it);
      s.credits += v;
      inv.save();
      return v;
    },

    // summed modifiers of every fitted item (+ the shipyard upgrades)
    gearMods(out) {
      out = out || {};
      for (const k in out) delete out[k];
      shipMods(inv.state.ship, out);
      const eq = inv.state.equipped;
      for (const cat in eq) {
        const it = ITEM[eq[cat]];
        if (!it) continue;
        const m = it.mods;
        for (const k in m) {
          const v = m[k];
          if (typeof v !== 'number') { out[k] = v; continue; }       // droneType, color
          if (MAX_KEYS[k]) out[k] = Math.max(out[k] || 0, v);
          else out[k] = (out[k] || 0) + v;
        }
      }
      return out;
    },

    // break an item down: credits + salvage parts (keeps the last fitted copy)
    scrapValue(id) { const it = ITEM[id]; return it ? { credits: Math.round(TIERS[it.tier].value * 0.6), scrap: it.tier * 3 } : null; },
    scrap(id) {
      const it = ITEM[id], s = inv.state;
      if (!it || !inv.has(id)) return null;
      if (s.equipped[it.cat] === id && s.items[id] <= 1) return null;
      if (KEEP[id] && s.items[id] <= 1) return null;              // the Hyper Booster is your key through the Veil
      const v = inv.scrapValue(id);
      s.items[id]--;
      if (s.items[id] <= 0) { delete s.items[id]; delete s.fresh[id]; }
      s.credits += v.credits;
      inv.addMat('scrap', v.scrap);
      inv.save();
      return v;
    },

    canCraft(rid) {
      const r = RECIPE[rid];
      return !!r && inv.state.credits >= r.credits && inv.hasMats(r.needs);
    },
    // returns the crafted item id (or null)
    craft(rid, rng) {
      const r = RECIPE[rid];
      if (!r || !inv.canCraft(rid)) return null;
      const id = r.item || randomItem(rng || Math.random, r.random);
      if (!id) return null;
      inv.state.credits -= r.credits;
      inv.spendMats(r.needs);
      inv.add(id, 1);
      inv.state.stats.crafted++;
      inv.state.crafted = inv.state.crafted || {};
      inv.state.crafted[rid] = (inv.state.crafted[rid] | 0) + 1;
      inv.save();
      return id;
    },

    ownedIn(cat) {
      const out = [];
      for (const id in inv.state.items) if (ITEM[id] && ITEM[id].cat === cat && inv.state.items[id] > 0) out.push(id);
      out.sort((a, b) => ITEM[b].tier - ITEM[a].tier || (ITEM[a].name < ITEM[b].name ? -1 : 1));
      return out;
    },
    ownedCount() { let n = 0; for (const id in inv.state.items) if (ITEM[id]) n++; return n; }
  };
  function sanitize() {
    const s = inv.state;
    for (const id in s.items) if (!ITEM[id] || !(s.items[id] > 0)) delete s.items[id];
    if (!s.goods || typeof s.goods !== 'object') s.goods = {};
    if (!s.ship || typeof s.ship !== 'object') s.ship = {};
    if (!s.flags || typeof s.flags !== 'object') s.flags = {};
    if (!s.people || typeof s.people !== 'object') s.people = {};
    if (!s.job || typeof s.job !== 'object' || !(s.job.drums >= 0)) s.job = null;
    if (!(s.sessions >= 0)) s.sessions = 0;
    for (const id in s.goods) if (!GOOD[id] || !(s.goods[id] > 0)) delete s.goods[id];
    for (const cat in s.equipped) { const id = s.equipped[cat]; if (!ITEM[id] || !s.items[id] || ITEM[id].cat !== cat || !CAT[cat]) delete s.equipped[cat]; }
    if (!(s.credits >= 0)) s.credits = 0;
  }
  return inv;
}

export const ITEM_COUNT = ITEMS.length, CATEGORY_COUNT = CATEGORIES.length;

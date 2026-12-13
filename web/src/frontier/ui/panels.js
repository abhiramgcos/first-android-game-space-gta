// Frontier campaign screens as a DOM overlay above the HUD canvas: galaxy map, hangar (loadout / workshop / cargo / log),
// story comms, chapter briefings, loot toasts and confirm dialogs. Nothing here runs per frame except update(dt), which only
// advances the comms box and toasts. Full-screen panels pause the game (opts.onOpen / opts.onClose).
//   createPanels(ctx, { inv, campaign: () => Campaign, onOpen, onClose, onTravel(id), isPlaying() })
//     -> { openMap(), openHangar(tab), closeAll(), isOpen(), confirm(text, yes, opts), update(dt), clearComms() }
import { SYSTEMS, SYS, LOC } from '../game/galaxy.js';
import { CATEGORIES, CAT, ITEM, ITEMS, TIERS, MATERIALS, MAT, RECIPES, describeMods } from '../game/items.js';
import { MISSIONS, CHAPTERS, SPEAKERS } from '../game/story.js';
import { ENVIRONMENTS } from '../world/environments.js';
import { KEEP } from '../game/inventory.js';
import { ORDER, posAt, closeApproaches } from '../game/orbits.js';
import { GOODS, GOOD, STATIONS, sellPrice, buyPrice, MAT_PRICE, SHIP_UPGRADES, upgradeCost, itemPrice, itemSellPrice } from '../game/trade.js';

const CSS = `
#od-ui{position:fixed;inset:0;z-index:5;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#eaf6ff;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#od-ui *{box-sizing:border-box}
.od-comm{position:absolute;left:10px;top:32%;width:min(360px,42vw);pointer-events:none;display:none}
.od-comm.on{display:flex;gap:9px;align-items:flex-start;background:linear-gradient(135deg,rgba(8,16,32,.88),rgba(6,10,22,.7));
  border:1px solid rgba(95,227,255,.28);border-left:3px solid var(--c,#5fe3ff);border-radius:12px;padding:9px 11px}
.od-badge{flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;
  font-size:12px;letter-spacing:.04em;color:#02060c;background:var(--c,#5fe3ff);box-shadow:0 0 12px var(--c,#5fe3ff)}
.od-who{font-size:10px;font-weight:900;letter-spacing:.16em;color:var(--c,#5fe3ff);margin-bottom:2px}
.od-say{font-size:13px;line-height:1.38;font-weight:600}
.od-toasts{position:absolute;right:10px;top:31%;width:min(250px,34vw);display:flex;flex-direction:column;gap:6px;pointer-events:none}
.od-toast{background:rgba(6,12,26,.88);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--c,#fff);border-radius:10px;
  padding:6px 10px;transition:opacity .35s,transform .35s}
.od-toast.out{opacity:0;transform:translateX(30px)}
.od-toast .k{font-size:9px;font-weight:900;letter-spacing:.14em;color:var(--c,#fff)}
.od-toast .n{font-size:13px;font-weight:800}
.od-toast .s{font-size:10px;opacity:.7}
.od-ov{position:absolute;inset:0;pointer-events:auto;background:rgba(2,4,12,.88);display:flex;align-items:center;justify-content:center;
  padding:max(8px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))}
.od-panel{width:100%;height:100%;max-width:1180px;max-height:760px;display:flex;flex-direction:column;background:linear-gradient(160deg,#0c1730,#060b18);
  border:1px solid rgba(95,227,255,.3);border-radius:16px;overflow:hidden;box-shadow:0 10px 50px rgba(0,0,0,.6)}
.od-head{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.08)}
.od-title{font-weight:900;font-size:15px;letter-spacing:.14em;margin-right:6px;white-space:nowrap}
.od-title span{color:#5fe3ff}
.od-tabs{display:flex;gap:6px;flex:1;overflow-x:auto;scrollbar-width:none}
.od-tab{all:unset;cursor:pointer;padding:7px 12px;border-radius:9px;font-size:11px;font-weight:900;letter-spacing:.12em;color:rgba(234,246,255,.7);
  background:rgba(255,255,255,.05);white-space:nowrap}
.od-tab.on{color:#02060c;background:#5fe3ff}
.od-cr{font-weight:900;font-size:13px;color:#ffd25a;white-space:nowrap}
.od-x{all:unset;cursor:pointer;width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;
  background:rgba(255,255,255,.07);font-size:16px;font-weight:900}
.od-body{flex:1;display:flex;min-height:0}
.od-col{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px;-webkit-overflow-scrolling:touch}
.od-col::-webkit-scrollbar{width:5px}.od-col::-webkit-scrollbar-thumb{background:rgba(95,227,255,.3);border-radius:3px}
.od-l{flex:0 0 44%;border-right:1px solid rgba(255,255,255,.07)}
.od-r{flex:1}
.od-h2{font-size:13px;font-weight:900;letter-spacing:.14em;margin:2px 0 4px}
.od-p{font-size:12px;line-height:1.45;opacity:.78;margin:0 0 8px}
.od-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:0 13px;border-radius:9px;
  font-size:11px;font-weight:900;letter-spacing:.1em;background:linear-gradient(135deg,rgba(95,227,255,.5),rgba(120,80,255,.4));color:#fff;
  border:1px solid rgba(95,227,255,.8)}
.od-btn.alt{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.2)}
.od-btn.gold{background:linear-gradient(135deg,rgba(255,197,61,.6),rgba(255,120,40,.45));border-color:#ffc53d}
.od-btn.dis{opacity:.35;pointer-events:none}
.od-tag{display:inline-block;font-size:9px;font-weight:900;letter-spacing:.12em;padding:2px 6px;border-radius:5px;background:rgba(255,255,255,.1)}
.od-card{border:1px solid rgba(255,255,255,.1);border-left:3px solid var(--c,#5fe3ff);border-radius:11px;padding:8px 10px;margin-bottom:8px;
  background:rgba(255,255,255,.03)}
.od-card .t{display:flex;align-items:center;gap:8px;justify-content:space-between}
.od-card .nm{font-weight:900;font-size:13px;color:var(--c,#fff)}
.od-card .sub{font-size:10px;letter-spacing:.1em;font-weight:800;opacity:.6}
.od-card ul{margin:5px 0 4px 16px;padding:0;font-size:11.5px;line-height:1.4;opacity:.9}
.od-card .fl{font-size:11px;font-style:italic;opacity:.55;margin:2px 0}
.od-card .act{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center}
.od-slots{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.od-slot{all:unset;cursor:pointer;position:relative;min-height:56px;border-radius:10px;padding:5px 6px;background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;gap:3px;overflow:hidden}
.od-slot.on{border-color:#5fe3ff;background:rgba(95,227,255,.12)}
.od-slot .ab{font-size:9px;font-weight:900;letter-spacing:.08em;color:var(--k,#5fe3ff)}
.od-slot .in{font-size:10px;font-weight:800;line-height:1.15;color:var(--c,#fff);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.od-slot .in.e{opacity:.35;font-weight:700}
.od-slot .dot{position:absolute;right:5px;top:5px;width:7px;height:7px;border-radius:50%;background:#ffd25a;box-shadow:0 0 6px #ffd25a}
.od-stats{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11px;margin:8px 0 2px;opacity:.85}
.od-stats b{color:#5fe3ff;font-weight:900}
.od-map{width:100%;height:auto;display:block}
.od-sys{cursor:pointer}
.od-locs{display:flex;flex-direction:column;gap:7px}
.od-need{font-size:11px;display:flex;flex-wrap:wrap;gap:4px 10px;margin:4px 0}
.od-need .ok{color:#6dff9a}.od-need .no{color:#ff7a7a}
.od-mats{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:7px}
.od-step{font-size:12px;margin:3px 0;opacity:.6}
.od-step.cur{opacity:1;color:#ff8ae8;font-weight:800}
.od-step.done{opacity:.55;text-decoration:line-through}
.od-brief{max-width:600px;margin:auto;padding:22px 26px;background:linear-gradient(160deg,#0f1c3a,#070c1a);border:1px solid rgba(95,227,255,.4);
  border-radius:18px;text-align:center;box-shadow:0 10px 50px rgba(0,0,0,.6)}
.od-brief .ch{font-size:11px;font-weight:900;letter-spacing:.3em;color:#5fe3ff}
.od-brief .tt{font-size:26px;font-weight:900;letter-spacing:.12em;margin:6px 0 10px}
.od-brief p{font-size:13.5px;line-height:1.55;opacity:.85;margin:0 0 16px}
.od-confirm{max-width:420px;margin:auto;padding:18px 20px;background:#0c1730;border:1px solid rgba(255,255,255,.2);border-radius:14px;text-align:center}
.od-confirm p{font-size:13px;line-height:1.5;margin:0 0 14px}
@media (max-height:430px){.od-title{font-size:13px}.od-tab{padding:6px 9px;font-size:10px}.od-slot{min-height:50px}.od-col{padding:8px}}
`;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex6 = n => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);
const MON = { drake: 'Ember Drakes', leviathan: 'Void Leviathans', swarmer: 'Hive Swarms', stalker: 'Stalkers', sentinel: 'Choir Sentinels' };
const HOL = ['', 'Pirate scouts', 'Pirate patrols', 'Pirate squadrons', 'Pirate gunships', 'Corsair fleet'];

export function createPanels(ctx, opts) {
  const inv = opts.inv;
  const camp = () => opts.campaign();
  const doc = document;
  const style = doc.createElement('style'); style.textContent = CSS; doc.head.appendChild(style);
  const root = doc.createElement('div'); root.id = 'od-ui'; doc.body.appendChild(root);
  const comm = doc.createElement('div'); comm.className = 'od-comm'; root.appendChild(comm);
  const toasts = doc.createElement('div'); toasts.className = 'od-toasts'; root.appendChild(toasts);
  let ov = null;                     // current overlay element
  let kind = '';                     // 'map' | 'hangar' | 'brief' | 'confirm'
  let tab = 'loadout', selCat = 'cannon', selSys = null;
  const modalQueue = [];             // briefings waiting for the current overlay to close

  // ================= comms =================
  const lines = [];
  let cur = null, shown = 0, hold = 0;
  function pushLine(speaker, text) { lines.push({ speaker, text }); }
  function nextLine() {
    cur = lines.shift() || null; shown = 0; hold = 0;
    if (!cur) { comm.classList.remove('on'); return; }
    const sp = SPEAKERS[cur.speaker] || { name: cur.speaker, color: '#5fe3ff', tag: '··' };
    comm.style.setProperty('--c', sp.color);
    comm.innerHTML = '<div class="od-badge">' + esc(sp.tag) + '</div><div><div class="od-who">' + esc(sp.name) + '</div><div class="od-say"></div></div>';
    comm.classList.add('on');
    if (ctx.audio && ctx.audio.play) ctx.audio.play('click');
  }
  function updateComms(dt) {
    const playing = opts.isPlaying ? opts.isPlaying() : true;
    if (!playing || ov) { if (cur) comm.classList.remove('on'); return; }
    if (!cur) { if (lines.length) nextLine(); return; }
    comm.classList.add('on');
    if (shown < cur.text.length) {
      shown = Math.min(cur.text.length, shown + dt * 55);
      const el = comm.querySelector('.od-say');
      if (el) el.textContent = cur.text.slice(0, Math.ceil(shown));
      return;
    }
    hold += dt;
    if (hold > (lines.length > 2 ? 1.1 : 2.2) + cur.text.length * 0.028) nextLine();     // catch up when lines pile up
  }
  function skipLine() { if (cur && shown < cur.text.length) shown = cur.text.length; else if (cur) nextLine(); }

  // ================= toasts =================
  function toast(e) {
    const t = doc.createElement('div');
    t.className = 'od-toast'; t.style.setProperty('--c', e.color || '#fff');
    if (e.kind === 'item') t.innerHTML = '<div class="k">' + (e.crafted ? 'FORGED' : e.isNew ? 'NEW ' + esc(e.tier) : esc(e.tier)) + '</div><div class="n">' + esc(e.name) +
      '</div><div class="s">' + esc(e.cat) + (e.isNew ? ' · open the HANGAR' : ' · duplicate') + '</div>';
    else if (e.kind === 'good') t.innerHTML = '<div class="k">CARGO</div><div class="n">+' + e.n + ' ' + esc(e.name) + '</div><div class="s">hold ' + e.used + ' / ' + e.cap + ' · sell at a trading station</div>';
    else t.innerHTML = '<div class="k">MATERIAL</div><div class="n">+' + e.n + ' ' + esc(e.name) + '</div><div class="s">in the hold: ' + e.total + '</div>';
    toasts.appendChild(t);
    while (toasts.children.length > 4) toasts.removeChild(toasts.firstChild);
    setTimeout(() => t.classList.add('out'), 3600);
    setTimeout(() => t.remove(), 4000);
  }

  // ================= overlays =================
  function openOverlay(k, html) {
    if (ov) ov.remove();
    ov = doc.createElement('div'); ov.className = 'od-ov'; ov.innerHTML = html; root.appendChild(ov);
    kind = k;
    ov.addEventListener('click', onClick);
    if (opts.onOpen) opts.onOpen(k);
  }
  function closeAll() {
    if (!ov) return;
    const was = kind === 'confirm' && confirmPrev ? confirmPrev : kind;
    ov.remove(); ov = null; kind = '';
    if (modalQueue.length) { const m = modalQueue.shift(); m(); return; }
    if (opts.onClose) opts.onClose(was);
  }
  function head(title, tabs, active, tabAct, closeLabel) {
    const s = camp() ? camp().state : inv.state;
    return '<div class="od-head"><div class="od-title">' + title + '</div><div class="od-tabs">' +
      (tabs || []).map(([id, label]) => '<button class="od-tab' + (id === active ? ' on' : '') + '" data-act="' + (tabAct || 'tab') + '" data-v="' + id + '">' + label + '</button>').join('') +
      '</div><div class="od-cr">◆ ' + Math.round(s.credits).toLocaleString('en-US') + '</div>' +
      (closeLabel ? '<button class="od-btn" data-act="close">' + closeLabel + '</button>' : '<button class="od-x" data-act="close">✕</button>') + '</div>';
  }
  function onClick(ev) {
    const b = ev.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act, v = b.dataset.v;
    if (ctx.audio && ctx.audio.play) ctx.audio.play('click');
    switch (act) {
      case 'close':
        if (kind === 'hangar' && stHangar) { stHangar = false; kind = 'station'; renderStation(); break; }   // back to the station
        closeAll(); break;
      case 'tab': tab = v; renderHangar(); break;
      case 'slot': selCat = v; inv.state.fresh = inv.state.fresh || {}; renderHangar(); break;
      case 'equip': camp().equip(v); renderHangar(); break;
      case 'scrap': {
        const it = ITEM[v], val = inv.scrapValue(v);
        const go = () => { camp().scrap(v); renderHangar(); };
        if (it.tier >= 3) confirm('Scrap ' + it.name + ' for ' + val.credits + ' credits and ' + val.scrap + ' salvage parts?', go, { back: () => renderHangar() });
        else go();
        break;
      }
      case 'craft': { const id = camp().craft(v); if (id) { selCat = ITEM[id].cat; } renderHangar(); break; }
      case 'sys': selSys = v; renderMap(); break;
      case 'warp': { const r = camp().canTravel(v); if (r.ok) { closeAll(); opts.onTravel(v); } break; }
      case 'cruise': { const r = camp().canTravel(v); if (r.ok) { closeAll(); (opts.onCruise || opts.onTravel)(v); } break; }
      case 'yes': case 'no': {
        const f = act === 'yes' ? confirmYes : confirmBack, prev = confirmPrev;
        confirmYes = confirmBack = confirmPrev = null;
        if (prev) { kind = prev; if (f) f(); else closeAll(); }      // a confirm inside a panel: back to that panel
        else { closeAll(); if (f) f(); }
        break;
      }
      case 'brief': closeAll(); break;
      // ---- station ----
      case 'stab': stTab = v; renderStation(); break;
      case 'buyg': camp().buyGood(stId, v, +b.dataset.n || 1); renderStation(); break;
      case 'sellg': camp().sellGood(stId, v, +b.dataset.n || 1); renderStation(); break;
      case 'sellm': camp().sellMat(v, +b.dataset.n || 1); renderStation(); break;
      case 'buyi': camp().buyItem(stId, v); renderStation(); break;
      case 'selli': camp().sellItem(v); renderStation(); break;
      case 'upg': camp().buyUpgrade(v); renderStation(); break;
      case 'repair': camp().repair(); renderStation(); break;
      case 'tohangar': stHangar = true; tab = 'loadout'; kind = 'hangar'; renderHangar(); break;
      case 'berth': if (opts.onBerth) opts.onBerth(); break;
      case 'range': if (ctx.openReach) { closeAll(); setTimeout(() => ctx.openReach.startRange(v), 0); } break;
      case 'jobtake': if (ctx.openReach) ctx.openReach.accept(v, stId); renderStation(); break;
      case 'orpick': { const f = choiceCb; choiceCb = null; closeAll(); if (f) f(v); break; }
      case 'oract': if (ctx.openReach) ctx.openReach.activate(v); renderHangar(); break;
      case 'orpin': if (ctx.openReach) ctx.openReach.setPin(v); renderHangar(); break;
      case 'oropt': if (ctx.settings) { ctx.settings[v] = !ctx.settings[v]; if (opts.saveSettings) opts.saveSettings(); } renderHangar(); break;
      case 'orgoal': if (ctx.openReach) { const [k2, id2] = (v || '').split(':'); ctx.openReach.setGoal(k2 ? { kind: k2, id: id2 } : null); } renderHangar(); break;
      case 'jobdrop': if (ctx.openReach) confirm('Abandon this job? The client keeps waiting.', () => { ctx.openReach.abandon(); renderStation(); }, { back: () => renderStation() }); break;
    }
  }

  // ================= trading station (docked) =================
  let stId = null, stTab = 'trade', stHangar = false;
  function openStation(id, tabId) { stId = id; stTab = tabId || (ctx.openReach && ctx.openReach.jobsAt(id).some(j => j.status === 'offer') ? 'jobs' : 'trade'); stHangar = false; openOverlay('station', ''); renderStation(); }
  function priceTag(p) { return '<b style="color:#ffd25a">' + p.toLocaleString('en-US') + '</b>'; }
  function renderStation() {
    if (!ov || kind !== 'station') return;
    const C = camp(), S = inv.state, st = STATIONS[stId];
    const OR = ctx.openReach;
    const tabs = [['jobs', 'JOBS'], ['trade', 'TRADE'], ['outfit', 'OUTFITTER'], ['yard', 'SHIPYARD']];
    let left = '', right = '';
    if (stTab === 'jobs') {
      // Open Reach: the job board (game/openreach.js)
      const list = OR ? OR.jobsAt(stId) : [], cur = OR ? OR.job : null;
      const careers = OR ? OR.careers() : [];
      left = '<div class="od-h2">JOB BOARD</div><p class="od-p">Work posted by Guild dispatch and the locals. Pay on completion; early pays more. Higher career ranks pay better, and long hauls pay more while the planets are far apart.</p>' +
        (cur ? '<div class="od-card" style="--c:#ffc857"><div class="nm">ACTIVE · ' + esc(cur.title) + '</div><div class="sub">' + esc(cur.detail || '') +
          '</div><div class="act"><button class="od-btn alt" data-act="jobdrop">ABANDON</button></div></div>' : '<p class="od-p">No active job.</p>') +
        '<div class="od-h2" style="font-size:11px">CAREERS</div><div class="od-stats" style="flex-wrap:wrap">' + careers.map(c => '<span>' + esc(c.name) + ' <b>R' + c.rank + '</b> (' + c.n + ')</span>').join('') + '</div>';
      right = list.map(J => '<div class="od-card" style="--c:#ffc857"><div class="t"><div><div class="nm">' + esc(J.title) +
        ' <span class="od-tag">' + J.length + '</span>' + (J.kind ? ' <span class="od-tag">' + esc(J.kind.toUpperCase()) + '</span>' : '') + '</div><div class="sub">' + (J.client ? 'FOR ' + esc(J.client.toUpperCase()) + ' · ' : '') + J.pay + ' CR' + (J.early ? ' · +' + J.early + ' IF EARLY' : '') + '</div></div>' +
        (J.status === 'offer' ? '<button class="od-btn" data-act="jobtake" data-v="' + esc(J.key) + '">ACCEPT</button>'
          : '<span class="od-tag">' + (J.status === 'active' ? 'ACTIVE' : J.status === 'done' ? 'DONE' : 'FINISH YOUR JOB FIRST') + '</span>') +
        '</div><div class="fl" style="font-style:normal">' + esc(J.desc) + '</div></div>').join('') || '<p class="od-p">Nothing posted here today.</p>';
    } else if (stTab === 'trade') {
      left = '<div class="od-h2">' + esc(st.name) + '</div><p class="od-p">' + esc(st.owner) + '. Sell what you found in wrecks and caches; buy cheap here, sell where it\'s wanted.</p>' +
        '<p class="od-p">Cargo hold: <b>' + inv.cargoUsed() + ' / ' + inv.cargoCap() + '</b> (bigger hold: SHIPYARD → Cargo Bay)</p>' +
        '<div class="od-h2" style="font-size:11px">SELL MATERIALS</div>' +
        (MATERIALS.filter(m => inv.mat(m.id) > 0 && MAT_PRICE[m.id]).map(m => '<div class="od-card" style="--c:' + m.color + '"><div class="t"><div><div class="nm">' + esc(m.name) +
          ' ×' + inv.mat(m.id) + '</div><div class="sub">' + MAT_PRICE[m.id] + ' each</div></div><div class="act" style="margin:0">' +
          '<button class="od-btn alt" data-act="sellm" data-v="' + m.id + '" data-n="1">SELL 1</button>' +
          '<button class="od-btn alt" data-act="sellm" data-v="' + m.id + '" data-n="999">ALL</button></div></div></div>').join('') || '<p class="od-p">No materials.</p>') +
        '<p class="od-p" style="font-size:11px">Keep the rare ones: the Workshop needs them for mythic gear.</p>';
      right = GOODS.map(g => {
        const sp = sellPrice(stId, g.id), bp = buyPrice(stId, g.id), have = inv.good(g.id), dem = (st.demand && st.demand[g.id]) || 1;
        const tag = dem > 1.05 ? '<span class="od-tag" style="background:#6dff9a;color:#000">WANTED</span>' : dem < 0.95 ? '<span class="od-tag" style="background:#58b6ff;color:#000">CHEAP</span>' : '';
        return '<div class="od-card" style="--c:' + g.color + '"><div class="t"><div><div class="nm">' + esc(g.name) + ' ' + tag + '</div><div class="sub">' +
          (sp ? 'SELL ' + sp + ' · BUY ' + bp : 'NOT TRADED HERE') + ' · YOU HAVE ' + have + '</div></div><div class="act" style="margin:0">' +
          (sp && have ? '<button class="od-btn" data-act="sellg" data-v="' + g.id + '" data-n="999">SELL ALL</button>' : '') +
          (bp ? '<button class="od-btn alt" data-act="buyg" data-v="' + g.id + '" data-n="1">BUY 1</button>' : '') + '</div></div>' +
          '<div class="fl" style="font-style:normal">' + esc(g.desc) + '</div></div>';
      }).join('');
    } else if (stTab === 'outfit') {
      const stock = C.stationStock(stId);
      left = '<div class="od-h2">OUTFITTER</div><p class="od-p">New stock every visit. Better gear further out: the stock follows the danger of this system.</p>' +
        '<div class="od-h2" style="font-size:11px">SELL YOUR SPARE GEAR</div>' +
        (Object.keys(S.items).filter(id => ITEM[id] && (!inv.isEquipped(id) || S.items[id] > 1) && !(KEEP[id] && S.items[id] <= 1)).map(id => {
          const it = ITEM[id];
          return '<div class="od-card" style="--c:' + TIERS[it.tier].color + '"><div class="t"><div><div class="nm">' + esc(it.name) + (S.items[id] > 1 ? ' ×' + S.items[id] : '') +
            '</div><div class="sub">' + TIERS[it.tier].name + ' · ' + esc(CAT[it.cat].name) + '</div></div><button class="od-btn alt" data-act="selli" data-v="' + id + '">SELL ' + itemSellPrice(it) + '</button></div></div>';
        }).join('') || '<p class="od-p">Nothing spare to sell.</p>');
      right = stock.map(id => {
        const it = ITEM[id], p = itemPrice(it);
        return itemCard(id).replace(/<\/div>$/, '') + '<div class="act" style="display:flex;gap:6px;margin-top:6px;align-items:center"><button class="od-btn' + (S.credits >= p ? '' : ' dis') +
          '" data-act="buyi" data-v="' + id + '">BUY ' + p.toLocaleString('en-US') + '</button>' + (inv.has(id) ? '<span class="od-tag">OWNED ×' + inv.count(id) + '</span>' : '') + '</div></div>';
      }).join('');
    } else {
      const rc = C.repairCost(), p = ctx.player;
      left = '<div class="od-h2">SHIPYARD</div><p class="od-p">Repairs, and permanent upgrades to the ship itself. They stack with your fitted gear.</p>' +
        '<div class="od-card" style="--c:#6dff9a"><div class="nm">REPAIR & RESTOCK</div><div class="sub">HULL ' + Math.round(p.hull) + '/' + Math.round(p.maxHull) +
        ' · MISSILES ' + p.missiles + '/' + p.maxMissiles + '</div><div class="act"><button class="od-btn' + (rc > 0 && S.credits >= rc ? '' : ' dis') + '" data-act="repair">' +
        (rc > 0 ? 'REPAIR ' + rc.toLocaleString('en-US') : 'ALL GOOD') + '</button></div></div>' +
        '<p class="od-p">Gear is fitted in your HANGAR.</p><button class="od-btn alt" data-act="tohangar">OPEN HANGAR</button>';
      right = SHIP_UPGRADES.map(u => {
        const lv = S.ship[u.id] | 0, maxed = lv >= u.max, c = maxed ? 0 : upgradeCost(u, lv);
        return '<div class="od-card" style="--c:#5fe3ff"><div class="t"><div><div class="nm">' + esc(u.name) + '</div><div class="sub">LEVEL ' + lv + ' / ' + u.max + ' · ' + esc(u.unit) +
          ' PER LEVEL</div></div>' + (maxed ? '<span class="od-tag">MAX</span>' : '<button class="od-btn' + (S.credits >= c ? '' : ' dis') + '" data-act="upg" data-v="' + u.id + '">' + c.toLocaleString('en-US') + '</button>') +
          '</div><div style="display:flex;gap:4px;margin-top:6px">' + Array.from({ length: u.max }, (_, i) => '<span style="flex:1;height:5px;border-radius:3px;background:' + (i < lv ? '#5fe3ff' : 'rgba(255,255,255,.12)') + '"></span>').join('') + '</div></div>';
      }).join('');
    }
    if (opts.onBerth && !(opts.inBerth && opts.inBerth())) left = '<button class="od-btn alt" style="margin-bottom:8px" data-act="berth">WALK TO THE COUNTER</button>' + left;
    ov.innerHTML = '<div class="od-panel">' + head('DOCKED · <span>' + esc(st.name) + '</span>', tabs, stTab, 'stab', opts.inBerth && opts.inBerth() ? 'BACK' : 'UNDOCK') +
      '<div class="od-body"><div class="od-col od-l">' + left + '</div><div class="od-col od-r">' + right + '</div></div></div>';
  }

  // ================= galaxy map =================
  function openMap() { selSys = LOC[camp().location].sys; openOverlay('map', ''); renderMap(); }
  function envColor(L) {
    if (L.kind === 'belt') return '#9aa4b4';
    const E = ENVIRONMENTS[L.env], st = E && E.planetLook && (E.planetLook.stops || E.planetLook.land);
    let c = st ? st[Math.floor(st.length * 0.6)][1] : 0x888888;
    // approximate the variant's hue shift for the swatch
    return hueShift(hex6(c), (L.variant && L.variant.hue) || 0);
  }
  function renderMap() {
    if (kind !== 'map' || !ov) return;
    const C = camp(), S = C.state, here = LOC[C.location], unlocked = C.unlockedChapter();
    const st = C.step, target = st ? (st.to || st.at) : null;
    const tgtSys = target ? LOC[target].sys : null;
    // star map (SVG, 0..100 × 0..60)
    let svg = '<svg class="od-map" viewBox="0 0 100 62" xmlns="http://www.w3.org/2000/svg">';
    svg += '<defs><radialGradient id="odg"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    for (let i = 0; i < 70; i++) { const x = (i * 37.7) % 100, y = (i * 23.3 + (i * i) % 17) % 62; svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (0.12 + (i % 3) * 0.08) + '" fill="#cfe6ff" opacity="' + (0.25 + (i % 4) * 0.12) + '"/>'; }
    for (let i = 1; i < SYSTEMS.length; i++) {
      const a = SYSTEMS[i - 1].map, b = SYSTEMS[i].map;
      svg += '<line x1="' + a[0] * 100 + '" y1="' + a[1] * 62 + '" x2="' + b[0] * 100 + '" y2="' + b[1] * 62 + '" stroke="#5fe3ff" stroke-width="0.25" stroke-dasharray="1 1" opacity="0.45"/>';
    }
    // the Veil
    let vp = 'M53 2';
    for (let y = 2; y <= 60; y += 4) vp += ' L' + (53 + Math.sin(y * 0.9) * 1.6).toFixed(2) + ' ' + y;
    svg += '<path d="' + vp + '" stroke="#c77dff" stroke-width="0.9" fill="none" opacity="0.55"/><text x="54.5" y="6" font-size="2.4" fill="#c77dff" font-weight="900" letter-spacing="0.3">THE VEIL</text>';
    for (const sys of SYSTEMS) {
      const [mx, my] = sys.map, cx = mx * 100, cy = my * 62;
      const col = 'rgb(' + sys.rgb.map(v => Math.round(Math.min(1, v) * 255)).join(',') + ')';
      const locked = sys.chapter > unlocked || (sys.veil && !inv.has('b_hyper'));
      svg += '<g class="od-sys" data-act="sys" data-v="' + sys.id + '" opacity="' + (locked ? 0.45 : 1) + '">';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="transparent"/>';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4.2" fill="url(#odg)" opacity="0.35"/>';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="1.9" fill="' + col + '"/>';
      if (sys.id === here.sys) svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="none" stroke="#5fe3ff" stroke-width="0.45"/>';
      if (sys.id === selSys) svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4.6" fill="none" stroke="#fff" stroke-width="0.3" stroke-dasharray="0.8 0.6"/>';
      if (sys.id === tgtSys) svg += '<circle cx="' + cx + '" cy="' + cy + '" r="5.6" fill="none" stroke="#ff4fd8" stroke-width="0.35"/>';
      svg += '<text x="' + cx + '" y="' + (cy + 6.4) + '" font-size="2.5" fill="#eaf6ff" text-anchor="middle" font-weight="900" letter-spacing="0.15">' + esc(sys.name) + '</text>';
      svg += '<text x="' + cx + '" y="' + (cy + 9.2) + '" font-size="1.9" fill="' + (locked ? '#ff9a9a' : '#9fe6ff') + '" text-anchor="middle">' +
        (locked ? (sys.veil && !inv.has('b_hyper') && sys.chapter <= unlocked ? 'NEEDS HYPER BOOSTER' : 'LOCKED') : 'CHAPTER ' + sys.chapter) + '</text>';
      svg += '</g>';
    }
    svg += '</svg>';
    const sys = SYS[selSys];
    const OR = ctx.openReach, pins = OR ? OR.pinTargets() : {}, clock = OR ? OR.clock : 0;
    let right = '<div class="od-h2" style="color:rgb(' + sys.rgb.map(v => Math.round(Math.min(1, v) * 255)).join(',') + ')">' + esc(sys.name) + '</div>' +
      '<p class="od-p">' + esc(sys.desc) + ' <span class="od-tag">' + esc(sys.star.toUpperCase()) + ' STAR</span></p>' + (OR ? orbitSvg(selSys, clock, pins) : '') + '<div class="od-locs">';
    for (const id of sys.locations) {
      const L = LOC[id], r = C.canTravel(id);
      const mons = (L.orbit.monsters || []).concat(L.kind === 'planet' ? L.surface.monsters : []).map(m => m[0]);
      const threats = [...new Set(mons)].map(m => MON[m]).concat(L.orbit.hollow ? [HOL[L.orbit.hollow]] : []).filter(Boolean).join(' · ') || 'Quiet';
      const col = envColor(L);
      right += '<div class="od-card" style="--c:' + col + '"><div class="t"><div><div class="nm">' + esc(L.name) +
        (id === target ? ' <span class="od-tag" style="background:#ff4fd8;color:#000">MISSION</span>' : '') +
        (STATIONS[id] ? ' <span class="od-tag" style="background:#ffd24a;color:#000">' + esc(STATIONS[id].name) + '</span>' : '') + '</div><div class="sub">' +
        esc(L.kind === 'belt' ? 'ASTEROID BELT' : L.title.toUpperCase()) + ' · ' + '★'.repeat(L.danger) + '</div></div>' +
        (OR && pins.lead === id ? ' <span class="od-tag" style="background:#ff4fd8;color:#000">LEAD</span>' : '') + (OR && pins.job === id ? ' <span class="od-tag" style="background:#ffc857;color:#000">JOB</span>' : '') +
        (r.ok ? (OR && LOC[id].sys === LOC[C.location].sys
          ? '<span style="display:flex;gap:4px"><button class="od-btn" data-act="cruise" data-v="' + id + '">CRUISE ' + OR.cruiseTime(C.location, id) + 's</button><button class="od-btn alt" data-act="warp" data-v="' + id + '">WARP</button></span>'
          : '<button class="od-btn" data-act="warp" data-v="' + id + '">' + (OR && OR.express(C.location, id) ? 'EXPRESS' : OR && OR.jumpFee(C.location, id) ? 'JUMP ' + OR.jumpFee(C.location, id) : 'WARP') + '</button>')
          : '<span class="od-tag"' + (r.here ? ' style="background:#5fe3ff;color:#02060c"' : '') + '>' + esc(r.here ? 'YOU ARE HERE' : 'LOCKED') + '</span>') +
        '</div><p class="od-p" style="margin:4px 0 0">' + esc(L.desc) + '</p><div class="sub" style="margin-top:3px">' + esc(threats.toUpperCase()) +
        ' · ' + (L.kind === 'belt' ? L.orbit.derelicts : L.orbit.derelicts + L.surface.derelicts) + ' DERELICTS</div>' +
        (!r.ok && !r.here ? '<div class="sub" style="color:#ff9a9a;margin-top:3px">' + esc(r.reason) + '</div>' : '') + '</div>';
    }
    right += '</div>';
    ov.innerHTML = '<div class="od-panel">' + head('GALAXY <span>MAP</span>', [], '') +
      '<div class="od-body"><div class="od-col od-l">' + svg + '<p class="od-p" style="margin-top:6px">You are at <b>' + esc(here.name) + '</b>, ' +
      esc(SYS[here.sys].name) + '. Tap a star system, then CRUISE to a planet or belt in this system (signals on the way) or WARP straight there (the same time passes).' + (target ? ' Mission target: <b style="color:#ff8ae8">' + esc(LOC[target].name) + '</b>.' : '') +
      '</p></div><div class="od-col od-r">' + right + '</div></div></div>';
  }

  // the system's orbits right now (Open Reach): bodies, pins, close approaches
  function orbitSvg(sysId, t, pins) {
    const ids = ORDER[sysId] || [];
    let g = '<svg viewBox="-6.2 -6 15.4 12" style="width:100%;max-width:330px;display:block;margin:0 auto 6px" xmlns="http://www.w3.org/2000/svg"><circle cx="0" cy="0" r="0.45" fill="#ffe9a0"/>';
    const P = {};
    ids.forEach((id, i) => {
      const r = 1 + i * 0.85, p = posAt(id, t, { x: 0, y: 0 }), L = LOC[id];
      P[id] = p;
      g += '<circle cx="0" cy="0" r="' + r + '" fill="none" stroke="#5fe3ff" stroke-width="0.03" opacity="0.35"' + (L.kind === 'belt' ? ' stroke-dasharray="0.15 0.12"' : '') + '/>';
    });
    for (const [a, b] of closeApproaches(sysId, t)) g += '<line x1="' + P[a].x + '" y1="' + P[a].y + '" x2="' + P[b].x + '" y2="' + P[b].y + '" stroke="#6dff9a" stroke-width="0.06" stroke-dasharray="0.15 0.1"/>';
    ids.forEach(id => {
      const p = P[id], L = LOC[id], here = camp() && camp().location === id;
      g += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (L.kind === 'belt' ? 0.16 : 0.24) + '" fill="' + envColor(L) + '"/>';
      if (here) g += '<circle cx="' + p.x + '" cy="' + p.y + '" r="0.42" fill="none" stroke="#5fe3ff" stroke-width="0.07"/>';
      if (pins.lead === id) g += '<circle cx="' + p.x + '" cy="' + p.y + '" r="0.55" fill="none" stroke="#ff4fd8" stroke-width="0.07"/>';
      if (pins.job === id) g += '<circle cx="' + p.x + '" cy="' + p.y + '" r="0.68" fill="none" stroke="#ffc857" stroke-width="0.06" stroke-dasharray="0.12 0.1"/>';
      g += '<text x="' + (p.x + 0.35) + '" y="' + (p.y - 0.3) + '" font-size="0.42" fill="#cfe6ff">' + esc(L.name) + '</text>';
    });
    g += '</svg>';
    let note = '';
    if (pins.lead && pins.job && pins.lead === pins.job) note = '<p class="od-p" style="color:#6dff9a;text-align:center">Both your pins lead to ' + esc(LOC[pins.lead].name) + '.</p>';
    const ca = closeApproaches(sysId, t);
    if (ca.length) note += '<p class="od-p" style="text-align:center;opacity:.85">Close approach: ' + ca.map(([a, b]) => esc(LOC[a].name) + ' · ' + esc(LOC[b].name)).join(', ') + ' (sprint jobs on the boards)</p>';
    return g + note;
  }

  // ================= hangar =================
  function openHangar(t) { if (t) tab = t; openOverlay('hangar', ''); renderHangar(); }
  function itemCard(id, opt) {
    const it = ITEM[id], tier = TIERS[it.tier], n = inv.count(id), eq = inv.isEquipped(id);
    const fx = describeMods(it.mods).map(s => '<li>' + esc(s) + '</li>').join('');
    let act = '';
    if (opt && opt.buttons) {
      act = '<div class="act">' + (eq ? '<span class="od-tag" style="background:#5fe3ff;color:#02060c">FITTED</span>'
        : '<button class="od-btn" data-act="equip" data-v="' + id + '">EQUIP</button>');
      if ((!eq || n > 1) && !(KEEP[id] && n <= 1)) { const v = inv.scrapValue(id); act += '<button class="od-btn alt" data-act="scrap" data-v="' + id + '">SCRAP +' + v.credits + '</button>'; }
      if (n > 1) act += '<span class="od-tag">×' + n + '</span>';
      if (inv.state.fresh[id]) act += '<span class="od-tag" style="background:#ffd25a;color:#000">NEW</span>';
      act += '</div>';
    }
    return '<div class="od-card" style="--c:' + tier.color + '"><div class="t"><div><div class="nm">' + esc(it.name) + '</div><div class="sub">' + tier.name + ' · ' +
      esc(CAT[it.cat].name) + '</div></div></div><ul>' + fx + '</ul>' + (it.flavor ? '<div class="fl">' + esc(it.flavor) + '</div>' : '') + act + '</div>';
  }
  function shipStats() {
    const p = ctx.player, s = p && p.stats;
    if (!s) return '';
    const K = (ctx.gear && ctx.gear.K) || {};
    const parts = [['HULL', Math.round(s.maxHull)], ['SHIELD', Math.round(s.maxShield)], ['DAMAGE', s.damage.toFixed(1)], ['FIRE', s.fireRate.toFixed(1) + '/s'],
      ['SPEED', Math.round(s.cruise)], ['BOOST', Math.round(s.boostSpeed)], ['MISSILES', s.maxMissiles], ['ARMOR', Math.round((s.armor || 0) * 100) + '%']];
    if (K.crit) parts.push(['CRIT', Math.round(K.crit * 100) + '%']);
    if (K.dodge) parts.push(['DODGE', Math.round(K.dodge * 100) + '%']);
    if (s.hullRegen) parts.push(['REPAIR', s.hullRegen.toFixed(1) + '/s']);
    if (K.drones) parts.push(['DRONES', K.drones]);
    return '<div class="od-stats">' + parts.map(([a, b]) => '<span>' + a + ' <b>' + b + '</b></span>').join('') + '</div>';
  }
  function renderHangar() {
    if (kind !== 'hangar' || !ov) return;
    const S = inv.state;
    const tabs = [['loadout', 'LOADOUT'], ['workshop', 'WORKSHOP'], ['cargo', 'CARGO'], ['log', 'STORY LOG']];
    if (ctx.openReach) tabs.push(['journal', 'JOURNAL'], ['cabin', 'CABIN']);
    let left = '', right = '';
    if (tab === 'journal' && ctx.openReach) {
      const OR = ctx.openReach, am = OR.activeMission, gi = OR.goalInfo(), pin = OR.pin, j = OR.job;
      left = '<div class="od-h2">PINS</div><p class="od-p">Pin one story lead to the HUD, and one personal goal. The map shows where both point.</p>' +
        '<div class="act" style="display:flex;gap:6px;margin-bottom:8px"><button class="od-btn' + (pin === 'story' ? '' : ' alt') + '" data-act="orpin" data-v="story">MAIN STORY</button>' +
        '<button class="od-btn' + (pin === 'region' ? '' : ' alt') + (am ? '' : ' dis') + '" data-act="orpin" data-v="region">REGIONAL STORY</button></div>' +
        (am ? '<div class="od-card" style="--c:#ff4fd8"><div class="nm">◆ ' + esc(am.title) + '</div><div class="sub">' + esc(am.text) + '</div></div>' : '<p class="od-p">No regional story active.</p>') +
        (j ? '<div class="od-card" style="--c:#ffc857"><div class="nm">JOB · ' + esc(j.title) + '</div><div class="sub">' + esc(j.detail || '') + '</div></div>' : '') +
        '<div class="od-h2" style="font-size:11px">PERSONAL GOAL</div>' +
        (gi ? '<div class="od-card" style="--c:#6dff9a"><div class="nm">' + esc(gi.text) + '</div>' + (gi.progress != null ? '<div style="height:5px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:6px"><div style="height:5px;border-radius:3px;background:#6dff9a;width:' + Math.round(gi.progress * 100) + '%"></div></div>' : '') +
          '<div class="act"><button class="od-btn alt" data-act="orgoal" data-v="">CLEAR</button></div></div>' : '<p class="od-p">No goal pinned. Pick one:</p>') +
        '<div class="od-need" style="font-size:11px">' + SHIP_UPGRADES.map(u => '<button class="od-btn alt" style="margin:2px" data-act="orgoal" data-v="upgrade:' + u.id + '">' + esc(u.name) + '</button>').join('') +
        OR.careers().map(c => '<button class="od-btn alt" style="margin:2px" data-act="orgoal" data-v="career:' + c.id + '">' + esc(c.name) + ' rank</button>').join('') + '</div>' +
        '<div class="od-h2" style="font-size:11px">OPTIONS</div><div class="act" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
          [['slowOrbits', 'SLOW ORBITS'], ['relaxed', 'RELAXED TIMERS'], ['easyDock', 'EASY MANUAL DOCKING'], ['hidePerf', 'HIDE PERF PANEL']].map(([k3, l3]) => '<button class="od-btn' + (ctx.settings && ctx.settings[k3] ? '' : ' alt') + '" data-act="oropt" data-v="' + k3 + '">' + l3 + (ctx.settings && ctx.settings[k3] ? ' ✓' : '') + '</button>').join('') + '</div>' +
        '<div class="od-h2" style="font-size:11px">PEOPLE</div>' + (OR.people().map(pp => '<div class="od-step">' + esc(pp.name) + ' · <span style="opacity:.7">' + esc(pp.role) + '</span> · ' +
          (pp.rel >= 3 ? 'OWES YOU' : pp.rel >= 2 ? 'TRUSTED' : 'KNOWN') + '</div>').join('') || '<p class="od-p">Nobody yet.</p>');
      right = OR.regions().map(({ r, open, missions }) => '<div class="od-card" style="--c:' + r.color + '"><div class="nm">' + esc(SYS[r.sys].name) + ' · ' + esc(r.title) + '</div>' +
        (open ? missions.map(({ m, status }) => '<div class="od-step' + (status === 'active' ? ' cur' : status === 'done' ? ' done' : '') + '">' +
          (status === 'done' ? '✓ ' : status === 'active' ? '▸ ' : '· ') + m.n + '. ' + esc(status === 'locked' ? '???' : m.title) +
          (status === 'available' || status === 'paused' ? ' <button class="od-btn alt" style="padding:2px 8px;font-size:10px" data-act="oract" data-v="' + m.id + '">SET ACTIVE</button>' : '') + '</div>' +
          (status === 'active' || status === 'available' ? '<div class="fl" style="font-style:normal;margin:0 0 4px 14px">' + esc(m.brief) + '</div>' : '')).join('')
          : '<div class="sub">Opens after original mission ' + r.opensAfter + (r.opensAfter >= 24 ? ' (the ending)' : '') + '</div>') + '</div>').join('');
    } else if (tab === 'cabin' && ctx.openReach) {
      const OR = ctx.openReach, sv = OR.souvenirs(), eq = S.equipped, fav = eq.cannon && ITEM[eq.cannon];
      left = '<div class="od-h2">THE KESTREL\'S CABIN</div><p class="od-p">A locker, a shelf, and the ship\'s terminal. Walk it from your berth at any station (USE at the counter), or read it here.</p>' +
        '<div class="od-card" style="--c:#5fe3ff"><div class="nm">LOCKER</div><div class="sub">' + (fav ? 'Hanging up: ' + esc(fav.name) : 'Empty') + '</div></div>' +
        '<div class="od-h2" style="font-size:11px">TERMINAL · RADIO LOG</div>' + (radioLog.slice(-12).reverse().map(l => '<div class="od-step"><b>' + esc((SPEAKERS[l[0]] || { name: l[0] }).name) + '</b>: ' + esc(l[1]) + '</div>').join('') || '<p class="od-p">No messages yet.</p>');
      right = '<div class="od-h2">THE SHELF</div><p class="od-p">One keepsake from every regional story, and a trinket for every career rank.</p>' +
        (sv.length ? sv.map(x => '<div class="od-card" style="--c:#ffd25a"><div class="nm">' + esc(x.name) + '</div><div class="fl" style="font-style:normal">' + esc(x.desc) + '</div></div>').join('') : '<p class="od-p">The shelf is empty. Finish a regional story.</p>');
    } else if (tab === 'loadout') {
      left = '<div class="od-slots">' + CATEGORIES.map(c => {
        const id = S.equipped[c.id], it = id && ITEM[id];
        const fresh = Object.keys(S.fresh).some(f => ITEM[f] && ITEM[f].cat === c.id);
        return '<button class="od-slot' + (c.id === selCat ? ' on' : '') + '" data-act="slot" data-v="' + c.id + '" style="--k:' + c.color + ';--c:' + (it ? TIERS[it.tier].color : '#fff') + '">' +
          '<span class="ab">' + c.abbr + ' · ' + esc(c.name.split(' ')[0]) + '</span><span class="in' + (it ? '' : ' e') + '">' + esc(it ? it.name : 'empty') + '</span>' +
          (fresh ? '<span class="dot"></span>' : '') + '</button>';
      }).join('') + '</div>' + shipStats() +
        '<p class="od-p" style="margin-top:6px">' + inv.ownedCount() + ' / ' + ITEMS.length + ' upgrades collected · fit one per slot. Loot comes from derelicts, monsters and bosses.</p>' + rangeCard();
      const c = CAT[selCat], owned = inv.ownedIn(selCat);
      right = '<div class="od-h2" style="color:' + c.color + '">' + esc(c.name) + '</div><p class="od-p">' + esc(c.desc) + '</p>' +
        (owned.length ? owned.map(id => itemCard(id, { buttons: true })).join('') : '<p class="od-p">Nothing here yet. Salvage derelicts and hunt monsters to find ' + esc(c.name.toLowerCase()) + '.</p>');
      for (const id of owned) delete S.fresh[id];
    } else if (tab === 'workshop') {
      left = '<div class="od-h2">BRANN\'S WORKSHOP</div><p class="od-p">Brann forges mythic gear from monster parts, pirate power cores and salvage, and ships it to you wherever you are. ' +
        'Materials drop from monsters (Drake Scales, Void Pearls, Choir Shards…) and derelicts.</p>' + matList(true);
      right = RECIPES.map(r => {
        const it = r.item && ITEM[r.item], can = inv.canCraft(r.id);
        const needs = Object.entries(r.needs).map(([m, n]) => '<span class="' + (inv.mat(m) >= n ? 'ok' : 'no') + '">' + esc(MAT[m].name) + ' ' + inv.mat(m) + '/' + n + '</span>')
          .concat(['<span class="' + (S.credits >= r.credits ? 'ok' : 'no') + '">' + r.credits.toLocaleString('en-US') + ' credits</span>']).join('');
        const head2 = it ? itemCard(r.item).replace('<div class="od-card"', '<div class="od-card" data-r="1"') : '<div class="od-card" style="--c:' + TIERS[r.random].color + '"><div class="nm">' + esc(r.name) + '</div><div class="sub">A random ' + TIERS[r.random].name + ' upgrade from any category</div></div>';
        return '<div style="margin-bottom:12px">' + head2.replace(/<\/div>$/, '') + '<div class="od-need">' + needs + '</div><div class="act" style="display:flex;gap:6px;margin-top:4px">' +
          '<button class="od-btn' + (r.story ? ' gold' : '') + (can ? '' : ' dis') + '" data-act="craft" data-v="' + r.id + '">FORGE</button>' +
          (it && inv.has(r.item) ? '<span class="od-tag">OWNED ×' + inv.count(r.item) + '</span>' : '') + '</div></div></div>';
      }).join('');
    } else if (tab === 'cargo') {
      left = '<div class="od-h2">CARGO HOLD</div><p class="od-p">Credits: <b style="color:#ffd25a">' + Math.round(S.credits).toLocaleString('en-US') + '</b>. ' +
        'Scrap spare gear in the LOADOUT tab for credits and salvage parts.</p>' + statsBlock();
      const goods = GOODS.filter(g => inv.good(g.id) > 0);
      right = '<div class="od-h2">TRADE GOODS · ' + inv.cargoUsed() + ' / ' + inv.cargoCap() + '</div>' +
        (goods.length ? '<div class="od-mats" style="margin-bottom:10px">' + goods.map(g => '<div class="od-card" style="--c:' + g.color + ';margin:0"><div class="nm">' + esc(g.name) +
          ' <span class="od-tag">×' + inv.good(g.id) + '</span></div><div class="fl" style="font-style:normal">' + esc(g.desc) + '</div></div>').join('') + '</div>'
          : '<p class="od-p">No cargo. Wrecks, planet caches and pirates carry goods you can sell at trading stations.</p>') +
        '<div class="od-h2">MATERIALS</div><div class="od-mats">' + MATERIALS.map(m => '<div class="od-card" style="--c:' + m.color + ';margin:0"><div class="nm">' + esc(m.name) +
        ' <span class="od-tag">×' + inv.mat(m.id) + '</span></div><div class="fl" style="font-style:normal">' + esc(m.desc) + '</div></div>').join('') + '</div>';
    } else {
      const C = camp(), m = C.mission;
      if (m) {
        const ch = CHAPTERS[m.chapter];
        left = '<div class="od-h2" style="color:#5fe3ff">CHAPTER ' + ch.n + ' · ' + esc(ch.title) + '</div><p class="od-p">' + esc(ch.text) + '</p>' +
          '<div class="od-card" style="--c:#ff4fd8"><div class="nm">' + esc(m.title) + '</div>' +
          m.steps.map((s, i) => '<div class="od-step' + (i < S.step ? ' done' : i === S.step ? ' cur' : '') + '">' + (i < S.step ? '✓ ' : i === S.step ? '▸ ' : '· ') + esc(s.text) +
            (i === S.step && s.count > 1 ? ' (' + S.prog + '/' + s.count + ')' : '') + '</div>').join('') +
          '<div class="sub" style="margin-top:6px">REWARD: ' + esc(C.rewardsText(m) || '—') + '</div></div>';
      } else left = '<div class="od-h2" style="color:#ffd25a">THE REACH IS ONE AGAIN</div><p class="od-p">The story is complete. Every world still has derelicts, monsters and pirate stragglers: keep hunting for the rarest gear.</p>';
      right = '<div class="od-h2">MISSIONS</div>' + MISSIONS.map(x => {
        const done = !!S.done[x.id], now = m && x.id === m.id;
        if (!done && !now) return '<div class="od-step">· ' + (x.chapter <= (m ? m.chapter : 6) ? esc(x.title) : '???') + '</div>';
        return '<div class="od-step' + (now ? ' cur' : '') + '" style="' + (done ? 'opacity:.75' : '') + '">' + (done ? '✓ ' : '▸ ') + 'Ch.' + x.chapter + ' · ' + esc(x.title) + '</div>';
      }).join('');
    }
    ov.innerHTML = '<div class="od-panel">' + head('HAN<span>GAR</span>', tabs, tab) + '<div class="od-body"><div class="od-col od-l">' + left +
      '</div><div class="od-col od-r">' + right + '</div></div></div>';
  }
  // the test range (Open Reach): three exercises; a build with the biggest damage number can still be a poor escort
  function rangeCard() {
    const OR = ctx.openReach; if (!OR) return '';
    const res = OR.rangeResults(), names = { weaver: 'WEAVER', escort: 'ESCORT', window: 'WINDOW' };
    return '<div class="od-card" style="--c:#9fd8ff;margin-top:8px"><div class="nm">TEST RANGE</div><div class="sub">Try your fit in open space. Time, accuracy, heat downtime, and how much the protected freighter takes.</div>' +
      '<div class="act" style="display:flex;gap:6px;flex-wrap:wrap">' + Object.keys(names).map(k => '<button class="od-btn alt" data-act="range" data-v="' + k + '">' + names[k] + '</button>').join('') + '</div>' +
      Object.keys(names).filter(k => res[k]).map(k => '<div class="od-step">' + names[k] + ': ' + res[k].time + ' s · ' + res[k].acc + '% · vent ' + res[k].vent + ' s' + (res[k].shipDmg != null ? ' · freighter -' + res[k].shipDmg : '') + '</div>').join('') + '</div>';
  }
  function matList(compact) {
    const have = MATERIALS.filter(m => inv.mat(m.id) > 0);
    if (!have.length) return '<p class="od-p">The hold is empty.</p>';
    return '<div class="od-need" style="font-size:12px">' + have.map(m => '<span style="color:' + m.color + '">' + esc(m.name) + ' ×' + inv.mat(m.id) + '</span>').join('') + '</div>';
  }
  function statsBlock() {
    const st = inv.state.stats, t = Math.round(st.time / 60);
    return '<div class="od-stats" style="flex-direction:column;gap:3px"><span>Kills <b>' + st.kills + '</b></span><span>Derelicts salvaged <b>' + st.salvaged + '</b></span>' +
      '<span>Gear forged <b>' + st.crafted + '</b></span><span>Ships lost <b>' + st.deaths + '</b></span><span>Flight time <b>' + t + ' min</b></span>' +
      '<span>Upgrades collected <b>' + inv.ownedCount() + ' / ' + ITEMS.length + '</b></span></div>';
  }

  // ================= briefing / confirm =================
  function briefing(ch) {
    const show = () => openOverlay('brief', '<div class="od-brief"><div class="ch">CHAPTER ' + ch.n + '</div><div class="tt">' + esc(ch.title) +
      '</div><p>' + esc(ch.text) + '</p><button class="od-btn" data-act="brief">CONTINUE</button></div>');
    if (ov) modalQueue.push(show); else show();
  }
  let confirmYes = null, confirmBack = null, confirmPrev = null;
  const radioLog = [];
  // ---- a decision (Open Reach choice steps): title, text, options [{ id, label, desc }] ----
  let choiceCb = null;
  function choice(o, cb) {
    const show = () => {
      choiceCb = cb;
      openOverlay('choice', '<div class="od-brief"><div class="ch">DECISION</div><div class="tt">' + esc(o.title || '') + '</div><p>' + esc(o.text || '') + '</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' + o.options.map(x => '<div style="max-width:240px"><button class="od-btn" data-act="orpick" data-v="' + esc(x.id) + '">' + esc(x.label) +
        '</button>' + (x.desc ? '<div class="sub" style="margin-top:4px;opacity:.8">' + esc(x.desc) + '</div>' : '') + '</div>').join('') + '</div></div>');
    };
    if (ov) modalQueue.push(show); else show();
  }
  function confirm(text, yes, o) {
    confirmYes = yes; confirmBack = o && o.back ? o.back : null;
    const html = '<div class="od-confirm"><p>' + esc(text) + '</p><div style="display:flex;gap:10px;justify-content:center">' +
      '<button class="od-btn" data-act="yes">' + esc((o && o.yes) || 'YES') + '</button><button class="od-btn alt" data-act="no">' + esc((o && o.no) || 'CANCEL') + '</button></div></div>';
    if (ov && kind !== 'confirm') {                // inside a panel: swap its content, come back after
      confirmPrev = kind;
      ov.innerHTML = html; kind = 'confirm';
      return;
    }
    confirmPrev = null;
    openOverlay('confirm', html);
  }

  // ================= events / keys =================
  if (ctx.events) {
    ctx.events.on('dialogue', e => { pushLine(e.speaker, e.text); radioLog.push([e.speaker, e.text]); if (radioLog.length > 60) radioLog.shift(); });
    ctx.events.on('loot', e => toast(e));
    ctx.events.on('briefing', e => { if (e && e.chapter) briefing(e.chapter); });
  }
  window.addEventListener('keydown', e => {
    if (ov) {
      if (e.code === 'Escape') {
        e.preventDefault(); e.stopPropagation();
        if (kind === 'confirm') { const no = ov.querySelector('[data-act="no"]'); if (no) no.click(); }
        else if (kind !== 'choice') closeAll();
      }
      return;
    }
    if (!camp() || !(opts.isPlaying ? opts.isPlaying() : true)) return;
    if (e.code === 'KeyG') { e.preventDefault(); e.stopPropagation(); openMap(); }
    else if (e.code === 'KeyH' || e.code === 'KeyI') { e.preventDefault(); e.stopPropagation(); openHangar(); }
    else if (e.code === 'Enter' || e.code === 'NumpadEnter') skipLine();
  }, true);                                          // capture: runs before the game's own key handling (ui/input.js)
  // re-render the map / hangar when something changes while it is open (credits from a mission reward, etc.)
  let refreshT = 0;

  return {
    openMap, openHangar, openStation, closeAll, confirm, briefing, choice,
    isOpen: () => !!ov, get kind() { return kind; },
    update(dt) {
      updateComms(dt);
      refreshT -= dt;
      if (refreshT <= 0) refreshT = 0.5;
    },
    clearComms() { lines.length = 0; cur = null; comm.classList.remove('on'); },
    skipLine
  };
}

// small colour helper for map swatches
function hueShift(hex, deg) {
  if (!deg) return hex;
  const n = parseInt(hex.slice(1), 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6; }
  h = ((h + deg / 360) % 1 + 1) % 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  const o = [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(v => Math.round(v * 255));
  return '#' + ((o[0] << 16) | (o[1] << 8) | o[2]).toString(16).padStart(6, '0');
}

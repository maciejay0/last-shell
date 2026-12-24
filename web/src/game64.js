/* ---------- v64: half the items, and everything that triggers says so ----------
   A. Items. Bots on Normal drew 5.8 items per load; now about half. The base deal is 2 / 1 / 2 / 1… (Easy: 2 every load),
      every relic, curse, event and mod that gives or takes items was cut with it, and gifts that could fire on every shot
      now fire at most once per load. The demon's draw was cut the same way.
   B. Triggers. Whatever fires — relic, curse, talent, fate, school set, gun mod, event, demon trait — puts a chip on the
      left of the table: what fired and what it did. The build page (🧬) keeps the list for the whole duel. ---------- */
function oddLoad() { return (S.loadNo % 2) === 1; }
function oncePerLoad(k) {
  const n = S.totLoads || 0;
  if (!S.once || S.once.n !== n) S.once = {n};
  if (S.once[k]) return false;
  return (S.once[k] = true);
}
/* the deal, as [source, amount] parts: the first is the base */
function dealParts(pid) {
  const odd = oddLoad(), P = [];
  const add = (kind, id, n) => { if (n) P.push([kind, id, n]); };
  if (pid === 1) {
    add('base', '', S.diff === 'easy' ? 2 : odd ? 2 : 1);
    if (S.talent === 'pack') add('talent', 'pack', 1); /* v78: every load again */
    if (odd) {
      if (S.fate === 'chaos') add('fate', 'chaos', 1);
      if (S.gunmod === 'longbarrel') add('gun', 'longbarrel', -1);
      if (curse('ctime')) add('curse', 'ctime', -1);
    }
    if (S.rel.bag && (odd || S.rel.bag > 1)) add('rel', 'bag', 1);
  } else {
    add('base', '', S.diff === 'hard' && si() >= 3 && odd ? 2 : 1);
    if (odd) {
      if (BR('bag')) add('copy', 'bag', 1);
      if (S.rules && S.rules.bossItem) add('rule', S.chal ? 'ch_' + S.chal : '', Math.ceil(S.rules.bossItem / 2));
      if (S.boss.elite === 'stocked') add('elite', 'stocked', 1);
    }
    if (BR('stock') && S.loadNo === 1) add('copy', 'stock', 1);
    if (S.boss.id === 'pale') add('boss', 'pale', 1);
  }
  if (S.fate === 'arsenal') add('fate', 'arsenal', pid === 1 && S.loadNo === 1 ? 2 : 1); /* v81: one more for you on the first load */
  if (S.hexOn) add('ammo', 'hex', -1);
  return P;
}
function dealCount(pid) {
  if (S.mode === 'pvp') return 3;
  const P = dealParts(pid), n = Math.max(0, P.reduce((a, p) => a + p[2], 0));
  if (P.length > 1 || pid === 1) trig(pid === 1 ? 'deal' : 'bossdeal', '', t('tx_deal', {n, s: P.map(p => (p[0] === 'base' ? t('fx_base') : trigName(p[0], p[1])) + (p[0] === 'base' ? ' ' : p[2] > 0 ? ' +' : ' −') + Math.abs(p[2])).join(lang === 'en' ? ', ' : '、')}));
  return n;
}

/* ---------- names and icons of whatever can trigger ---------- */
const TK_COL = {rel: '#f0c94a', copy: '#ff8a7a', curse: '#c79bff', talent: '#7fd6ff', fate: '#d6b4ff', set: '#7fe0a8', gun: '#ffb36b', ev: '#ffd98a', boss: '#ff8a7a', bossdeal: '#ff8a7a', elite: '#ff8a7a', mem: '#ff8a7a', ammo: '#ff9f6b', deal: '#cfc6b4', dmg: '#ffb0a0', pact: '#d6a0ff', soul: '#9fe8ff', rule: '#cfc6b4', guts: '#ffb36b'};
function trigName(kind, id) {
  switch (kind) {
    case 'rel': case 'copy': return t('rl_' + id);
    case 'curse': return t('cu_' + id);
    case 'talent': return t('t_' + id);
    case 'fate': return t('f_' + id);
    case 'set': { const [g, n] = id.split(':'); return t('tag_' + g) + ' ' + t('tk_pieces', {n}); }
    case 'gun': return t('gm_' + id);
    case 'ev': return t('ev_' + id);
    case 'elite': return t('el_' + id);
    case 'mem': return t('mem_' + id);
    case 'boss': return t('b_' + (id || S.boss.id));
    case 'ammo': return t('am_' + id);
    case 'soul': return t('su_' + id);
    case 'rule': return id ? t(id) : '';
    default: return '';
  }
}
function trigIcon(kind, id) {
  try {
    switch (kind) {
      case 'rel': case 'copy': return REL[id].icon;
      case 'curse': return CURSES[id];
      case 'talent': return TALENTS.find(x => x.id === id).icon;
      case 'fate': return FATES[id];
      case 'set': return TAGS[id.split(':')[0]].icon;
      case 'gun': return GUN_MODS[id];
      case 'ev': return EV_ICON[id];
      case 'boss': return BOSSES[id || S.boss.id].icon;
      case 'bossdeal': case 'elite': return BOSSES[S.boss.id].icon;
    }
  } catch (e) {}
  return {mem: '🧠', ammo: '💥', deal: '🎒', dmg: '💢', pact: '😈', soul: '💠', rule: '📜', guts: '🔥'}[kind] || '✦';
}
/* kind of source, its id, what it did */
let TRQ = [], trTick = 0;
function trig(kind, id, text) {
  if (!S || S.mode !== 'pve' || (BOT && !window.__TRIG)) return;
  const nm = trigName(kind, id), e = {k: kind, i: trigIcon(kind, id), s: t('tk_' + kind) + (nm ? ' · ' + nm : ''), x: text, l: S.loadNo};
  (S.trigs || (S.trigs = [])).push(e); if (S.trigs.length > 60) S.trigs.shift();
  TRQ.push(e); if (TRQ.length > 20) TRQ.shift();
  if (!trTick) trTick = setInterval(trigPump, 180);
}
/* room above the shells: on a small table the chips are one-liners and only as many as fit show at once */
function trigRoom() { const T = $('table').getBoundingClientRect(), H = $('turn').getBoundingClientRect(); return (H.height ? H.top : T.bottom) - T.top - 46 - 4; }
let loadShow64 = false;
function trigHeld() { return loadShow64 || anyOverlay() || $('table').classList.contains('cine') || !!document.querySelector('#qte,#ovf,#doorcine,#rcine'); }
function trigPump() {
  const box = $('trigs');
  if (!S || S.phase !== 'play') { TRQ = []; if (box) box.innerHTML = ''; clearInterval(trTick); trTick = 0; return; }
  if (!box || trigHeld()) return;
  const now = Date.now(), room = trigRoom(), small = room < 150, max = 4, wait_ = TRQ.length;
  box.classList.toggle('sm', small);
  /* the demon's speech bubble can lie over a chip: that time doesn't count as reading time */
  if ($('taunt')) [...box.children].forEach(c => { if (now - c._t0 < 12000) c._rd += 120; });
  const live = [...box.children].filter(c => !c.classList.contains('out'));
  /* read time grows with the text; when others are waiting it is a little shorter */
  live.forEach(c => { const need = wait_ ? c._rd * 0.62 : c._rd; if (now - c._t0 > need) { c.classList.add('out'); setTimeout(() => c.remove(), 260); } });
  if (TRQ.length && box.children.length < max) {
    const e = TRQ.shift(), d = document.createElement('div');
    d.className = 'tr'; d.style.setProperty('--k', TK_COL[e.k] || '#cfc6b4');
    d.innerHTML = `<i>${e.i}</i><span><b>${esc(e.s)}</b>${esc(e.x)}</span>`;
    d._t0 = now; d._rd = Math.min(8000, 3600 + e.x.length * (lang === 'en' ? 32 : 70)); box.appendChild(d);
    if (box.children.length > 1 && box.offsetHeight > room) { d.remove(); TRQ.unshift(e); }
  }
  if (!TRQ.length && !box.children.length) { clearInterval(trTick); trTick = 0; }
}
(() => {
  const s = document.createElement('style');
  s.textContent = `#trigs{position:absolute;left:8px;top:46px;width:min(46%,300px);z-index:4;display:flex;flex-direction:column;gap:4px;align-items:flex-start;pointer-events:none;text-align:left}
#trigs .tr{display:flex;gap:6px;align-items:flex-start;padding:4px 8px 5px 6px;border-radius:8px;border-left:2px solid var(--k);background:rgba(12,10,9,.32);font-size:12px;line-height:1.32;color:rgba(246,240,228,.92);text-shadow:0 0 3px #000,0 1px 2px #000,0 0 6px rgba(0,0,0,.7);animation:trin .22s ease-out;transition:opacity .25s;overflow-wrap:anywhere}
#trigs .tr.out{opacity:0}
#trigs .tr i{opacity:.8;text-shadow:none;font-style:normal;font-size:14px;line-height:1.2;flex:none}
#trigs .tr b{display:block;font-size:11px;color:var(--k);font-weight:700}
#trigs.sm{width:auto;max-width:calc(100% - 16px);align-items:flex-start}
#trigs.sm .tr{padding:2px 8px 3px 5px;font-size:11.5px}
#trigs.sm .tr b{display:inline;margin-right:5px}
@keyframes trin{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
#app.atkcam #trigs,#table.cine>#trigs{opacity:0}
.trlog{display:flex;flex-direction:column;gap:3px;width:100%;text-align:left;font-size:13px;line-height:1.4}
.trlog p{margin:0;padding:3px 0 3px 8px;border-left:3px solid var(--k)}
.trlog b{color:var(--k)}
.trlog small{color:var(--dim)}
@media (prefers-reduced-motion:reduce){#trigs .tr{animation:none}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'trigs'; d.setAttribute('aria-live', 'polite');
  $('table').appendChild(d);
})();

/* ---------- log lines that are triggers → [kind, id] or a function(p) giving [kind, id, text?] ---------- */
const bossCopy = (id, x) => p => ['copy', id, t(x, p)];
const own1 = p => p && p.who === '@1';
const TRIG_LOG = {
  /* talents, fates */
  log_eye: ['talent', 'eye'], log_luck_save: ['talent', 'luck'], log_blind_blank: ['fate', 'blind'],
  /* relics */
  log_prophet: ['rel', 'prophet'], log_scope: ['rel', 'scope'], log_oracle: ['rel', 'oracle'], log_insight: ['rel', 'insight'], log_readbet: ['rel', 'readbet'],
  log_warhead: ['rel', 'warhead'], log_leech: p => ['rel', 'leech', t('tx_leech')], log_thorns: p => p.who === '@2' ? ['rel', 'thorns', t('tx_thorns')] : null,
  log_coin: p => ['rel', 'coin', t('tx_coin', {n: Math.max(0, COIN_N - (S.coinUsed | 0))})],
  log_adren: p => ['rel', 'adren', t('tx_adren')], log_keys: p => ['rel', 'keys', t('tx_keys')], log_thief: ['rel', 'thief'], log_thief_block: ['rel', 'thief'],
  log_phoenix: p => ['rel', 'phoenix', t('tx_phoenix')], log_jamsteal: ['rel', 'jamsteal'], log_chainsaw: p => ['rel', 'chainsaw', t('tx_chainsaw')], log_puppet: p => ['rel', 'puppet', t('tx_puppet')],
  log_recycler: p => ['rel', 'recycler', t('tx_hp1')], log_gshield: p => ['rel', 'gshield', t('tx_ar1')], log_bartender: ['rel', 'bartender'], log_flip: ['rel', 'flip'], log_redial: ['rel', 'redial'],
  log_detective: ['rel', 'detective'], log_ashtray: ['rel', 'ashtray'], log_signal: ['rel', 'signal'], log_combo: ['rel', 'combo'], log_funhouse: ['rel', 'funhouse'],
  log_spotter: ['rel', 'spotter'], log_penance: p => ['rel', 'penance', t('tx_ar1')], log_bombsuit: ['rel', 'bombsuit'], log_quake: p => ['rel', 'quake', t('tx_plus1')], log_chainrx: ['rel', 'chainrx'], log_mass: ['rel', 'mass'],
  log_plant: p => { const r = String(p.r), x = t('tx_plant', p); return r.startsWith('$t_') ? ['talent', r.slice(3), x] : r.startsWith('$rl_') ? ['rel', r.slice(4), x] : ['set', 'blast:4', x]; },
  log_take_curse: p => { const r = String(p.r); return r.startsWith('$rl_') ? ['rel', r.slice(4), t('tx_take_curse', p)] : null; },
  /* sets */
  log_undying: p => ['set', 'tank:4', t('tx_undying')], log_gambler_god: p => ['set', 'luck:4', t('tx_dicegod')], log_free: p => ['set', 'ctrl:4', t('tx_free', p)], log_martyr: p => ['set', 'sac:4', t('tx_martyr', p)], log_fuse: ['set', 'blast:2'],
  log_hint: p => [R('thirdeye') ? 'rel' : 'set', R('thirdeye') ? 'thirdeye' : 'intel:2', trigText('log_hint', p)],
  /* curses, gun mods */
  log_cblood: p => ['curse', 'cblood', t('tx_cblood')], log_cblind: p => ['curse', 'cblind', t('tx_cblind')],
  log_lucky: p => ['gun', 'lucky', t('tx_lucky')], log_lucky_b: p => ['gun', 'lucky', t('tx_lucky_b')],
  /* events */
  log_misfire: ['ev', 'misfire'], log_golden_blank: ['ev', 'golden'], log_echo: ['ev', 'echo'], log_payback: ['ev', 'payback'], log_thieves: ['ev', 'thieves'], log_swap2: ['ev', 'swap'],
  log_ammo_ev: ['ev', 'ammo'], log_bomb_set: ['ev', 'bomb'], log_bomb_hit: ['ev', 'bomb'], log_bomb_armor: ['ev', 'bomb'], log_blank_blood: p => ['ev', 'blood', t('tx_bloodblank')],
  /* deals, guts */
  log_deal_win: p => ['pact', '', t('tx_dealwin')], log_deal_lose: p => S.coinJust === 1 ? null : set2('luck') && S.turn === 1 ? ['set', 'luck:2', t('tx_luck2')] : ['pact', '', t('tx_deallose')], log_shared_deal: ['boss', ''],
  log_mini_win: ['guts', ''], log_guts_full: ['guts', ''],
  /* special shells */
  log_am_pierce: ['ammo', 'pierce'], log_am_freeze: ['ammo', 'freeze'], log_am_poison: ['ammo', 'poison'], log_am_hex: ['ammo', 'hex'], log_am_immune: ['boss', ''],
  log_poison_tick: ['ammo', 'poison'], log_frozen: ['ammo', 'freeze'],
  /* the demon */
  log_leech_b: bossCopy('leech', 'tx_leech_b'), log_thorns_b: bossCopy('thorns', 'tx_thorns_b'), log_coin_b: bossCopy('coin', 'tx_coin_b'), log_stolen_d: bossCopy('thief', 'tx_stole'),
  log_dcopy: p => ['boss', 'dealer', t('tx_dcopy', p)], log_mcopy: ['boss', 'mimic'], log_mdeal: ['boss', 'mimic'], log_mimic_rage: ['boss', 'mimic'], log_dshield: ['boss', ''],
  log_regen: p => ['elite', 'regen', t('tx_hp1')], log_trap: ['boss', 'tactician'], log_react_inv: ['boss', ''], log_plan: ['boss', ''], log_plan_sleeve: ['boss', ''], log_doctor: ['boss', 'doctor'], log_plague: ['boss', 'doctor'],
  log_dig: ['boss', 'digger'], log_bell: ['boss', 'digger'], log_bell_ring: ['boss', 'digger'], log_bell_hit: ['boss', 'digger'], log_bell_armor: ['boss', 'digger'],
  log_collect: ['boss', 'collector'], log_case: ['boss', 'collector'], log_case_keep: ['boss', 'collector'], log_case_break: ['boss', 'collector'],
  log_bet_win: ['boss', 'gambler'], log_bet_lose: ['boss', 'gambler'], log_bet_lose0: ['boss', 'gambler'], log_stolen: p => ['boss', '', t('tx_stole', p)],
  log_block: ['boss', 'butcher'], log_double: ['boss', 'dealer'], log_rule_next: ['boss', 'dealer'], log_phase3: ['boss', 'dealer'], log_rule_firstlive: ['boss', 'dealer'], log_rule_special: ['boss', 'dealer'], log_rule_noselfkeep: ['boss', 'dealer'], log_rule_armorfeed: ['boss', 'dealer'],
  log_pale_ammo: ['boss', 'pale'], log_pale_rage: ['boss', 'pale'],
  log_mem_self: ['mem', 'self'], log_mem_saw: ['mem', 'saw'], log_mem_heal: ['mem', 'heal'], log_mem_deal: ['mem', 'deal'], log_mem_shuffle: ['mem', 'mag'],
  log_alert_gain: ['boss', ''], log_alert_use: ['boss', ''], log_stagger: ['boss', ''],
  log_twist: p => S.boss && S.boss.id === 'gambler' && S.boss.phase2 ? ['boss', 'gambler'] : ['rule', ''], log_ot: ['rule', ''], log_overflow: ['rule', '']
};
/* "🦇 Leech +1" → "+1" when the chip already names the source */
function trigText(k, p, name) {
  let s = t(k, p).replace(/^[^\p{L}\p{N}「『"+−-]+/u, '');
  if (name && s.startsWith(name)) { const r = s.slice(name.length).replace(/^\s*[：:!！]\s*/, ''); if (r && r !== s.slice(name.length)) s = r; }
  return s;
}
const _addLog64 = addLog;
addLog = function (k, p, priv) {
  const r = _addLog64.apply(this, arguments);
  try {
    if (S && S.mode === 'pve' && priv !== 2 && TRIG_LOG[k]) {
      const m = TRIG_LOG[k], v = typeof m === 'function' ? m(p || {}) : m;
      if (v) trig(v[0], v[1], v[2] || trigText(k, p, trigName(v[0], v[1])));
    }
  } catch (e) {}
  return r;
};

/* ---------- things that never had a line of their own ---------- */
/* a deal appeared: what made it likelier */
function dealWhy() {
  if (R('horn')) return t('tx_why', {s: t('rl_horn') + ' 100%'});
  const w = [];
  if (S.talent === 'luck') w.push(t('t_luck') + ' ×2'); if (R('dice')) w.push(t('rl_dice') + ' ×2'); if (S.fate === 'casino') w.push(t('f_casino') + ' ×2'); if (set2('luck')) w.push(trigName('set', 'luck:2') + ' ×1.5');
  return w.length ? t('tx_why', {s: w.join(lang === 'en' ? ', ' : '、')}) : '';
}
/* the shot: every bonus that went into the number */
function trigDmg(pid, victim, c) {
  if (!c || c.steps.length < 2 && !(c.steps[0] && c.steps[0][1] > 1)) return;
  trig('dmg', '', t('tx_dmg', {who: '@' + pid, tg: '@' + victim, f: dmgFormula(c)}));
}
/* what you carry into the duel, said once on its first load */
function trigDuelStart() {
  const cs = {cblood: 'tx_c_cblood', ctime: 'tx_c_ctime', cblind: 'tx_c_cblind', csoul: 'tx_c_csoul'};
  (S.curses || []).forEach(c => trig('curse', c, t(cs[c])));
  if (S.pact) trig('rule', '', t('tx_pact', {n: S.pact}));
  if (set2('tank')) trig('set', 'tank:2', t('tx_ar1'));
  if (set2('sac') && nCurse()) trig('set', 'sac:2', t('tx_arn', {n: nCurse() >= 3 ? 2 : 1}));
  if (S.smithArmor) trig('rule', '', t('tx_smith', {n: S.smithArmor}));
  if (S.boss.elite) trig('elite', S.boss.elite, t('tx_elite', {d: t('eld_' + S.boss.elite)}));
  if (S.boss.id === 'gambler') trig('boss', 'gambler', t('tx_gamblerlast'));
  if (S.fate === 'russian') trig('fate', 'russian', t('tx_russian'));
  if (S.fate === 'chaos' && S.event !== 'normal') trig('fate', 'chaos', t('tx_chaos', {e: '$ev_' + S.event}));
}
/* (hooked on the load animation, which every load goes through — also the first one, after the table game) */
const _loadCine64 = loadCine;
loadCine = function (live, blank, done) {
  loadShow64 = true; const g0 = gen;
  try {
    if (S && pve()) {
      const keep = TRQ; TRQ = [];
      if (S.loadNo === 1) trigDuelStart();
      if (S.gunmod === 'bigmag') trig('gun', 'bigmag', t('tx_bigmag'));
      TRQ = TRQ.concat(keep);
    }
  } catch (e) {}
  return _loadCine64.call(this, live, blank, function () { if (g0 === gen) loadShow64 = false; return done.apply(this, arguments); });
};
const _startDuel64 = startDuel;
startDuel = function () { TRQ = []; loadShow64 = false; if (S) S.trigs = []; $('trigs').innerHTML = ''; return _startDuel64.apply(this, arguments); };

/* the build page keeps the whole duel's list */
const _showBuild64 = showBuild;
showBuild = function () {
  const r = _showBuild64.apply(this, arguments);
  try {
    if (!S || !pve()) return r;
    const L = (S.trigs || []).slice().reverse(), list = $('ov-build').querySelector('.list');
    const html = L.length ? L.map(e => `<p style="--k:${TK_COL[e.k] || '#cfc6b4'}">${e.i} <b>${esc(e.s)}</b> ${esc(e.x)} <small>${t('tx_load', {n: e.l})}</small></p>`).join('') : `<p class="stats" style="border:0">${t('trlog_none')}</p>`;
    list.insertAdjacentHTML('beforeend', `<div class="ver h" style="margin-top:6px">${t('trlog_t')} · ${L.length}</div><div class="trlog">${html}</div>`);
  } catch (e) {}
  return r;
};
/* the reward page says where extra picks and chips came from */
const _showReward64 = showReward;
showReward = function () {
  const r = _showReward64.apply(this, arguments);
  try {
    if (!S || !pve() || S.after !== 'stage') return r;
    const w = [], g = S.lastGain || {};
    if (S.fate === 'greedy') w.push(t('f_greedy') + ' ' + t('tx_pick1')); if (curse('csoul')) w.push(t('cu_csoul') + ' ' + t('tx_pick1')); if (g.b) w.push(t('tx_battle'));
    if (S.fate === 'casino') w.push(t('f_casino') + ' ' + t('tx_casino'));
    if (R('pawn') && g.i) w.push(t('rl_pawn') + ' ' + t('tx_pawn', {n: g.i / 2})); if (g.ind) w.push(t('rl_indulge') + ' +' + g.ind + '💠'); if (S.soul && S.soul.greed) w.push(t('su_greed') + ' +1💠');
    if (w.length) { const h = $('ov-reward').querySelector('.chipgain') || $('ov-reward').querySelector('.stats'); if (h) h.insertAdjacentHTML('afterend', `<p class="chipgain">${w.map(esc).join(' · ')}</p>`); }
  } catch (e) {}
  return r;
};

/* ---------- v64.1: Blind Fire and the intel school no longer overlap ----------
   Blind Fire used to show you 1 shell per load, the same thing Eagle Eye does, and every shell you see loses Blind Fire's bonus —
   so together they were both a repeat and at odds. Now Blind Fire gives no free look (its bonus covers more shells instead), it is not
   offered to someone who already sees shells, and a Blind Fire run is not offered intel. Items (magnifier, phone…) stay. */
function seesShells(talent, midRun) {
  if (!midRun) return talent === 'eye';
  return !!S && (tagCount('intel') > 0 || S.gunmod === 'scope' || !!(S.soul && S.soul.insight));
}
const _eligible64 = eligible;
eligible = function () {
  const ids = _eligible64.apply(this, arguments);
  return S && pve() && S.fate === 'blind' ? ids.filter(id => id === 'gunsmith' || !relTags(id).includes('intel')) : ids;
};

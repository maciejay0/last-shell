/* ---------- v50: two new schools — Demolition (special shells) and Martyrdom (curses) ---------- */
/* each school = a starting talent + its own relics + a 2/4 set; the first reward slot leans 35% toward your school */
Object.assign(TAGS, {blast: {icon: '🧨', col: '#3fd0c0'}, sac: {icon: '🕯️', col: '#e0457b'}});
Object.assign(TALENT_TAG, {demo: 'blast', martyr: 'sac'});
TALENTS.push({id: 'demo', icon: '🧨'}, {id: 'martyr', icon: '⚱️'});
REL.warhead = {icon: '🧨', tags: ['fire', 'blast'], r: 4};
Object.assign(REL, {
  deton: {icon: '🎇', tag: 'blast', r: 1}, quake: {icon: '🌋', tag: 'blast', r: 1}, nitro: {icon: '🧪', tag: 'blast', r: 2}, chainrx: {icon: '♨️', tag: 'blast', r: 2},
  spotter: {icon: '📐', tags: ['blast', 'intel'], r: 4}, bombsuit: {icon: '🥽', tags: ['blast', 'tank'], r: 4},
  stigma: {icon: '✝️', tag: 'sac', r: 1}, bloodbond: {icon: '🫀', tag: 'sac', r: 1}, indulge: {icon: '🧾', tag: 'sac', r: 1}, crown: {icon: '👑', tag: 'sac', r: 2},
  penance: {icon: '🪢', tags: ['sac', 'tank'], r: 4}, mass: {icon: '🪔', tags: ['sac', 'luck'], r: 4}
});
const BLAST_AMMO = ['burst', 'pierce', 'freeze', 'poison'];
const SAC_NEW_CURSE = ['crown', 'bloodbond'];
const nCurse = () => (S && S.curses ? S.curses.length : 0);
/* a curse you don't have yet; null when all four are on you */
function freshCurse() { const left = Object.keys(CURSES).filter(c => !S.curses.includes(c)); return left.length ? pick(left) : null; }
function takeCurse(src) { const c = freshCurse(); if (!c) return null; addCurse(c); addLog('log_take_curse', {c: '$cu_' + c, r: src}); return c; }

/* a new school's single-school relics only show up once you are in that school (its talent, or a bridge relic that carries its tag),
   so other runs aren't handed curse or special-shell relics they can't use and the old schools' pool isn't thinned */
const NEW_TAGS = ['blast', 'sac'];
const _eligible50 = eligible;
eligible = function (kind) {
  const ids = _eligible50(kind);
  if (!S || !pve()) return ids;
  return ids.filter(id => { const tg = relTags(id); return !(tg.length === 1 && NEW_TAGS.includes(tg[0]) && tagCount(tg[0]) < 1); });
};
/* your school for the reward lean: the talent's school, else the one you hold most of */
function mainTag() {
  if (!S || !pve()) return null;
  if (S.talent && TALENT_TAG[S.talent]) return TALENT_TAG[S.talent];
  let best = null, n = 0; Object.keys(TAGS).forEach(tg => { const c = tagCount(tg); if (c > n) { n = c; best = tg; } });
  return best;
}
const _rollRelics50 = rollRelics;
rollRelics = function (n, opts) {
  const out = _rollRelics50(n, opts);
  if (opts && opts.legend) return out;
  const tg = mainTag();
  if (tg && out.length && Math.random() < 0.35 && !relTags(out[0]).includes(tg)) {
    let pool = eligible('normal').filter(id => relTags(id).includes(tg) && !out.includes(id));
    if (opts && opts.rare) pool = pool.filter(id => REL[id].r === 2 || REL[id].r === 4);
    if (opts && opts.common) pool = pool.filter(id => REL[id].r === 1);
    if (pool.length) { out[0] = weighted(pool.map(x => [x, REL_W[REL[x].r] || 10])); see('rel', out[0]); }
  }
  return out;
};

/* ---- planting special shells (you always know where and which) ---- */
/* the talent's own shell is never Burst (that one was too strong for a free shell every load); relics can plant any kind */
function plantShell(src, kinds) {
  const js = S.mag.map((x, j) => j).filter(j => S.mag[j] === 1 && !S.mods[j]);
  if (!js.length) return false;
  const j = pick(js), a = pick(kinds || BLAST_AMMO); S.mods[j] = a; S.know[1][j] = 1;
  addLog('log_plant', {n: S.mag.length - j, a: '$am_' + a, r: src}, 1);
  return true;
}
const _startLoad50 = startLoad;
startLoad = function () {
  const before = S && S.loadNo;
  const r = _startLoad50.apply(this, arguments);
  if (!S || !pve() || S.loadNo === before || !S.mag.length) return r;
  S.penUsed = false;
  let n = 0;
  const demo = S.talent === 'demo' && oddLoad(); /* v78: loads 1, 3, 5… — every load made it better than any other talent */
  if (demo) n++;
  if (R('nitro')) n++;
  if (set4('blast')) n++;
  for (let k = 0; k < n; k++) { const tal = k === 0 && demo; if (!plantShell(tal ? '$t_demo' : k === 0 && R('nitro') ? '$rl_nitro' : '$tag_blast', tal ? ['pierce', 'freeze', 'poison'] : null)) break; }
  if (R('spotter')) {
    let c = 0; S.mag.forEach((x, j) => { if (x === 1 && S.know[1][j] === 1 && !S.mods[j] && Math.random() < 0.5) { S.mods[j] = pick(BLAST_AMMO); c++; } });
    if (c) addLog('log_spotter', {n: c}, 1);
  }
  if (set2('blast')) { let c = 0; S.mag.forEach((x, j) => { if (x === 1 && S.mods[j] && S.know[1][j] !== 1) { S.know[1][j] = 1; c++; } }); if (c) addLog('log_fuse', {n: c}, 1); }
  render();
  return r;
};

/* ---- damage: extra adds come in through calcDamage while dmgCalc says who is shooting what ---- */
let ctx50 = null;
const _dmgCalc50 = dmgCalc;
dmgCalc = function (pid, target, real) {
  const prev = ctx50; ctx50 = {pid, target, real};
  try { return _dmgCalc50(pid, target, real); } finally { ctx50 = prev; }
};
/* a special shell that hits you has no effect while you wear the bomb suit (the Pale One's are the exception) */
const suitOn = () => pve() && R('bombsuit') && S.boss && S.boss.id !== 'pale';
const _calcDamage50 = calcDamage;
calcDamage = function (c) {
  if (!ctx50 || !S || !pve()) return _calcDamage50(c);
  const {pid, target, real} = ctx50, i = S.mag.length - 1, known = S.know[1][i] === 1;
  const mod = (real || (pid === 1 && known)) && !(S.boss.id === 'pale' && pid === 1) ? (S.mods || [])[i] || 0 : 0;
  const meHit = pid === 1 && target === 'enemy', victim = target === 'self' ? pid : 3 - pid;
  const adds = (c.adds || []).slice();
  if (meHit) {
    if (S.talent === 'martyr' && nCurse()) adds.push(['martyr', nCurse() >= 3 ? 2 : 1]);
    if (R('crown')) adds.push(['crown', 1]);
    if (R('stigma') && S.stig) adds.push(['stigma', 1]);
    if (mod && R('deton')) adds.push(['deton', 1]);
    if (mod && set4('blast')) adds.push(['blast4', 2]);
  }
  let armor = c.armor;
  if (victim === 1 && mod && suitOn()) { const k = adds.findIndex(a => a[0] === 'burst'); if (k >= 0) adds.splice(k, 1); if (mod === 'pierce') armor = S.armor[1] || 0; }
  return _calcDamage50(Object.assign({}, c, {adds, armor}));
};
const _hurt50 = hurt;
hurt = function (pid, dmg, pierce) {
  if (pid === 1 && pierce && suitOn() && ctx50 === null && S.mods) pierce = false;
  const lost = _hurt50(pid, dmg, pierce);
  if (lost && pid === 1 && pve()) {
    if (R('stigma')) { if (!S.stig) trig('rel', 'stigma', t('tx_next1')); S.stig = true; }
    if (R('penance') && !S.penUsed && (S.armor[1] || 0) < 3) { S.penUsed = true; S.armor[1] = (S.armor[1] || 0) + 1; addLog('log_penance'); }
  }
  return lost;
};
const _ammoHit50 = ammoHit;
ammoHit = function (mod, victim) {
  if (victim === 1 && suitOn()) { addLog('log_bombsuit'); return; }
  return _ammoHit50(mod, victim);
};

/* ---- after each shot (hl gets every shot, synchronously, before the deal flag is cleared) ---- */
const _hl50 = hl;
hl = function (e) {
  _hl50(e);
  if (!S || !pve() || !e || e[0] !== 'S' || e[1] !== 1) return;
  const [, , self, live, dealt, mod] = e;
  if (!self && live && S.stig) S.stig = false;
  if (!self && live && dealt && mod) {
    if (R('quake') && oncePerLoad('quake')) { deal(1, 1); addLog('log_quake'); }
    if (R('chainrx') && BLAST_AMMO.includes(mod)) {
      const js = S.mag.map((x, j) => j).filter(j => S.mag[j] === 1 && !S.mods[j]);
      if (js.length) { const j = js[js.length - 1]; S.mods[j] = mod; S.know[1][j] = 1; addLog('log_chainrx', {n: S.mag.length - j, a: '$am_' + mod}, 1); }
    }
  }
  if (self && !live && R('mass') && (S.deal || S.sharedDeal || S.miniWin50) && nCurse()) { const k = 1; deal(1, k); heal(1, 1); addLog('log_mass', {n: k}); }
  S.miniWin50 = false;
};
/* the guts mini-deal is spent inside fire(); note it before the shot so Black Mass can see it */
const _fire50 = fire;
fire = function (target) { if (S && pve() && S.turn === 1) S.miniWin50 = !!(S.mini && S.mini[1]) && target === 'self'; return _fire50.apply(this, arguments); };

/* ---- Martyrdom ---- */
const _rescue50 = rescue;
rescue = function () {
  _rescue50();
  if (!pve() || S.hp[1] > 0) return;
  if (set4('sac') && !S.martyrUsed && nCurse()) { S.martyrUsed = true; const c = dropCurse(); S.hp[1] = Math.max(1, S.hp[1]); addLog('log_martyr', {c: '$cu_' + c}); sfx('relic'); }
};
const _startDuel50 = startDuel;
startDuel = function () {
  /* the Martyr walks in already cursed — before the first demon, so a soul curse counts for it too */
  if (S && pve() && S.talent === 'martyr' && !S.martyrInit) { S.martyrInit = true; if (S.sys) S.sys.curse = true; if (!nCurse()) { const c = freshCurse(); if (c) addCurse(c); } }
  const r = _startDuel50.apply(this, arguments);
  if (S && pve()) {
    S.martyrUsed = false; S.stig = false;
    if (set2('sac') && nCurse()) S.armor[1] = Math.min(3, (S.armor[1] || 0) + (nCurse() >= 3 ? 2 : 1));
  }
  return r;
};
const _applyRelic50 = applyRelic;
applyRelic = function (id) {
  _applyRelic50(id);
  if (SAC_NEW_CURSE.includes(id)) takeCurse('$rl_' + id);
  if (id === 'bloodbond') { S.maxHp[1] += 2; heal(1, 2); }
};
const _showReward50 = showReward;
showReward = function () {
  if (S && S.after === 'stage' && S.lastGain && S.lastGain.ind === undefined) {
    S.lastGain.ind = R('indulge') ? nCurse() : 0;
    if (S.lastGain.ind) { S.chips += S.lastGain.ind; S.lastGain.n += S.lastGain.ind; }
  }
  return _showReward50.apply(this, arguments);
};

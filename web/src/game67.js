/* ---------- v67: the Crawler (爬行者) — the only duel where nobody shoots back ----------
   It holds no gun and no items. It comes down the corridor on six borrowed arms, along the floor or the ceiling, and bites when it arrives.
   You alone have the gun, and two ways to point it: along the floor or at the ceiling.
     at it:   live → damage, one step back, and it drops off the ceiling; blank → it hears the click and springs two steps closer
     away:    blank → nothing happens and you act again (a safe place for blanks); live → wasted
   After every turn of yours it does what it announced: crawl 1 · lunge 3 (a hit stops it) · change surface and crawl 1 · listen (crawl 1, plus 1 per item you used).
   At zero steps it bites — a struggle mini-game decides how much it costs — and you kick it back two to four steps.
   Enraged it sheds its skin: a decoy on the other surface. Only the real one moves. ---------- */
BOSSES.crawler = {icon: '🕷️', style: 'crawl'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'crawler'); BOSS_POOL.push('crawler');
const CR_NOEV = ['swap', 'thieves', 'blood', 'payback']; /* events that need a second pair of hands at the table */
const CR_MAX = 6, crOther = l => (l === 'floor' ? 'ceil' : 'floor');
const crNew = () => ({d: 4, lane: 'floor', plan: 'crawl', skin: null, hit: false, used: 0, bites: 0, last: ''});
function crBack(n) { const c = S.cr; if (c) c.d = Math.min(CR_MAX, c.d + n); }
function crPlan() {
  const c = S.cr, w = [['crawl', 38], ['climb', 28]];
  if (c.d >= 2 && c.last !== 'dash') w.push(['dash', S.diff === 'easy' ? 14 : 30]);
  if (ITEMS.some(k => S.items[1][k] > 0) && c.last !== 'listen') w.push(['listen', 16]);
  c.plan = weighted(w); c.last = c.plan; c.hit = false; c.used = 0;
}
/* the shed skin stays where it was dropped; which of the two is real is settled here and nowhere shown */
function crMolt() { const c = S.cr; c.lane = pick(['floor', 'ceil']); c.skin = {lane: crOther(c.lane), d: c.d}; c.sid = (c.sid || 0) + 1; addLog('log_cr_molt'); }
/* from stage 3 (2 on Hard) it covers one more step each time (not when the lunge was stopped) */
const crSteps = () => { const c = S.cr, f = S.diff !== 'easy' && S.stage >= (S.diff === 'hard' ? 2 : 3) ? 1 : 0; return c.plan === 'dash' ? (c.hit ? 0 : 3 + f) : c.plan === 'listen' ? 1 + f + c.used : 1 + f; };

/* ---- your shot: 'self' is the ceiling button, 'enemy' the floor button; the balance bot thinks in "at it / away" ---- */
const _fire67 = fire;
fire = function (target) {
  if (!dm('crawler') || S.turn !== 1 || !S.cr) return _fire67.apply(this, arguments);
  const c = S.cr; let dir = target === 'self' ? 'ceil' : 'floor';
  if (BOT) { const seen = c.skin && Math.random() < (window.__CRS === undefined ? 0.2 : window.__CRS) ? c.skin.lane : c.lane; dir = target === 'enemy' ? seen : crOther(seen); }
  c.dir = dir; S.deal = false;
  if (c.lane === dir) return _fire67.call(this, 'enemy');
  const top = S.mag[S.mag.length - 1];
  if (!top || (ev('misfire') && S.jamFirst)) return _fire67.call(this, 'self');
  return crWide(dir);
};
/* a live shell the other way: wasted, unless it tears up the shed skin */
async function crWide(dir) {
  const g0 = gen; S.busy = true; sel = null; forgeSel = []; render(); let done = false;
  await shotAnim(1, 'enemy', () => {
    if (g0 !== gen || !S) return null;
    popShell(); S.tray.push('L'); S.stats.shots++; if (!BOT) { stats.shots++; saveStats(); }
    if (ev('overheat')) S.heat++; if (S.saw === 1) { S.saw = 0; S.sawKeep = false; } S.streak[1] = 0; S.comboN = 0; S.comboArmed = false; S.miniWin50 = false;
    const c = S.cr; if (c.skin && c.skin.lane === dir) { c.skin = null; addLog('log_cr_skin'); } else addLog('log_cr_scare');
    hl(['S', 1, 1, 1, 0, 0]); S.resume = 2; done = true; render(); return {live: true, dmg: 0, victim: 2};
  });
  if (g0 !== gen || !done || !S) return;
  proceed(2);
}
const _demonShot67 = demonShot;
demonShot = function (pid, target, live) {
  const r = _demonShot67.apply(this, arguments), c = S && S.cr;
  if (dm('crawler') && c && pid === 1) {
    if (target === 'enemy') {
      if (live) { c.hit = true; const up = c.lane === 'ceil'; crBack(1); if (S.boss.phase2 && S.hp[2] > 0) crMolt(); else if (up) { c.lane = 'floor'; addLog('log_cr_fall'); } if (c.plan === 'dash') addLog('log_cr_stop'); }
      else { c.d = Math.max(0, c.d - 2); addLog('log_cr_click'); }
    } else if (!live) addLog('log_cr_quiet');
  }
  return r;
};

/* ---- its turn ---- */
async function crawlTurn() {
  if (!S || S.over || S.busy || S.turn !== 2) return;
  const g0 = gen, c = S.cr || (S.cr = crNew()); S.busy = true; render();
  let n = crSteps(), plan = c.plan;
  if (S.jam[2] && plan !== 'crawl') {
    if (Math.random() < S.jam[2]) { S.jam[2] = 0; n = 0; plan = 'jam'; addLog('log_cr_jam'); unlock(9); sfx('zap'); }
    else S.jam[2] = Math.min(1, Math.round((S.jam[2] + 0.1) * 10) / 10);
  }
  if (S.noItems === 2 && n > 0) { n--; addLog('log_cr_cold'); } /* frozen, or shaking off the cuffs: one step less */
  if (plan === 'climb') { c.lane = crOther(c.lane); if (c.skin) c.skin.lane = crOther(c.lane); }
  if (n) { c.d = Math.max(0, c.d - n); addLog(plan === 'climb' ? 'log_cr_climb' : plan === 'dash' ? 'log_cr_dash' : 'log_cr_step', {n, d: c.d}); }
  if (!BOT) { sfx(n >= 3 ? 'cr_rush' : n ? 'cr_step' : 'cr_hiss'); if (n >= 3) { SC.shake = 0.05; buzz([30, 20, 30]); } }
  render(); await wait(n ? 950 : 600); if (g0 !== gen || !S || S.over) return;
  if (c.d <= 0) return crBite(g0);
  crPlan(); S.busy = false;
  if (Math.random() < 0.3) taunt(c.d <= 2 ? 'near' : 'bossItem', undefined);
  proceed(1);
}
/* it has arrived */
function crBite(g0) {
  const c = S.cr; c.bites++; c.lane = 'floor'; c.rear = true; if (c.skin) { c.skin.lane = 'ceil'; } render();
  const after = async () => {
    if (g0 !== gen || !S || S.over) return;
    c.rear = false; c.d = {perfect: 4, good: 3, fail: 2}[c.res] || 3; crPlan(); render(); rescue(); adrenCheck();
    if (S.hp[1] <= 0) { S.busy = true; S.winLine = taunt('win', undefined, true) || bossLine('win'); await wait(1500); if (g0 !== gen || !S) return; return endDuel(); }
    if (S.hp[2] <= 0) { S.busy = true; await bossDeathAnim(); if (g0 !== gen) return; return endDuel(); }
    S.busy = false; proceed(1);
  };
  if (sysOn('qte')) return runQte({side: 'boss', id: 'grab', boss: 'crawler'}, after);
  c.res = 'good'; crHurt(2); if (!BOT) { sfx('hurt'); SC.shake = 0.12; } render(); return wait(700).then(after);
}
/* bite damage: armor first; the enraged one and overtime bite harder */
function crHurt(n) {
  if (n <= 0) return 0;
  const d = hurt(1, n + (S.boss.phase2 ? 1 : 0) + (overtime() ? 1 : 0)); if (d) { S.tookDmg = true; if (R('reactive')) { if (!S.reactive) trig('rel', 'reactive', t('tx_next1')); S.reactive = true; } if (R('thorns')) { hurt(2, 1); addLog('log_thorns', {who: '@2'}); } }
  addLog('log_cr_bite', {n: d}); return d;
}
const _applyQte67 = applyQte;
applyQte = function (q, res) {
  let line = _applyQte67.apply(this, arguments);
  if (q.id === 'grab' && S && S.cr) { S.cr.res = res; const d = crHurt(res === 'perfect' ? 0 : res === 'good' ? 2 : 3); line = res === 'perfect' ? t('qr_grab_p') + ' · ' + line : t('qr_grab_n', {n: d}); }
  return line;
};
/* no random attack on top of the bite */
const _qteRoll67 = qteRoll;
qteRoll = function (pid) { return pid === 2 && dm('crawler') ? null : _qteRoll67.apply(this, arguments); };

/* ---- hooks ---- */
const _aiStep67 = aiStep;
aiStep = async function () { if (S && S.turn === 2 && dm('crawler')) return crawlTurn(); return _aiStep67.apply(this, arguments); };
const _give67 = give;
give = function (pid) { if (pid === 2 && dm('crawler')) return false; return _give67.apply(this, arguments); };
const _demonLoad67 = demonLoad;
demonLoad = function () {
  _demonLoad67.apply(this, arguments); if (!dm('crawler')) return;
  const c = S.cr || (S.cr = crNew());
  if (S.loadNo > 1) { if (c.d > 1) { c.d--; addLog('log_cr_reload'); } if (S.boss.phase2 && !c.skin) crMolt(); }
};
const _startDuel67 = startDuel;
startDuel = function () {
  if (S) S.cr = null; const r = _startDuel67.apply(this, arguments);
  if (dm('crawler')) { S.cr = crNew(); if (S.boss.elite && !['armored', 'regen'].includes(S.boss.elite)) { S.boss.elite = pick(['armored', 'regen']); if (S.boss.elite === 'armored') S.armor[2] = Math.max(1, S.armor[2]); } S.boss.learned = null; }
  return r;
};
const _enrage67 = enrage;
enrage = function (cb) { if (dm('crawler') && S.cr) { S.boss.phase2 = true; crMolt(); } return _enrage67.apply(this, arguments); };
const _useItem67 = useItem;
useItem = function (name, pid) { const r = _useItem67.apply(this, arguments); if (pid === 1 && dm('crawler') && S.cr && r && r.st === 'used') { S.cr.used++; if (S.cr.plan === 'listen') addLog('log_cr_hear'); } return r; };
const _endDuel67 = endDuel;
endDuel = function () { if (S && !S.over && dm('crawler') && S.hp[1] > 0 && S.cr && !S.cr.bites) unlock(47); return _endDuel67.apply(this, arguments); };
const _pickOrder67 = pickOrder;
pickOrder = function () {
  const o = _pickOrder67.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_crawler', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('crawler')) { const i = [1, 2].filter(j => o[j] !== 'priest'); o[pick(i)] = 'crawler'; }
  return o;
};
{ const f = startDuel; startDuel = function () { const r = f.apply(this, arguments); if (!BOT && dm('crawler')) store.set('br_new_crawler', true); return r; }; }

/* ---- the panel: what it does next, and where it is on the way to you ---- */
(() => {
  const s = document.createElement('style');
  s.textContent = `#b-self .ragew{display:block;font-size:11px;font-weight:800;color:#ffe08a;margin-top:2px}
#crp{display:none;border:1px solid #4d5a2a;border-radius:12px;background:linear-gradient(180deg,#1c2018,#12140f);padding:7px 9px 8px}
#crp.on{display:block}
#crp .ph{display:flex;align-items:baseline;gap:7px;font-size:12px;color:#aab58d;min-height:20px;flex-wrap:wrap}
#crp .ph b{font-size:15px;color:#e6f27a;white-space:nowrap}#crp.hot .ph b{color:#ff8a6a}
#crp .ln{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:6px;margin-top:4px}
#crp .ln>span{font-size:12px;color:#c9cfb6;white-space:nowrap}
#crp .ce{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
#crp .ce i{height:26px;border-radius:6px;background:#23281d;border:1px solid #363f2b;font:700 11px/24px Oswald,sans-serif;color:#66704f;text-align:center;position:relative}
#crp .ce i.go{background:#3d3a1a;border-color:#8a8232;color:#e6dc7a}
#crp .ce i.me{background:#4a1c18;border-color:#8f342c;color:#ffb8a8}
#crp .ce i.at{background:#c9dc46;border-color:#f4ffb0;color:#10140a;font-size:16px;box-shadow:0 0 12px #c8dc4077}
#crp .ce i.at::after{content:attr(data-d);position:absolute;right:2px;bottom:-1px;font:700 9px/10px Oswald,sans-serif;color:#2c3308}
#crp .ft{font-size:11.5px;color:#aab09a;margin-top:5px;line-height:1.35}
body.crd #b-self{background:linear-gradient(160deg,#3b5a78,#223a52)!important}
@media (orientation:landscape) and (max-height:500px){#crp{padding:3px 7px 5px}#crp .ph{min-height:18px;font-size:11px;flex-wrap:nowrap;overflow:hidden}#crp .ph span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#crp .ph b{font-size:13px}#crp .ln{margin-top:3px}#crp .ce i{height:21px;line-height:19px}#crp .ft{display:none}}
@media (orientation:portrait) and (max-height:700px){#crp{padding:5px 8px 6px}#crp .ce i{height:22px;line-height:20px}#crp .ft.old{display:none}#crp .ft{font-size:11px;margin-top:4px}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'crp'; $('dock').insertBefore(d, $('dock').firstChild);
})();
const crName = l => t('cr_' + l);
function crRender() {
  const el = $('crp'), c = S && S.cr, on = !!c && dm('crawler') && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT;
  el.className = on ? 'on' : ''; document.body.classList.toggle('crd', on); if (!on) { el.innerHTML = ''; return; }
  const n = crSteps(), two = !!c.skin, has = l => c.lane === l || (two && c.skin.lane === l), at = l => (c.lane === l ? c.d : two && c.skin.lane === l ? c.skin.d : -1);
  const to = l => (c.plan === 'climb' ? crOther(l) : l), ends = {floor: [], ceil: []}; for (const l of ['floor', 'ceil']) if (has(l)) ends[to(l)].push(Math.max(0, at(l) - n));
  if (Math.min(...['floor', 'ceil'].filter(has).map(l => at(l) - n)) <= 0) el.classList.add('hot');
  const row = l => `<div class="ln"><span>${crName(l)}</span><div class="ce">${[6, 5, 4, 3, 2, 1, 0].map(k => { const a = at(l) === k, g = !a && ends[l].includes(k); return `<i class="${a ? 'at' : g ? 'go' : k === 0 ? 'me' : ''}" data-d="${k}">${a ? '🕷️' : k === 0 ? t('cr_you') : k}</i>`; }).join('')}</div></div>`;
  const first = !store.get('br_crw', false);
  el.innerHTML = `<div class="ph">${t('cr_next')} <b>${t('cr_p_' + c.plan)}</b><span>${t('cr_pd_' + c.plan + (c.plan === 'dash' && c.hit ? '0' : ''), {n, to: crName(to(c.lane))})}</span></div>${row('ceil')}${row('floor')}<div class="ft ${first || two ? '' : 'old'}">${t(two ? 'cr_ft2' : first ? 'cr_ft_new' : 'cr_ft')}</div>`;
  $('t-self').textContent = t('cr_shoot_ceil'); $('t-enemy').textContent = t('cr_shoot_floor');
  if (canAct()) {
    const e = dmgCalc(1, 'enemy'), txt = l => (has(l) ? t(two ? 'cr_sub_maybe' : 'cr_sub_hit', {d: e.net}) : t('cr_sub_empty'));
    $('s-self').textContent = txt('ceil'); $('s-enemy').textContent = txt('floor');
  }
  $('b-self').classList.remove('cursed', 'mini');
  const w = $('b-enemy').querySelector('.ragew'); if (w && c.lane === 'ceil') $('b-self').appendChild(w); /* "this hit enrages it" belongs to the side it is on */
  if (S.loadNo > 1 && first) store.set('br_crw', true);
}
const _render67 = render;
render = function () { const w0 = $('b-self').querySelector('.ragew'); if (w0) w0.remove(); const r = _render67.apply(this, arguments); try { crRender(); } catch (e) { console.warn('crp', e); } return r; };
/* two items do something else against it */
const _renderSheet67 = renderSheet;
renderSheet = function () { const r = _renderSheet67.apply(this, arguments); if (dm('crawler') && ['jammer', 'mirror', 'cuffs'].includes(sel)) { const sp = $('sheet').querySelector('div:nth-child(2)>span:last-child'); if (sp) sp.textContent = t('d_cr_' + sel); } return r; };
for (const k of ['fall', 'stop', 'click', 'scare', 'skin', 'jam', 'cold', 'bite', 'reload', 'molt', 'mirror', 'hear']) TRIG_LOG['log_cr_' + k] = ['boss', 'crawler'];

/* ---------- loot ---------- */
Object.assign(REL, {
  sledge: {icon: '🔨', tag: 'fire', r: 1, loot: 'crawler'}, press: {icon: '🗜️', tag: 'fire', r: 2, loot: 'crawler'},
  ember: {icon: '🌡️', tag: 'fire', r: 2, loot: 'crawler'}, barrage: {icon: '🎆', tags: ['ctrl', 'fire'], r: 4, loot: 'crawler'}
});
/* sledge: +1 in overtime · press: pierces armor in overtime · barrage: two items used this turn → the first live shot bursts (+2) */
const _dmgCalc67 = dmgCalc;
let CTX67 = null;
dmgCalc = function (pid, target) { CTX67 = S && pve() && pid === 1 && target === 'enemy' ? {sledge: R('sledge') && overtime() > 0, press: R('press') && overtime() > 0, barrage: R('barrage') && (S.itemsTurn || 0) >= 2} : null; try { return _dmgCalc67.apply(this, arguments); } finally { CTX67 = null; } };
const _calcDamage67 = calcDamage;
calcDamage = function (o) { if (CTX67) { const a = []; if (CTX67.sledge) a.push(['sledge', 1]); if (CTX67.barrage) a.push(['barrage', 2]); o = Object.assign({}, o, {adds: (o.adds || []).concat(a)}); if (CTX67.press) o.armor = 0; } return _calcDamage67(o); };
/* the armor itself is taken off in hurt(): press makes your overtime hits pierce there too */
const _hurt67 = hurt;
hurt = function (pid, dmg, pierce) { return _hurt67.call(this, pid, dmg, pierce || (pid === 2 && S && S.turn === 1 && S.firing67 && pve() && R('press') && overtime() > 0)); };
{ const f = _fire67, g = fire; fire = async function () { if (S) S.firing67 = S.turn === 1; try { return await g.apply(this, arguments); } finally { if (S) S.firing67 = false; } }; }
{ const f = useItem; useItem = function (name, pid) { const r = f.apply(this, arguments); if (pid === 1 && S && r && r.st === 'used') S.itemsTurn = (S.itemsTurn || 0) + 1; return r; }; }
{ const f = beginTurn; beginTurn = function (pid) { if (S) S.itemsTurn = 0; return f.apply(this, arguments); }; }
{ const f = demonShot; demonShot = function (pid, target, live) { if (pid === 1 && live) S.itemsTurn = 0; return f.apply(this, arguments); }; }
/* ember: a sawn-off shot that leaves a demon staggering gives the saw back */
{ const f = addLog; addLog = function (k) { const r = f.apply(this, arguments); if (k === 'log_stagger' && S && pve() && S.turn === 1 && S.saw === 1 && R('ember')) { give(1, 'saw'); trig('rel', 'ember', t('tx_saw')); } return r; }; }
/* like the Confessor it starts higher than its stage: nothing it does costs it HP, and every live shell is yours */
const _bossHp67 = bossHp;
bossHp = function () { return _bossHp67.apply(this, arguments) + (S.boss && S.boss.id === 'crawler' ? (S.diff === 'easy' ? 1 : 2) : 0); };
/* holding or hovering a fire button: the damage sum, under the name of the side it points at */
const _peekHtml67 = peekHtml;
peekHtml = function (el) {
  if (el && dm('crawler') && S.cr && (el.id === 'b-self' || el.id === 'b-enemy')) {
    const l = el.id === 'b-self' ? 'ceil' : 'floor', c = S.cr; if (c.lane !== l && !(c.skin && c.skin.lane === l)) return '';
    const h = _peekHtml67.call(this, {id: 'b-enemy', dataset: {}, closest: () => null}); return h && h.split(t('shoot_enemy', {who: t('b_crawler')})).join(t('cr_shoot_' + l));
  }
  return _peekHtml67.apply(this, arguments);
};

/* ---------- v76: the Weigher (秤官) — nobody shoots; the two of you sit on the pans of a scale over a pit ----------
   Every turn the next shell goes onto one of the pans: a live shell weighs 3, a blank floats (−1). A blank on your own pan lets you go on.
   What you carry weighs you down: every item in your hand counts on your side, light 1, medium 2, heavy 3. Items work as always, or you throw one onto his pan.
   When the difference reaches WG_LIM the heavier side drops at once; when the load runs out whoever is heavier drops. The bigger the difference, the harder the fall (1, and 1 more per 4).
   Enraged he puts his heart on the pan: it swings between 6 and 0 every turn of his, and you can see what comes next. ---------- */
BOSSES.weigher = {icon: '⚖️', style: 'weigh'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'weigher'); BOSS_POOL.push('weigher');
const WG_NOEV = ['swap', 'thieves', 'blood', 'payback', 'misfire', 'overheat', 'golden', 'ammo'];
const WG_LIM = 8, WG_LIVE = 3, WG_BLANK = -1;
const WG_W = {smoke: 1, pills: 1, magnifier: 1, phone: 1, beer: 2, inverter: 2, jammer: 2, mirror: 2, saw: 3, cuffs: 3};
const WG_BASE = {easy: 4, normal: 3, hard: 2}, WG_HP = {easy: 0, normal: 3, hard: 4};
const wgOn = () => !!(S && S.wg && dm('weigher'));
const wgNew = () => ({me: [], him: [], heart: 0, falls: 0, his: 0});
const wgSum = L => L.reduce((a, x) => a + x.w, 0);
const wgHand = () => ITEMS.reduce((a, k) => a + S.items[1][k] * WG_W[k], 0);
const wgOwn = () => (S.boss.phase2 ? S.wg.heart : WG_BASE[S.diff]);
const wgMe = () => wgHand() + wgSum(S.wg.me), wgHim = () => wgOwn() + wgSum(S.wg.him);
const wgDiff = () => wgMe() - wgHim();
const wgHurt = d => Math.min(4, 1 + Math.floor(Math.abs(d) / 4) + (d > 0 && S.diff === 'hard' ? 1 : 0)); /* d > 0: you are the one who drops */

/* ---- a shell onto a pan ---- */
const _fire76 = fire;
fire = function (target) { if (!wgOn() || S.turn !== 1) return _fire76.apply(this, arguments); return wgPut(target === 'self' ? 'me' : 'him', 1); };
let WGA = null, WGSKIP = false, WGN = 0, WGD = 0;
const wgShell = (v, md, dbl) => ({k: v ? 'live' : 'blank', w: (v ? WG_LIVE + (md ? 1 : 0) : WG_BLANK) * (dbl ? 2 : 1), m: md || 0});
async function wgPut(side, pid) {
  if (!S.mag.length) return; const g0 = gen, i = S.mag.length - 1, v = S.mag[i], x = wgShell(v, (S.mods || [])[i], S.saw === pid); S.deal = false;
  if (pid === 1 && side === 'me' && !v) { WGA = x; try { return await _fire76('self'); } finally { WGA = null; } } /* a blank for yourself keeps everything it usually gives */
  S.busy = true; sel = null; forgeSel = []; render();
  await wgFly(x.k, side, pid, () => {
    if (g0 !== gen || !S) return; popShell(); S.tray.push(v ? 'L' : 'B'); S.wg[side].push(x); if (S.saw === pid) { S.saw = 0; S.sawKeep = false; }
    if (pid === 1) { S.stats.shots++; if (!BOT) { stats.shots++; saveStats(); } S.streak[1] = 0; }
    addLog(pid === 1 ? (side === 'me' ? 'log_wg_me' : 'log_wg_him') : (side === 'me' ? 'log_wg_hisme' : 'log_wg_hishim'), {r: v ? '$live' : '$blank', w: (x.w > 0 ? '+' : '−') + Math.abs(x.w)}); render();
  });
  if (g0 !== gen || !S || S.over) return;
  /* a blank on his own pan lets him go on, just as yours does */
  proceed(pid === 2 && side === 'him' && !v ? 2 : 3 - pid);
}
const _shotAnim76 = shotAnim;
shotAnim = async function (pid, target, onBang) {
  if (!wgOn() || !(WGA || WGD)) return _shotAnim76.apply(this, arguments);
  if (WGA) { const x = WGA; return wgFly('blank', 'me', 1, () => { const r = onBang(); if (r && S) { S.wg.me.push(x); render(); } return r; }); }
  const d = WGD;
  return wgDrop(2, d, () => { glPush({gold: 0, mod: 0}); let r; try { r = onBang(); } finally { WGD = 0; } if (r && S) { S.tray.pop(); wgClear(); render(); } return r; });
};
const _calcDamage76 = calcDamage;
calcDamage = function (o) { if (WGD > 1) o = Object.assign({}, o, {adds: (o.adds || []).concat([['fall', WGD - 1]])}); return _calcDamage76(o); };
const _addLog76 = addLog;
addLog = function (k) {
  if (wgOn() && WGA && k === 'log_blank_self') return _addLog76.call(this, 'log_wg_go');
  if (wgOn() && WGD && k === 'log_live_enemy') return; return _addLog76.apply(this, arguments);
};
/* ---- the scale speaks after every shell: far enough apart, or nothing left in the gun ---- */
const wgClear = () => { S.wg.me = []; S.wg.him = []; };
const _proceed76 = proceed;
proceed = function (n) {
  if (WGN) { n = WGN; WGN = 0; }
  if (wgOn() && !S.over && !WGSKIP && S.hp[1] > 0 && S.hp[2] > 0) { const d = wgDiff(); if (Math.abs(d) >= WG_LIM || (!S.mag.length && d)) return void wgFall(d, n); if (!S.mag.length) wgClear(); }
  WGSKIP = false; return _proceed76.call(this, n);
};
async function wgFall(d, n) {
  const g0 = gen, k = wgHurt(d); S.busy = true; render();
  if (d < 0) { /* he drops: worked out as one live shot of yours, so relics and the one-shot guard count */
    S.wg.his++; addLog('log_wg_drophim', {d: -d}); const tn = S.turn; S.turn = 1; WGD = k; WGSKIP = true; WGN = n; try { await _fire76('enemy'); } finally { WGD = 0; } if (g0 === gen && S && S.over) S.turn = tn; return;
  }
  S.wg.falls++;
  await wgDrop(1, k, () => {
    if (g0 !== gen || !S) return null; const h = hurt(1, k); wgClear(); addLog('log_wg_dropme', {d, n: h});
    if (h) { S.tookDmg = true; if (R('reactive')) { if (!S.reactive) trig('rel', 'reactive', t('tx_next1')); S.reactive = true; } if (R('thorns')) { hurt(2, 1); addLog('log_thorns', {who: '@2'}); } }
    rescue(); adrenCheck(); render(); return {dmg: h};
  });
  if (g0 !== gen || !S || S.over) return;
  if (S.hp[1] <= 0) { S.busy = true; S.winLine = taunt('win', undefined, true) || bossLine('win'); await wait(1500); if (g0 !== gen || !S) return; return endDuel(); }
  if (S.hp[2] <= 0) { S.busy = true; await bossDeathAnim(); if (g0 !== gen) return; return endDuel(); }
  taunt('hit', 0.7); WGSKIP = true; proceed(n);
}
/* ---- throwing an item over to his side ---- */
const wgCanThrow = k => !!(wgOn() && S.items[1][k] > 0 && S.noItems !== 1);
async function wgThrow(k) {
  if (!wgCanThrow(k) || S.turn !== 1 || S.busy || S.over) return;
  const g0 = gen; S.busy = true; sel = null; selN = 1; S.items[1][k]--; render();
  await wgFly(k, 'him', 1, () => { if (g0 !== gen || !S) return; S.wg.him.push({k, w: WG_W[k]}); addLog('log_wg_throw', {it: '#' + k, w: WG_W[k]}); render(); });
  if (g0 !== gen || !S || S.over) return;
  if (Math.abs(wgDiff()) >= WG_LIM) return proceed(2);
  S.busy = false; render(); if (BOT) later(aiStep, 30); else if (S.phase === 'play') save();
}

/* ---- his turn ---- */
async function wgTurn() {
  if (!S || S.over || S.busy || S.turn !== 2 || !S.mag.length) return;
  const g0 = gen, c = S.wg, P = aiParams(2), p = liveProb(2); S.busy = true; render();
  if (S.boss.phase2 && !c.beat) { c.heart = c.heart ? 0 : 6; c.beat = true; addLog('log_wg_heart', {n: c.heart}); if (!BOT) { sfx('wg_heart'); render(); } }
  await wait(620); if (g0 !== gen || !S || S.over) return;
  let side = p >= (P.thr || 0.5) ? 'me' : 'him'; if (p > 0 && p < 1 && Math.random() < P.mistake) side = side === 'me' ? 'him' : 'me';
  if (S.jam[2]) { if (Math.random() < S.jam[2]) { S.jam[2] = 0; side = side === 'me' ? 'him' : 'me'; addLog('log_wg_slip'); unlock(9); if (!BOT) sfx('zap'); } else S.jam[2] = Math.min(1, Math.round((S.jam[2] + 0.1) * 10) / 10); }
  S.busy = false; if (Math.random() < 0.3) taunt('bossItem', undefined);
  return wgPut(side, 2);
}
/* the balance bot: looks when it can, keeps its hand light, throws when that tips him over */
async function wgBot() {
  const inv = S.items[1], has = k => inv[k] > 0 && S.noItems !== 1, p = liveProb(1), d = wgDiff(), next = () => later(aiStep, 30), use = async k => { S.aiUses++; const r = await doItem(k, 1); return r === 'gone' ? null : next(); };
  if (S.noItems !== 1) {
    const own = ['pills', 'smoke', 'phone', 'jammer', 'beer', 'mirror', 'inverter', 'magnifier', 'cuffs', 'saw'].filter(has), tip = own.filter(k => d - 2 * WG_W[k] <= -WG_LIM).sort((a, b) => WG_W[a] - WG_W[b])[0];
    if (tip) return wgThrow(tip);
    if (S.aiUses < 7) {
      if (has('smoke') && S.hp[1] < S.maxHp[1]) return use('smoke'); if (has('pills') && S.hp[1] <= S.maxHp[1] - 2 && S.hp[1] >= 2) return use('pills');
      if (p > 0 && p < 1 && has('magnifier')) return use('magnifier'); if (p > 0 && p < 1 && S.mag.length > 2 && has('phone')) return use('phone');
      if (p === 1 && has('saw') && S.saw !== 1) return use('saw'); if (p === 0 && d > 3 && has('inverter')) return use('inverter'); if (has('cuffs') && S.cuffed === 0 && !S.cuffLock[1] && !S.alert) return use('cuffs');
      if (has('mirror') && wgSum(S.wg.me) - wgSum(S.wg.him) >= 3) return use('mirror');
    }
    if (d >= 4 && own.length) { const k = own.filter(k => WG_W[k] >= 2)[0] || own[0]; return wgThrow(k); }
  }
  return later(() => fire(p >= 0.5 ? 'enemy' : 'self'), 30);
}
const _aiStep76 = aiStep;
aiStep = async function () { if (wgOn() && S.turn === 2) return wgTurn(); if (BOT && wgOn() && S.turn === 1 && !S.busy && !S.over && S.mag.length) return wgBot(); return _aiStep76.apply(this, arguments); };

/* ---- hooks ---- */
const _beginTurn76 = beginTurn;
beginTurn = function (pid) { if (wgOn() && pid === 1) S.wg.beat = false; return _beginTurn76.apply(this, arguments); };
const _give76 = give;
give = function (pid) { if (pid === 2 && dm('weigher')) return false; return _give76.apply(this, arguments); };
const _startDuel76 = startDuel;
startDuel = function () {
  if (S) S.wg = null; const r = _startDuel76.apply(this, arguments); WGSKIP = false; WGN = 0;
  if (dm('weigher')) { S.wg = wgNew(); S.boss.learned = null; if (S.boss.elite && !['armored', 'regen'].includes(S.boss.elite)) { S.boss.elite = pick(['armored', 'regen']); if (S.boss.elite === 'armored') S.armor[2] = Math.max(1, S.armor[2]); } if (!BOT) store.set('br_new_weigher', true); }
  return r;
};
const _demonLoad76 = demonLoad;
demonLoad = function () { _demonLoad76.apply(this, arguments); if (dm('weigher') && !S.wg) S.wg = wgNew(); };
const _enrage76 = enrage;
enrage = function (cb) { if (SC.boss && (wgOn() || glOn())) SC.boss.act = null; const r = _enrage76.apply(this, arguments); if (wgOn()) { S.wg.heart = 6; S.wg.beat = true; addLog('log_wg_rage'); } return r; };
const _endDuel76 = endDuel;
endDuel = function () { if (S && !S.over && wgOn() && S.hp[1] > 0 && !S.wg.falls) unlock(50); return _endDuel76.apply(this, arguments); };
const _bossHp76 = bossHp;
bossHp = function () { return _bossHp76.apply(this, arguments) + (S.boss && S.boss.id === 'weigher' ? WG_HP[S.diff] || 0 : 0); };
const _pickOrder76 = pickOrder;
pickOrder = function () {
  const o = _pickOrder76.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_weigher', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('weigher')) {
    const keep = [['priest', 'br_new_priest'], ['crawler', 'br_new_crawler'], ['twins', 'br_new_twins'], ['glutton', 'br_new_glutton']].filter(x => !store.get(x[1], false)).map(x => x[0]), i = [2, 1, 3, 0].filter(j => !keep.includes(o[j])); if (i.length) o[i[0]] = 'weigher';
  }
  return o;
};
/* the mirror swaps what lies on the two pans */
function wgSwap() { const c = S.wg, a = c.me; c.me = c.him; c.him = a; addLog('log_wg_swap'); }

/* ---- the panel: a gauge from "you drop" to "he drops", and what makes up each side ---- */
(() => {
  const s = document.createElement('style');
  s.textContent = `#wgp{display:none;border:1px solid #5a5436;border-radius:12px;background:linear-gradient(180deg,#22211a,#131310);padding:7px 10px 8px}
#wgp.on{display:block}
#wgp .r{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:13px;color:#cfc6a4;white-space:nowrap}
#wgp .r b{font:700 22px/1 Oswald,sans-serif;color:#f4e7b0;margin:0 3px}#wgp .r .me b{color:#9fe0b0}#wgp .r .hi b{color:#ff9f8a}
#wgp .r em{font-style:normal;font-size:12px;color:#e8c96a;overflow:hidden;text-overflow:ellipsis;min-width:0}#wgp.hot .r em{color:#ff8a6a}#wgp.win .r em{color:#8fe8a8}
#wgp .g{position:relative;height:16px;margin:6px 0 5px;border-radius:8px;background:linear-gradient(90deg,#8e2a20 0 6%,#3a2420 6% 30%,#24241c 30% 70%,#1f3324 70% 94%,#2f8a4c 94%);border:1px solid #4a452e}
#wgp .g::before{content:'';position:absolute;left:50%;top:-3px;bottom:-3px;width:1px;background:#d8c88a88}
#wgp .g i{position:absolute;top:-4px;width:12px;height:22px;margin-left:-6px;border-radius:4px;background:linear-gradient(180deg,#ffe7a0,#c89a3c);box-shadow:0 0 8px #ffd36b66;transition:left .45s cubic-bezier(.3,1.5,.5,1)}
#wgp .p{display:flex;justify-content:space-between;gap:10px;font-size:11.5px;color:#a9a284;line-height:1.3;min-height:16px}
#wgp .p span{min-width:0;display:flex;align-items:center;gap:4px;flex-wrap:wrap}#wgp .p span:last-child{justify-content:flex-end}
#wgp .p i{font-style:normal;background:#2c2a20;border-radius:5px;padding:1px 5px;color:#e4dab4;white-space:nowrap}#wgp .p i.l{background:#5a2420;color:#ffcfc6}#wgp .p i.b{background:#1f3f56;color:#cfe9fb}#wgp .p i.h{background:#5b1c2c;color:#ffc4cf}
#wgp .ft{font-size:11.5px;color:#a9a284;margin-top:5px;line-height:1.4}
#sheet .use.wt{background:linear-gradient(160deg,#dfc56a,#94742a)}
body.wgd #b-self:not(:disabled){background:linear-gradient(160deg,#3c6a54,#22402f)!important}
@media (orientation:landscape) and (max-height:500px){#wgp{padding:4px 8px 5px}#wgp .r b{font-size:18px}#wgp .g{height:12px;margin:4px 0}#wgp .g i{height:18px}#wgp .ft{display:none}#wgp .r{font-size:12px}}
@media (orientation:portrait) and (max-height:700px){#wgp{padding:5px 8px 6px}#wgp .ft.old{display:none}#wgp .g{margin:5px 0 4px}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'wgp'; $('dock').insertBefore(d, $('dock').firstChild);
})();
const wgNum = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
function wgRender() {
  const el = $('wgp'), c = S && S.wg, on = !!c && dm('weigher') && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT;
  document.body.classList.toggle('wgd', on); if (!on) { el.className = ''; el.innerHTML = ''; return; }
  const m = wgMe(), h = wgHim(), d = m - h, pos = Math.max(2, Math.min(98, 50 - d / WG_LIM * 44)), first = !store.get('br_wgw', false), dead = Math.abs(d) >= WG_LIM;
  el.className = 'on' + (d > 0 && (d >= 5 || S.mag.length < 2) ? ' hot' : d < 0 ? ' win' : '');
  const parts = L => L.map(x => `<i class="${x.k === 'live' ? 'l' : x.k === 'blank' ? 'b' : ''}">${ICON[x.k] || t('wg_' + x.k)} ${wgNum(x.w)}</i>`).join('');
  const say = !d ? t('wg_even') : t(d > 0 ? 'wg_youdrop' : 'wg_hedrop', {n: wgHurt(d)});
  el.innerHTML = `<div class="r"><span class="me">${t('wg_you')}<b>${m}</b></span><em>${say}</em><span class="hi"><b>${h}</b>${t('wg_he')}</span></div><div class="g"><i style="left:${pos}%"></i></div>
    <div class="p"><span><i>🎒 ${wgHand()}</i>${parts(c.me)}</span><span>${parts(c.him)}${S.boss.phase2 ? `<i class="h">🫀 ${c.heart} → ${c.heart ? 0 : 6}</i>` : `<i>⚖️ ${wgOwn()}</i>`}</span></div><div class="ft ${first ? '' : 'old'}">${t(first ? 'wg_ft_new' : 'wg_ft', {n: WG_LIM})}</div>`;
  $('t-self').textContent = t('wg_b_me'); $('t-enemy').textContent = t('wg_b_him');
  const i = S.mag.length - 1, k = i >= 0 ? S.know[1][i] : 0, q = S.saw === 1 ? 2 : 1, L = WG_LIVE * q, B = WG_BLANK * q;
  const mine = k === 2 ? t('wg_s_me_b', {n: wgNum(B)}) : k === 1 && d + L < WG_LIM ? t('wg_s_me_l', {n: wgNum(L)}) : d + L >= WG_LIM ? t('wg_s_me_x') : t('wg_s_me', {b: wgNum(B), l: wgNum(L)});
  const his = k === 1 ? (d - L <= -WG_LIM ? t('wg_s_him_win') : t('wg_s_him_l', {n: wgNum(L)})) : k === 2 ? t('wg_s_him_b', {n: wgNum(B)}) : d - L <= -WG_LIM ? t('wg_s_him_w') : t('wg_s_him', {b: wgNum(B), l: wgNum(L)});
  $('s-self').textContent = mine; $('s-enemy').textContent = his; $('b-self').classList.remove('cursed', 'mini');
  if (S.loadNo > 1 && first) store.set('br_wgw', true);
}
const _render76 = render;
render = function () { const r = _render76.apply(this, arguments); try { wgRender(); } catch (e) { console.warn('wgp', e); } return r; };
const _renderSheet76 = renderSheet;
renderSheet = function () {
  const r = _renderSheet76.apply(this, arguments); if (!wgOn() || BOT || !WG_W[sel] || !$('sh-use')) return r;
  const u = $('sh-use'), k = sel, d = wgDiff() - 2 * WG_W[k], box = document.createElement('div'); box.className = 'crtb';
  u.before(box); box.appendChild(u); const b = document.createElement('button'); b.className = 'use thr wt'; b.id = 'sh-throw'; b.disabled = !(canAct() && wgCanThrow(k));
  b.innerHTML = `${t('wg_throw')}<small>${d <= -WG_LIM ? t('wg_throw_win') : t('wg_throw_d', {n: WG_W[k]})}</small>`; b.onclick = () => { if (canAct()) wgThrow(k); }; box.appendChild(b);
  const sp = $('sheet').querySelector('div:nth-child(2)>span:last-child'); if (sp) { if (['mirror', 'jammer', 'saw'].includes(k)) sp.textContent = t('d_wg_' + k); sp.innerHTML = esc(sp.textContent) + `<br><span style="color:#e8c96a">${esc(t('wg_w', {n: WG_W[k]}))}</span>`; }
  return r;
};
const _peekHtml76 = peekHtml;
peekHtml = function (el) { if (el && wgOn() && (el.id === 'b-self' || el.id === 'b-enemy')) return ''; return _peekHtml76.apply(this, arguments); };
for (const k of ['dropme', 'drophim', 'heart', 'rage', 'slip', 'swap']) TRIG_LOG['log_wg_' + k] = ['boss', 'weigher'];

/* ---------- loot ---------- */
Object.assign(REL, {
  acid: {icon: '🫗', tag: 'fire', r: 1, loot: 'weigher'}, lastbet: {icon: '🎫', tag: 'luck', r: 1, loot: 'weigher'},
  cover: {icon: '🪖', tag: 'tank', r: 1, loot: 'weigher'}, recast: {icon: '🏭', tag: 'ctrl', r: 2, loot: 'weigher'}
});
/* acid: your live hits take one more layer of armor · cover: 1 armor after the first wound of a duel · lastbet: a blank into yourself with 3 items or fewer in hand gives an item half of the time */
{ const f = hurt; hurt = function (pid, dmg, pierce) {
  if (S && pid === 2 && dmg > 0 && S.turn === 1 && pve() && R('acid') && (S.armor[2] || 0) > 0) { const r = f.apply(this, arguments); if (S.armor[2] > 0) { S.armor[2]--; trig('rel', 'acid', t('tx_acid')); } return r; }
  const r = f.apply(this, arguments); if (S && pid === 1 && r > 0 && pve() && R('cover') && !S.coverUsed && S.hp[1] > 0) { S.coverUsed = true; if (S.armor[1] < 3) { S.armor[1]++; trig('rel', 'cover', t('tx_armor1')); } } return r; }; }
{ const f = demonShot; demonShot = function (pid, target, live) { const r = f.apply(this, arguments); if (S && pve() && pid === 1 && target === 'self' && !live && R('lastbet') && count(1) <= 3 && Math.random() < 0.5) { deal(1, 1); trig('rel', 'lastbet', t('tx_plus1')); } return r; }; }
{ const f = startDuel; startDuel = function () { if (S) { S.coverUsed = false; S.recastUsed = false; } return f.apply(this, arguments); }; }

/* ---------- v68: the Twins (双子) — two lives, one act ----------
   Two puppets on one set of strings: one wears the laughing mask, one the weeping mask. They share a hand of items and one arm, and take turns.
     laughing: her live shots deal +1        weeping: when her turn comes, the other one heals 1 (nothing once she is alone)
   You choose whom to shoot. When one falls, the other picks her up again after two of her own turns — so both have to go down close together.
   Cuffs (or a stagger) hold the count for a turn. At half of their combined HP they swap masks, and again on every load after that. ---------- */
BOSSES.twins = {icon: '🎭', style: 'standard'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'twins'); BOSS_POOL.push('twins');
const TW_CD = 2; /* turns the survivor needs */
const LAUGH = 0, WEEP = 1, twOther = i => 1 - i;
const twOn = () => !!(dm('twins') && S.tw);
const twMask = i => (S.tw.mask[i] === LAUGH ? 'laugh' : 'weep');
const twName = i => t('tw_' + twMask(i));
const twSum = () => S.tw.hp[0] + S.tw.hp[1];
const twAlive = i => S.tw.hp[i] > 0;
/* both together: early on no more than a single demon of that stage would have, later 1.2 times that */
const twTotal = h => S.stage <= 2 ? Math.max(4, h) : 2 * Math.ceil(h * 0.6);
const _bossHp68 = bossHp;
bossHp = function () { const h = _bossHp68.apply(this, arguments); return S.boss && S.boss.id === 'twins' ? twTotal(h) : h; };
const _startDuel68 = startDuel;
startDuel = function () {
  if (S) { S.tw = null; S.cat9 = false; S.snare = null; S.snareOn = false; S.turnUse = {}; }
  const r = _startDuel68.apply(this, arguments);
  if (dm('twins')) { const m = S.maxHp[2], h = [Math.ceil(m / 2), Math.floor(m / 2)]; S.tw = {hp: h.slice(), max: h, mask: [LAUGH, WEEP], act: 0, fresh: true, aim: 0, cd: 0, revs: 0, falls: 0, hitI: 0}; if (S.boss.elite === 'regen') S.boss.elite = 'armored'; if (!BOT) store.set('br_new_twins', true); }
  return r;
};
/* which of the two takes what is coming: your target on your turn, the one acting on theirs */
function twHit() { const i = S.turn === 1 ? S.tw.aim : S.tw.act; return twAlive(i) ? i : twOther(i); }
function twWith(i, f) { const h = S.hp[2], m = S.maxHp[2]; S.hp[2] = S.tw.hp[i]; S.maxHp[2] = S.tw.max[i]; try { return f(); } finally { S.hp[2] = h; S.maxHp[2] = m; } }
function twFall(i) {
  const c = S.tw; if (!twAlive(twOther(i))) return;
  c.cd = TW_CD; c.falls++; addLog('log_tw_fall', {a: '$tw_' + twMask(i), b: '$tw_' + twMask(twOther(i)), n: c.cd});
  if (S.turn === 1) S.stagger = true; /* the other one freezes for a turn */
  if (!BOT) { sfx('tw_fall'); SC.shake = Math.max(SC.shake || 0, 0.05); later(() => taunt('sib', undefined, true), 700); }
}
const _hurt68 = hurt;
hurt = function (pid, dmg, pierce) {
  if (pid !== 2 || !twOn()) return _hurt68.apply(this, arguments);
  const c = S.tw, i = twHit(), was = c.hp[i], full = was >= c.max[i]; if (was <= 0) return 0;
  S.hp[2] = was; const r = _hurt68.call(this, 2, dmg, pierce); c.hp[i] = Math.max(0, S.hp[2]); S.hp[2] = twSum(); c.hitI = i;
  if (S.turn === 1 && full && c.hp[i] === 1 && c.lim) { S.stagger = true; addLog('log_stagger', {tg: '@2'}); }
  if (was > 0 && c.hp[i] <= 0) twFall(i);
  return r;
};
const _heal68 = heal;
heal = function (pid, n) {
  if (pid !== 2 || !twOn()) return _heal68.apply(this, arguments);
  const c = S.tw, L = [0, 1].filter(i => twAlive(i) && c.hp[i] < c.max[i]).sort((a, b) => c.hp[a] - c.hp[b]); if (L.length) c.hp[L[0]] = Math.min(c.max[L[0]], c.hp[L[0]] + n);
  S.hp[2] = twSum();
};
/* anything that changed the total directly (a table game, a rule) is shared out here */
function twSync() { const c = S.tw; let d = S.hp[2] - twSum(); while (d < 0) { const i = c.hp[0] >= c.hp[1] ? 0 : 1; if (c.hp[i] <= 0) break; c.hp[i]--; d++; if (c.hp[i] <= 0) twFall(i); } if (d > 0) heal(2, d); S.hp[2] = twSum(); }

/* ---- turns: they alternate; the one whose turn it is counts, heals, shoots ---- */
function twStart() {
  const c = S.tw, skip = S.stagger || (S.cuffed === 2 && !(S.alert > 0)), o = twOther(c.act); if (twAlive(o)) c.act = o; const i = c.act, j = twOther(i);
  if (skip) return;
  if (!twAlive(j)) {
    c.cd--;
    if (c.cd <= 0) { c.hp[j] = Math.ceil(c.max[j] / 2); c.revs++; S.hp[2] = twSum(); addLog('log_tw_up', {a: '$tw_' + twMask(j), b: '$tw_' + twMask(i), n: c.hp[j]}); if (!BOT) { sfx('tw_up'); taunt('up', undefined, true); } return; }
    addLog('log_tw_count', {a: '$tw_' + twMask(j), n: c.cd});
  }
  if (c.mask[i] === WEEP && twAlive(j) && c.hp[j] < c.max[j]) { c.hp[j]++; S.hp[2] = twSum(); addLog('log_tw_heal'); }
}
const _beginTurn68 = beginTurn;
beginTurn = function (pid) {
  if (twOn() && !S.over && S.hp[1] > 0 && S.hp[2] > 0) { if (pid === 1) S.tw.fresh = true; else if (S.tw.fresh) { S.tw.fresh = false; twStart(); } }
  if (S && pid === 1) { S.turnUse = {}; S.snare = null; }
  const sn = S && S.snareOn, r = _beginTurn68.apply(this, arguments);
  if (sn && pid === 2 && S && !S.over && S.turn === 2 && !S.resume) { S.snareOn = false; S.noItems = 2; trig('rel', 'snare', t('tx_snare2')); render(); }
  return r;
};
function twSwap() { const c = S.tw; c.mask = [c.mask[1], c.mask[0]]; addLog('log_tw_swap'); if (!BOT) sfx('mg_swish'); }
const _demonLoad68 = demonLoad;
demonLoad = function () { _demonLoad68.apply(this, arguments); if (twOn() && S.boss.phase2 && S.loadNo > 1) twSwap(); };
const _enrage68 = enrage;
enrage = function () { if (twOn()) twSwap(); return _enrage68.apply(this, arguments); };

/* ---- shots ---- */
let CTX68 = null;
const _dmgCalc68 = dmgCalc;
dmgCalc = function (pid, target, real) {
  if (!twOn()) return _dmgCalc68.apply(this, arguments);
  if (pid === 1 && target === 'enemy') { const r = twWith(twHit(), () => _dmgCalc68.call(this, pid, target, real)); if (real) S.tw.lim = r.steps.some(s => s[0] === '-limit'); return r; }
  if (pid === 2 && target === 'enemy' && S.tw.mask[S.tw.act] === LAUGH) { CTX68 = 1; try { return _dmgCalc68.apply(this, arguments); } finally { CTX68 = null; } }
  return _dmgCalc68.apply(this, arguments);
};
const _calcDamage68 = calcDamage;
calcDamage = function (o) { return _calcDamage68(CTX68 ? Object.assign({}, o, {adds: (o.adds || []).concat([['twlaugh', CTX68]])}) : o); };
/* the balance bot: 'smart' keeps the two level and drops them together, 'focus' hammers one until she falls */
function twBotAim() {
  const c = S.tw, a = c.hp[0], b = c.hp[1]; if (a <= 0) return 1; if (b <= 0) return 0;
  if (window.__TWB === 'focus') return c.focus === undefined ? (c.focus = c.mask[0] === WEEP ? 0 : 1) : c.focus;
  if (window.__TWB === 'random') return rnd(2);
  return a === b ? (c.mask[0] === WEEP ? 0 : 1) : a > b ? 0 : 1;
}
const _fire68 = fire;
fire = function (target) {
  if (twOn() && S.turn === 1) { if (BOT) S.tw.aim = twBotAim(); if (!twAlive(S.tw.aim)) S.tw.aim = twOther(S.tw.aim); }
  /* nine lives: once a duel, a shell that would kill you by your own hand turns out blank */
  if (S && pve() && S.turn === 1 && target === 'self' && R('cat9') && !S.cat9 && !dm('crawler') && S.mag[S.mag.length - 1] === 1 && !(ev('misfire') && S.jamFirst) && dmgCalc(1, 'self').net >= S.hp[1]) {
    S.cat9 = true; const i = S.mag.length - 1; S.mag[i] = 0; if (S.know[1][i]) S.know[1][i] = 2; if (S.know[2] && S.know[2][i]) S.know[2][i] = 2; if (S.mods) S.mods[i] = 0; trig('rel', 'cat9', t('tx_cat9'));
  }
  return _fire68.apply(this, arguments);
};
/* which one a button or key means */
$('b-enemy').addEventListener('click', () => { if (twOn()) S.tw.aim = 0; }, true);
$('b-enemy2').onclick = () => { if (twOn() && canAct() && twAlive(1)) { S.tw.aim = 1; fire('enemy'); } };
document.addEventListener('keydown', e => {
  if (e.repeat || !twOn() || !canAct() || document.querySelector('#qte')) return;
  if (e.code === 'KeyE' || e.code === 'KeyX') { if (twAlive(0)) S.tw.aim = 0; else { e.stopImmediatePropagation(); } }
  if (e.code === 'KeyR' || e.code === 'KeyC') { if (twAlive(1)) { S.tw.aim = 1; fire('enemy'); } e.preventDefault(); }
}, true);
const _endDuel68 = endDuel;
endDuel = function () { if (S && !S.over && twOn() && S.hp[1] > 0 && !S.tw.revs) unlock(48); return _endDuel68.apply(this, arguments); };
const _pickOrder68 = pickOrder;
pickOrder = function () {
  const o = _pickOrder68.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_twins', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('twins')) { const keep = [['priest', 'br_new_priest'], ['crawler', 'br_new_crawler']].filter(x => !store.get(x[1], false)).map(x => x[0]); const i = [3, 2, 1, 0].filter(j => !keep.includes(o[j])); o[i[0]] = 'twins'; }
  return o;
};
/* their attack: cut the right strings */
const _applyQte68 = applyQte;
applyQte = function (q, res) {
  let line = _applyQte68.apply(this, arguments);
  if (q.id === 'tangle' && S) {
    if (res === 'fail') { qteHurt(1); const k = stealItem(1, 2); line = t(k ? 'qr_tangle_f' : 'qr_tangle_f0', {it: k ? ICON[k] : ''}); }
    if (res === 'perfect') deal(1, 1);
  }
  return line;
};

/* ---- the panel over your hand: one card each ---- */
(() => {
  const s = document.createElement('style');
  s.textContent = `#twp{display:none}#twp.on{display:block}
#twp .tw2{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#twp .tc{border-radius:12px;border:1px solid #6b3440;background:linear-gradient(180deg,#2b161c,#180c10);padding:6px 8px 7px;position:relative;min-width:0;overflow:hidden}
#twp .tc.w{border-color:#33506e;background:linear-gradient(180deg,#152230,#0c141c)}
#twp .tc.now{box-shadow:0 0 0 2px #ffd36b inset}
#twp .tc.dn{filter:saturate(.35) brightness(.72)}
#twp .th{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:800;color:#ffb3a6;white-space:nowrap}
#twp .w .th{color:#a9d2f5}
#twp .th svg{width:24px;height:24px;flex:none}
#twp .th em{font-style:normal;font-size:10.5px;font-weight:700;color:#1a1208;background:#ffd36b;border-radius:99px;padding:1px 7px;margin-left:auto}
#twp .pp{display:flex;gap:3px;margin-top:5px}
#twp .pp i{height:8px;flex:1;max-width:26px;border-radius:3px;background:#3a2a2c}#twp .pp i.o{background:#e2473b}#twp .w .pp i{background:#22303c}#twp .w .pp i.o{background:#4f9fdc}
#twp .rl{font-size:11.5px;color:#cdb9b0;margin-top:5px;line-height:1.3;min-height:15px}#twp .w .rl{color:#a9bccb}
#twp .rl b{color:#ffd36b}
#twp .ft{font-size:11.5px;color:#b8a9a0;margin-top:5px;line-height:1.35}
body.twd #controls{gap:7px}.fine #b-enemy2::after{content:'R';position:absolute;top:5px;right:8px;font-size:11px;opacity:.6;font-family:Oswald,system-ui,sans-serif}body.twd .act{font-size:15.5px}body.twd #b-enemy.w,body.twd #b-enemy2.w{background:linear-gradient(160deg,#3f82b8,#234d73)}body.twd .act .ragew{display:block;font-size:9.5px;font-weight:800;color:#ffe08a;margin-top:0}#b-enemy2.ragehit{box-shadow:0 0 0 2px #ffcc66,0 0 16px rgba(255,180,80,.45)}
@media (orientation:landscape) and (max-height:500px){#twp .tc{padding:3px 7px 4px}#twp .th{font-size:12.5px}#twp .th svg{width:18px;height:18px}#twp .pp{margin-top:3px}#twp .pp i{height:6px}#twp .rl{font-size:10.5px;margin-top:3px}#twp .ft{display:none}body.twd .act{font-size:13px}}
@media (orientation:portrait) and (max-height:700px){#twp .tc{padding:4px 7px 5px}#twp .th{font-size:13.5px}#twp .th svg{width:20px;height:20px}#twp .rl{font-size:11px;margin-top:3px}#twp .ft{font-size:11px;margin-top:4px}#twp .ft.old{display:none}body.twd .act{font-size:14px}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'twp'; $('dock').insertBefore(d, $('dock').firstChild);
})();
/* the two masks as small drawings, so they never depend on an emoji font */
const TW_SVG = {
  laugh: '<svg viewBox="0 0 24 24"><path d="M3 4c6-2 12-2 18 0 0 9-3 16-9 18C6 20 3 13 3 4z" fill="#f4e3cf" stroke="#c9483c" stroke-width="1.4"/><path d="M6 10q2-3 4 0M14 10q2-3 4 0" fill="none" stroke="#5a1410" stroke-width="1.6" stroke-linecap="round"/><path d="M6.5 13.5q5.5 1.6 11 0-1.5 5.5-5.5 5.500t-5.5-5.500z" fill="#a8261e"/></svg>',
  weep: '<svg viewBox="0 0 24 24"><path d="M3 4c6-2 12-2 18 0 0 9-3 16-9 18C6 20 3 13 3 4z" fill="#d5e2ee" stroke="#3f7fb5" stroke-width="1.4"/><path d="M6 9l4 1.800M18 9l-4 1.8" fill="none" stroke="#16324a" stroke-width="1.6" stroke-linecap="round"/><path d="M8 12v5M16 12v5" stroke="#3f9be0" stroke-width="1.7" stroke-linecap="round"/><path d="M9 19q3-3.4 6 0" fill="none" stroke="#16324a" stroke-width="1.7" stroke-linecap="round"/></svg>'
};
/* whose turn comes next */
function twNext() { const c = S.tw; if (S.turn === 2) return c.act; const o = twOther(c.act); return twAlive(o) ? o : c.act; }
function twRender() {
  const el = $('twp'), on = twOn() && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT, b2 = $('b-enemy2'), b1 = $('b-enemy');
  el.className = on ? 'on' : ''; document.body.classList.toggle('twd', on); b2.style.display = on ? '' : 'none';
  if (!on) { el.innerHTML = ''; b1.classList.remove('w'); return; }
  const c = S.tw, nx = twNext(), ok = canAct(), alone = !(twAlive(0) && twAlive(1));
  const card = i => {
    const up = twAlive(i), k = twMask(i), role = !up ? t(c.cd <= 1 ? 'tw_cd1' : 'tw_cd', {n: c.cd}) : k === 'laugh' ? t('tw_r_laugh') : t(alone ? 'tw_r_weep1' : 'tw_r_weep');
    return `<div class="tc ${k === 'weep' ? 'w' : ''} ${up ? '' : 'dn'} ${i === nx && up ? 'now' : ''}"><div class="th">${TW_SVG[k]}<span>${t('tw_' + k)}</span>${i === nx && up ? `<em>${t(S.turn === 2 ? 'tw_now' : 'tw_next')}</em>` : ''}</div><div class="pp">${Array.from({length: c.max[i]}, (_, n) => `<i class="${n < c.hp[i] ? 'o' : ''}"></i>`).join('')}</div><div class="rl">${role}</div></div>`;
  };
  const old = store.get('br_twp', false);
  el.innerHTML = `<div class="tw2">${card(0)}${card(1)}</div><div class="ft ${old ? 'old' : ''}">${t(alone ? 'tw_ft_down' : S.boss.phase2 ? 'tw_ft_swap' : old ? 'tw_ft' : 'tw_ft_new')}</div>`;
  if (S.loadNo > 1 && !old) store.set('br_twp', true);
  $('hp2n').textContent = `${c.hp[0]}+${c.hp[1]}${S.armor[2] ? ' 🛡' + S.armor[2] : ''}`;
  [[b1, 't-enemy', 's-enemy', 0], [b2, 't-enemy2', 's-enemy2', 1]].forEach(([b, tt, st, i]) => {
    let rage = false; b.classList.toggle('w', twMask(i) === 'weep'); b.disabled = !ok || !twAlive(i); $(tt).textContent = t('tw_shoot', {who: twName(i)});
    const a0 = c.aim; if (ok && twAlive(i)) { c.aim = i; const e = dmgCalc(1, 'enemy'); $(st).textContent = t('tw_sub', {d: e.net}) + (e.absorbed ? ' ' + t('pv_armor', {n: e.absorbed}) : ''); c.aim = a0; rage = !S.boss.phase2 && S.hp[2] - Math.min(e.net, c.hp[i]) <= rageAt() && e.net > 0 && S.hp[2] - Math.min(e.net, c.hp[i]) > 0; } else $(st).textContent = twAlive(i) ? '' : t('tw_sub_dn');
    let w = b.querySelector('.ragew'); if (rage && !w) { w = document.createElement('span'); w.className = 'ragew'; b.appendChild(w); } if (w) { if (rage) { w.textContent = t('rage_btn'); w.style.display = ''; } else w.remove(); } b.classList.toggle('ragehit', rage);
  });
}
const _render68 = render;
render = function () { if (S && twOn()) twSync(); const r = _render68.apply(this, arguments); try { twRender(); } catch (e) { console.warn('twp', e); } return r; };
const _peekHtml68 = peekHtml;
peekHtml = function (el) {
  if (el && el.id === 'b-enemy2') { if (!twOn()) return ''; const a = S.tw.aim; S.tw.aim = 1; try { return _peekHtml68.call(this, {id: 'b-enemy', dataset: {}, closest: () => null}); } finally { S.tw.aim = a; } }
  if (el && el.id === 'b-enemy' && twOn()) { const a = S.tw.aim; S.tw.aim = 0; try { return _peekHtml68.apply(this, arguments); } finally { S.tw.aim = a; } }
  return _peekHtml68.apply(this, arguments);
};
for (const k of ['fall', 'up', 'count', 'heal', 'swap']) TRIG_LOG['log_tw_' + k] = ['boss', 'twins'];

/* ---------- loot ---------- */
Object.assign(REL, {
  twobarrel: {icon: '🔱', tag: 'fire', r: 2, loot: 'twins'}, snare: {icon: '🪤', tag: 'ctrl', r: 2, loot: 'twins'},
  echocan: {icon: '🥫', tag: 'ctrl', r: 1, loot: 'twins'}, cat9: {icon: '🐱', tags: ['tank', 'luck'], r: 4, loot: 'twins'}
});
/* two barrels: the first live shot that lands each load fires again for 1 (against the Twins the second one gets it) */
const _demonShot68 = demonShot;
demonShot = function (pid, target, live) {
  const r = _demonShot68.apply(this, arguments);
  if (pid === 1 && target === 'enemy' && live && S && pve() && R('twobarrel') && S.hp[2] > 0 && oncePerLoad('twobarrel')) {
    if (twOn()) { const a = S.tw.aim, o = twOther(a); if (twAlive(o)) S.tw.aim = o; const d = hurt(2, 1); S.tw.aim = a; if (d) trig('rel', 'twobarrel', t('tx_two', {n: d})); }
    else { const d = hurt(2, 1); if (d) trig('rel', 'twobarrel', t('tx_two', {n: d})); }
  }
  return r;
};
/* snare: an item stolen with the mirror and used the same turn costs the demon its items next turn · echo can: two of the same item in a turn, one comes back */
const _useItem68 = useItem;
useItem = function (name, pid) {
  const r = _useItem68.apply(this, arguments);
  if (pid === 1 && S && pve() && r && r.st === 'used') {
    if (name === 'mirror' && r.fx && r.fx.stolen) S.snare = r.fx.stolen;
    else if (S.snare === name) { S.snare = null; if (R('snare')) { S.snareOn = true; trig('rel', 'snare', t('tx_snare')); } }
    const U = S.turnUse || (S.turnUse = {}); U[name] = (U[name] || 0) + 1;
    if (U[name] === 2 && R('echocan') && oncePerLoad('echocan')) { give(1, name); trig('rel', 'echocan', t('tx_echocan', {it: ICON[name]})); render(); }
  }
  return r;
};

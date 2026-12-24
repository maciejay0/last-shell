/* ---------- v75: the Glutton (饕客) — nobody shoots; you cook for him until he bursts ----------
   His belly has three places. On your turn you fill them: the next shell from the gun, or any item in your hand. Then you punch the belly:
   everything inside goes off together, and that ends your turn. A dish is what the three things make of each other (glDish).
   Before each turn he says what he craves (two things in the late stages). Punch without having fed him that, and he bites for 2.
   Enraged: four places, two cravings at once, and he snatches one of your items straight into the next dish. ---------- */
BOSSES.glutton = {icon: '🍖', style: 'glut'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'glutton'); BOSS_POOL.push('glutton');
const GL_NOEV = ['swap', 'thieves', 'blood', 'payback', 'misfire', 'overheat']; /* events about a second pair of hands or about shooting */
const glNew = () => ({sto: [], want: ['hot'], happy: false, calm: 0, made: [], bites: 0, dishes: 0});
const glOn = () => !!(S && S.gl && dm('glutton'));
const glCap = () => (S.boss.phase2 ? 4 : 3);
/* four tastes: live shells are hot, blanks are light, what you drink or swallow is bitter, everything else is hard */
const GL_TASTE = {live: 'hot', blank: 'light', smoke: 'bitter', beer: 'bitter', pills: 'bitter', saw: 'hard', cuffs: 'hard', magnifier: 'hard', phone: 'hard', jammer: 'hard', inverter: 'hard', mirror: 'hard'};
const GL_ICON = {hot: '🌶️', light: '🫧', bitter: '🥃', hard: '🔩'};
/* fed only: used the normal way these two would do nothing here */
const GL_FEEDONLY = ['saw', 'jammer'];
function glWant() {
  const c = S.gl, own = k => ITEMS.some(i => S.items[1][i] > 0 && GL_TASTE[i] === k), w = [['hot', 34], ['light', 24]];
  if (own('bitter')) w.push(['bitter', 24]); if (own('hard')) w.push(['hard', 24]);
  const last = c.want[0], a = weighted(w.map(x => [x[0], x[0] === last ? x[1] * 0.45 : x[1]])); c.want = [a];
  if (glTwo()) c.want.push(weighted(w.filter(x => x[0] !== a)));
}
/* two cravings once he is enraged, and from stage 4 on (3 on Hard) from the start */
const glTwo = () => S.boss.phase2 || (S.diff !== 'easy' && S.stage >= (S.diff === 'hard' ? 3 : 4));
const glBite = () => (S.diff === 'easy' ? 1 : 2) + (S.boss.phase2 ? 1 : 0) + (overtime() > 1 ? 1 : 0);
const glFed = (sto, w) => sto.some(x => GL_TASTE[x.k] === w);
/* ---- what a belly full of things does when it is punched ----
   n live shells count as one shot with n − 1 more damage, so relics, overtime and the one-shot guard work as they always do */
const GL_BOOK = ['thunder', 'open', 'triple', 'glass', 'flame', 'nails', 'stale', 'short', 'choke', 'turned', 'popcorn', 'return'];
function glDish(sto) {
  const n = k => sto.filter(x => x.k === k).length, D = {live: n('live'), adds: 0, mults: [], pierce: false, poison: 0, calm: 0, armor: 0, see: 0, back: [], gift: 0, names: []};
  let blank = n('blank'), flat = 0;
  if (n('inverter') && blank) { D.live += blank; blank = 0; D.names.push('turned'); }
  const L = D.live;
  if (n('smoke')) { if (n('beer')) { flat += 2; D.names.push('flame'); } if (L) { D.mults.push('smoke'); D.names.push('thunder'); } else if (!n('beer')) flat += 1; }
  if (n('saw')) { if (n('cuffs')) { flat += 2; D.pierce = true; D.names.push('nails'); } if (L) { D.mults.push('saw'); D.names.push('open'); } else if (!n('cuffs')) flat += 1; }
  if (L >= 3) { flat += 1; D.names.push('triple'); }
  if (n('magnifier')) { flat += n('magnifier'); D.pierce = true; if (L) D.names.push('glass'); }
  if (n('pills')) { if (n('beer')) { D.poison = 2; D.names.push('stale'); } else flat += n('pills'); }
  if (n('phone') + n('jammer') >= 2) { flat += 1; D.calm = 2; D.names.push('short'); }
  else { if (n('phone')) D.see = 2; if (n('jammer')) D.calm = 1; }
  if (n('cuffs') && !n('saw')) { D.calm = Math.max(D.calm, 2); D.names.push('choke'); }
  if (n('beer') && !n('smoke') && !n('pills')) D.armor = 1;
  if (blank >= 3) { D.gift = 1; D.names.push('popcorn'); }
  if (n('mirror')) { D.back = sto.filter(x => ICON[x.k] && x.k !== 'mirror').map(x => x.k); if (D.back.length) D.names.push('return'); }
  D.adds = Math.max(0, L - 1) + (L ? flat : Math.max(0, flat - 1)); D.hit = L > 0 || flat > 0;
  D.gold = sto.some(x => x.k === 'live' && x.g) ? 1 : 0; D.mod = (sto.find(x => x.k === 'live' && x.m) || {}).m || 0; if (D.pierce && !D.mod) D.mod = 'pierce';
  return D;
}
/* the punch is worked out as one live shot: a stand-in shell is laid on top of the load and taken off again */
let GLD = null;
const glPush = D => { S.mag.push(1); S.gold.push(D.gold); (S.mods || (S.mods = [])).push(D.mod); while (S.mods.length < S.mag.length) S.mods.unshift(0); S.know[1].push(0); S.know[2].push(0); };
const glPop = () => { S.mag.pop(); S.gold.pop(); S.mods.pop(); S.know[1].pop(); S.know[2].pop(); };
function glCalc(D) { if (!D.hit) return null; glPush(D); GLD = D; try { return dmgCalc(1, 'enemy'); } finally { GLD = null; glPop(); } }
const _calcDamage75 = calcDamage;
calcDamage = function (o) {
  if (GLD) o = Object.assign({}, o, {adds: (o.adds || []).concat(GLD.adds ? [['dish', GLD.adds]] : []), mults: (o.mults || []).concat(GLD.mults.map(k => ['gl_' + k, 2]))});
  return _calcDamage75(o);
};
function glSay(D) {
  const c = glCalc(D), o = []; if (c) o.push(t('gl_e_hp', {n: c.net}));
  if (D.poison) o.push(t('gl_e_poison', {n: D.poison})); if (D.armor && S.armor[2] > 0) o.push(t('gl_e_armor')); if (D.calm) o.push(t(D.calm > 1 ? 'gl_e_calm2' : 'gl_e_calm')); if (D.see && S.mag.length) o.push(t('gl_e_see', {n: Math.min(D.see, S.mag.length)}));
  if (D.back.length) o.push(t('gl_e_back', {it: D.back.map(k => ICON[k]).join('')})); if (D.gift) o.push(t('gl_e_gift'));
  return o.length ? o.join(' · ') : t('gl_e_none');
}

/* ---- feeding ---- */
const _fire75 = fire;
fire = function (target) { if (!glOn() || S.turn !== 1) return _fire75.apply(this, arguments); return target === 'self' ? glFeedShell() : glPunch(); };
async function glFeedShell() {
  if (S.gl.sto.length >= glCap() || !S.mag.length) return;
  const g0 = gen, i = S.mag.length - 1; S.deal = false;
  if (!S.mag[i]) { GLA = 'blank'; try { return await _fire75('self'); } finally { GLA = null; } } /* a blank keeps everything a blank into yourself gives, and you go on */
  S.busy = true; sel = null; forgeSel = []; render();
  const x = {k: 'live', g: S.gold[i] || 0, m: (S.mods || [])[i] || 0};
  await glFly('live', () => { if (g0 !== gen || !S) return; popShell(); S.tray.push('L'); S.stats.shots++; if (!BOT) { stats.shots++; saveStats(); } S.streak[1] = 0; S.gl.sto.push(x); addLog('log_gl_live'); render(); });
  if (g0 !== gen || !S || S.over) return;
  if (!S.mag.length) return proceed(1);
  S.busy = false; render(); if (BOT) later(aiStep, 30); else save();
}
const glCanFeed = k => !!(glOn() && S.items[1][k] > 0 && S.noItems !== 1 && S.gl.sto.length < glCap());
async function glFeedItem(k) {
  if (!glCanFeed(k) || S.turn !== 1 || S.busy || S.over) return;
  const g0 = gen; S.busy = true; sel = null; selN = 1; S.items[1][k]--; render();
  await glFly(k, () => { if (g0 !== gen || !S) return; S.gl.sto.push({k}); addLog('log_gl_item', {it: '#' + k}); render(); });
  if (g0 !== gen || !S || S.over) return;
  S.busy = false; render(); if (S.phase === 'play' && !S.over) save();
}
/* ---- the punch ---- */
async function glPunch() {
  const c = S.gl; if (!c.sto.length) return;
  const g0 = gen, D = glDish(c.sto), sto = c.sto.slice(); c.happy = c.want.every(w => glFed(sto, w)); c.dishes++;
  for (const k of D.names) if (!c.made.includes(k)) c.made.push(k);
  if (!BOT && D.names.length) { const b = store.get('br_gl_book', []), a = D.names.filter(k => !b.includes(k)); if (a.length) store.set('br_gl_book', b.concat(a)); }
  const rest = () => { /* everything a dish does besides damage */
    c.sto = []; if (D.poison) S.poison[2] = Math.max(S.poison[2] || 0, D.poison); if (D.armor && S.armor[2] > 0) S.armor[2]--; if (D.calm) c.calm = Math.max(c.calm, D.calm);
    if (D.see) { let n = 0; for (let j = S.mag.length - 1; j >= 0 && n < D.see; j--, n++) S.know[1][j] = S.mag[j] ? 1 : 2; }
    D.back.forEach(k => give(1, k)); if (D.gift) deal(1, 1);
    addLog('log_gl_dish', {d: D.names.length ? D.names.map(k => t('gld_' + k)).join(' + ') : t('gl_plain'), r: GLR || ''});
  };
  GLR = glSay(D);
  if (D.hit) { GLA = D; try { D.rest = rest; await _fire75('enemy'); } finally { GLA = null; } return; }
  S.busy = true; sel = null; forgeSel = []; render();
  await glBoom(D, () => { if (g0 !== gen || !S) return null; rest(); S.resume = 2; render(); return {live: false, dmg: 0}; });
  if (g0 !== gen || !S || S.over) return;
  proceed(2);
}
let GLA = null, GLR = '';
/* fire() still does the work; only what you see of it is different */
const _shotAnim75 = shotAnim;
shotAnim = async function (pid, target, onBang) {
  if (!glOn() || !GLA) return _shotAnim75.apply(this, arguments);
  if (GLA === 'blank') return glFly('blank', () => { const r = onBang(); if (r && S) { S.gl.sto.push({k: 'blank'}); render(); } return r; });
  const D = GLA;
  return glBoom(D, () => { glPush(D); GLD = D; let r; try { r = onBang(); } finally { GLD = null; } if (r && S) { S.tray.pop(); D.rest(); render(); } return r; });
};
const _addLog75 = addLog;
addLog = function (k) { if (glOn() && GLA) { if (k === 'log_blank_self') arguments[0] = 'log_gl_blank'; else if (k === 'log_live_enemy') return; } return _addLog75.apply(this, arguments); };

/* ---- his turn: content, or he bites; then the next craving ---- */
async function glTurn() {
  if (!S || S.over || S.busy || S.turn !== 2) return;
  const g0 = gen, c = S.gl; S.busy = true; render(); await wait(450); if (g0 !== gen || !S || S.over) return;
  if (c.calm > 0) { c.calm--; addLog('log_gl_calm'); if (!BOT) { sfx('gl_groan'); bossAct('gl_sick', true); } }
  else if (c.happy) { addLog('log_gl_happy'); if (!BOT) { sfx('gl_chew'); bossAct('gl_lick', true); } }
  else {
    const d = hurt(1, glBite()); c.bites++;
    if (d) { S.tookDmg = true; if (R('reactive')) { if (!S.reactive) trig('rel', 'reactive', t('tx_next1')); S.reactive = true; } if (R('thorns')) { hurt(2, 1); addLog('log_thorns', {who: '@2'}); } }
    addLog('log_gl_bite', {n: d}); if (!BOT) { sfx('gl_bite'); setTimeout(() => { sfx(d ? 'hurt' : 'clink'); SC.shake = 0.12; buzz([60, 30, 120]); if (d) { blackout(600); retrigger($('merow'), 'hitshake'); } }, D(420)); bossAct('gl_bite', true); }
  }
  render(); await wait(1000); if (g0 !== gen || !S || S.over) return;
  c.happy = false;
  if (S.boss.phase2 && S.hp[2] > 0 && S.hp[1] > 0) {
    const own = ITEMS.filter(k => S.items[1][k] > 0);
    if (own.length && c.sto.length < glCap() - 1) { const k = pick(own); S.items[1][k]--; render(); await glFly(k, () => { if (g0 !== gen || !S) return; c.sto.push({k}); addLog('log_gl_grab', {it: '#' + k}); render(); }); if (g0 !== gen || !S || S.over) return; }
  }
  glWant(); if (Math.random() < 0.35) taunt('bossItem', undefined);
  crSettle(g0);
}
/* the balance bot cooks like a careful beginner: heals, looks, then puts in what he craves and the best thing it has */
async function glBot() {
  const c = S.gl, inv = S.items[1], has = k => inv[k] > 0 && S.noItems !== 1, room = glCap() - c.sto.length, L = c.sto.filter(x => x.k === 'live').length, p = liveProb(1), next = () => later(aiStep, 30);
  const use = async k => { S.aiUses++; const r = await doItem(k, 1); return r === 'gone' ? null : next(); };
  if (S.aiUses < 6 && S.noItems !== 1) {
    if (has('smoke') && S.hp[1] <= S.maxHp[1] - 2 && !L) return use('smoke'); if (has('pills') && S.hp[1] <= S.maxHp[1] - 3 && S.hp[1] >= 3) return use('pills');
    if (p > 0 && p < 1 && room && has('magnifier') && !L) return use('magnifier'); if (p > 0 && p < 1 && S.mag.length > 3 && has('phone')) return use('phone');
  }
  const need = c.want.filter(w => !glFed(c.sto, w)), feed = async k => { await glFeedItem(k); return next(); };
  for (const w of need) if (w === 'bitter' || w === 'hard') { const k = ['cuffs', 'jammer', 'phone', 'inverter', 'magnifier', 'saw', 'mirror', 'beer', 'pills', 'smoke'].find(x => GL_TASTE[x] === w && has(x)); if (k && room) return feed(k); }
  const wantsHot = need.includes('hot'), wantsLight = need.includes('light');
  if (room && L) { const k = ['saw', 'smoke'].find(x => has(x) && !c.sto.some(y => y.k === x)); if (k && (room === 1 || L >= 2)) return feed(k); }
  if (room > 0 && (p >= 0.34 || !c.sto.length || (wantsLight && p < 1)) && !(room === 1 && L && !wantsHot && !wantsLight && p < 0.45)) return _fireBot('self');
  return _fireBot('enemy');
}
const _fireBot = x => later(() => fire(x), 30);
const _aiStep75 = aiStep;
aiStep = async function () { if (glOn() && S.turn === 2) return glTurn(); if (BOT && glOn() && S.turn === 1 && !S.busy && !S.over) return S.mag.length ? glBot() : undefined; return _aiStep75.apply(this, arguments); };

/* ---- hooks ---- */
const _give75 = give;
give = function (pid) { if (pid === 2 && dm('glutton')) return false; return _give75.apply(this, arguments); };
const _startDuel75 = startDuel;
startDuel = function () {
  if (S) S.gl = null; const r = _startDuel75.apply(this, arguments);
  if (dm('glutton')) { S.gl = glNew(); S.boss.learned = null; if (S.boss.elite && !['armored', 'regen'].includes(S.boss.elite)) { S.boss.elite = pick(['armored', 'regen']); if (S.boss.elite === 'armored') S.armor[2] = Math.max(1, S.armor[2]); } if (!BOT) store.set('br_new_glutton', true); }
  return r;
};
const _demonLoad75 = demonLoad;
demonLoad = function () { _demonLoad75.apply(this, arguments); if (dm('glutton')) { if (!S.gl) S.gl = glNew(); if (S.loadNo === 1) glWant(); } };
const _enrage75 = enrage;
enrage = function (cb) { const r = _enrage75.apply(this, arguments); if (glOn()) { glWant(); addLog('log_gl_rage'); } return r; };
const _endDuel75 = endDuel;
endDuel = function () { if (S && !S.over && glOn() && S.hp[1] > 0 && S.gl.made.length >= 4) unlock(49); return _endDuel75.apply(this, arguments); };
const _bossHp75 = bossHp;
bossHp = function () { return _bossHp75.apply(this, arguments) + (S.boss && S.boss.id === 'glutton' ? GL_HP[S.diff] || 0 : 0); };
const GL_HP = {easy: 2, normal: 5, hard: 5};
const _pickOrder75 = pickOrder;
pickOrder = function () {
  const o = _pickOrder75.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_glutton', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('glutton')) {
    const keep = [['priest', 'br_new_priest'], ['crawler', 'br_new_crawler'], ['twins', 'br_new_twins']].filter(x => !store.get(x[1], false)).map(x => x[0]), i = [1, 2, 0, 3].filter(j => !keep.includes(o[j])); if (i.length) o[i[0]] = 'glutton';
  }
  return o;
};
/* the item rules that make no sense without a second pair of hands */
const _useItem75 = useItem;
useItem = function (name, pid) { if (pid === 1 && glOn() && GL_FEEDONLY.includes(name)) return {st: 'invalid'}; return _useItem75.apply(this, arguments); };

/* ---- the panel: craving, the three places in his belly, what a punch would do ---- */
(() => {
  const s = document.createElement('style');
  s.textContent = `#glp{display:none;border:1px solid #6b4a2c;border-radius:12px;background:linear-gradient(180deg,#2a1b14,#17100c);padding:7px 9px 8px}
#glp.on{display:block}
#glp .ph{display:flex;align-items:center;gap:7px;font-size:13px;color:#d9bfa0;min-height:24px}
#glp .ph u{text-decoration:none;white-space:nowrap;flex:none}#glp .ph b{font-size:15px;color:#ffd36b;white-space:nowrap}#glp .ph b.ok{color:#7fe0a0}#glp .ph span{color:#ff9f86;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#glp .ph span.ok{color:#7fe0a0}
#glp .q{flex:none;margin-left:auto;height:24px;padding:0 10px;border-radius:12px;background:#4a3322;color:#ffe2b0;font-size:12px;font-weight:700;position:relative}#glp .q::after{content:'';position:absolute;inset:-9px -6px}
#glp .bl{display:flex;align-items:center;gap:8px;margin-top:5px}
#glp .sl{display:flex;gap:6px;flex:none}
#glp .sl i{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:23px;background:radial-gradient(circle at 50% 35%,#4a2018,#200c0a);border:2px solid #7a3a2c;position:relative}
#glp .sl i img{width:34px;height:34px;object-fit:contain}
#glp .sl i.f{border-color:#e9a25a;box-shadow:0 0 10px #e9703a55 inset}#glp .sl i.e{color:#8a5a48;font:700 15px/1 Oswald,sans-serif}
#glp .sl.n4 i{width:40px;height:40px}#glp .sl.n4 i img{width:30px;height:30px}
#glp .sh{width:15px;height:30px;border-radius:3px 3px 2px 2px;background:linear-gradient(180deg,#d63a30 0 72%,#d9b25a 72%)}#glp .sh.b{background:linear-gradient(180deg,#4a90c4 0 72%,#d9b25a 72%)}#glp .sh.g{box-shadow:0 0 8px #ffd36b}
#glp .ef{min-width:0;font-size:12.5px;line-height:1.35;color:#f0dcc0}#glp .ef b{display:block;color:#ffb35a;font-size:13.5px}
#glp.in .sl i:last-child{animation:none}
#sheet .use.fd{background:linear-gradient(160deg,#f0a050,#b8602a)}
.glb{display:grid;gap:7px;width:min(100%,460px);text-align:left}.glb div{display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 10px;align-items:center;padding:8px 11px;border-radius:10px;background:#1c1512;border:1px solid #4a3626}.glb div.ok{border-color:#c98a3c}
.glb .c{grid-row:1/3;font-size:20px;white-space:nowrap;min-width:84px}.glb b{color:#ffd39a;font-size:15px}.glb span{font-size:12.5px;color:#cdbba6;line-height:1.35}
body.gld #b-self:not(:disabled){background:linear-gradient(160deg,#6a5430,#3c2e1a)!important}body.gld #b-self:disabled{background:#1d1a17!important}
@media (orientation:landscape) and (max-height:500px){#glp{padding:4px 7px 5px}#glp .ph{min-height:20px;font-size:12px}#glp .ph b{font-size:13px}#glp .sl i{width:34px;height:34px;font-size:17px}#glp .sl i img{width:26px;height:26px}#glp .sh{height:23px;width:12px}#glp .bl{margin-top:3px}#glp .ef{font-size:11.5px}#glp .ef b{font-size:12px}}
@media (orientation:portrait) and (max-height:700px){#glp{padding:5px 8px 6px}#glp .sl i{width:40px;height:40px;font-size:20px}#glp .sl i img{width:30px;height:30px}#glp .bl{margin-top:3px}#glp .ef{font-size:11.5px}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'glp'; $('dock').insertBefore(d, $('dock').firstChild);
})();
const glPic = x => x.k === 'live' || x.k === 'blank' ? `<span class="sh ${x.k === 'blank' ? 'b' : ''} ${x.g ? 'g' : ''}"></span>` : (() => { const u = itemIconURL(x.k); return u ? `<img src="${u}" alt="">` : ICON[x.k]; })();
function glRender() {
  const el = $('glp'), c = S && S.gl, on = !!c && dm('glutton') && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT;
  el.className = on ? 'on' : ''; document.body.classList.toggle('gld', on); if (!on) { el.innerHTML = ''; return; }
  const cap = glCap(), full = c.sto.length >= cap, D = c.sto.length ? glDish(c.sto) : null, all = c.want.every(w => glFed(c.sto, w)), bite = glBite();
  const say = D ? glSay(D) : '';
  el.innerHTML = `<div class="ph"><u>${t('gl_wants')}</u>${c.want.map(w => `<b class="${glFed(c.sto, w) ? 'ok' : ''}">${GL_ICON[w]} ${t('gl_t_' + w)}</b>`).join('')}<span class="${all || c.calm ? 'ok' : ''}">${c.calm ? t('gl_calm') : all ? t('gl_ok') : t(c.want.length > 1 ? 'gl_else2' : 'gl_else', {n: bite})}</span><button class="q" id="gl-q">${t('gl_book')}</button></div>
    <div class="bl"><div class="sl ${cap > 3 ? 'n4' : ''}">${Array.from({length: cap}, (_, i) => c.sto[i] ? `<i class="f">${glPic(c.sto[i])}</i>` : `<i class="e">${i + 1}</i>`).join('')}</div>
    <div class="ef">${D ? `<b>${D.names.length ? D.names.map(k => t('gld_' + k)).join(' + ') : t('gl_plain')}</b>${say}` : t('gl_ft')}</div></div>`;
  $('gl-q').onclick = () => glBook();
  $('t-self').textContent = t('gl_feed'); $('t-enemy').textContent = t('gl_punch');
  const i = S.mag.length - 1, k = i >= 0 ? S.know[1][i] : 0;
  $('s-self').textContent = full ? t('gl_full') : k ? t(k === 1 ? 'gl_next_l' : 'gl_next_b') : t('gl_next');
  $('s-enemy').textContent = D ? say : t('gl_empty');
  if (canAct()) { $('b-self').disabled = full; $('b-enemy').disabled = !D; }
  $('b-self').classList.remove('cursed', 'mini');
}
/* the recipe book: every dish, the ones you have already served are marked */
function glBook() {
  const got = store.get('br_gl_book', []);
  show('ov-hub', `<h2 class="h" style="color:var(--gold)">🍲 ${t('gl_book')} ${got.length}/${GL_BOOK.length}</h2><p>${t('gl_book_d')}</p><div class="glb">${GL_BOOK.map(k => `<div class="${got.includes(k) ? 'ok' : ''}"><span class="c">${GL_PIC[k]}</span><b>${got.includes(k) ? '✓ ' : ''}${t('gld_' + k)}</b><span>${t('gldd_' + k)}</span></div>`).join('')}</div><p class="stats" style="text-align:left">${t('gl_solo')}</p><button class="mbtn" id="hub-back">${t('back')}</button>`);
  $('ov-hub').querySelectorAll('.uback,#hub-back').forEach(b => b.onclick = () => { hide('ov-hub'); render(); });
}
const GL_PIC = {thunder: '🚬 + 🔴', open: '🪚 + 🔴', triple: '🔴🔴🔴', glass: '🔍 + 🔴', flame: '🚬 + 🍺', nails: '🪚 + 🔗', stale: '🍺 + 💊', short: '📱 + 🚫', choke: '🔗', turned: '🔄 + 🔵', popcorn: '🔵🔵🔵', return: '🔮 + …'};
const _render75 = render;
render = function () { $('b-self').disabled = $('b-enemy').disabled = false; const r = _render75.apply(this, arguments); try { glRender(); } catch (e) { console.warn('glp', e); } return r; };
/* a second button on every item: feed it to him */
const _renderSheet75 = renderSheet;
renderSheet = function () {
  const r = _renderSheet75.apply(this, arguments); if (!glOn() || BOT || !GL_TASTE[sel] || !$('sh-use')) return r;
  const u = $('sh-use'), k = sel, ok = canAct() && glCanFeed(k), box = document.createElement('div'), only = GL_FEEDONLY.includes(k); box.className = 'crtb';
  u.before(box); if (only) u.remove(); else box.appendChild(u); const b = document.createElement('button'); b.className = 'use thr fd'; b.id = 'sh-throw'; b.disabled = !ok;
  b.innerHTML = `${t('gl_give')}<small>${GL_ICON[GL_TASTE[k]]} ${t('gl_t_' + GL_TASTE[k])}</small>`; b.onclick = () => { if (canAct()) glFeedItem(k); }; box.appendChild(b);
  const sp = $('sheet').querySelector('div:nth-child(2)>span:last-child'); if (sp) sp.innerHTML = `${only ? '' : esc(sp.textContent) + '<br>'}<span style="color:#ffc48a">${esc(t('gl_i_' + k))}</span>`;
  return r;
};
const _peekHtml75 = peekHtml;
peekHtml = function (el) {
  if (el && glOn() && (el.id === 'b-self' || el.id === 'b-enemy')) { if (el.id === 'b-self' || !S.gl.sto.length) return ''; const D = glDish(S.gl.sto), c = glCalc(D); return c ? `<b>${t('gl_punch')}</b><br>${esc(dmgFormula(c))}` : ''; }
  return _peekHtml75.apply(this, arguments);
};
for (const k of ['bite', 'happy', 'calm', 'grab', 'rage', 'dish']) TRIG_LOG['log_gl_' + k] = ['boss', 'glutton'];

/* ---------- loot ---------- */
Object.assign(REL, {
  alcohol: {icon: '🧴', tag: 'tank', r: 2, loot: 'glutton'}, ration: {icon: '🍱', tag: 'tank', r: 1, loot: 'glutton'},
  spray: {icon: '💨', tag: 'tank', r: 1, loot: 'glutton'}, slag: {icon: '🧱', tag: 'ctrl', r: 1, loot: 'glutton'}
});
/* alcohol: a cigarette or beer used at full HP gives 1 armor · spray: after a cigarette or pills the next damage you take this load is 1 lower (each once per load) */
{ const f = useItem; useItem = function (name, pid) {
  const full = S && pid === 1 && pve() && S.hp[1] >= S.maxHp[1], r = f.apply(this, arguments);
  if (S && pid === 1 && pve() && r && (r.st === 'used' || r.st === 'reload')) {
    if (R('alcohol') && full && (name === 'smoke' || name === 'beer') && S.armor[1] < 3 && oncePerLoad('alcohol')) { S.armor[1]++; trig('rel', 'alcohol', t('tx_armor1')); }
    if (R('spray') && (name === 'smoke' || name === 'pills') && !S.sprayOn && oncePerLoad('spray')) { S.sprayOn = true; trig('rel', 'spray', t('tx_spray')); }
  }
  return r; }; }
{ const f = hurt; hurt = function (pid, dmg, pierce) { if (S && pid === 1 && dmg > 0 && S.sprayOn && pve()) { S.sprayOn = false; dmg--; trig('rel', 'spray', t('tx_spray2')); if (dmg <= 0) return 0; } return f.call(this, pid, dmg, pierce); }; }
/* ration: each duel starts with 1 armor and 1 more item · slag: half of the time the forge turns a common result into a rare one (game.js) */
{ const f = demonLoad; demonLoad = function () { const r = f.apply(this, arguments); if (S && pve()) { S.sprayOn = false; if (R('ration') && S.loadNo === 1) { S.armor[1] = Math.min(3, S.armor[1] + 1); deal(1, 1); trig('rel', 'ration', t('tx_ration')); } } return r; }; }

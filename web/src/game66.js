/* ---------- v66: the Confessor (告解神父) — a demon that lies ----------
   Every load he says two things about the shells; exactly one is true (enraged: three things, one true). Work out which one
   from the shots, your items and the count — then name the true one, once per load, on your turn:
   right  → he loses 1 HP, can't use items on his next turn, and every shell that can now be worked out is shown to you;
   wrong  → you lose 1 HP (armor blocks) and hand him the turn;
   he shuts the booth once more than half of the load is gone; not named by then → he heals 1 (or gains 1 armor at full HP).
   Except on Easy he knows which one is true, and plays by it: how he shoots is a clue. ---------- */
BOSSES.priest = {icon: '⛪', style: 'standard'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'priest'); BOSS_POOL.push('priest');

/* ---- statements: {k, a, b, v}; positions are 1-based in the order the shells would come out ---- */
function psTrue(s, o) {
  switch (s.k) {
    case 'at': return o[s.a - 1] === s.v;
    case 'eq': return o[s.a - 1] === o[s.b - 1];
    case 'ne': return o[s.a - 1] !== o[s.b - 1];
    case 'first': { let n = 0; for (let i = 0; i < s.a; i++) n += o[i]; return n === s.v; }
    case 'last': { let n = 0; for (let i = o.length - s.a; i < o.length; i++) n += o[i]; return n === s.v; }
    case 'adj': { let y = 0; for (let i = 1; i < o.length; i++) if (o[i] && o[i - 1]) y = 1; return y === s.v; }
    case 'fl': return o.indexOf(1) === s.a - 1;
  }
}
const psText = s => t('ps_' + s.k + (s.k === 'at' || s.k === 'adj' ? s.v : (s.k === 'first' || s.k === 'last') && s.v === 0 ? '0' : (s.k === 'first' || s.k === 'last') && s.v === s.a ? 'A' : ''), {a: s.a, b: s.b, n: s.v});
/* every way to load N shells with L live */
function psAll(N, L) { const out = []; for (let m = 0; m < 1 << N; m++) { const o = []; let c = 0; for (let i = 0; i < N; i++) { const b = m >> i & 1; o.push(b); c += b; } if (c === L) out.push(o); } return out; }
function psPool(N, L, easy, hard) {
  const P = [];
  for (let a = 1; a <= N; a++) { if (!hard || N <= 3) P.push({k: 'at', a, v: 1}, {k: 'at', a, v: 0}); for (let b = a + 1; b <= N; b++) P.push({k: 'eq', a, b}, {k: 'ne', a, b}); }
  for (let a = 2; a < N; a++) for (let v = 0; v <= Math.min(a, L); v++) { P.push({k: 'first', a, v}); if (!easy) P.push({k: 'last', a, v}); }
  if (!easy) { if (L >= 2 && N >= 4) P.push({k: 'adj', v: 1}, {k: 'adj', v: 0}); for (let a = 1; a <= N - L + 1; a++) if (N >= 3) P.push({k: 'fl', a}); }
  return P;
}
/* n statements, exactly one true for the real load; picked so that each could be the true one and knowing which one helps */
function psMake(o, n) {
  const N = o.length, L = o.reduce((a, b) => a + b, 0), all = psAll(N, L), P = psPool(N, L, S.diff === 'easy', S.diff === 'hard');
  const T = P.filter(s => psTrue(s, o)), F = P.filter(s => !psTrue(s, o)); if (!T.length || F.length < n - 1) return null;
  let best = null, bs = -9;
  for (let k = 0; k < 160; k++) {
    const f = shuffle(F).slice(0, n - 1), st = [pick(T), ...f], W = [];
    for (const w of all) { let hit = -1, m = 0; for (let i = 0; i < n; i++) if (psTrue(st[i], w)) { m++; hit = i; } if (m === 1) W.push([w, hit]); }
    const low = L => { const c = Array(n).fill(0); for (const x of L) c[x[1]]++; return Math.min(1, (1 - Math.max(...c) / L.length) * n / (n - 1)); };
    /* still open now, and still open after any one shell is seen — so a single peek is rarely the whole answer */
    let one = 0; for (let p = 0; p < N; p++) one += low(W.filter(x => x[0][p] === o[p])) / N;
    const sc = low(W) * 0.7 + one * 1.4 + W.length / all.length * 0.25 + new Set(st.map(s => s.k)).size * 0.14 + Math.random() * 0.12;
    if (sc > bs) { bs = sc; best = st; }
  }
  const ord = shuffle(best.map((_, i) => i));
  return {s: ord.map(i => best[i]), t: ord.indexOf(0)};
}
const psLive = () => dm('priest') && S.psm && !S.psm.ans && !S.psm.shut;
const psDoor = o => Math.floor(o.length / 2) + 1; /* the booth shuts when this many shells of the load are gone */
const psOn = () => psLive() && S.psm.o.length - S.mag.length < psDoor(S.psm.o);
/* called whenever a turn starts or you may act: too late to name anything? */
function psShut(end) {
  if (!psLive() || (!end && psOn())) return; S.psm.shut = true; psSel = -1;
  if (S.hp[2] < S.maxHp[2]) { heal(2, 1); addLog('log_ps_free'); } else if ((S.armor[2] || 0) < 2) { S.armor[2] = (S.armor[2] || 0) + 1; addLog('log_ps_free2'); } else addLog('log_ps_free0');
  if (!BOT) { sfx('mg_thud'); render(); }
}
function psSpeak() {
  S.psm = null; if (!S.mag.length) return;
  const N = S.mag.length, o = S.mag.slice().reverse().map(x => x ? 1 : 0), L = o.reduce((a, b) => a + b, 0);
  if (!L || L === N) { addLog('log_ps_silent'); return; }
  const r = psMake(o, S.boss.phase2 && N >= 3 ? 3 : 2); if (!r) { addLog('log_ps_silent'); return; }
  S.psm = {o, s: r.s, t: r.t, ans: null, id: (S.psmId = (S.psmId || 0) + 1)};
  addLog('log_ps_say', {n: r.s.length});
}
/* what `pid` knows about the original order: 1 / 0 / null */
function psKnown(pid) {
  const {o} = S.psm, N = o.length, out = N - S.mag.length;
  return o.map((v, p) => { if (p < out) return v; const j = N - 1 - p, k = (S.know[pid] || [])[j]; if (!k) return null; return (k === 1 ? 1 : 0) ^ (S.mag[j] === v ? 0 : 1); });
}
/* loads that fit: for each statement, how many have it as the only true one, and how often the next shell is live in them */
function psCount(pid) {
  const {o, s} = S.psm, N = o.length, L = o.reduce((a, b) => a + b, 0), K = psKnown(pid), cur = N - S.mag.length, fl = S.mag.length ? (S.mag[S.mag.length - 1] === o[cur] ? 0 : 1) : 0;
  const c = s.map(() => 0), lv = s.map(() => 0), sure = s.map(() => null);
  for (const w of psAll(N, L)) {
    let ok = true; for (let i = 0; i < N && ok; i++) if (K[i] !== null && K[i] !== w[i]) ok = false; if (!ok) continue;
    let hit = -1, m = 0; for (let i = 0; i < s.length; i++) if (psTrue(s[i], w)) { m++; hit = i; }
    if (m !== 1) continue;
    c[hit]++; if (w[cur] ^ fl) lv[hit]++;
    sure[hit] = sure[hit] ? sure[hit].map((v, i) => v === w[i] ? v : null) : w.slice();
  }
  return {c, lv, sure, tot: c.reduce((a, b) => a + b, 0)};
}
const _liveProb66 = liveProb;
liveProb = function (pid) {
  const p = _liveProb66(pid);
  if (p <= 0 || p >= 1 || !dm('priest') || !S.psm || !((pid === 2 && S.diff !== 'easy') || (pid === 1 && BOT && !window.__PSN))) return p;
  const q = psCount(pid), i = S.psm.t;
  if (pid === 2 || S.psm.ans) return q.c[i] ? q.lv[i] / q.c[i] : p;
  return q.tot ? q.lv.reduce((a, b) => a + b, 0) / q.tot : p;
};
/* everything that follows from the true statement is shown to you */
function psReveal() {
  const q = psCount(1), w = q.sure[S.psm.t], N = S.psm.o.length; let n = 0; if (!w) return 0;
  w.forEach((v, p) => { const j = N - 1 - p; if (v === null || j >= S.mag.length || S.know[1][j]) return; S.know[1][j] = S.mag[j] ? 1 : 2; n++; });
  return n;
}
async function psAccuse(i) {
  if (!S || !psOn() || S.turn !== 1 || S.over || (S.busy && !BOT) || !S.psm.s[i]) return;
  const g0 = gen, ok = i === S.psm.t; S.busy = true; sel = null; forgeSel = []; S.psm.ans = {p: i, ok}; psSel = -1;
  if (!BOT) store.set('br_psm', true);
  if (ok) {
    S.psGag = true; S.psRight = (S.psRight || 0) + 1; S.hp[2]--; S.dmgDuel = (S.dmgDuel || 0) + 1; const n = psReveal();
    addLog('log_ps_right', {n}); sfx('relic'); if (!BOT) { sfx('mg_bell'); bossAct('ps_choke', true); SC.shake = Math.max(SC.shake || 0, 0.06); }
  } else {
    S.psWrong = (S.psWrong || 0) + 1; const d = hurt(1, 1); if (d) S.tookDmg = true; rescue(); adrenCheck();
    addLog('log_ps_wrong'); sfx('hurt'); buzz([40, 30, 90]); if (!BOT) bossAct('ps_rapture', true);
  }
  render(); taunt(ok ? 'psok' : 'psno', undefined, true);
  await wait(ok ? 1300 : 1500); if (g0 !== gen || !S || S.over) return;
  if (S.hp[2] <= 0) { S.dieLine = taunt('die', undefined, true) || bossLine('die'); await bossDeathAnim(); if (g0 !== gen) return; return endDuel(); }
  if (S.hp[1] <= 0) { S.winLine = taunt('win', undefined, true) || bossLine('win'); await wait(1700); if (g0 !== gen) return; return endDuel(); }
  if (!ok) return proceed(2);
  const back = () => { S.busy = false; awaitAction(); };
  if (!S.boss.phase2 && S.hp[2] <= S.maxHp[2] * 0.5) return enrage(() => { taunt('enrage'); back(); });
  back();
}

/* ---- hooks ---- */
const _demonLoad66 = demonLoad;
demonLoad = function () {
  if (S.loadNo > 1) psShut(true); /* the last load ran out and nobody called him on it */
  _demonLoad66.apply(this, arguments);
  S.psm = null; if (dm('priest')) psSpeak();
};
const _demonLoadDone66 = demonLoadDone;
demonLoadDone = function () { if (dm('priest') && !BOT) { render(); if (S.psm && S.loadNo > 1) taunt('preach', 0.8); } return _demonLoadDone66.apply(this, arguments); };
const _shuffleMag66 = shuffleMag;
shuffleMag = function () { const r = _shuffleMag66.apply(this, arguments); if (dm('priest') && S.psm) { if (S.psm.ans) S.psm = null; else psSpeak(); } return r; };
const _enrage66 = enrage;
enrage = function (cb) { const r = _enrage66.apply(this, arguments); if (dm('priest') && S.mag.length) { psSpeak(); if (S.psm) addLog('log_ps_recant'); render(); } return r; };
const _beginTurn66 = beginTurn;
beginTurn = function (pid) {
  if (S && !S.over) psShut();
  const gag = S && S.psGag; const r = _beginTurn66.apply(this, arguments);
  if (gag && pid === 2 && S && !S.over && S.turn === 2 && !S.resume) { S.psGag = false; S.noItems = 2; addLog('log_ps_gag'); render(); }
  return r;
};
const _startDuel66 = startDuel;
startDuel = function () { if (S) { S.psm = null; S.psGag = false; S.psRight = 0; S.psWrong = 0; S.assess = false; } return _startDuel66.apply(this, arguments); };
const _endDuel66 = endDuel;
endDuel = function () { if (S && !S.over && dm('priest') && S.hp[1] > 0 && !S.psWrong && S.psRight >= 2) unlock(46); if (S) { S.psm = null; S.psGag = false; } return _endDuel66.apply(this, arguments); };
const _awaitAction66 = awaitAction;
awaitAction = function () { if (S && !S.over) psShut(); return _awaitAction66.apply(this, arguments); };
/* the balance bot reasons like a careful player */
const _aiStep66 = aiStep;
aiStep = async function () {
  if (BOT && !window.__PSN && psOn() && S.turn === 1 && !S.busy && !S.over && S.mag.length) {
    const q = psCount(1), m = Math.max(...q.c) / (q.tot || 1), last = S.psm.o.length - S.mag.length + 1 >= psDoor(S.psm.o), lim = last ? 0.6 : 0.88;
    if (q.tot && m >= lim) return psAccuse(q.c.indexOf(Math.max(...q.c)));
  }
  return _aiStep66.apply(this, arguments);
};

/* ---- the panel over your hand: his words, the load in its original order, and your verdict ---- */
let psSel = -1, psShown = 0, psAt = 0;
(() => {
  const s = document.createElement('style');
  s.textContent = `#psm{display:none;border:1px solid #6d5a2e;border-radius:12px;background:linear-gradient(180deg,#211a26,#15111a);padding:7px 9px 8px;position:relative;overflow:hidden}
#psm.on{display:block}
#psm.in{animation:psin .5s ease-out}
@keyframes psin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
#psm .ph{display:flex;align-items:center;gap:8px;font-size:12px;color:#e8c98a;min-height:22px}
#psm .ph b{white-space:nowrap}
#psm .dr{color:#e9a23c;font-size:11.5px;white-space:nowrap}
#psm .strip{display:flex;gap:3px;margin-left:auto}
#psm .strip i{font:700 10px/16px Oswald,sans-serif;width:16px;height:18px;border-radius:4px;text-align:center;background:#2c2733;color:#8d8598;border:1px solid #443c50}
#psm .strip i.l{background:#8f2320;color:#ffd9d2;border-color:#c74a40}#psm .strip i.b{background:#1d4a68;color:#cfeaff;border-color:#3a83ad}
#psm .strip i.x{opacity:.5}#psm .strip i.door{position:relative;margin-right:6px}#psm .strip i.door::after{content:'';position:absolute;right:-7px;top:-2px;bottom:-2px;width:3px;border-radius:2px;background:#e9a23c}#psm .strip i.cur{outline:2px solid #ffd36b;outline-offset:0}
#psm .st{display:flex;align-items:center;gap:8px;width:100%;text-align:left;margin-top:5px;padding:7px 9px;border-radius:9px;background:#2a2230;border:1px solid #453a50;color:#f3ebdc;font-size:14px;line-height:1.3;min-height:36px}
#psm .st em{font-style:normal;flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #7d6d8c;display:grid;place-items:center;font-size:12px;font-weight:800;color:transparent}
#psm .st.sel{border-color:#ffd36b;background:#3a2f22}#psm .st.sel em{border-color:#ffd36b;background:#ffd36b;color:#1b150c}
#psm .st.t{border-color:#4fbf7a;background:#16301f}#psm .st.t em{border-color:#4fbf7a;background:#4fbf7a;color:#08130c}
#psm .st.f{opacity:.55;text-decoration:line-through;text-decoration-color:#d0503f}#psm .st.f em{border-color:#b3422f;color:#ff8f7a}
#psm .st:disabled{cursor:default}
#psm .rw{position:relative}#psm .rw.on .st{padding-right:96px}
#psm .go{position:absolute;right:4px;top:9px;bottom:4px;width:84px;border-radius:7px;background:linear-gradient(160deg,#f3d27c,#b8902f);color:#17130a;font-weight:800;font-size:14px;animation:psgo .25s ease-out}
@keyframes psgo{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}
#psm .ft{font-size:11.5px;color:#b8abc2;margin-top:5px;line-height:1.35}
#psm.sh{opacity:.75}#psm.r0{border-color:#8a2f28}#psm.r1{border-color:#4fbf7a}
@media (orientation:landscape) and (max-height:500px){#psm{padding:3px 7px 4px}#psm .ph{min-height:18px;font-size:11.5px}#psm .strip i{height:16px;line-height:14px}#psm .st{min-height:27px;padding:2px 7px;font-size:12px;margin-top:3px}#psm.n3 .st{min-height:24px;padding:0 7px;margin-top:2px}#psm.n3 .st em{width:16px;height:16px;font-size:10px}#psm.n3 .go{top:4px;bottom:2px}#psm .go{top:6px;bottom:3px;font-size:12.5px}#psm .ft{display:none}}
@media (orientation:portrait) and (max-height:700px){#psm{padding:5px 8px 6px}#psm .st{min-height:29px;padding:3px 8px;font-size:13px;margin-top:4px}#psm .go{top:7px;bottom:3px;font-size:13px}#psm .ph{min-height:19px}#psm .ft{font-size:11px;margin-top:3px}#psm .ft.old{display:none}}
@media (prefers-reduced-motion:reduce){#psm.in,#psm .go{animation:none}}`;
  document.head.appendChild(s);
  const d = document.createElement('div'); d.id = 'psm'; $('dock').insertBefore(d, $('dock').firstChild);
})();
function psRender() {
  const el = $('psm'), q = S && S.psm, on = !!q && dm('priest') && S.phase === 'play' && !S.over && !loadShow64 && !BOT;
  el.classList.toggle('on', on); if (!on) { el.innerHTML = ''; psShown = 0; return; }
  const N = q.o.length, cur = N - S.mag.length, K = psKnown(1), can = canAct() && psOn(), n = q.s.length;
  if (psSel >= n || q.ans || q.shut) psSel = -1;
  el.className = 'on' + (n > 2 ? ' n3' : '') + (q.ans ? ' r' + (q.ans.ok ? 1 : 0) : q.shut ? ' sh' : '') + (psShown !== q.id ? ' in' : '');
  if (psShown !== q.id) { psShown = q.id; psSel = -1; }
  const left = psDoor(q.o) - cur, msg = q.ans ? t(q.ans.ok ? 'ps_ft_ok' : 'ps_ft_no') : q.shut || left <= 0 ? t('ps_ft_shut') : t(store.get('br_psm', false) ? 'ps_ft' : 'ps_ft_new', {n: left});
  el.innerHTML = `<div class="ph"><b>⛪ ${t(n > 2 ? 'ps_head3' : 'ps_head')}</b><span class="dr">${q.ans ? '' : t(q.shut || left <= 0 ? 'ps_shut' : left === 1 ? 'ps_door1' : 'ps_door', {n: left})}</span><span class="strip" title="${t('ps_strip')}">${q.o.map((_, p) => `<i class="${K[p] === 1 ? 'l' : K[p] === 0 ? 'b' : ''} ${p < cur ? 'x' : p === cur ? 'cur' : ''} ${p === psDoor(q.o) - 1 ? 'door' : ''}">${p + 1}</i>`).join('')}</span></div>
    ${q.s.map((s, i) => `<div class="rw ${psSel === i && can ? 'on' : ''}"><button class="st ${q.ans ? (q.t === i ? 't' : 'f') : q.cut === i ? 'f' : psSel === i ? 'sel' : ''}" data-ps="${i}" ${can && q.cut !== i ? '' : 'disabled'}><em>${q.ans ? (q.t === i ? '✓' : '✕') : q.cut === i ? '✕' : '✓'}</em><span>「${esc(psText(s))}」</span></button>${psSel === i && can ? `<button class="go" id="ps-go" aria-label="${t('ps_go')}">${t('ps_go2')}</button>` : ''}</div>`).join('')}
    <div class="ft ${store.get('br_psm', false) ? 'old' : ''}">${msg}</div>`;
  el.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => { if (!canAct() || !psOn()) return; const i = +b.dataset.ps; psSel = psSel === i ? -1 : i; psAt = performance.now(); sfx('click'); psRender(); });
  const g = $('ps-go'); if (g) g.onclick = () => { if (canAct() && psSel >= 0 && performance.now() - psAt > 300) psAccuse(psSel); };
}
const _render66 = render;
render = function () { const r = _render66.apply(this, arguments); try { psRender(); } catch (e) { console.warn('psm', e); } return r; };
/* keyboard: T steps through his words, Y confirms */
addEventListener('keydown', e => {
  if (e.repeat || !S || !psOn() || !canAct() || document.querySelector('#qte')) return;
  if (e.code === 'KeyT') { do psSel = (psSel + 1) % S.psm.s.length; while (S.psm.cut === psSel); sfx('click'); psRender(); }
  if (e.code === 'KeyY' && psSel >= 0) psAccuse(psSel);
});
Object.assign(TRIG_LOG, {
  log_ps_right: p => ['boss', 'priest', t(p.n ? 'tx_ps_right' : 'tx_ps_right0', p)], log_ps_wrong: p => ['boss', 'priest', t('tx_ps_wrong')], log_ps_free: ['boss', 'priest'], log_ps_free2: ['boss', 'priest'], log_ps_free0: ['boss', 'priest'],
  log_ps_recant: ['boss', 'priest'], log_ps_silent: ['boss', 'priest'], log_ps_cut: ['boss', 'priest']});

/* ---------- demon loot: relics only that demon drops. Beating it puts one of them first among the rewards ---------- */
Object.assign(REL, {
  lamp: {icon: '🔦', tag: 'intel', r: 2, loot: 'priest'}, nerve: {icon: '🏅', tag: 'luck', r: 2, loot: 'priest'},
  assess: {icon: '📊', tags: ['intel', 'tank'], r: 4, loot: 'priest'}, vanguard: {icon: '🚧', tags: ['intel', 'tank'], r: 4, loot: 'priest'}
});
const _eligible66 = eligible;
eligible = function () { return _eligible66.apply(this, arguments).filter(id => !REL[id].loot); };
function lootOf(boss) {
  return Object.keys(REL).filter(id => REL[id].loot === boss && !S.rel[id] && !(id === 'lamp' && !sysOn('qte')) && !(S.fate === 'blind' && relTags(id).includes('intel')));
}
function withLoot(list) { const L = lootOf(S.boss.id); if (!L.length || !list.length) return list; return [pick(L)].concat(list.slice(0, list.length - 1)); }
const _relicCard66 = relicCard;
relicCard = function (id, i) { const h = _relicCard66.apply(this, arguments), b = REL[id].loot; return b ? h.replace('<br>', `<br><span class="tagc" style="--c:#ffb36b;color:#ffb36b;font-size:12px;margin-right:6px">${t('loot_tag', {b: t('b_' + b)})}</span>`) : h; };

/* interrogation lamp: demons attack twice as often; fend one off and the next 2 shells are seen (perfect: its next item fails too) */
const _qteRoll66 = qteRoll;
qteRoll = function (pid) { return _qteRoll66(pid) || (pid === 2 && S && pve() && R('lamp') ? _qteRoll66(pid) : null); };
const _applyQte66 = applyQte;
applyQte = function (q, res) {
  let line = _applyQte66.apply(this, arguments);
  if (q.id === 'sermon') {
    if (res === 'fail') qteHurt(1);
    if (res === 'perfect') { if (psOn() && S.psm.cut === undefined) { S.psm.cut = pick(S.psm.s.map((_, i) => i).filter(i => i !== S.psm.t)); addLog('log_ps_cut'); } else { deal(1, 1); line = t('qr_sermon_p2'); } }
  }
  if (q.side === 'boss' && res !== 'fail' && S && pve() && R('lamp')) { const n = knowCur(2); if (res === 'perfect' && !S.jam[2]) S.jam[2] = 1; if (n || res === 'perfect') trig('rel', 'lamp', t(!n ? 'tx_lamp0' : res === 'perfect' ? 'tx_lamp2' : 'tx_lamp', {n})); }
  psGuard(); return line;
};
/* first line of defence: the first time each load that you see a live shell, +1 armor */
function psGuard() { if (S && pve() && !S.over && R('vanguard') && S.armor[1] < 3 && (S.know[1] || []).some((k, j) => k === 1 && j < S.mag.length) && oncePerLoad('vanguard')) { S.armor[1]++; trig('rel', 'vanguard', t('tx_ar1')); } }
/* risk assessment: half or more live → +1 armor, otherwise your next cigarette or good pills this load heal double */
const _loadCine66 = loadCine;
loadCine = function (live, blank) {
  if (S && pve()) { S.assess = false; if (R('assess')) { if (live >= blank) { if (S.armor[1] < 3) { S.armor[1]++; trig('rel', 'assess', t('tx_ar1')); } } else { S.assess = true; trig('rel', 'assess', t('tx_assess')); } } psGuard(); }
  return _loadCine66.apply(this, arguments);
};
const _useItem66 = useItem;
useItem = function (name, pid) {
  const h0 = S ? S.hp[1] : 0, r = _useItem66.apply(this, arguments);
  if (pid === 1 && S && pve() && r && r.st === 'used') {
    if (S.assess && (name === 'smoke' || name === 'pills') && S.hp[1] > h0) { S.assess = false; const d = S.hp[1] - h0; heal(1, d); trig('rel', 'assess', t('tx_assess2', {n: d})); render(); }
    psGuard();
  }
  return r;
};
/* medal of nerve: a blank into yourself on a courage deal gives 1 more item and heals 1 */
const _addLog66 = addLog;
addLog = function (k, p) {
  const r = _addLog66.apply(this, arguments);
  if (k === 'log_mini_win' && p && p.who === '@1' && S && pve() && R('nerve')) { deal(1, 1); heal(1, 1); trig('rel', 'nerve', t('tx_nerve')); }
  return r;
};
/* he starts two HP higher than other demons of the same stage (one on Easy): naming the truth takes HP off him without a shot */
const _bossHp66 = bossHp;
bossHp = function () { return _bossHp66.apply(this, arguments) + (S.boss && S.boss.id === 'priest' ? (S.diff === 'easy' ? 1 : 2) : 0); };
/* the first campaign after the update is sure to include him (once), so nobody has to wait for the draw */
const _pickOrder66 = pickOrder;
pickOrder = function () {
  const o = _pickOrder66.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_priest', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('priest')) o[1 + rnd(2)] = 'priest';
  return o;
};
const _bossIntro66 = startDuel;
startDuel = function () { const r = _bossIntro66.apply(this, arguments); if (!BOT && dm('priest')) store.set('br_new_priest', true); return r; };

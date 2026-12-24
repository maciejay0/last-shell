/* ---------- v77: the Last-Page Writer (绝笔作家) — he writes the next scenes, you edit them, then all of it is played ----------
   A script is up to 4 panels (5 enraged). Panel j is played with shell j from the front of the gun, so moving a scene gives it another shell.
   You may swap two neighbours S.sc.sw times for free; items are editing pens: beer throws out the first shell and everything after it moves up, the mirror
   swaps who does it, cuffs strike out one of his scenes, the saw doubles one, the inverter turns its shell, magnifier and phone uncover, the jammer spoils his next script.
   One panel is always covered, later on one more shell is. Enraged he answers your first edit with one of his own.
   Two letters name a scene: who (y you, h him) + what (h/y shoot him/you, d drink, s take an item) ---------- */
BOSSES.writer = {icon: '✒️', style: 'write'};
BOSS_IDS.splice(BOSS_IDS.indexOf('dealer'), 0, 'writer'); BOSS_POOL.push('writer');
const WR_NOEV = ['swap', 'thieves', 'blood', 'payback', 'misfire', 'overheat', 'ammo'];
const WR_SW = {easy: 3, normal: 2, hard: 2}, WR_HP = {easy: 1, normal: 6, hard: 6};
const WR_MIR = {yh: 'hy', hy: 'yh', yy: 'hh', hh: 'yy', hd: 'yd', yd: 'hd', hs: 'ys', ys: 'hs'};
const WR_SHOT = {yh: [1, 'enemy'], hy: [2, 'enemy'], yy: [1, 'self'], hh: [2, 'self']};
const WR_PICK = ['mirror', 'cuffs', 'saw', 'inverter'];
const wrOn = () => !!(S && S.sc && dm('writer'));
const wrNew = () => ({acts: [], sw: 0, un: [], re: 0, ed: 0, jam: 0, no: 0, at: -1, best: 0, res: []});
const wrCap = () => (S.boss.phase2 ? 5 : 4);
/* never leave a single shell for the script after this one */
const wrLen = () => { const n = S.mag.length, c = wrCap(); return n <= c ? n : n - c < 2 ? n - 2 : c; };
const wrIx = j => S.mag.length - 1 - j, wrKnow = j => S.know[1][wrIx(j)] || 0;
const wrHis = a => a.k[0] === 'h';
/* what a scene does if its shell is live: worked out exactly like the real shot */
const WR_MEMO = {k: '', m: {}};
function wrDmg(k, x2, j) {
  const [pid, tg] = WR_SHOT[k], i = wrIx(j), sv = [S.saw, S.turn];
  S.mag.push(1); S.gold.push((S.gold || [])[i] && wrKnow(j) ? 1 : 0); S.mods.push(0); S.know[1].push(1); S.know[2].push(1); S.saw = x2 ? pid : 0; S.turn = pid;
  try { return dmgCalc(pid, tg).net; } finally { S.mag.pop(); S.gold.pop(); S.mods.pop(); S.know[1].pop(); S.know[2].pop(); S.saw = sv[0]; S.turn = sv[1]; }
}
/* chance that a shell is live, from everything the player can see */
function wrProb(j) {
  const k = wrKnow(j); if (k) return k === 1 ? 1 : 0; let l = 0, u = 0;
  for (let i = 0; i < S.mag.length; i++) if (!S.know[1][i]) { u++; l += S.mag[i] ? 1 : 0; } return u ? l / u : 0;
}
/* how good a scene is for the player, p = chance its shell is live */
function wrVal(k, p, n = 1) {
  const low = S.hp[1] <= 3 ? 1.5 : 1, end = S.hp[2] <= 2 ? 1.4 : 1;
  return k === 'yh' ? 1.25 * p * n * end : k === 'hh' ? 1.2 * p * n * end : k === 'hy' ? -1.3 * p * n * low : k === 'yy' ? -1.25 * p * n * low + 0.65 * (1 - p) * n
    : k === 'hd' ? (S.hp[2] < S.maxHp[2] ? -0.95 * n : 0) : k === 'yd' ? (S.hp[1] < S.maxHp[1] ? 0.95 * n : 0) : k === 'hs' ? (count(1) ? -0.55 * n : 0) : k === 'ys' ? 0.55 * n : 0;
}
const wrScore = (A, P) => A.reduce((s, a, j) => s + (a.cut ? 0 : a.m ? 0 : wrVal(a.k, P[j], a.x2 ? 2 : 1)), 0);

/* ---- he writes ---- */
function wrWrite() {
  const c = S.sc, n = wrLen(); if (!n) { c.acts = []; return; }
  const ks = n === 1 ? [Math.random() < 0.5 ? 'yh' : 'hy'] : n > 2 && S.diff !== 'easy' ? ['yh', 'hy', 'hy'] : ['yh', 'hy'], cnt = k => ks.filter(x => x === k).length;
  while (ks.length < n) { const k = weighted([['hy', cnt('hy') < 2 ? 30 : cnt('hy') < 3 && S.diff !== 'easy' ? 14 : 0], ['yy', cnt('yy') ? 6 : 26], ['hd', cnt('hd') ? 0 : S.hp[2] < S.maxHp[2] ? 24 : 6], ['hs', cnt('hs') ? 0 : count(1) ? 20 : 4], ['yh', cnt('yh') < 2 ? (S.diff === 'easy' ? 20 : 9) : 0]]); ks.push(k); }
  /* he knows the shells: of a few drafts he keeps the one that is worst for you. A jammed ribbon leaves him with the first draft */
  const T = Array.from({length: n}, (_, j) => (S.mag[wrIx(j)] ? 1 : 0)), N = c.jam ? 1 : S.diff === 'easy' ? 1 : S.diff === 'hard' ? 24 : 8; let best = null, bs = 1e9;
  for (let i = 0; i < N; i++) { const d = shuffle(ks), v = d.reduce((a, k, j) => a + wrVal(k, T[j]), 0); if (v < bs) { bs = v; best = d; } }
  c.acts = best.map(k => ({k})); c.sw = WR_SW[S.diff]; c.un = []; c.re = 0; c.ed = 0; c.at = -1; c.res = []; c.mute = c.jam; c.jam = 0; c.no++;
  const sole = best.filter(k => k === 'yh').length < 2, can = best.map((_, j) => j).filter(j => !(sole && best[j] === 'yh')), worst = L => L.slice().sort((a, b) => wrVal(best[a], T[a]) - wrVal(best[b], T[b]))[0], hurt_ = {easy: 0, normal: 0.8, hard: 0.8}[S.diff];
  /* what he hides is rarely good news */
  const hid = n >= 3 && can.length ? (Math.random() < hurt_ && !c.mute ? worst(can) : pick(can)) : -1;
  if (hid >= 0) c.acts[hid].m = 1;
  /* a second one: on Hard in acts of 4 and more, on Normal only when there are 5 */
  const hid2 = hid >= 0 && n >= {easy: 9, normal: 5, hard: 4}[S.diff] ? pick(can.filter(j => j !== hid)) : -1; if (hid2 >= 0) c.acts[hid2].m = 1;
  const dark = n >= 3 && S.diff !== 'easy' && (S.boss.phase2 || S.stage >= (S.diff === 'hard' ? 1 : 2)) ? pick(best.map((_, j) => j).filter(j => j !== hid && j !== hid2)) : -1;
  for (let j = 0; j < n; j++) if (j !== hid && j !== hid2 && j !== dark) S.know[1][wrIx(j)] = S.mag[wrIx(j)] ? 1 : 2;
  WRP = null; WRPICK = null;
}
/* enraged: he answers your first edit by rewriting one panel */
async function wrReply() {
  const c = S.sc, g0 = gen; if (!S.boss.phase2 || c.re || c.mute || !c.acts.length) return; c.re = 1; c.un = [];
  const sole = c.acts.filter(a => a.k === 'yh' && !a.cut).length < 2, L = [];
  c.acts.forEach((a, j) => { if (a.m || a.cut || (sole && a.k === 'yh')) return; const p = S.mag[wrIx(j)] ? 1 : 0; for (const k of ['hy', 'yy', 'hd', 'hs']) if (k !== a.k) L.push([wrVal(k, p) - wrVal(a.k, p, a.x2 ? 2 : 1), j, k]); });
  if (!L.length) return; L.sort((a, b) => a[0] - b[0]); const [d, j, k] = S.diff === 'hard' || Math.random() < 0.75 ? L[0] : pick(L); if (d > -0.2) { addLog('log_wr_pass'); return; }
  S.busy = true; render(); if (!BOT) { bossAct('w_scrawl', true); sfx('w_pen'); await wait(620); if (g0 !== gen || !S || !S.sc) return; }
  c.acts[j] = {k, red: 1}; addLog('log_wr_re', {n: j + 1, s: '$wr_' + k}); if (!BOT) { sfx('w_stamp'); taunt('bossItem', 0.5); } S.busy = false; render(); if (!BOT) await wait(260);
}
const wrEdited = () => { S.sc.ed++; return wrReply(); };
async function wrSwap(j) {
  const c = S.sc; if (!canAct() && !BOT) return; if (!(c.sw > 0) || j < 0 || j + 1 >= c.acts.length) return; const A = c.acts;
  [A[j], A[j + 1]] = [A[j + 1], A[j]]; c.sw--; c.un.push(j); WRPICK = null; sel = null; if (!BOT) { sfx('w_slide'); WRSW = [j, performance.now()]; } render(); await wrEdited(); if (!BOT && S && !S.over && S.phase === 'play' && !S.busy) save();
}
function wrUndo() { const c = S.sc; if (!canAct() || !c.un.length) return; const j = c.un.pop(), A = c.acts; [A[j], A[j + 1]] = [A[j + 1], A[j]]; c.sw++; sfx('w_slide'); WRSW = [j, performance.now()]; render(); save(); }

/* ---- items as pens. Called from useItem in place of the usual effect; true = done here ---- */
let WRPICK = null, WRTG = -1, WRSW = null;
function wrCan(k, j) {
  const c = S.sc, a = c.acts[j]; if (!a) return false; if (k === 'inverter') return true; if (a.m || a.cut) return false;
  return k === 'cuffs' ? wrHis(a) : k === 'saw' ? !a.x2 : k === 'mirror';
}
const wrAny = k => (WR_PICK.includes(k) ? S.sc.acts.some((_, j) => wrCan(k, j)) : k === 'magnifier' ? S.sc.acts.some((a, j) => a.m || !wrKnow(j)) : k === 'phone' ? S.sc.acts.some((a, j) => !wrKnow(j)) : k === 'jammer' ? !S.sc.jam : true);
function wrItem(k) {
  const c = S.sc, A = c.acts, j = WRTG, i = wrIx(j), see = q => { S.know[1][wrIx(q)] = S.mag[wrIx(q)] ? 1 : 2; };
  if (k === 'mirror') { A[j] = Object.assign({}, A[j], {k: WR_MIR[A[j].k], red: 0}); addLog('log_wr_mirror', {n: j + 1, s: '$wr_' + A[j].k}); }
  else if (k === 'cuffs') { A[j].cut = 1; addLog('log_wr_cut', {n: j + 1}); }
  else if (k === 'saw') { A[j].x2 = 1; addLog('log_wr_x2', {n: j + 1}); }
  else if (k === 'inverter') { S.mag[i] = S.mag[i] ? 0 : 1; for (const q of [1, 2]) if (S.know[q][i]) S.know[q][i] = 3 - S.know[q][i]; addLog('log_wr_inv', {n: j + 1}); }
  else if (k === 'magnifier') { let q = A.findIndex(a => a.m); if (q < 0) q = A.findIndex((_, x) => !wrKnow(x)); if (q >= 0) { A[q].m = 0; see(q); addLog('log_wr_open', {n: q + 1, s: '$wr_' + A[q].k}, 1); } if (S.magUses[1]++ >= 2) unlock(5); }
  else if (k === 'phone') { A.forEach((_, q) => see(q)); addLog('log_wr_phone', {}, 1); }
  else if (k === 'jammer') { c.jam = 1; c.mute = 1; addLog('log_wr_jam'); }
  else return false;
  c.un = []; return true;
}
const _useItem77 = useItem;
useItem = function (k, pid) {
  if (wrOn() && pid === 1) {
    const bad = S.items[1][k] > 0 && (WR_PICK.includes(k) ? !wrCan(k, WRTG) : !wrAny(k)); if (bad) { if (!BOT) addLog('log_wr_no', {}, 1); render(); return {st: 'invalid'}; }
    if (k === 'beer') S.sc.un = [];
  }
  return _useItem77.apply(this, arguments);
};
const _doItem77 = doItem;
doItem = async function (k, pid) {
  const on = wrOn() && pid === 1, r = await _doItem77.apply(this, arguments); WRTG = -1;
  if (on && r === 'ok' && S && wrOn() && !S.over && S.turn === 1) { const c = S.sc; while (c.acts.length > S.mag.length) c.acts.pop(); if (['beer', ...WR_PICK].includes(k)) await wrEdited(); if (S && !S.over && !S.busy) render(); }
  return r;
};
async function wrUse(k, j) { if (!canAct() || !wrCan(k, j)) return; WRPICK = null; WRTG = j; sel = null; await doItem(k, 1); }

/* ---- the show: every panel in turn, shots are real shots ---- */
let WRP = null;
const wrFire = (pid, tg) => new Promise(res => { S.turn = pid; WRP = res; _fire77(tg); });
const _fire77 = fire;
fire = function (target) { if (!wrOn() || S.turn !== 1) return _fire77.apply(this, arguments); return target === 'self' ? wrUndo() : wrPlay(); };
async function wrPlay() {
  const c = S.sc, g0 = gen, ok = () => g0 === gen && S && !S.over && S.sc === c; if (!c.acts.length || c.at >= 0) return;
  WRPICK = null; sel = null; forgeSel = []; S.busy = true; c.un = []; c.at = 0; c.len0 = S.mag.length; c.res = []; const h0 = [S.hp[1], S.hp[2]]; S.deal = false; render();
  await wrOpen(); if (!ok()) return;
  for (let j = 0; j < c.acts.length && S.mag.length; j++) {
    const a = c.acts[j]; c.at = j; if (a.m) { a.m = 0; if (!BOT) { sfx('w_flip'); } }
    /* the first shell of the gun is always this panel's: panels already played are kept in the list, so read the shell from the front */
    const live = S.mag[S.mag.length - 1]; a.sh = live ? 1 : 2; S.know[1][S.mag.length - 1] = a.sh; render(); if (!BOT) await wait(a.cut ? 260 : 430); if (!ok()) return;
    if (a.cut || !WR_SHOT[a.k]) {
      popShell(); S.tray.push(live ? 'L' : 'B'); const n = a.x2 ? 2 : 1; await wrProp(a, n, () => {
        if (!ok()) return; if (a.cut) addLog('log_wr_skip', {n: j + 1}); else if (a.k === 'hd') { heal(2, n); addLog('log_wr_hd', {n}); } else if (a.k === 'yd') { heal(1, n); addLog('log_wr_yd', {n}); }
        else if (a.k === 'hs') { let got = []; for (let q = 0; q < n; q++) { const L = ITEMS.filter(k => S.items[1][k] > 0); if (!L.length) break; const k = weighted(L.map(k => [k, S.items[1][k]])); S.items[1][k]--; got.push(k); } if (got.length) got.forEach(k => addLog('log_wr_hs', {it: '#' + k})); else addLog('log_wr_hs0'); }
        else if (a.k === 'ys') { deal(1, n); addLog('log_wr_ys', {n}); }
        render();
      });
      if (!ok()) return;
    } else {
      const [pid, tg] = WR_SHOT[a.k]; if (a.x2) { S.saw = pid; S.sawKeep = false; } await wrFire(pid, tg); if (!ok()) return;
      if (a.k === 'yy' && !live) { deal(1, a.x2 ? 2 : 1); addLog('log_wr_yy', {n: a.x2 ? 2 : 1}); }
      S.saw = 0; S.sawKeep = false;
    }
    a.done = 1; c.res.push(j); S.turn = 1; S.busy = true; render(); if (S.hp[1] <= 0 || S.hp[2] <= 0) { S.busy = false; return endDuel(); } if (!BOT) await wait(200); if (!ok()) return;
  }
  const lost = h0[0] - S.hp[1], dealt = h0[1] - S.hp[2]; if (lost <= 0 && dealt >= 3) unlock(51); wrClose(lost, dealt); c.acts = []; c.at = -1; S.turn = 1; render(); if (!BOT) await wait(350); if (!ok()) return; S.busy = false; proceed(2);
}
const _proceed77 = proceed;
proceed = function (n) { if (WRP && wrOn()) { const r = WRP; WRP = null; if (S.hp[1] <= 0 || S.hp[2] <= 0) return _proceed77.call(this, n); return r(); } return _proceed77.apply(this, arguments); };

/* ---- his turn is writing ---- */
async function wrTurn() {
  if (!S || S.over || S.busy || S.turn !== 2) return; const g0 = gen; S.busy = true; render();
  if (!BOT) { bossAct('w_type', true); sfx('w_type'); if (Math.random() < 0.45) taunt('bossItem'); await wait(1050); } if (g0 !== gen || !S || S.over) return;
  wrWrite(); addLog('log_wr_new', {n: S.sc.acts.length}); S.busy = false; if (!BOT) sfx('w_ding'); proceed(1);
}
const _beginTurn77 = beginTurn;
beginTurn = function (pid) { if (wrOn() && pid === 1 && S.mag.length && !S.sc.acts.length && !S.over) { wrWrite(); if (!BOT) { sfx('w_ding'); if (SC.boss) bossAct('w_type', true); } } return _beginTurn77.apply(this, arguments); };
const _aiStep77 = aiStep;
aiStep = async function () { if (wrOn() && S.turn === 2) return wrTurn(); if (BOT && wrOn() && S.turn === 1 && !S.busy && !S.over && S.mag.length) return wrBot(); return _aiStep77.apply(this, arguments); };

/* the balance bot: tries every pair of swaps, spends an item when it clearly helps. window.__WRB = 'none' only presses play, 'swap' never uses items */
async function wrBot() {
  const c = S.sc, mode = window.__WRB, P = c.acts.map((_, j) => wrProb(j)), base = wrScore(c.acts, P), next = () => later(aiStep, 30), sw = (A, j) => { const B = A.slice(); [B[j], B[j + 1]] = [B[j + 1], B[j]]; return B; };
  if (mode === 'none') return later(() => fire('enemy'), 30);
  if (S.noItems !== 1 && mode !== 'swap' && S.aiUses < 8) {
    const inv = S.items[1], has = k => inv[k] > 0, go = async (k, j = -1) => { S.aiUses++; WRTG = j; const r = await doItem(k, 1); return r === 'gone' ? null : next(); };
    if (has('smoke') && S.hp[1] < S.maxHp[1]) return go('smoke'); if (has('pills') && S.hp[1] <= S.maxHp[1] - 2 && S.hp[1] >= 2) return go('pills');
    if (has('magnifier') && c.acts.some(a => a.m)) return go('magnifier'); if (has('phone') && c.acts.some((_, j) => !wrKnow(j))) return go('phone'); if (has('jammer') && !c.jam) return go('jammer');
    if (c.sw < 1 || base >= 0) { let bv = 0.75, bk = null, bj = -1;
      for (const k of WR_PICK) if (has(k)) c.acts.forEach((a, j) => { if (!wrCan(k, j) || (a.m && k === 'inverter')) return; const n = a.x2 ? 2 : 1, v0 = wrVal(a.k, P[j], n), v = k === 'mirror' ? wrVal(WR_MIR[a.k], P[j], n) : k === 'cuffs' ? 0 : k === 'saw' ? v0 * 2 : wrVal(a.k, 1 - P[j], n); if (v - v0 > bv) { bv = v - v0; bk = k; bj = j; } });
      if (has('beer') && c.acts.length > 1) { const P2 = P.slice(1).concat(S.mag.length > c.acts.length ? [0.5] : []), v = wrScore(c.acts.slice(0, P2.length), P2) - base; if (v > bv) { bk = 'beer'; bj = -1; } }
      if (bk) return go(bk, bj); }
  }
  if (c.sw > 0) { let bv = base + 0.1, bj = -1; const M = c.acts.length - 1;
    for (let i = 0; i < M; i++) { const A = sw(c.acts, i), v = wrScore(A, P); if (v > bv) { bv = v; bj = i; } if (c.sw > 1) for (let q = 0; q < M; q++) { const w = wrScore(sw(A, q), P); if (w > bv + 0.01) { bv = w; bj = i; } } }
    if (bj >= 0) { await wrSwap(bj); return next(); }
    if (c.sw > 0 && base < 0) { c.sw = 0; return next(); } }
  return later(() => fire('enemy'), 30);
}

/* ---- hooks ---- */
const _give77 = give;
give = function (pid) { if (pid === 2 && dm('writer')) return false; return _give77.apply(this, arguments); };
const _startDuel77 = startDuel;
startDuel = function () {
  if (S) S.sc = null; WRP = null; WRPICK = null; WRTG = -1; const r = _startDuel77.apply(this, arguments);
  if (dm('writer')) { S.sc = wrNew(); S.boss.learned = null; if (S.boss.elite && !['armored', 'regen'].includes(S.boss.elite)) { S.boss.elite = pick(['armored', 'regen']); if (S.boss.elite === 'armored') S.armor[2] = Math.max(1, S.armor[2]); } if (!BOT) store.set('br_new_writer', true); }
  return r;
};
const _demonLoad77 = demonLoad;
demonLoad = function () { _demonLoad77.apply(this, arguments); if (dm('writer')) { if (!S.sc) S.sc = wrNew(); S.sc.acts = []; S.sc.at = -1; } };
/* v78: the two demons that lost almost every duel, and the one that copies you, are a little tougher */
const HP78 = {gambler: 1, collector: 1, mimic: 1}, _bossHp78 = bossHp;
bossHp = function () { return _bossHp78.apply(this, arguments) + (S.boss && S.diff !== 'easy' ? HP78[S.boss.id] || 0 : 0); };
const _bossHp77 = bossHp;
bossHp = function () { return _bossHp77.apply(this, arguments) + (S.boss && S.boss.id === 'writer' ? WR_HP[S.diff] || 0 : 0); };
const _enrage77 = enrage;
enrage = function () { if (SC.boss && wrOn()) SC.boss.act = null; const r = _enrage77.apply(this, arguments); if (wrOn()) addLog('log_wr_rage'); return r; };
const _pickOrder77 = pickOrder;
pickOrder = function () {
  const o = _pickOrder77.apply(this, arguments);
  if (!BOT && (runCfg.kind || 'camp') === 'camp' && stats.duels > 0 && !store.get('br_new_writer', false) && Array.isArray(o) && o.length >= 4 && !o.slice(0, 4).includes('writer')) {
    const keep = ['priest', 'crawler', 'twins', 'glutton', 'weigher'].filter(x => !store.get('br_new_' + x, false)), i = [2, 1, 3, 0].filter(j => !keep.includes(o[j])); if (i.length) o[i[0]] = 'writer';
  }
  return o;
};

/* ---------- loot ---------- */
Object.assign(REL, {
  earshot: {icon: '👂', tag: 'intel', r: 1, loot: 'writer'}, reveng: {icon: '🔧', tag: 'intel', r: 2, loot: 'writer'},
  sleight: {icon: '🫳', tag: 'ctrl', r: 2, loot: 'writer'}, nagant: {icon: '🎡', tag: 'luck', r: 2, loot: 'writer'}
});
/* earshot: with 3 shells or fewer left you hear the current one, once a load · reveng: inverter or jammer shows a random unknown shell
   sleight: a blank into yourself takes an item from a demon that holds two or more, once a load · nagant: after a blank into yourself the next live shell into a demon this turn does 1 more */
{ const f = awaitAction; awaitAction = function () { if (S && S.turn === 1 && pve() && !S.over && R('earshot') && S.mag.length && S.mag.length <= 3 && !S.know[1][S.mag.length - 1] && oncePerLoad('earshot')) { const i = S.mag.length - 1; S.know[1][i] = S.mag[i] ? 1 : 2; trig('rel', 'earshot', t('tx_ear', {r: t(S.mag[i] ? 'live' : 'blank')})); } return f.apply(this, arguments); }; }
{ const f = useItem; useItem = function (k, pid) { const r = f.apply(this, arguments); if (S && pid === 1 && pve() && r && r.st === 'used' && !(r.fx && r.fx.fail) && (k === 'inverter' || k === 'jammer') && R('reveng')) { const L = S.mag.map((_, i) => i).filter(i => !S.know[1][i]); if (L.length) { const i = pick(L); S.know[1][i] = S.mag[i] ? 1 : 2; trig('rel', 'reveng', t('tx_seen', {n: S.mag.length - i, r: t(S.mag[i] ? 'live' : 'blank')})); render(); } } return r; }; }
{ const f = demonShot; demonShot = function (pid, target, live) { const r = f.apply(this, arguments); if (S && pve() && pid === 1) { if (target === 'self' && !live) { if (R('sleight') && count(2) >= 2 && oncePerLoad('sleight')) { const k = pick(ITEMS.filter(x => S.items[2][x] > 0)); S.items[2][k]--; if (!give(1, k)) { /* no room: it is simply gone */ } trig('rel', 'sleight', t('tx_got', {it: ICON[k]})); } if (R('nagant')) S.nagant = true; } else if (target === 'enemy') S.nagant = false; } return r; }; }
{ const f = beginTurn; beginTurn = function (pid) { if (S && pid === 2) S.nagant = false; return f.apply(this, arguments); }; }
{ let on = false; const g = dmgCalc, f = calcDamage; dmgCalc = function (pid, target) { on = !!(S && pve() && pid === 1 && target === 'enemy' && S.nagant && R('nagant')); try { return g.apply(this, arguments); } finally { on = false; } }; calcDamage = function (o) { if (on) o = Object.assign({}, o, {adds: (o.adds || []).concat([['nagant', 1]])}); return f.call(this, o); }; }
for (const k of ['re', 'rage', 'pass', 'jam', 'hs']) TRIG_LOG['log_wr_' + k] = ['boss', 'writer'];

/* ---- the storyboard ---- */
const WR_STAR = (x, y, r) => { let p = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = i % 2 ? r * 0.5 : r; p += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); } return `<path d="${p}z" fill="#ff6a2a"/><circle cx="${x}" cy="${y}" r="${r * 0.36}" fill="#ffe28a"/>`; };
const WR_YOU = (x, r = 0) => `<g transform="rotate(${r} ${x} 60) translate(${x},0)"><circle cy="24" r="9" fill="#2d6f8f"/><path d="M-9 24a9 9 0 0 1 18 0l-3 2a6 6 0 0 0-12 0z" fill="#1d4a62"/><path d="M-12 60q0-24 12-24t12 24z" fill="#2d6f8f"/></g>`;
const WR_HIM = (x, f = 1, r = 0) => `<g transform="rotate(${r} ${x} 60) translate(${x},0) scale(${f},1)"><rect x="-9" y="8" width="16" height="12" fill="#fff" stroke="#5a4a44" stroke-width="1.2"/><rect x="-11" y="17" width="22" height="15" rx="2" fill="#3f5a5e"/><circle cx="-4" cy="23" r="3" fill="#ffd98a"/><circle cx="5" cy="23" r="3" fill="#ffd98a"/><path d="M-8 29h16" stroke="#efe5cd" stroke-width="2" stroke-dasharray="2 1.4"/><path d="M-12 60q0-24 12-24t12 24z" fill="#23222b"/><path d="M-7 38l14 0-2 12h-4z" fill="#b0222e"/></g>`;
const WR_GUN = (x, y, f, r = 0) => `<g transform="rotate(${r} ${x} ${y}) translate(${x},${y}) scale(${f},1)"><rect x="-2" y="-3" width="25" height="5" rx="1" fill="#2a2220"/><rect x="2" y="2.5" width="12" height="3" fill="#7a4a28"/><path d="M-10 -2h9v7l-9 3z" fill="#7a4a28"/>${WR_STAR(27, 0, 9)}</g>`;
const WR_CAN = '<g transform="rotate(-24 70 32)"><rect x="63" y="22" width="13" height="22" rx="2" fill="#c9372c"/><rect x="63" y="29" width="13" height="7" fill="#fff"/></g>', WR_BAG = (x, d) => `<path d="M${x - 11} 58q-3-22 11-24q14 2 11 24z" fill="#8a5c34"/><rect x="${x - 6}" y="30" width="12" height="5" rx="2" fill="#5f3d20"/><path d="M${x + d * 4} 24l${d * 12}-8m${-d * 1}-5l${d * 2} 5l${-d * 5} 2" stroke="#d8482e" stroke-width="3" fill="none"/>`;
const WR_PIC = {
  yh: WR_YOU(17) + WR_HIM(82, -1, 16) + WR_GUN(31, 43, 1), hy: WR_HIM(83, -1) + WR_YOU(18, -16) + WR_GUN(69, 43, -1), yy: WR_YOU(42, -8) + WR_GUN(76, 36, -1, -24), hh: WR_HIM(42, 1, -8) + WR_GUN(76, 36, -1, -24),
  hd: WR_HIM(44) + WR_CAN, yd: WR_YOU(44) + WR_CAN, hs: WR_HIM(72, -1) + WR_BAG(30, 1), ys: WR_YOU(28) + WR_BAG(70, -1), q: '<text x="50" y="47" text-anchor="middle" font-size="38" font-weight="800" fill="#f0c9a0">?</text>'
};
(() => {
  const s = document.createElement('style'); s.textContent = `
#wrp{display:none;border:1px solid #6a4a3a;border-radius:12px;background:linear-gradient(180deg,#2a1c1c,#160f10);padding:8px 9px 9px}#wrp.on{display:block}
#wrp .hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:13px;color:#e9d6bd;margin-bottom:6px;white-space:nowrap}#wrp .hd b{color:#ffd98a;font-size:14px;overflow:hidden;text-overflow:ellipsis}#wrp .hd span{color:#ff9c8a}#wrp .hd span.g{color:#8fe8a8}#wrp .hd span.e{color:#cbbca6}
#wrp .fr{display:flex;gap:11px;justify-content:center}
#wrp .c{flex:1 1 0;max-width:128px;min-width:0;position:relative;text-align:center;background:none;border:0;padding:0;color:inherit;font:inherit;transition:transform .25s,opacity .25s;-webkit-tap-highlight-color:transparent}
#wrp .sh{height:15px;margin:0 auto 3px;width:30px;border-radius:4px;font:700 10px/15px system-ui,sans-serif;color:#fff;background:#b8382c;box-shadow:inset 0 -4px 0 #d9a441}#wrp .sh.b{background:#2f6fa0}#wrp .sh.u{background:#4a4340;color:#d9ccbe}
#wrp .pg{background:#efe5cd;border-radius:3px;border:2px solid #171012;position:relative;overflow:hidden;box-shadow:0 2px 5px #0009}#wrp .pg svg{display:block;width:100%}
#wrp .n{position:absolute;left:3px;top:1px;font:700 10px Oswald,sans-serif;color:#7a5a48}#wrp .m{position:absolute;right:2px;bottom:2px;font:700 12px Oswald,sans-serif;color:#fff;background:#c9372c;border-radius:3px;padding:0 3px}
#wrp .cp{font-size:11.5px;color:#efe0ca;margin-top:3px;white-space:nowrap;overflow:hidden}#wrp .rs{font-size:11.5px;font-weight:700;white-space:nowrap;color:#a89a88;overflow:hidden}#wrp .rs.bad{color:#ff8a74}#wrp .rs.good{color:#8fe8a8}
#wrp .hid .pg{background:repeating-linear-gradient(45deg,#5a1822 0 7px,#6c1f2b 7px 14px)}#wrp .hid .n{color:#e8b8a0}
#wrp .x .pg::after{content:'';position:absolute;inset:0;background:linear-gradient(to top right,#0000 46%,#d02a2a 46% 54%,#0000 54%),linear-gradient(to bottom right,#0000 46%,#d02a2a 46% 54%,#0000 54%)}#wrp .x .cp{text-decoration:line-through;opacity:.6}
#wrp .now{transform:scale(1.1);z-index:2}#wrp .now .pg{border-color:#fff;box-shadow:0 0 0 2px #fff,0 0 22px #ffe6a0}#wrp .dim{opacity:.4}
#wrp .red .pg{border-color:#ff3b2f;box-shadow:0 0 0 2px #ff3b2f,0 0 12px #ff3b2f88}#wrp .red>em{position:absolute;left:-5px;top:9px;background:#d02a2a;color:#fff;font:700 10px system-ui,sans-serif;padding:2px 5px;border-radius:4px;transform:rotate(-7deg);z-index:3}
#wrp .can{cursor:pointer}#wrp .can .pg{border-color:#ffd05a;box-shadow:0 0 0 2px #ffd05a;animation:wrcan .8s infinite alternate}@keyframes wrcan{to{box-shadow:0 0 0 2px #ffd05a,0 0 16px #ffc04a}}#wrp .not{opacity:.35}
#wrp .ar{position:absolute;right:-19px;top:calc(18px + (100% - 50px) / 2 - 13px);width:27px;height:27px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffe59a,#dba23c);color:#2a1808;font:700 14px/27px system-ui,sans-serif;z-index:4;border:0;padding:0;cursor:pointer;box-shadow:0 2px 5px #000a;-webkit-tap-highlight-color:transparent}
#wrp .ar::after{content:'';position:absolute;inset:-12px -6px}#wrp .ar:active{transform:scale(.88)}#wrp .ar:focus-visible{outline:2px solid #fff}
#wrp .five .ar{width:23px;height:23px;line-height:23px;font-size:12px;right:-17px}#wrp .five .cp,#wrp .five .rs{font-size:10.5px;letter-spacing:-.02em}
#wrp .ft{font-size:11.5px;color:#b3a390;margin-top:6px;line-height:1.4}#wrp .ft.pk{color:#ffd98a;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px}#wrp .ft.pk button{background:#4a3430;color:#f4e2cc;border:0;border-radius:8px;padding:5px 12px;font-size:12px}
body.wrd #shells{display:none!important}body.wrd #b-self:not(:disabled){background:linear-gradient(160deg,#4a5a86,#29345a)!important}
.wrspot{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 36% 62% at 50% 45%,#fff3c81c 0 40%,#000a 100%);z-index:1;transition:opacity .3s}
@media (orientation:landscape) and (max-height:500px){#wrp{padding:5px 7px 5px}#wrp .hd{margin-bottom:3px;font-size:12px}#wrp .hd b{font-size:12.5px}#wrp .ft:not(.pk){display:none}#wrp .sh{height:13px;line-height:13px;margin-bottom:2px}#wrp .cp{margin-top:1px;font-size:10.5px}#wrp .rs{font-size:10.5px}#wrp .pg svg{height:31px;width:100%}#wrp .ar{top:18px}}
@media (orientation:portrait) and (max-height:700px){#wrp{padding:5px 7px 6px}#wrp .ft.old{display:none}#wrp .hd{margin-bottom:4px}}`;
  document.head.appendChild(s); const d = document.createElement('div'); d.id = 'wrp'; $('dock').insertBefore(d, $('dock').firstChild);
})();
const wrN = n => (n > 0 ? '+' : '−') + Math.abs(n);
/* what panel j will do, in a few words: [text, class, your HP, his HP, known?] */
function wrSay(a, j) {
  const n = a.x2 ? 2 : 1, kn = a.sh || wrKnow(j); if (a.cut) return [t('wr_r_cut'), 'good', 0, 0, 1]; if (a.m) return ['?', '', 0, 0, 0];
  if (WR_SHOT[a.k]) {
    const d = wrDmg(a.k, a.x2, j), me = a.k === 'hy' || a.k === 'yy', txt = t(me ? 'wr_r_you' : 'wr_r_him', {n: '−' + d});
    if (!kn) return [t('wr_r_if', {s: txt}), '', 0, 0, 0]; if (kn === 1) return [txt, me ? 'bad' : 'good', me ? -d : 0, me ? 0 : -d, 1];
    return a.k === 'yy' ? [t('wr_r_item', {n}), 'good', 0, 0, 1] : [t('wr_r_miss'), a.k === 'hy' ? 'good' : '', 0, 0, 1];
  }
  if (a.k === 'hd') { const h = Math.min(n, S.maxHp[2] - S.hp[2]); return h > 0 || a.done ? [t('wr_r_him', {n: '+' + n}), 'bad', 0, h, 1] : [t('wr_r_none'), '', 0, 0, 1]; }
  if (a.k === 'yd') { const h = Math.min(n, S.maxHp[1] - S.hp[1]); return h > 0 || a.done ? [t('wr_r_you', {n: '+' + n}), 'good', h, 0, 1] : [t('wr_r_none'), '', 0, 0, 1]; }
  if (a.k === 'hs') return count(1) || a.done ? [t('wr_r_lose', {n}), 'bad', 0, 0, 1] : [t('wr_r_none'), '', 0, 0, 1];
  return [t('wr_r_item', {n}), 'good', 0, 0, 1];
}
function wrRender() {
  const el = $('wrp'), c = S && S.sc, on = !!c && dm('writer') && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT && c.acts.length > 0;
  document.body.classList.toggle('wrd', !!c && dm('writer') && !BOT); if (!on) { el.className = ''; el.innerHTML = ''; return; }
  const play = c.at >= 0, my = S.turn === 1 && !S.busy && !play, first = !store.get('br_wrw', false), pk = my && WRPICK && S.items[1][WRPICK] > 0 ? WRPICK : null; if (!pk) WRPICK = null;
  const off = play ? c.len0 - S.mag.length : 0; let y = 0, h = 0, q = 0;
  const rows = c.acts.map((a, j) => { const jj = j - off, s = a.say || wrSay(a, Math.max(0, jj)); if (a.sh && !a.say) a.say = s; y += s[2]; h += s[3]; if (!s[4]) q = 1; return s; });
  const sum = [y ? t('wr_r_you', {n: wrN(y)}) : '', h ? t('wr_r_him', {n: wrN(h)}) : '', q ? '?' : ''].filter(Boolean).join(' · ') || t('wr_even');
  const html = c.acts.map((a, j) => {
    const jj = j - off, kn = a.sh || (jj >= 0 && jj < S.mag.length ? wrKnow(jj) : 0), can = pk ? wrCan(pk, j) : false, s = rows[j], nm = a.m ? t('wr_q') : t('wr_' + a.k);
    const cls = ['c', a.m ? 'hid' : '', a.cut ? 'x' : '', a.red ? 'red' : '', play ? (j === c.at ? 'now' : j < c.at ? 'dim' : '') : '', pk ? (can ? 'can' : 'not') : ''].join(' ');
    const lab = `${j + 1}. ${kn ? t(kn === 1 ? 'live' : 'blank') : '?'} · ${nm} · ${s[0]}`;
    return `<div class="${cls}" data-j="${j}" ${can ? 'role="button" tabindex="0"' : ''} aria-label="${esc(lab)}"><div class="sh ${kn === 2 ? 'b' : kn ? '' : 'u'}">${kn ? t(kn === 1 ? 'wr_live' : 'wr_blank') : '?'}</div><div class="pg"><i class="n">${j + 1}</i>${a.x2 && !a.m ? '<i class="m">×2</i>' : ''}<svg viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet">${WR_PIC[a.m ? 'q' : a.k]}</svg></div><div class="cp">${nm}</div><div class="rs ${s[1]}">${s[0]}</div>${a.red ? `<em>${t('wr_red')}</em>` : ''}${my && !pk && c.sw > 0 && j < c.acts.length - 1 ? `<button class="ar" data-s="${j}" aria-label="${esc(t('wr_swap_a', {a: j + 1, b: j + 2}))}">⇄</button>` : ''}</div>`;
  }).join('');
  const foot = pk ? `<div class="ft pk"><span>${ICON[pk]} ${t('wr_pk_' + pk)}</span><button id="wr-x">${t('wr_cancel')}</button></div>` : play ? '' : first ? `<div class="ft">${t('wr_ft_new')}</div>` : `<div class="ft old">${t(S.boss.phase2 && !c.re && !c.mute ? 'wr_ft_rage' : 'wr_ft')}</div>`;
  el.className = 'on'; el.innerHTML = `<div class="hd"><b>${t(play ? 'wr_playing' : S.boss.phase2 ? 'wr_rage_t' : 'wr_title', {n: c.no})}</b><span class="${q && !y && !h ? 'e' : y < 0 && -y >= -h ? '' : 'g'}">${sum}</span></div><div class="fr ${c.acts.length > 4 ? 'five' : ''}">${html}</div>${foot}`;
  el.querySelectorAll('.ar').forEach(b => { b.onclick = e => { e.stopPropagation(); wrSwap(+b.dataset.s); }; }); if (pk) { el.querySelectorAll('.can').forEach(b => { b.onclick = () => wrUse(pk, +b.dataset.j); }); $('wr-x').onclick = () => { WRPICK = null; render(); }; }
  if (WRSW && performance.now() - WRSW[1] < 60) { const [j] = WRSW, C = el.querySelectorAll('.c'); if (C[j] && C[j + 1]) { const w = C[j + 1].offsetLeft - C[j].offsetLeft; for (const [e, d] of [[C[j], w], [C[j + 1], -w]]) for (const k of ['.pg', '.cp']) anim(e.querySelector(k), [{transform: `translateX(${d}px)`}, {transform: 'none'}], 230, {easing: 'ease-out'}); } WRSW = null; }
  $('t-self').textContent = t('wr_undo'); $('s-self').textContent = t('wr_left', {n: c.sw}); $('t-enemy').textContent = t('wr_go'); $('s-enemy').textContent = t(play ? 'wr_going' : 'wr_go_s'); $('b-self').classList.remove('cursed', 'mini'); if (!c.un.length || pk) $('b-self').disabled = true; if (pk) $('b-enemy').disabled = true;
  if (c.no > 2 && first) store.set('br_wrw', true);
}
const _render77 = render;
render = function () { const r = _render77.apply(this, arguments); try { wrRender(); } catch (e) { console.warn('wrp', e); } return r; };
const _renderSheet77 = renderSheet;
renderSheet = function () {
  const r = _renderSheet77.apply(this, arguments); if (!wrOn() || BOT || !ICON[sel] || !$('sh-use')) return r; const u = $('sh-use'), k = sel, sp = $('sheet').querySelector('div:nth-child(2)>span:last-child');
  if (sp && !['smoke', 'pills'].includes(k)) sp.textContent = t('d_wr_' + k); if (!canAct() || S.noItems === 1) return r;
  if (!wrAny(k)) { u.disabled = true; u.textContent = t('wr_nouse'); return r; }
  if (WR_PICK.includes(k)) { u.textContent = t('wr_choose'); u.onclick = () => { if (!canAct()) return; WRPICK = k; sel = null; selN = 1; sfx('tick'); render(); }; }
  return r;
};
const _peekHtml77 = peekHtml;
peekHtml = function (el) { if (el && wrOn() && (el.id === 'b-self' || el.id === 'b-enemy')) return ''; return _peekHtml77.apply(this, arguments); };
/* keyboard: arrows move over the gaps (or the panels while an item waits for one), Enter does it */
document.addEventListener('keydown', e => {
  if (!wrOn() || BOT || sel || !canAct() || document.querySelector('#qte,#ovf')) return; const l = e.code === 'ArrowLeft', r = e.code === 'ArrowRight', go = e.code === 'Enter' || e.code === 'Space', L = [...$('wrp').querySelectorAll(WRPICK ? '.can' : '.ar')]; if (!L.length) return;
  if (e.code === 'Escape' && WRPICK) { WRPICK = null; render(); e.preventDefault(); e.stopPropagation(); return; }
  const i = L.indexOf(document.activeElement); if (l || r) { L[i < 0 ? (r ? 0 : L.length - 1) : (i + (r ? 1 : -1) + L.length) % L.length].focus(); e.preventDefault(); e.stopPropagation(); }
  else if (go && i >= 0) { const s = L[i].dataset.s; L[i].click(); e.preventDefault(); e.stopPropagation(); if (s !== undefined) setTimeout(() => { const b = $('wrp').querySelector(`.ar[data-s="${s}"]`); if (b) b.focus(); }, 30); }
}, true);

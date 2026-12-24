/* ---------- v72: what a QTE is worth ----------
   Every QTE has three rows of stakes, shown before it starts: perfect, success, fail. A success always gives something now.
   Table events and the attacks of ordinary demons can be turned down (nothing won, nothing lost);
   the attacks of the special ones (Confessor, Crawler, Twins, Dealer, Mirror, Pale One) cannot.
   [key, n]: it items · ra a rare item · sw a saw · ch chips · hp heal · ar armor · kn shells seen · st take from it · cp copy from it · jm its next item fails · da its armor · nx next live shell +n
             li lose items · tk it takes items · dc it copies items · hl lose HP · lc lose chips · po poison · fz no items next turn · cf cuffed · sh reshuffle · di it draws items · dr its armor +n · bt bite (crawler67) */
const QX = {
  shellcatch: {p: [['it', 2], ['ch', 2]], g: [['it', 1], ['ch', 1]], f: [['hl', 1]]},
  rat: {p: [['it', 2], ['ch', 1]], g: [['it', 1]], f: [['li', 2]]},
  crate: {p: [['ar', 2], ['ra', 1]], g: [['ar', 1], ['it', 1]], f: [['po', 2]]},
  chandelier: {p: [['it', 2], ['ar', 1]], g: [['it', 1]], f: [['hl', 1], ['li', 1]]},
  bet: {p: [['ch', 4], ['it', 1]], g: [['ch', 2], ['hp', 1]], f: [['lc', 3], ['di', 1]]},
  whisper: {p: [['kn', 3], ['it', 1]], g: [['kn', 2]], f: [['sh', 1], ['di', 1]]},
  knife: {p: [['sw', 1], ['nx', 1]], g: [['it', 1]], f: [['hl', 2]]},
  dice: {p: [['st', 2]], g: [['st', 1]], f: [['tk', 2]]},
  needle: {p: [['hp', 2], ['it', 1]], g: [['hp', 1]], f: [['hl', 1], ['po', 2]]},
  check: {p: [['jm', 1], ['ra', 1]], g: [['jm', 1]], f: [['cf', 1]]},
  shovel: {p: [['da', 1], ['ar', 1], ['nx', 1]], g: [['ar', 1]], f: [['hl', 1], ['dr', 1]]},
  snatch: {p: [['st', 1], ['ra', 1]], g: [['it', 1]], f: [['tk', 1], ['dr', 1]]},
  cards: {p: [['kn', 2], ['it', 1], ['ch', 2]], g: [['kn', 1], ['it', 1]], f: [['hl', 1], ['di', 1]]},
  reflect: {p: [['cp', 2]], g: [['it', 1]], f: [['hl', 1], ['dc', 1]]},
  gaze: {p: [['hp', 2], ['it', 1]], g: [['it', 1]], f: [['hl', 1], ['fz', 1]]},
  sermon: {p: [['cut', 1], ['it', 1]], g: [['it', 1]], f: [['hl', 1], ['li', 1]]},
  tangle: {p: [['it', 2]], g: [['it', 1]], f: [['hl', 1], ['tk', 1]]},
  grab: {p: [['it', 1]], g: [['bt', 2]], f: [['bt', 3]]}
};
const QX_FREE = ['butcher', 'gambler', 'doctor', 'tactician', 'digger', 'collector'];
const qxMayRefuse = q => q.side === 'ev' || QX_FREE.includes(q.boss);
const qxHas = pid => ITEMS.some(k => S.items[pid][k] > 0);
/* a reward or a price that would mean nothing right now turns into another one, so both the card and the result always say something true */
function qxReal(list) {
  const out = [], put = (k, n) => { const e = out.find(x => x[0] === k); if (e) e[1] += n; else out.push([k, n]); }; let ar = S.armor[1] || 0;
  for (let [k, n] of list) {
    if (k === 'cut' && !(psOn() && S.psm.cut === undefined)) k = 'it';
    if (k === 'hp') { const miss = S.maxHp[1] - S.hp[1]; if (miss < n) { if (miss > 0) put('hp', miss); k = 'ar'; n = 1; } }
    if (k === 'ar') { const room = 3 - ar; if (room < n) { put('it', 1); n = room; } ar += n; if (n <= 0) continue; }
    if (k === 'da' && !(S.armor[2] > 0)) { k = 'nx'; }
    if ((k === 'st' || k === 'cp') && !qxHas(2)) k = 'it';
    if (k === 'st') { const c = count(2); if (c < n) { put('it', n - c); n = c; } }
    if (k === 'kn') { const un = S.mag.filter((_, j) => !S.know[1][j]).length; if (!un || blindOn()) /* seeing shells would spoil Blind Fire */ { k = 'it'; n = 1; } else n = Math.min(n, un); }
    if (k === 'jm' && S.jam[2]) { k = 'it'; n = 1; }
    if (k === 'lc' && !(S.chips > 0)) { k = 'li'; n = 1; }
    if ((k === 'li' || k === 'tk') && !qxHas(1)) { k = 'hl'; n = 1; }
    if (k === 'li' || k === 'tk') n = Math.min(n, count(1)); if (k === 'lc') n = Math.min(n, S.chips); if (k === 'dc' && !qxHas(1)) k = 'di';
    if (k === 'cf' && S.cuffed !== 0) { k = 'hl'; n = 1; } if (k === 'dr' && (S.armor[2] || 0) >= 3) k = 'di'; if (k === 'sh' && S.mag.length < 2) { k = 'di'; }
    if (k === 'bt') n += (S.boss.phase2 ? 1 : 0) + (overtime() ? 1 : 0);
    put(k, n);
  }
  return out;
}
const qxSay = L => L.map(([k, n]) => t('qx_' + k, {n})).join(' · ');
function qxStakes(id, must) {
  const X = QX[id]; if (!X) return '';
  return `<div class="qst">${[['p', 'perfect'], ['g', 'good'], ['f', 'fail']].map(([k, r]) => `<div class="${k}"><b>${t('qx_' + r)}</b><span>${qxSay(qxReal(X[k]))}</span></div>`).join('')}${must ? `<em>${t('qx_must')}</em>` : ''}</div>`;
}
/* the same three rows for the rules page, as written in the table */
const qxText = id => QX[id] ? '<br>' + [['p', 'perfect'], ['g', 'good'], ['f', 'fail']].map(([k, r]) => `<b>${t('qx_' + r)}</b> ${qxSay(QX[id][k])}`).join('<br>') : '';
function qxApply(id, res) {
  const X = QX[id]; if (!X) return '';
  const own = pid => ITEMS.filter(k => S.items[pid][k] > 0), out = [], add = (k, p) => out.push(t(k, p));
  const gain = (n, f) => { let s = ''; for (let i = 0; i < n; i++) { const k = f(); give(1, k); s += ICON[k]; } add('qy_it', {it: s}); };
  const lose = (n, to) => { let s = ''; for (let i = 0; i < n; i++) { const o = own(1); if (!o.length) break; const k = pick(o); S.items[1][k]--; if (to) give(2, k); s += ICON[k]; } if (s) add(to ? 'qy_tk' : 'qy_li', {it: s}); };
  for (const [k, n] of qxReal(X[res === 'perfect' ? 'p' : res === 'good' ? 'g' : 'f'])) {
    if (k === 'it') gain(n, () => rollItem(1));
    else if (k === 'ra') gain(n, () => weighted(ITEMS.filter(x => ITEM_TIER[x] >= 2).map(x => [x, ITEM_W[x]])));
    else if (k === 'sw') gain(n, () => 'saw');
    else if (k === 'ch') { S.chips = (S.chips || 0) + n; if (S.chips >= 10) unlock(18); add('qx_ch', {n}); }
    else if (k === 'hp') { heal(1, n); add('qx_hp', {n}); }
    else if (k === 'ar') { S.armor[1] = Math.min(3, (S.armor[1] || 0) + n); if (S.armor[1] >= 3) unlock(20); add('qx_ar', {n}); }
    else if (k === 'kn') add('qx_kn', {n: knowCur(n)});
    else if (k === 'st') { let s = ''; for (let i = 0; i < n; i++) { const o = own(2); if (!o.length) break; const x = pick(o); S.items[2][x]--; give(1, x); s += ICON[x]; } add('qy_st', {it: s}); }
    else if (k === 'cp') gain(n, () => pick(own(2)));
    else if (k === 'jm') { S.jam[2] = 1; add('qx_jm', {n}); }
    else if (k === 'da') { S.armor[2] = Math.max(0, S.armor[2] - n); add('qx_da', {n}); }
    else if (k === 'nx') { S.qxNext = (S.qxNext || 0) + n; add('qx_nx', {n}); }
    else if (k === 'li') lose(n, false);
    else if (k === 'tk') lose(n, true);
    else if (k === 'dc') { let s = ''; for (let i = 0; i < n; i++) { const x = pick(own(1)); give(2, x); s += ICON[x]; } add('qy_dc', {it: s}); }
    else if (k === 'hl') { const a0 = S.armor[1] || 0; let d = 0; for (let i = 0; i < n; i++) d += qteHurt(1); const a = a0 - (S.armor[1] || 0); if (a) add('qy_ab', {n: a}); if (d) add('qx_hl', {n: d}); if (!a && !d) add('qy_sp'); }
    else if (k === 'lc') { S.chips -= n; add('qx_lc', {n}); }
    else if (k === 'po') { S.poison[1] = Math.max(S.poison[1] || 0, n); add('qx_po', {n}); }
    else if (k === 'fz') { S.freeze = 1; add('qx_fz', {n}); }
    else if (k === 'cf') { S.cuffed = 1; add('qx_cf', {n}); }
    else if (k === 'sh') { shuffleMag(); sfx('shuffle'); add('qx_sh', {n}); }
    else if (k === 'di') { deal(2, n); add('qx_di', {n}); }
    else if (k === 'dr') { S.armor[2] = Math.min(3, (S.armor[2] || 0) + n); add('qx_dr', {n}); }
  }
  return out.join(' · ');
}
/* the balance bot turns down what could finish it, and prices it cannot afford */
function qxBotSkips(o) { const f = QX[o.id] ? qxReal(QX[o.id].f) : []; return S.hp[1] <= 2 && (S.armor[1] || 0) < 1 && f.some(x => ['hl', 'po', 'cf'].includes(x[0])); }
/* "next live shell +n": used up by your next live shell that goes to the demon */
let CTX72 = 0;
const _dmgCalc72 = dmgCalc;
dmgCalc = function (pid, target) { CTX72 = pid === 1 && target === 'enemy' && S && pve() && S.qxNext ? S.qxNext : 0; try { return _dmgCalc72.apply(this, arguments); } finally { CTX72 = 0; } };
const _calcDamage72 = calcDamage;
calcDamage = function (o) { return _calcDamage72(CTX72 ? Object.assign({}, o, {adds: (o.adds || []).concat([['qx', CTX72]])}) : o); };
const _demonShot72 = demonShot;
demonShot = function (pid, target, live) { if (pid === 1 && target === 'enemy' && live && S) S.qxNext = 0; return _demonShot72.apply(this, arguments); };
{ const f = startDuel; startDuel = function () { if (S) S.qxNext = 0; return f.apply(this, arguments); }; }
{ const s = document.createElement('style'); s.textContent = `
.qst{width:100%;display:grid;gap:2px;font-size:12.5px;line-height:1.4;background:#0e0b0a;border:1px solid #3a302a;border-radius:9px;padding:6px 10px;transition:opacity .2s}
.qst div{display:flex;gap:9px}.qst b{flex:none;min-width:34px}html[lang="en"] .qst b,html[lang="ja"] .qst b{min-width:52px}.qst b{;font-size:12px}.qst span{min-width:0}
.qst .p b{color:#ffd36b}.qst .g b{color:#7fd89a}.qst .f b{color:#ff7a6e}.qst .p span{color:#ffe9b8}.qst .g span{color:#d6f0dd}.qst .f span{color:#ffc9c2}
.qst em{font-style:normal;font-size:11px;color:#a89a8c;margin-top:1px}
.qgo .qst{opacity:.35}.qte.done .qst{opacity:.2}
.qno{width:100%;min-height:42px;border-radius:10px;border:1px solid #57493e;background:#1f1916;color:#d9cbb8;font-size:14px;font-weight:700}
.qno:active{transform:scale(.98)}.qgo .qno,.qte.done .qno{visibility:hidden}
@media (orientation:portrait) and (max-height:700px){.qst{font-size:11.5px;padding:4px 8px}.qno{min-height:38px}.qte .qbox{gap:7px;padding:10px}}
@media (orientation:landscape) and (max-height:520px){.qte .qbox:has(.qst){grid-template-areas:"hd w" "ins w" "kb w" "st w" "no w" "tm tm";grid-template-rows:auto auto auto auto 1fr auto}.qst{grid-area:st;font-size:11.5px;padding:4px 8px}.qno{grid-area:no;min-height:36px;align-self:end;font-size:13px}}`; document.head.appendChild(s); }

/* ---------- v57: say WHY things happen before they happen.
   1. Frozen (Freeze shell / the Pale One's gaze): the item sheet said 「等你的回合」 on your own turn; now it names the freeze,
      the hand shows a frost bar, and a toast says so when the turn starts.
   2. Enrage: the boss card always shows at what HP it enrages and what that does (the collector stealing two items looked like
      "cuffs reset"); the shoot button warns when this hit would trigger it.
   3. Alert: once cuffed, a demon slips the next cuffs. The cuffs sheet says so while it is on alert.
   4. Freeze / no-items / alert statuses go first in the status row (only two are shown since v47). ---------- */
(() => {
  const s = document.createElement('style');
  s.textContent = `#rageh{font-size:11px;color:#ff9a8a;margin-top:3px;line-height:1.3;text-align:left;opacity:.92}
#boss.enraged #rageh{display:none}
#hand.frozen .it[data-k]{filter:saturate(.25) brightness(.7)}
#hand.frozen{position:relative}
#frostbar{display:none;grid-column:1/-1;flex-basis:100%;order:-1;margin-bottom:6px;padding:6px 10px;border-radius:10px;font-size:12.5px;font-weight:700;color:#d8f3ff;
  background:linear-gradient(90deg,rgba(90,170,220,.28),rgba(90,170,220,.12));border:1px solid rgba(150,210,245,.5);text-align:center}
#hand.frozen #frostbar{display:block}
#b-enemy .ragew{display:block;font-size:11px;font-weight:800;color:#ffe08a;margin-top:2px}
#b-enemy.ragehit{box-shadow:0 0 0 2px #ffcc66,0 0 16px rgba(255,180,80,.45)}
#status .st.pri{order:-1}
#status{display:flex;flex-wrap:wrap}
#sheet .cuffw{display:block;color:#ffcf7a;margin-top:4px;font-weight:700}`;
  document.head.appendChild(s);
})();
function rageAt() { return S && S.boss ? Math.floor(S.maxHp[2] * (S.boss.id === 'dealer' ? 0.7 : 0.5)) : 0; }
function rageText() { const e = t('en_' + S.boss.id); return e.replace(/^[^：:]*[：:]\s*/, ''); }
const _render57 = render;
render = function () {
  const r = _render57.apply(this, arguments);
  try {
    if (!S || !S.boss || S.phase !== 'play') return r;
    const pve_ = pve();
    /* 2. enrage line on the boss card */
    let rh = $('rageh');
    if (!rh) { const host = $('bname') && $('bname').parentElement; if (host) { rh = document.createElement('div'); rh.id = 'rageh'; host.appendChild(rh); } }
    if (rh) rh.textContent = pve_ && !S.boss.phase2 ? t('rage_line', {n: rageAt(), e: rageText()}) : '';
    const be = $('b-enemy'); let w = be.querySelector('.ragew');
    const ok = canAct() && S.turn === 1;
    let warn = false;
    if (pve_ && ok && !S.boss.phase2) { const d = dmgCalc(1, 'enemy').net; warn = d > 0 && S.hp[2] - d > 0 && S.hp[2] - d <= rageAt(); }
    if (warn && !w) { w = document.createElement('span'); w.className = 'ragew'; be.appendChild(w); }
    if (w) { w.textContent = warn ? t('rage_btn') : ''; w.style.display = warn ? '' : 'none'; }
    be.classList.toggle('ragehit', warn);
    /* 1. frozen hand */
    const frozen = pve_ && S.turn === 1 && S.noItems === 1 && !S.busy;
    const hand = $('hand'); hand.classList.toggle('frozen', frozen);
    let fb = $('frostbar');
    if (!fb) { fb = document.createElement('div'); fb.id = 'frostbar'; }
    if (fb.parentElement !== hand) hand.prepend(fb);
    fb.textContent = t('frozen_bar');
    /* 4. important statuses first */
    const pri = [t('st_noitems', {who: '@1'}), t('st_noitems', {who: '@2'}), t('st_alert', {n: S.alert || 0}), t('st_freeze', {who: '@1'}), t('st_freeze', {who: '@2'})];
    $('status').querySelectorAll('.st').forEach(sp => { if (pri.includes(sp.textContent)) sp.classList.add('pri'); });
    const box = $('status'), pr = [...box.querySelectorAll('.st.pri')]; pr.reverse().forEach(sp => box.prepend(sp));
  } catch (e) {}
  return r;
};
/* the item sheet: the real reason, and the alert on the cuffs */
const _renderSheet57 = renderSheet;
renderSheet = function (v) {
  const r = _renderSheet57.apply(this, arguments);
  try {
    const u = $('sh-use');
    if (u && S && S.noItems === S.turn && S.turn === 1 && canAct()) u.textContent = t('nu_frozen');
    if (S && pve() && sel === 'cuffs' && S.alert > 0) { const sps = $('sheet').querySelectorAll('div > span'), sp = sps[sps.length - 1]; if (sp && !$('sheet').querySelector('.cuffw')) sp.insertAdjacentHTML('beforeend', `<b class="cuffw">${esc(t('cuffs_alert'))}</b>`); }
  } catch (e) {}
  return r;
};
/* a toast when your turn starts frozen */
const _beginTurn57 = beginTurn;
beginTurn = function (pid) {
  const r = _beginTurn57.apply(this, arguments);
  try { if (!BOT && S && pve() && S.turn === 1 && S.noItems === 1 && pid === 1) toast(t('frozen_toast')); } catch (e) {}
  return r;
};

/* v57: the butcher hit too hard (bots, normal: 4.8 per live hit on you, 79% of hits ≥ 4, up to 11 — every other demon 1.7–2.9).
   Its chopping-block +1 no longer stacks with a saw (either side), and its shots on you are capped at 3 (4 once enraged), before armor. */
let BUTCHER57 = 0;
const _dmgCalc57 = dmgCalc;
dmgCalc = function (pid, target) {
  BUTCHER57 = S && pve() && S.boss && S.boss.id === 'butcher' ? (isAI(pid) && target === 'enemy' ? 2 : 1) : 0;
  try { return _dmgCalc57.apply(this, arguments); } finally { BUTCHER57 = 0; }
};
const _calcDamage57 = calcDamage;
calcDamage = function (c) {
  if (BUTCHER57) {
    c = Object.assign({}, c);
    if ((c.mults || []).some(m => m[0] === 'saw' && m[1] > 1)) c.adds = (c.adds || []).filter(a => a[0] !== 'block');
    if (BUTCHER57 === 2) { const cap = S.boss.phase2 ? 4 : 3; c.limit = c.limit ? Math.min(c.limit, cap) : cap; }
  }
  return _calcDamage57(c);
};

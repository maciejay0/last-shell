/* ---------- v58: the lucky coin (relic "coin": the first 2 live shells you fire at yourself each duel do no damage).
   It worked, but it looked as if it didn't: the shoot-yourself preview still showed the damage, a special shell (poison,
   freeze…) still took effect after the coin stopped the damage, and the only sign was a log line that fades.
   Now the coin stops the special effect too (also for a demon that copied it), the preview says 0 with the uses left,
   the status row shows the uses left, and a toast fires when it triggers. ---------- */
const COIN_N = 2;
const _addLog58 = addLog;
addLog = function (k) {
  if (S && (k === 'log_coin' || k === 'log_coin_b')) { S.coinJust = k === 'log_coin' ? 1 : 2; if (k === 'log_coin' && !BOT) try { toast(t('coin_toast', {n: Math.max(0, COIN_N - (S.coinUsed | 0))})); } catch (e) {} }
  return _addLog58.apply(this, arguments);
};
const _ammoHit58 = ammoHit;
ammoHit = function (mod, victim) {
  if (S && S.coinJust && S.coinJust === victim) { S.coinJust = 0; return; }
  return _ammoHit58.apply(this, arguments);
};
const _beginTurn58 = beginTurn;
beginTurn = function () { if (S) S.coinJust = 0; return _beginTurn58.apply(this, arguments); };
const _render58 = render;
render = function () {
  const r = _render58.apply(this, arguments);
  try {
    if (!S || !pve() || S.phase !== 'play' || !R('coin')) return r;
    const left = Math.max(0, COIN_N - (S.coinUsed | 0));
    if (left > 0) {
      const box = $('status'), txt = t('st_coin', {n: left});
      if (![...box.children].some(e => e.textContent === txt)) box.insertAdjacentHTML('afterbegin', `<span class="st g pri">${esc(txt)}</span>`);
      if (canAct() && S.turn === 1) {
        const ss = $('s-self'), old = ss.textContent, i = old.indexOf(' · ');
        ss.textContent = t('pv_coin', {n: left}) + (i >= 0 ? old.slice(i) : '');
      }
    }
  } catch (e) {}
  return r;
};

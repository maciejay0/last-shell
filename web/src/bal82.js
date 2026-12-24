/* ---------- v82: what the by-lot trials showed to be worth nothing (a relic or a gun part nobody would miss) ----------
   bigmag: you know where the extra blank is · lucky: once a load for you, and the turn stays yours (game.js) · flip: you start each duel with an inverter ·
   press: from the second load on, and +1 on the first hit of a load (game67.js) · adren: also heals 1 (game.js) · the demon that remembers your saw armors up on loads 1 and 2 only (game29.js) */
{ const f = startLoad; startLoad = function () {
  const r = f.apply(this, arguments);
  if (S && pve() && !S.over && S.mag) {
    if (S.gunmod === 'bigmag') { const L = S.mag.map((v, i) => i).filter(i => !S.mag[i] && !S.know[1][i]); if (L.length) { const i = pick(L); S.know[1][i] = 2; } }
    if (S.loadNo === 1 && R('flip') && give(1, 'inverter')) trig('rel', 'flip', t('tx_got', {it: ICON.inverter}));
  }
  return r; }; }

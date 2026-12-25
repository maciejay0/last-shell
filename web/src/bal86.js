/* ---------- v86: relics and schools measured one by one (a quarter of a million duels), the weak ones given something real, the strong ones cut ----------
   What is not here: starting items → KIT84 in bal84.js; the single numbers → where each relic lives. */
/* every 1st, 3rd, 5th… load: detective brings a magnifier, oracle a phone · two Control relics: one more item to start a duel with */
const ODD86 = {detective: 'magnifier', oracle: 'phone', snare: 'mirror'};
{ const f = startLoad; startLoad = function () {
  const r = f.apply(this, arguments);
  if (S && pve() && !S.over && S.mag.length && S.done86 !== S.totLoads) {
    S.done86 = S.totLoads;
    if (oddLoad()) for (const id in ODD86) if (R(id) && !banned(ODD86[id]) && give(1, ODD86[id])) trig('rel', id, t('tx_got', {it: ICON[ODD86[id]]}));
    if (S.loadNo === 1 && R('slag')) { deal(1, 1); trig('rel', 'slag', t('tx_plus1')); }
    if (S.loadNo === 1 && set2('ctrl')) { deal(1, 1); trig('set', 'ctrl:2', t('tx_plus1')); }
    if (set2('intel')) { const n = revealRandom(1, 2); if (n) trig('set', 'intel:2', t('tx_see', {n})); }
  }
  return r; }; }
/* mind reader: whatever the demon uses, you learn a shell · gunsmith: a beer shows you the next shell */
{ const f = useItem; useItem = function (name, pid) {
  const r = f.apply(this, arguments);
  if (S && pve() && r && r.st === 'used' && S.mag.length) {
    if (pid === 2 && R('insight')) { const n = revealRandom(1, 2); if (n) trig('rel', 'insight', t('tx_see', {n})); }
    if (pid === 1 && name === 'beer' && R('gunsmith') && !(r.fx && r.fx.fail)) { const i = S.mag.length - 1; if (!S.know[1][i]) { S.know[1][i] = S.mag[i] ? 1 : 2; trig('rel', 'gunsmith', t('tx_cur', {r: t(S.mag[i] ? 'live' : 'blank')})); } }
  }
  return r; }; }
/* card counter: when it is close to even, you know (once a load) */
{ const f = awaitAction; awaitAction = function () {
  if (S && S.turn === 1 && pve() && !S.over && R('calc') && S.mag.length) { const p = liveProb(1); if (p >= 0.4 && p <= 0.6) { const i = S.mag.length - 1; S.know[1][i] = S.mag[i] ? 1 : 2; trig('rel', 'calc', t('tx_cur', {r: t(S.mag[i] ? 'live' : 'blank')})); } }
  return f.apply(this, arguments); }; }
/* bomb suit: also a plate of armor to start with */
{ const f = startDuel; startDuel = function () { const r = f.apply(this, arguments); if (S && pve() && R('bombsuit')) S.armor[1] = Math.min(3, (S.armor[1] || 0) + 1); return r; }; }

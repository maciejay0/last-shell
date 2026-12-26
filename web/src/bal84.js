/* ---------- v84: relics that almost never did anything (counted over 130,000 duels) get something to work with ----------
   KIT84: a relic about one item brings that item to every duel · ember: the first saw hit of a duel gives the saw back · acid: and burns 1 more on the first wound ·
   nerve: two of the three courage marks are there from the start · cat9: any live shell into yourself, not only the deadly one (game68.js) ·
   detective: whatever the magnifier shows (game46.js) · funhouse: every mirror brings one more item (game46.js) · insight: always, and the phone too (game.js) · snare: the theft is enough (game68.js) */
/* a rule that bans an item also keeps away the relics that are only about that item */
const banned = k => !!(S && S.rules && (S.rules.ban || []).includes(k));
const NEEDS84 = {chain: ['smoke'], ashtray: ['smoke'], pharma: ['pills'], spray: ['smoke', 'pills'], alcohol: ['smoke', 'beer'], bartender: ['beer'], gunsmith: ['beer'], scope: ['magnifier'], detective: ['magnifier'], oracle: ['phone'], redial: ['phone'],
  sharp: ['saw'], chainsaw: ['saw'], slaughter: ['saw'], ember: ['saw'], coldshot: ['cuffs'], keys: ['cuffs'], jamsteal: ['jammer'], signal: ['jammer'], flip: ['inverter'], funhouse: ['mirror'], snare: ['mirror']};
{ const f = eligible; eligible = function () { const L = f.apply(this, arguments); return S && S.rules && (S.rules.ban || []).length ? L.filter(id => !NEEDS84[id] || !NEEDS84[id].every(banned)) : L; }; }
const KIT84 = {scope: ['magnifier', 1], ashtray: ['smoke', 1], chainsaw: ['saw', 1], coldshot: ['cuffs', 1], gunsmith: ['beer', 2],
  /* v86 */ keys: ['cuffs', 1], jamsteal: ['jammer', 1], signal: ['jammer', 1], pharma: ['pills', 1], bartender: ['beer', 1], redial: ['phone', 1], funhouse: ['mirror', 1], ember: ['saw', 1]};
{ const f = startLoad; startLoad = function () {
  const r = f.apply(this, arguments);
  if (S && pve() && !S.over && S.loadNo === 1 && !S.kit84) {
    S.kit84 = true;
    for (const id in KIT84) if (R(id) && !banned(KIT84[id][0])) { let n = 0; for (let i = 0; i < KIT84[id][1]; i++) if (bring(KIT84[id][0])) n++; if (n) trig('rel', id, t('tx_got', {it: ICON[KIT84[id][0]].repeat(n)})); }
    if (R('nerve') && !noDuel()) { S.guts[1] = 3; S.mini[1] = true; trig('rel', 'nerve', t('tx_nerve0')); }
  }
  return r; }; }
{ const f = startDuel; startDuel = function () { if (S) { S.kit84 = false; S.ember84 = false; S.alc86 = 0; S.acid84 = false; } return f.apply(this, arguments); }; }
{ const f = hurt; hurt = function (pid) {
  const mine = S && pid === 2 && S.turn === 1 && pve(), saw = mine && S.saw === 1, r = f.apply(this, arguments);
  if (mine && r > 0 && !S.over) {
    if (saw && R('ember') && !S.ember84) { S.ember84 = true; if (give(1, 'saw')) trig('rel', 'ember', t('tx_saw')); }
    if (R('acid') && !S.acid84 && S.hp[2] > 0) { S.acid84 = true; const n = f.call(this, 2, 1); trig('rel', 'acid', t('tx_acid84', {n: n || 0})); }
  }
  return r; }; }
/* HP on top of the stage table, [easy, normal, hard], so that no demon is a free pass or a wall (single duels, about 2,000 each) */
const HP84 = {collector: [1, 1, 1], doctor: [0, 1, 1], glutton: [2, -2, -2], writer: [3, -3, -3], crawler: [1, 0, 1], mimic: [0, -1, 0], priest: [1, 0, -1], weigher: [0, -1, -1], gambler: [0, 0, 1], twins: [-2, -2, -2], dealer: [0, -1, 0]};
{ const f = bossHp; bossHp = function () { const h = f.apply(this, arguments), b = S.boss && HP84[S.boss.id]; return (b ? Math.max(S.boss.id === 'twins' ? 4 : 3, h + b[['easy', 'normal', 'hard'].indexOf(S.diff)]) : h) + ((S.rules && S.rules.bossHp) || 0); }; }
/* the button says so when the charm will take the shell for you */
{ const f = render; render = function () {
  const r = f.apply(this, arguments);
  try {
    if (S && pve() && S.phase === 'play' && S.gunmod === 'lucky' && canAct() && S.turn === 1 && !noDuel() && !dm('crawler') && S.luckyUsed !== S.loadNo && (S.luckyN || 0) < LUCKY_N && !(R('coin') && (S.coinUsed | 0) < COIN_N)) {
      const ss = $('s-self'), old = ss.textContent, i = old.indexOf(' · '); if (/\d/.test(old)) ss.textContent = t('pv_lucky', {n: LUCKY_N - (S.luckyN || 0)}) + (i >= 0 ? old.slice(i) : '');
    }
  } catch (e) {}
  return r; }; }
/* nobody only watches: a demon (or, with two players, either one) that held the turn for two whole loads in a row gives the first move of the next one to the other side.
   (The Dealer with "live first" and a jam could throw the only live shell away and then empty every load into himself, for ever.) */
{ const f = awaitAction; awaitAction = function () { if (S && !S.over) (S.acted84 || (S.acted84 = {}))[S.turn] = 1; return f.apply(this, arguments); }; }
{ const f = startLoad; startLoad = function () {
  if (S && !S.over) {
    const a = S.acted84 || {}, p = S.turn, one = S.loadNo > 0 && !noDuel() && (p === 2 || !pve()) && a[p] && !a[3 - p]; S.acted84 = {}; S.solo84 = one ? (S.solo84 || 0) + 1 : 0;
    if (S.solo84 >= 2) { S.solo84 = 0; S.turn = 3 - p; S.soloSay = p; }
  }
  const r = f.apply(this, arguments);
  if (S && S.soloSay) { const p = S.soloSay; S.soloSay = 0; if (!S.over) { addLog('log_solo', {who: '@' + p}); if (pve()) trig('solo', '', t('tx_solo')); } }
  return r; }; }
{ const f = startDuel; startDuel = function () { if (S) { S.acted84 = {}; S.solo84 = 0; S.soloSay = 0; } return f.apply(this, arguments); }; }
{ const f = trigIcon; trigIcon = function (k) { return k === 'solo' ? '⏭️' : f.apply(this, arguments); }; }
/* the table can shrink after a chip is up (three-line fire buttons on a small phone): older chips go, the last one becomes a single line (the log has the whole text), none lies on the turn line */
{ const f = trigPump; trigPump = function () {
  const r = f.apply(this, arguments), box = $('trigs'); if (!box) return r;
  box.classList.remove('one'); if (!box.children.length) return r;
  while (box.children.length > 1 && box.offsetHeight > trigRoom()) box.firstChild.remove();
  if (box.offsetHeight > trigRoom()) box.classList.add('one');
  return r; }; }

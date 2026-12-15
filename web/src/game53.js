/* ---------- v53: table games in the codex — a "Table" tab lists every game you have met, and each can be played for practice ---------- */
const TG_ALL = Object.values(TG_SIG).concat(TG_COMMON);
if (!seen.tg) seen.tg = [];
/* if developer mode already unlocked everything before a version added new content (this tab came after the unlock), fill the new content in too;
   the backup of your real progress made at the first unlock is kept as it is */
if (devUnlocked()) devUnlockAll();
/* the demon a game belongs to; common games are dealt by a demon you have already met (the Dealer if none) */
const tgOwner = g => Object.keys(TG_SIG).find(b => TG_SIG[b] === g);
const _showCodex53 = showCodex;
showCodex = function () {
  const want = tabSel.codex;
  if (want === 'tg') tabSel.codex = 'items';
  _showCodex53(); tabSel.codex = want;
  const ov = $('ov-codex'), tb = ov.querySelector('.tabs');
  if (tb) tb.insertAdjacentHTML('beforeend', `<button data-tab="tg">${t('cx_tg')}</button>`);
  if (want === 'tg') {
    tb.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === 'tg'));
    let n = 0;
    const body = TG_ALL.map(g => {
      if (!seen.tg.includes(g)) return `<div class="row2 unk"><span class="ri">❔</span><div><b>${t('cx_unknown')}</b></div></div>`;
      n++; const own = tgOwner(g);
      return `<div class="row2 tgrow"><span class="ri">${TG_ICON[g]}</span><div><b>${t('tg_' + g)}</b> <span class="pc">${own ? t('cx_tg_own', {b: t('b_' + own)}) : t('cx_tg_common')}</span><span class="d">${t('tgd_' + g)}</span>
        <button class="chip tgplay" data-g="${g}">▶ ${t('cx_tg_play')}</button></div></div>`;
    }).join('');
    const st = ov.querySelector('.stats'); if (st) st.textContent = t('cx_prog', {n, m: TG_ALL.length});
    const li = ov.querySelector('.list'); if (li) li.innerHTML = body;
    ov.querySelectorAll('.tgplay').forEach(b => b.onclick = () => tgPractice(b.dataset.g));
  }
  bindTabs('ov-codex', 'codex', showCodex);
};

/* a practice game: no stakes, no house edge, no school bonuses; Back returns to the codex */
function tgPractice(game) {
  audioInit();
  const own = tgOwner(game), met = BOSS_IDS.filter(b => seen.boss.includes(b));
  TGP = {boss: own || (met.length ? pick(met) : 'dealer'), stage: 3, tgRps: TGP && TGP.tgRps, tgHand: TGP && TGP.tgHand};
  const L = ((TAUNT[lang] || TAUNT.zh)[TGP.boss] || {}).tbl, line = L ? pick(L) : '';
  const leave = () => { hide('ov-tg'); TGP = null; };
  const frame = () => {
    show('ov-tg', `<button id="tgp-back" class="uback">${t('back')}</button><h2 class="h">${TG_ICON[game]} ${t('tg_' + game)}</h2>
      ${line ? `<p class="tg-who"><b>${esc(t('b_' + TGP.boss))}</b>：「${esc(line)}」</p>` : ''}
      <p class="tg-rule">${t('tgd_' + game)}</p>
      <div class="tg-stake"><span class="w">${t('cx_tg_practice')}</span></div>
      <div class="tg-area" id="tg-area"></div><p class="tg-msg" id="tg-msg"></p><div class="tg-btns" id="tg-btns"></div>`);
    $('tgp-back').onclick = leave;
  };
  const play = () => { frame(); TGAMES[game](done); };
  const done = win => {
    sfx(win ? 'win' : 'hurt');
    const ar = tgEl('area'); ar.innerHTML = `<div class="tg-res ${win ? 'good' : 'bad'}">${t(win ? 'tg_you_win' : 'tg_you_lose')}</div>`; ar.classList.add(win ? 'win' : 'lose');
    const k = 'br_tgp', rec = store.get(k, {}), r = rec[game] = rec[game] || [0, 0]; r[win ? 0 : 1]++; store.set(k, rec);
    tgMsg(t('cx_tg_rec', {w: r[0], l: r[1]}), win ? 'good' : 'bad');
    tgBtns([[t('cx_tg_again'), play, 'go'], [t('back'), leave]]);
  };
  play();
}

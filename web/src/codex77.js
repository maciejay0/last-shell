/* ---------- v77: the mini-game practice moves from the collection page into the codex, next to the table games ---------- */
const _showCodex77 = showCodex;
showCodex = function () {
  const want = tabSel.codex; if (want === 'mg') tabSel.codex = 'items'; _showCodex77(); tabSel.codex = want;
  const ov = $('ov-codex'), tb = ov.querySelector('.tabs'); if (tb) tb.insertAdjacentHTML('beforeend', `<button data-tab="mg">${t('cx_mg')}</button>`);
  if (want === 'mg') {
    tb.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === 'mg'));
    const card = id => { const s = mgSource(id), b = mgBest[id]; return `<button class="mgc ${s.boss ? 'atk' : ''}" data-mg="${id}"><span>${s.icon}</span><b>${t('mg_' + id)}</b><small>${esc(s.icon === '❔' ? '???' : s.boss ? t('b_' + Object.keys(BOSS_QTE).find(k => BOSS_QTE[k].kind === id || BOSS_QTE[k].id === id)) : s.title)}</small><i>${b ? MG_RANK[b] : ''}</i></button>`; };
    const st = ov.querySelector('.stats'); if (st) st.textContent = t('mg_arcade_s', {n: Object.keys(mgBest).filter(k => MG_IDS.includes(k)).length, m: MG_IDS.length});
    const li = ov.querySelector('.list'); if (li) li.innerHTML = `<p class="mgd">${t('cx_mg_d')}</p><div class="msec">${t('qte_ev_lbl')}</div><div class="mgg">${MG_IDS.filter(i => !mgSource(i).boss).map(card).join('')}</div><div class="msec">${t('qte_atk_lbl')}</div><div class="mgg">${MG_IDS.filter(i => mgSource(i).boss).map(card).join('')}</div>`;
    ov.querySelectorAll('[data-mg]').forEach(b => b.onclick = () => { MGSCR = ov.scrollTop; hide('ov-codex'); playArcade(b.dataset.mg); });
  }
  bindTabs('ov-codex', 'codex', showCodex);
};
let MGSCR = 0;
showArcade = function () { showCollect(); tabSel.codex = 'mg'; showCodex(); $('ov-codex').scrollTop = MGSCR; };
{ const s = document.createElement('style'); s.textContent = '#ov-codex .list .mgd{margin:0 0 4px;font-size:13px;color:var(--dim);line-height:1.5}#ov-codex .list .mgg{width:100%}#ov-codex .tabs{flex-wrap:wrap;justify-content:center}'; document.head.appendChild(s); }

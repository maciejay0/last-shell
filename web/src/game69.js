/* ---------- v69: try a single demon from the codex ----------
   While a trial runs nothing of it is written to the save, the record, the achievements or the codex:
   store.set / del skip the progress keys, unlock() does nothing, and stats / seen are put back afterwards. */
let TRIAL = null; /* {boss, stage, diff, talent, kit, rel, on, snap} */
const TR_KEYS = [SAVE_KEY, 'br_hist_v29', 'br_stats_v23', 'br_seen_v23', 'br_ach_v18', 'br_new_priest', 'br_new_crawler', 'br_new_twins', 'br_new_glutton', 'br_new_weigher', 'br_new_writer', 'br_tal'];
const trialOn = () => !!(TRIAL && TRIAL.on);
{ const st = store.set, dl = store.del;
  store.set = function (k) { if (trialOn() && TR_KEYS.includes(k)) return; return st.apply(store, arguments); };
  store.del = function (k) { if (trialOn() && TR_KEYS.includes(k)) return; return dl.apply(store, arguments); }; }
const _unlock69 = unlock;
unlock = function () { if (trialOn()) return; return _unlock69.apply(this, arguments); };
const trialStages = b => b === 'pale' ? [6] : BOSS_POOL.includes(b) ? [1, 2, 3, 4] : [5];
const trialOpen = b => b !== 'pale' || seen.boss.includes('pale'); /* the hidden one stays a secret until it has been met */
const trialKey = T => 'br_trial:' + [T.boss, T.stage, T.diff].join('|');
/* a kit like the one a run would have by then: one relic per demon beaten, the talent's school first; none that brings a curse */
function trialKit(n) {
  const out = [];
  for (let i = 0; i < n; i++) { const o = rollRelics(3).filter(id => !['bloodbond', 'crown'].includes(id)), tg = mainTag(), id = o.find(x => relTags(x).includes(tg)) || o[0]; if (!id) continue; S.rel[id] = (S.rel[id] || 0) + 1; out.push(id); }
  S.rel = {}; return out;
}
function trialStart(T, keep) {
  if (!keep) T.rel = null;
  if (!T.snap) T.snap = JSON.stringify([stats, seen]);
  T.on = true; TRIAL = T; runCfg = {kind: 'trial', diff: T.diff, sys: sysCfg()}; hide('ov-mode'); hide('ov-end');
  newRun('pve', T.talent, null, 'none');
}
function trialEnd() {
  if (!TRIAL) return; const T = TRIAL;
  if (T.snap) { const [a, b] = JSON.parse(T.snap); stats = a; seen = b; T.snap = null; }
  T.on = false; TRIAL = null; runCfg = {kind: 'camp'};
}
const _startDuel69 = startDuel;
startDuel = function () {
  if (trialOn() && S && S.kind === 'trial') {
    const T = TRIAL; S.stage = T.stage; while (S.order.length < T.stage) S.order.push('dealer'); S.order[T.stage - 1] = T.boss; S.twisted = false;
    if (!T.rel) T.rel = T.kit ? trialKit(Math.min(4, T.stage - 1)) : [];
    S.rel = {}; for (const id of T.rel) { S.rel[id] = (S.rel[id] || 0) + 1; if (id === 'maxhp') { S.maxHp[1]++; S.hp[1]++; } }
  }
  return _startDuel69.apply(this, arguments);
};
const _endDuel69 = endDuel;
endDuel = function () {
  if (!trialOn() || !S || S.kind !== 'trial') return _endDuel69.apply(this, arguments);
  if (S.over) return;
  S.over = true; S.busy = false; gen++; abortCine(); clearTimeout(idleTm);
  const T = TRIAL, win = S.hp[1] > 0, k = trialKey(T), r = store.get(k, [0, 0]); r[win ? 0 : 1]++; store.set(k, r);
  sfx(win ? 'win' : 'enrage'); render(); window.__trial = {win, loads: S.loadNo, hp: S.hp[1], boss: T.boss, stage: T.stage, diff: T.diff};
  const who = t('b_' + T.boss), ln = win ? S.dieLine || bossLine('die') : S.winLine || bossLine('win');
  showEnd(t(win ? 'tr_win' : 'tr_lose'), `${esc(t('tr_res', {b: who, s: stageLabel(), d: t('diff_' + T.diff)}))}<br>${t('tr_nums', {l: S.loadNo, h: Math.max(0, S.hp[1]), mh: S.maxHp[1], e: Math.max(0, S.hp[2]), me: S.maxHp[2]})}<br>${t('tr_rec', {w: r[0], x: r[1]})}${ln ? `<span class="bline">${esc(who)}：「${esc(ln)}」</span>` : ''}`, win ? 'var(--gold)' : '#ff5a5a', 'pve', win ? 'vict' : 'death');
  const a = $('e-again'), m = $('e-menu'); a.textContent = t('tr_again'); a.onclick = () => trialStart(T, true);
  const s = m.cloneNode(false); s.id = 'e-set'; s.textContent = t('tr_set'); m.before(s); m.textContent = t('tr_back');
  const leave = f => { hide('ov-end'); trialEnd(); S = null; hideAll(); resetScene(); render(); renderMenu(); showCollect(); tabSel.codex = 'boss'; showCodex(); if (f) f(); };
  s.onclick = () => leave(() => showTrial(T.boss)); m.onclick = () => leave();
};
/* leaving in the middle: nothing to resume, so no "Continue" for it */
const _exitGame69 = exitGame;
exitGame = function () {
  if (!trialOn()) return _exitGame69.apply(this, arguments);
  const r = _exitGame69.apply(this, arguments); trialEnd(); S = null; render(); renderMenu(); return r;
};
/* the setup page */
function showTrial(b, cfg) {
  const st = trialStages(b), last = store.get('br_trial_cfg', {}), c = cfg || {diff: last.diff || menuDiff, stage: last.stage || 3, talent: last.talent || 'eye', kit: last.kit === undefined ? 1 : last.kit};
  if (!st.includes(c.stage)) c.sv = c.sv || c.stage, c.stage = st[0];
  if (!TALENTS.some(x => x.id === c.talent)) c.talent = 'eye';
  const n = Math.min(4, c.stage - 1), seg = (k, list) => `<div class="seg trs" role="group">${list.map(([v, l]) => `<button data-k="${k}" data-v="${v}" class="${String(c[k]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const rec = store.get(trialKey({boss: b, stage: c.stage, diff: c.diff}), null);
  show('ov-mode', `<div class="trh"><canvas class="cxp" width="96" height="96"></canvas><div><h2 class="h" style="color:var(--gold)">${t('b_' + b)}</h2><small>${t('ep_' + b)}</small></div></div>
    <p class="trp">${t('p_' + b)}</p>
    <div class="msec">${t('setup_diff')}</div>${seg('diff', ['easy', 'normal', 'hard'].map(d => [d, t('diff_' + d)]))}
    <div class="msec">${t('tr_stage')}</div>${st.length > 1 ? seg('stage', st.map(s => [s, s])) : `<div class="hint">${b === 'pale' ? t('tr_hidden') : t('tr_fixed', {n: st[0]})}</div>`}
    <div class="msec">${t('fe_s_talent')}</div>${seg('talent', TALENTS.map(x => [x.id, `<i>${x.icon}</i>${t('t_' + x.id)}`]))}
    <div class="msec">${t('tr_kit')}</div>${seg('kit', [[1, t('tr_kit1')], [0, t('tr_kit0')]])}
    <div class="hint">${c.kit ? (n ? t('tr_kitd1', {n}) : t('tr_kitd2')) : t('tr_kitd0')}</div>
    <button class="mbtn red big fego r" id="tr-go">${t('tr_go')}</button>
    <p class="stats">${rec ? t('tr_rec', {w: rec[0], x: rec[1]}) + '<br>' : ''}${t('tr_lead')}</p>
    <button class="chip" id="su-back">${t('back')}</button>`);
  const ov = $('ov-mode'); try { renderPortrait(ov.querySelector('canvas'), b); } catch (e) {}
  ov.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { const k = x.dataset.k, y = ov.scrollTop; c[k] = k === 'stage' || k === 'kit' ? +x.dataset.v : x.dataset.v; sfx('tick'); showTrial(b, c); ov.scrollTop = y; });
  $('tr-go').onclick = () => { store.set('br_trial_cfg', {diff: c.diff, stage: st.length > 1 ? c.stage : c.sv || 3, talent: c.talent, kit: c.kit}); hide('ov-codex'); audioInit(); trialStart({boss: b, stage: c.stage, diff: c.diff, talent: c.talent, kit: c.kit}); };
  ov.querySelector('#su-back').onclick = () => { hide('ov-mode'); showCodex(); };
}
/* a button on every demon in the codex, also the ones the campaign has not shown yet */
const _showCodex69 = showCodex;
showCodex = function () {
  const r = _showCodex69.apply(this, arguments);
  if (tabSel.codex === 'boss') $('ov-codex').querySelectorAll('.list>.row2').forEach((el, i) => {
    const b = BOSS_IDS[i]; if (!b || !trialOpen(b)) return;
    if (!seen.boss.includes(b)) el.classList.add('trnew'), el.innerHTML = `<span class="ri">❔</span><div><b>${t('b_' + b)}</b> <span class="pc">${t('tr_unmet')}</span></div>`;
    const x = document.createElement('button'); x.className = 'chip tgplay trplay'; x.dataset.b = b; x.textContent = '⚔ ' + t('tr_btn'); x.setAttribute('aria-label', t('tr_btn') + ' ' + t('b_' + b)); x.onclick = () => showTrial(b); el.lastElementChild.appendChild(x);
  });
  /* the newest ones first while the campaign has not shown them */
  if (tabSel.codex === 'boss') for (const b of ['priest', 'crawler', 'twins', 'glutton', 'weigher', 'writer']) { const x = $('ov-codex').querySelector(`.trplay[data-b="${b}"]`), el = x && x.closest('.row2'); if (el && !seen.boss.includes(b)) { el.classList.add('fresh'); el.parentNode.prepend(el); } }
  bindTabs('ov-codex', 'codex', showCodex); return r;
};
{ const s = document.createElement('style'); s.textContent = `
.trh{display:flex;gap:12px;align-items:center;justify-content:center}.trh canvas{width:64px;height:64px;border-radius:12px;border:1px solid #ffffff26}.ov .trh h2{margin:0;font-size:24px;min-width:0}.ov .trh h2::before,.ov .trh h2::after{display:none!important}.trh>div{min-width:0}.trh small{opacity:.75}
.trp{font-size:13px;line-height:1.55;max-width:440px;opacity:.85}
.seg.trs{flex-wrap:wrap}.ov .seg.trs button{min-width:0;min-height:46px;justify-content:center;gap:1px;padding-left:6px;padding-right:6px}.seg.trs i{font-style:normal;margin-right:3px}
.seg.trs button[data-k=talent]{flex:1 1 30%;letter-spacing:0;font-size:13px}
#ov-codex .row2.trnew{opacity:1}#ov-codex .row2.fresh{border-color:#e9c46a88}
.trplay{display:block;margin-top:6px}`; document.head.appendChild(s); }

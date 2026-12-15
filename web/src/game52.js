/* ---------- v52: one back button for every screen, in one place; developer mode ---------- */

/* ---- back buttons ----
   Every screen you can leave gets exactly one back button, pinned to the top-left corner (it stays there while the page scrolls),
   always labelled "Back", and always going one level up: the page you came from. Esc / Backspace / gamepad B / Android back press it. */
const BACK_SEL = '[data-close],#su-back,#hub-back,#d-back,#c-back,#t-back,#st-back,#fl-back,#gm-back';
const NO_BACK = ['ov-menu', 'ov-end', 'ov-reward', 'ov-route', 'ov-enc', 'ov-tg', 'ov-hand'];
function uniBack(id) {
  const ov = $(id); if (!ov || NO_BACK.includes(id)) return;
  const bs = [...ov.querySelectorAll(BACK_SEL)]; if (!bs.length) return;
  /* a sub-page back (a replay inside the stats page) wins over the page's own close */
  const b = bs.find(x => x.id === 'st-back') || bs[0];
  bs.forEach(x => { if (x !== b) x.remove(); });
  b.classList.remove('chip', 'mbtn', 'feback', 'big'); b.classList.add('uback'); b.removeAttribute('style');
  b.textContent = t('back'); b.setAttribute('aria-label', t('back'));
  if (ov.firstElementChild !== b) ov.insertBefore(b, ov.firstChild);
}
const _show52 = show;
show = function (id, html) { _show52(id, html); if (html !== undefined) uniBack(id); };
(function () {
  const st = document.createElement('style');
  st.textContent = `
.ov>.uback,.ov .uback.feback{position:sticky!important;top:-10px;z-index:20;align-self:flex-start;order:-1;flex:none;margin:-8px 0 0 -6px!important;
  width:auto!important;min-height:40px!important;padding:6px 16px 6px 10px!important;border-radius:20px!important;
  background:rgba(22,20,18,.9)!important;border:1px solid #5a534a!important;color:#efe3c6!important;font-size:14px!important;font-weight:600;letter-spacing:.04em;
  box-shadow:0 4px 14px #0008;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.ov>.uback::before,.ov .uback.feback::before{content:'‹';font-size:20px;line-height:1;margin-right:6px;vertical-align:-2px}
.ov>.uback:hover,.ov>.uback:focus-visible,.ov>.uback.gpfocus{border-color:var(--gold)!important;color:var(--gold)!important;outline:none}
.ov>.uback+*{margin-top:auto}
.verline{margin-top:14px;color:#6f685d;font-size:12px;letter-spacing:.12em;user-select:none;-webkit-user-select:none;cursor:default;padding:8px}
.devbox{border:1px dashed #6a8f6a;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;background:#0f1a10}
.devbox .mbtn{width:100%;min-height:46px;font-size:15px}
`;
  document.head.appendChild(st);
})();

/* ---- where "back" goes in the run-setup flow: difficulty → talent → fate → gun mod ---- */
let lastSetup = null, flowPrev = null;
const _showSetup52 = showSetup;
showSetup = function (kind, go, chal) { lastSetup = [kind, go, chal]; flowPrev = 'setup'; return _showSetup52.apply(this, arguments); };
const _showDaily52 = showDaily;
showDaily = function () { flowPrev = 'daily'; return _showDaily52.apply(this, arguments); };
const _showTalents52 = showTalents;
showTalents = function () {
  const r = _showTalents52.apply(this, arguments); flowPrev = 'talent';
  const b = $('t-back');
  if (b) b.onclick = () => { hide('ov-talent'); const k = runCfg && runCfg.kind; if (lastSetup && (k === 'camp' || k === 'chal')) showSetup(...lastSetup); else renderMenu(); };
  return r;
};
const _showFates52 = showFates;
showFates = function (talent, cb) {
  const r = _showFates52.apply(this, arguments);
  if (!cb) {
    flowPrev = 'fate';
    const ov = $('ov-fate'); if (!$('fl-back')) ov.insertAdjacentHTML('afterbegin', `<button id="fl-back">${t('back')}</button>`);
    uniBack('ov-fate'); $('fl-back').onclick = () => { hide('ov-fate'); showTalents(); };
  }
  return r;
};
const _showGunMods52 = showGunMods;
showGunMods = function (cb) {
  const from = flowPrev, tal = typeof pendingTalent !== 'undefined' ? pendingTalent : null;
  const r = _showGunMods52.apply(this, arguments);
  if (from === 'fate' || from === 'talent' || from === 'daily') {
    const ov = $('ov-gun'); if (!$('gm-back')) ov.insertAdjacentHTML('afterbegin', `<button id="gm-back">${t('back')}</button>`);
    uniBack('ov-gun');
    $('gm-back').onclick = () => { hide('ov-gun'); if (from === 'fate') showFates(tal); else if (from === 'talent') showTalents(); else showDaily(); };
  }
  return r;
};
const _renderMenu52 = renderMenu;
renderMenu = function () { flowPrev = null; return _renderMenu52.apply(this, arguments); };

/* ---- developer mode: tap the version line in Settings seven times ----
   "Unlock everything" fills the codex, achievements, cosmetics and item skins; your real progress is kept and can be put back. */
const DEV_TAPS = 7;
let devTaps = 0, devTapAt = 0;
const devOn = () => !!store.get('br_dev', false);
const devUnlocked = () => !!store.get('br_dev_backup', null);
function devUnlockAll() {
  if (!devUnlocked()) store.set('br_dev_backup', {seen: JSON.parse(JSON.stringify(seen)), ach: ach.slice(), use: Object.assign({}, stats.use || {})});
  seen.items = ITEMS.slice(); seen.rel = Object.keys(REL); seen.boss = BOSS_IDS.slice(); seen.ev = EVENTS.map(e => e[0]); seen.fate = Object.keys(FATES); seen.tg = TG_ALL.slice();
  store.set('br_seen_v23', seen);
  ach = Array.from({length: ACH_N}, (_, i) => i + 1); store.set('br_ach_v18', ach);
  stats.use = stats.use || {}; ITEMS.forEach(k => { stats.use[k] = Math.max(stats.use[k] || 0, ITEM_SKIN_NEED); }); saveStats();
}
function devRestore() {
  const b = store.get('br_dev_backup', null); if (!b) return;
  Object.keys(seen).forEach(k => { seen[k] = b.seen[k] || []; }); store.set('br_seen_v23', seen);
  ach = b.ach || []; store.set('br_ach_v18', ach);
  stats.use = b.use || {}; saveStats();
  store.set('br_dev_backup', null);
}
const _showSettings52 = showSettings;
showSettings = function () {
  const r = _showSettings52.apply(this, arguments);
  const box = $('ov-hub').querySelector('.setl') || $('ov-hub');
  const dev = devOn() ? `<div class="msec">🛠 ${t('dev_title')}</div><div class="devbox">
      <div class="hint" style="margin:0">${t(devUnlocked() ? 'dev_unlocked_d' : 'dev_unlock_d')}</div>
      <button class="mbtn ${devUnlocked() ? '' : 'go'}" id="dev-unlock">${t(devUnlocked() ? 'dev_restore' : 'dev_unlock')}</button>
      <button class="mbtn" id="dev-off">${t('dev_off')}</button></div>` : '';
  box.insertAdjacentHTML('beforeend', `${dev}<div class="verline" id="verline">最后一发 · LAST SHELL · ${VERSION}</div>`);
  $('verline').onclick = () => {
    if (devOn()) return toast(t('dev_already'));
    const now = performance.now(); if (now - devTapAt > 1500) devTaps = 0; devTapAt = now; devTaps++;
    if (devTaps >= DEV_TAPS) { devTaps = 0; store.set('br_dev', true); sfx('relic'); toast(t('dev_on_toast')); showSettings(); }
    else if (devTaps >= 3) toast(t('dev_more', {n: DEV_TAPS - devTaps}));
  };
  const u = $('dev-unlock'); if (u) u.onclick = () => { if (devUnlocked()) { devRestore(); toast(t('dev_restored')); } else { devUnlockAll(); toast(t('dev_done')); } sfx('relic'); showSettings(); };
  const o = $('dev-off'); if (o) o.onclick = () => { store.set('br_dev', false); toast(t('dev_off_toast')); showSettings(); };
  return r;
};

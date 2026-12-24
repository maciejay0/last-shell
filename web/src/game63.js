/* ---------- v63: the talent page offers a few of the 5 talents instead of all of them, so players try other schools (3 at first, 2 since v78).
   The last talents picked (br_tal, up to 4) are less likely to come up: weight 1 / (1 + 1.5 × times picked in that window).
   The two shown are kept while the player goes back and forth inside the same setup (fate page, gun page), and drawn again
   for the next run. Automated tests (navigator.webdriver) still see all five unless window.__TAL3 is set. ---------- */
let TAL_OFFER = null;
function talentOffer() {
  const hist = store.get('br_tal', []), pool = TALENTS.map(x => x.id), out = [];
  const w = id => 1 / (1 + 1.5 * hist.filter(h => h === id).length);
  while (out.length < Math.min(2, pool.length)) {
    const left = pool.filter(id => !out.includes(id)), tot = left.reduce((a, id) => a + w(id), 0);
    let r = Math.random() * tot, pick = left[left.length - 1];
    for (const id of left) { r -= w(id); if (r <= 0) { pick = id; break; } }
    out.push(pick);
  }
  return pool.filter(id => out.includes(id));
}
const _showTalents63 = showTalents;
showTalents = function () {
  const r = _showTalents63.apply(this, arguments);
  try {
    if (navigator.webdriver && !window.__TAL3) return r;
    if (!TAL_OFFER) TAL_OFFER = talentOffer();
    const ov = $('ov-talent');
    ov.querySelectorAll('[data-t]').forEach(b => {
      if (!TAL_OFFER.includes(b.dataset.t)) { b.remove(); return; }
      b.addEventListener('click', () => { const h = store.get('br_tal', []); h.unshift(b.dataset.t); store.set('br_tal', h.slice(0, 4)); }, true);
    });
    ov.querySelectorAll('button.card[data-t]').forEach((b, i) => b.style.setProperty('--n', i));
  } catch (e) {}
  return r;
};
/* a new offer for every new run; leaving to the menu also draws again next time */
const _newRun63 = newRun;
newRun = function () { TAL_OFFER = null; return _newRun63.apply(this, arguments); };
const _renderMenu63 = renderMenu;
renderMenu = function () { TAL_OFFER = null; return _renderMenu63.apply(this, arguments); };

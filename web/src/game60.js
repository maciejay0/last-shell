/* ---------- v60: Blind Fire (fate 'blind') reworked. Before, it only hid the ammo line in the corner while the load
   animation and the log still showed every shell, and its reward was one extra seen shell — a cost that was not real
   and a small bonus. Now:
   - the load shows only how many shells went in (every shell a "?", the log says the total), and the corner line stays hidden;
   - (v64.1: the free look at 1 shell per load is gone, see game64)
   - a live shell you had not seen that hits the demon does +1 (shown in the preview and formula as 盲射);
   - a blank you had not seen, fired at yourself, gives you 1 item.
   Seeing a shell (magnifier, phone…) gives up its blind bonus. The demon still knows the counts. ---------- */
const blindOn = () => S && pve() && S.fate === 'blind';
(() => {
  const s = document.createElement('style');
  s.textContent = `.lsh.unk{background:#2b2622;border-color:#6d6258;color:#cfc3b6;font-weight:900}`;
  document.head.appendChild(s);
})();
const _loadCine60 = loadCine;
loadCine = function (live, blank, done) {
  const r = _loadCine60.apply(this, arguments);
  try {
    if (blindOn()) {
      const L = $('layer'), sub = L.querySelector('.lsub');
      if (sub) { const n = live + blank, ems = [...sub.querySelectorAll('em')].map(e => e.outerHTML).join(''); sub.innerHTML = `<b>${n}</b> · ${esc(t('load_blind'))}${ems}`; }
      L.querySelectorAll('.lsh').forEach(e => { e.className = 'lsh unk'; e.textContent = '?'; });
    }
  } catch (e) {}
  return r;
};
let BLIND60 = false, BLIND_SEEN60 = null;
const _addLog60 = addLog;
addLog = function (k, p) {
  if (blindOn()) {
    if (k === 'log_loaded') return _addLog60.call(this, 'log_loaded_blind', {n: (p.l | 0) + (p.b | 0)});
    if ((k === 'log_blank_self' || k === 'log_blank_blood') && p && p.who === '@1' && BLIND_SEEN60 === false && oncePerLoad('blind')) {
      BLIND_SEEN60 = null; const r = _addLog60.apply(this, arguments); give(1, rollItem(1)); _addLog60.call(this, 'log_blind_blank'); return r;
    }
  }
  return _addLog60.apply(this, arguments);
};
/* remember, for the shell being fired, whether you had seen it */
const _popShell60 = popShell;
popShell = function () {
  BLIND_SEEN60 = S && S.turn === 1 ? (S.know[1] || [])[S.know[1].length - 1] > 0 : null;
  return _popShell60.apply(this, arguments);
};
const _dmgCalc60 = dmgCalc;
dmgCalc = function (pid, target) {
  BLIND60 = blindOn() && pid === 1 && target === 'enemy' && S.mag.length > 0 && !((S.know[1] || [])[S.mag.length - 1] > 0);
  try { return _dmgCalc60.apply(this, arguments); } finally { BLIND60 = false; }
};
const _calcDamage60 = calcDamage;
calcDamage = function (c) {
  if (BLIND60) { c = Object.assign({}, c); c.adds = (c.adds || []).concat([['blind', 1]]); }
  return _calcDamage60(c);
};

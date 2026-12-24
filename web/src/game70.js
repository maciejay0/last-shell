/* ---------- v70: "find the vial" is a real shell game now ----------
   it starts slower than it ends, sometimes all three cups go round at once, and from stage 2 on there are feints: two cups rush at each other and turn back */
TG_BOTP.cups = 0.5;
TGAMES.cups = function (done) {
  const area = tgEl('area'), X = [8, 113, 218], lv = Math.max(1, Math.min(6, tgS())), start = rnd(3);
  area.innerHTML = `<div class="tg-cups">${[0, 1, 2].map(i => `<div class="tg-cup up" id="tgc${i}" style="left:${X[i]}px"><span class="v">${i === start ? '🧪' : ''}</span><div class="c"></div></div>`).join('')}</div>`;
  const pos = [0, 1, 2]; /* pos[cup] = slot */
  const n = 6 + 2 * lv, slow = tgIntel() ? 1.4 : 1, g0 = (400 - 22 * lv) * slow, g1 = Math.max(165, 285 - 22 * lv) * slow, el = i => $('tgc' + i);
  /* the plan: s = swap two, r = all three move on, f = feint; never the same trick kind three times running, at least one round trip */
  const plan = []; for (let k = 0; k < n; k++) { const x = Math.random(), z = lv >= 2 && x < 0.16 ? 'f' : x < 0.34 ? 'r' : 's'; plan.push(k > 1 && plan[k - 1] === z && plan[k - 2] === z && z !== 's' ? 's' : z); }
  if (!plan.includes('r')) plan[Math.floor(n / 2)] = 'r'; if (lv >= 2 && !plan.includes('f')) plan[n - 2] = 'f';
  window.__cups = {plan, start, pos, g0, g1};
  tgMsg(t('tg_cups_watch')); tgBtns([]);
  const hop = (e, y, k, dur) => { if (!RM && e.animate) e.animate([{transform: 'none'}, {transform: `translateY(${y}px) scale(${k})`}, {transform: 'none'}], {duration: D(dur)}); };
  later(() => {
    for (const i of [0, 1, 2]) el(i).classList.remove('up');
    let k = 0;
    const step = () => {
      if (k >= n) return later(pickNow, 60); const z = plan[k], gap = g0 + (g1 - g0) * (k / (n - 1)), dur = gap * 0.86; k++;
      for (const i of [0, 1, 2]) el(i).style.transition = `left ${dur / 1000}s ease-in-out`;
      if (z === 'r') { const d = Math.random() < 0.5 ? 1 : 2; for (const i of [0, 1, 2]) { const from = pos[i]; pos[i] = (from + d) % 3; el(i).style.left = X[pos[i]] + 'px'; hop(el(i), Math.abs(pos[i] - from) > 1 ? -20 : 6, Math.abs(pos[i] - from) > 1 ? 1.07 : 0.96, dur); } sfx('tick'); return later(step, gap * 1.12); }
      const a = rnd(3); let b = rnd(2); if (b >= a) b++; const ca = pos.indexOf(a), cb = pos.indexOf(b);
      if (z === 'f') { /* to the middle and back where they came from */
        const mid = (X[a] + X[b]) / 2, s = Math.sign(X[b] - X[a]) * 26; for (const [c, q] of [[ca, -s], [cb, s]]) { el(c).style.transition = `left ${dur / 2000}s ease-in`; el(c).style.left = mid + q + 'px'; } sfx('tick');
        later(() => { for (const [c, h] of [[ca, a], [cb, b]]) { el(c).style.transition = `left ${dur / 2000}s ease-out`; el(c).style.left = X[h] + 'px'; } }, gap * 0.5); return later(step, gap * 1.08);
      }
      pos[ca] = b; pos[cb] = a; el(ca).style.left = X[b] + 'px'; el(cb).style.left = X[a] + 'px'; sfx('tick'); hop(el(ca), -16, 1.05, dur); hop(el(cb), 8, 0.95, dur); later(step, gap);
    };
    later(step, 500);
  }, 1200);
  const pickNow = () => {
    tgMsg(t('tg_cups_pick')); tgBtns([0, 1, 2].map(k => [t('tg_slot' + k), () => el(pos.indexOf(k)).onclick()]));
    for (const i of [0, 1, 2]) el(i).onclick = () => {
      tgEl('btns').querySelectorAll('button').forEach(z => z.disabled = true);
      for (const j of [0, 1, 2]) { el(j).onclick = null; el(j).classList.add('up'); }
      sfx('clink'); const win = i === start; tgMsg(win ? t('tg_cups_yes') : t('tg_cups_no')); later(() => done(win), 1000);
    };
  };
};

/* ---------- v81: a note pinned beside the demons that do not play the usual game ----------
   Three short lines say how this one works, a fourth says what is going on right now.
   Open during the first two meetings, or until the player folds it; afterwards a small tab that opens it again. ---------- */
const NOTE_PAN = {priest: 0.3, crawler: 0.3, twins: 0.36, glutton: 0.34, weigher: 0.36, writer: 0.33};
const NOTE_IDS = ['priest', 'crawler', 'twins', 'glutton', 'weigher', 'writer'], NOTE = {open: null, id: '', html: ''};
const noteSeen = id => store.get('br_note', {})[id] || 0;
function noteMark(id, v) { const o = store.get('br_note', {}); o[id] = v; store.set('br_note', o); }
/* the live line: [text, tone] */
const NOTE_NOW = {
  priest() { const q = S.psm; if (!q) return null; if (q.ans) return [t(q.ans.ok ? 'nn_ps_ok' : 'nn_ps_no'), q.ans.ok ? 'g' : 'b']; const l = Math.max(psDoor(q) - (q.o.length - S.mag.length), q.had ? 0 : 1); return q.shut || l <= 0 ? [t('nn_ps_shut'), 'b'] : [t('nn_ps', {n: l}), '']; },
  crawler() { const c = S.cr; if (!c || c.skin) return c ? [t('nn_cr2'), 'b'] : null; const n = crSteps(), e = c.d - n; return [t(e <= 0 ? 'nn_cr_bite' : e === 1 ? 'nn_cr_claw' : 'nn_cr', {w: crName(c.lane), d: c.d, n}), e <= 1 ? 'b' : '']; },
  twins() { const c = S.tw; if (!c) return null; if (!twAlive(0) || !twAlive(1)) return [t('nn_tw1', {n: c.cd}), 'b']; const k = twMask(twNext()); return [t('nn_tw_' + k), k === 'laugh' ? 'b' : '']; },
  glutton() { const c = S.gl; if (!c) return null; const w = c.want.filter(x => !glFed(c.sto, x)); return c.calm ? [t('nn_gl_calm'), 'g'] : !w.length ? [t('nn_gl_ok'), 'g'] : [t('nn_gl', {w: w.map(x => GL_ICON[x] + t('gl_t_' + x)).join(' '), n: glBite()}), 'b']; },
  weigher() { const c = S.wg; if (!c) return null; const d = wgMe() - wgHim(); return !d ? [t('nn_wg0'), ''] : [t(d > 0 ? 'nn_wg_me' : 'nn_wg_him', {d: Math.abs(d), n: WG_LIM - Math.abs(d)}), d > 0 ? 'b' : 'g']; },
  writer() { const c = S.sc; if (!c || !c.acts.length) return null; if (c.at >= 0) return [t('nn_wr_play'), '']; const L = c.acts.map((a, j) => [a, j]).filter(([a, j]) => !a.m && !a.cut && wrKnow(j) === 1); const bad = L.find(([a]) => a.k === 'hy' || a.k === 'yy'), ok = L.find(([a]) => a.k === 'yh' || a.k === 'hh'); return bad ? [t('nn_wr_bad', {n: bad[1] + 1}), 'b'] : ok ? [t('nn_wr_ok', {n: ok[1] + 1}), 'g'] : [t('nn_wr_q'), '']; }
};
(() => {
  const s = document.createElement('style');
  s.textContent = `#bnote{display:none;position:absolute;right:8px;top:46px;z-index:5;width:min(41%,158px)}#bnote.on{display:block}
#bnote .pp{background:linear-gradient(180deg,#f2e8cf,#e4d5b2);color:#2a1d12;border-radius:3px;padding:8px 9px 8px;box-shadow:0 5px 14px #000a;transform:rotate(1.2deg);transform-origin:100% 0;text-align:left;position:relative}
#bnote .pp::before{content:'';position:absolute;left:50%;top:-5px;width:11px;height:11px;margin-left:-5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a7a,#a01c1c);box-shadow:0 2px 3px #0008}
#bnote h4{margin:0 20px 5px 0;font-size:12.5px;line-height:1.2;font-weight:800;color:#8c1f18}
#bnote ol{margin:0;padding:0;list-style:none;display:grid;gap:4px}#bnote li{display:grid;grid-template-columns:15px 1fr;gap:4px;font-size:11.5px;line-height:1.32}#bnote li>i{font:700 10.5px/15px Oswald,sans-serif;height:15px;border-radius:50%;background:#8c1f18;color:#fff;text-align:center;font-style:normal}
#bnote .nw{margin-top:6px;padding-top:5px;border-top:1.5px dashed #a98d63;font-size:11.5px;line-height:1.32;font-weight:700}#bnote .nw.b{color:#a8160f}#bnote .nw.g{color:#1d6a35}
#bnote .cl{position:absolute;right:0;top:0;width:28px;height:28px;font-size:14px;line-height:28px;color:#6b4c33;background:none;border:0;padding:0;text-align:center}#bnote .cl::after{content:'';position:absolute;inset:-8px -8px -4px -4px}
#bnote .tab{display:none}#bnote.min{width:auto}#bnote.min .pp{display:none}#bnote.min .tab{display:flex;align-items:center;gap:5px;min-height:30px;padding:4px 11px;border-radius:999px;background:#efe3c6;color:#8c1f18;font-size:12px;font-weight:800;border:0;box-shadow:0 3px 9px #0009;position:relative}#bnote.min .tab::after{content:'';position:absolute;inset:-8px}
#bnote.in .pp{animation:bnin .45s cubic-bezier(.2,1.4,.4,1)}@keyframes bnin{from{opacity:0;transform:translateX(40px) rotate(9deg)}}
#bnote.off{opacity:.4}#app.atkcam #bnote,#table.cine>#bnote{opacity:0;pointer-events:none}
body.bnopen #crp .ft,body.bnopen #wgp .ft,body.bnopen #wrp .ft:not(.pk){display:none}
@media (orientation:landscape) and (max-height:500px){#bnote{top:40px;width:min(40%,190px)}#bnote li,#bnote .nw{font-size:11px;line-height:1.25}#bnote ol{gap:2px}#bnote .pp{padding:6px 8px}}
@media (min-width:900px) and (min-height:600px){#bnote{width:210px}#bnote li,#bnote .nw{font-size:13px}#bnote h4{font-size:14px}}
html[lang=en] #bnote{width:min(46%,178px)}@media (min-width:900px) and (min-height:600px){html[lang=en] #bnote{width:230px}}
#bnote.wide{left:7px;right:7px;top:9px;width:auto!important}#bnote.wide .pp{transform:none;padding:6px 9px}#bnote.wide ol{gap:2px}#bnote.wide li,#bnote.wide .nw{font-size:11px;line-height:1.25}#bnote.wide .nw{margin-top:4px;padding-top:3px}#bnote.wide h4{margin-bottom:3px}
@media (prefers-reduced-motion:reduce){#bnote.in .pp{animation:none}}`;
  document.head.appendChild(s);
  const el = document.createElement('div'); el.id = 'bnote'; $('table').appendChild(el);
})();
function noteRender() {
  const el = $('bnote'), id = S && S.boss && S.boss.id, on = !!S && pve() && NOTE_IDS.includes(id) && S.phase === 'play' && !S.over && S.loadNo > 0 && !BOT && !loadShow64;
  if (!on) { el.className = ''; document.body.classList.remove('bnopen'); if (!S || S.over || !NOTE_IDS.includes(id)) NOTE.id = NOTE.html = ''; return; }
  const fresh = NOTE.id !== id; if (fresh) { NOTE.id = id; NOTE.open = noteSeen(id) < 2; NOTE.html = ''; }
  let now = null; try { now = NOTE_NOW[id](); } catch (e) { console.warn('note', e); }
  const html = `<div class="pp" role="note"><h4>${t('nt_t')}</h4><button class="cl" aria-label="${t('nt_fold')}">✕</button><ol>${[1, 2, 3].map(i => `<li><i>${i}</i><span>${t('nt_' + id + i, {l: id === 'weigher' ? wgLive() : ''})}</span></li>`).join('')}</ol>${now ? `<div class="nw ${now[1]}">${t('nt_now')}${now[0]}</div>` : ''}</div><button class="tab" aria-expanded="${!!NOTE.open}">? ${t('nt_t')}</button>`;
  if (html !== NOTE.html) { NOTE.html = html; el.innerHTML = html; el.querySelector('.cl').onclick = e => { e.stopPropagation(); NOTE.open = false; noteMark(id, 9); sfx('tick'); noteRender(); }; el.querySelector('.tab').onclick = e => { e.stopPropagation(); NOTE.open = true; sfx('tick'); noteRender(); }; }
  el.className = 'on' + (NOTE.open ? '' : ' min') + (fresh && NOTE.open ? ' in' : ''); if (fresh && NOTE.open) setTimeout(() => el.classList.remove('in'), 600);
  /* a scene too low for the tall note gets a flat one across the top */
  if (NOTE.open) { const T = $('table').clientHeight; if (el.offsetTop + el.offsetHeight > T - 4) el.classList.add('wide'); }
  document.body.classList.toggle('bnopen', !!NOTE.open);
}
/* the camera steps aside while the note is open, so it hangs beside the demon and not on its face */
const _updateScene81 = updateScene;
updateScene = function (dt) {
  const el = $('bnote'), W = $('table').clientWidth || 1, open = NOTE.open && el.classList.contains('on') && !el.classList.contains('wide') && !SC.atk, share = open ? el.offsetWidth / W : 0, to = open && share > 0.2 ? NOTE_PAN[NOTE.id] * Math.min(1, share / 0.38) : 0, d = to - (SC.pan || 0);
  SC.pan = Math.abs(d) < 0.004 || RM ? to : SC.pan + d * Math.min(1, dt * 7 || 1); return _updateScene81.apply(this, arguments);
};
const _render81 = render;
render = function () { const r = _render81.apply(this, arguments); try { noteRender(); } catch (e) { console.warn('note', e); } return r; };
/* a meeting counts once it is over; a trial from the codex does not (the store is frozen then) */
const _endDuel81 = endDuel;
endDuel = function () { if (S && !S.over && !BOT && S.boss && NOTE_IDS.includes(S.boss.id) && noteSeen(S.boss.id) < 9 && NOTE.id === S.boss.id) { noteMark(S.boss.id, noteSeen(S.boss.id) + 1); NOTE.id = ''; } return _endDuel81.apply(this, arguments); };

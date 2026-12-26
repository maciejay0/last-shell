/* ---------- v54: the prologue — you wake at the table. Plays once, the first time a campaign starts
   (br_pro), and can be replayed from Settings. Tap / Space / Enter advances, Esc or 「跳过」 skips. ---------- */
Object.assign(SFX2, {
  p_drip: t => { sO(t, 'sine', 1500, 520, 0.11, 0.13, {rev: 0.8}); sO(t + 0.05, 'sine', 2300, 1200, 0.05, 0.04, {rev: 0.8}); },
  p_buzz: t => { sO(t, 'sawtooth', 100, 100, 0.55, 0.025, {rev: 0.2}); sN(t, 0.55, 'bandpass', 900, 700, 0.05, {q: 3, am: [50, 0.9]}); },
  p_pop: t => { sN(t, 0.05, 'highpass', 3000, 6000, 0.18); sO(t, 'square', 900, 300, 0.04, 0.05); },
  p_creak: t => { sO(t, 'sawtooth', 210, 150, 0.75, 0.05, {vib: [19, 26], rev: 0.5}); sN(t + 0.05, 0.7, 'bandpass', 800, 420, 0.07, {q: 5, am: [17, 0.8], rev: 0.5}); },
  p_title: t => { sO(t, 'sine', 55, 38, 1.6, 0.35, {rev: 0.6}); sN(t, 1.2, 'lowpass', 400, 80, 0.2, {rev: 0.6}); }
});
SFX_TRIM.p_drip = SFX_TRIM.p_drip || 1;

const PRO_CSS = `
#prologue{position:fixed;inset:0;z-index:9000;background:#020101;cursor:pointer;opacity:1;transition:opacity .6s;overflow:hidden;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#prologue.out{opacity:0}
#prologue canvas{position:absolute;inset:0;width:100%;height:100%}
#prologue .pcap{position:absolute;left:0;right:0;bottom:calc(15% + env(safe-area-inset-bottom));padding:0 8%;text-align:center;pointer-events:none}
#prologue .pwho{color:#e0574c;font-size:16px;font-weight:700;letter-spacing:.4em;margin-bottom:10px;text-shadow:0 0 12px #000,0 1px 2px #000;opacity:0;transition:opacity .4s}
#prologue .pwho.on{opacity:1}
#prologue .ptxt{color:#eadcbc;font-size:clamp(16px,4.6vw,24px);line-height:1.7;letter-spacing:.08em;white-space:pre-line;
  text-shadow:0 0 16px rgba(0,0,0,.95),0 2px 3px #000;min-height:3.4em}
#prologue .ptxt.q{color:#f3e6c8;font-weight:700}
#prologue .ptxt i{font-style:normal;opacity:0}
#prologue .pnote{position:absolute;left:50%;top:38%;width:min(62vw,300px);aspect-ratio:1.25;padding:7% 8%;box-sizing:border-box;
  background:radial-gradient(circle at 78% 82%,rgba(120,70,30,.28) 0 9%,transparent 10%),radial-gradient(circle at 20% 25%,rgba(90,50,20,.12),transparent 45%),linear-gradient(170deg,#e9dcbd,#cdb98f);
  box-shadow:0 18px 40px rgba(0,0,0,.75),inset 0 0 30px rgba(110,70,30,.35);color:#2a1610;
  font-family:'Kaiti SC','STKaiti','KaiTi','BiauKai','Klee','Yu Mincho','Segoe Print','Bradley Hand',cursive;font-size:clamp(26px,8vw,44px);line-height:1.3;
  display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-line;
  transform:translate(-50%,-50%) translateY(40vh) rotate(-14deg);opacity:0;transition:transform .9s cubic-bezier(.2,.9,.25,1),opacity .6s;pointer-events:none}
#prologue .pnote.on{transform:translate(-50%,-50%) rotate(-4deg);opacity:1}
#prologue .pnote.away{transform:translate(-50%,-50%) translate(-30vw,30vh) rotate(-22deg);opacity:0}
#prologue .pnote::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 23px,rgba(70,40,20,.08) 23px 24px);pointer-events:none}
#prologue .ptitle{position:absolute;left:0;right:0;top:40%;text-align:center;opacity:0;transform:scale(1.25);transition:opacity .8s,transform 1.6s cubic-bezier(.2,.8,.2,1);pointer-events:none}
#prologue .ptitle.on{opacity:1;transform:none}
#prologue .ptitle b{display:block;color:#e8d4a6;font-size:clamp(40px,13vw,72px);font-weight:900;letter-spacing:.2em;text-shadow:0 0 30px rgba(200,40,30,.55),0 4px 8px #000}
#prologue .ptitle small{display:block;margin-top:10px;color:#b23a30;font-size:13px;letter-spacing:.5em}
#prologue .pskip{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));background:rgba(30,20,16,.75);border:1px solid rgba(232,212,166,.5);
  color:#f0e2c0;font-size:15px;font-weight:700;padding:9px 18px;border-radius:99px;letter-spacing:.12em;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.6)}
#prologue .pskip:active{transform:scale(.95)}
#prologue .ptap{position:absolute;left:0;right:0;bottom:calc(6% + env(safe-area-inset-bottom));text-align:center;color:rgba(255,255,255,.28);font-size:11px;letter-spacing:.25em;
  opacity:0;transition:opacity .5s;pointer-events:none}
#prologue .ptap.on{opacity:1;animation:ptap 1.6s ease-in-out infinite}
@keyframes ptap{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){#prologue .pnote,#prologue .ptitle{transition:opacity .3s}}`;

/* beats: light = lamp on (0..1), zoom = slow push towards the table, eyes = something sits across, dim = darken the room */
const PRO_BEATS = [
  {txt: 'pro1', light: 0, wait: 500, fx: [[150, 'p_drip'], [900, 'p_drip']]},
  {txt: 'pro2', light: 1, flick: true, wait: 950},
  {txt: 'pro3', light: 1, zoom: 1.1},
  {txt: 'pro4', light: 1, zoom: 1.1, dim: 0.55, note: true, wait: 1000},
  {txt: 'pro5', light: 1, zoom: 1.14, eyes: 1, fx: [[150, 'p_creak']]},
  {txt: 'pro6', light: 1, zoom: 1.14, eyes: 1, dim: 0.2, who: true},
  {txt: 'pro7', light: 1, zoom: 1.16, eyes: 1, dim: 0.3, who: true},
  {txt: 'pro8', light: 1, zoom: 1.18, eyes: 1, dim: 0.35, who: true},
  {title: true, light: 0.35, zoom: 1.2, eyes: 1, dim: 0.6, fx: [[0, 'cock'], [700, 'p_title']]}
];

/* the room from your seat, a little closer than the ending's view so a phone screen shows the gun */
const PRO_CAM = {pos: [0, 1.34, 1.15], tgt: [0, 0.86, -0.7], fov: 0.95};
function proRoom(W, H, eyes) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const g = c.createRadialGradient(W / 2, 0, 4, W / 2, H * 0.3, H * 0.85); g.addColorStop(0, '#3a2c1c'); g.addColorStop(0.45, '#140f0b'); g.addColorStop(1, '#040303');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const roots = [SC.table, SC.lamp, SC.gunShadow, SC.gun.g];
  if (eyes) { const m = mesh(); for (const s of [-1, 1]) add(m, gSphere(0.03, 8, 5), mT(s * 0.09, 1.62, -1.5), [255, 40, 30], 1.4); roots.push(O(m, null, 0.7)); }
  render3D(c, W, H, roots, PRO_CAM, LOWPOWER ? {amb: [0.17, 0.15, 0.17], noTex: true, lights: [{pos: [0, 2.12, -0.7], c: [1, 0.86, 0.62], i: 2.4, k: 0.2}]}
    : {amb: [0.12, 0.11, 0.13], fog: [3.4, 7], fogC: [6, 5, 5], lights: [{pos: [0, 2.12, -0.7], c: [1, 0.86, 0.62], i: 2.4, k: 0.2}, {pos: [0, 1.5, 2.6], c: [0.42, 0.48, 0.62], i: 0.45, k: 0.04}]});
  const b = c.createRadialGradient(W / 2, 0, 2, W / 2, 0, H * 0.5); b.addColorStop(0, 'rgba(255,220,150,.3)'); b.addColorStop(1, 'rgba(255,220,150,0)');
  c.globalCompositeOperation = 'lighter'; c.fillStyle = b; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
  return cv;
}
function prologue() {
  if (BOT) return Promise.resolve();
  if (!document.getElementById('pro-css')) { const s = document.createElement('style'); s.id = 'pro-css'; s.textContent = PRO_CSS; document.head.appendChild(s); }
  try { audioInit(); } catch (e) {}
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return new Promise(res => {
    const dpr = LOWPOWER ? 1 : Math.min(2, window.devicePixelRatio || 1), W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr);
    const el = document.createElement('div'); el.id = 'prologue';
    el.innerHTML = `<canvas width="${W}" height="${H}"></canvas><div class="pnote"></div>
      <div class="ptitle"><b>${lang === 'zh' ? '最后一发' : lang === 'ja' ? '最後の一発' : 'LAST SHELL'}</b><small>${lang === 'en' ? 'A GAME OF CHANCE' : 'LAST SHELL'}</small></div>
      <div class="pcap"><div class="pwho">${t('pro_who')}</div><div class="ptxt"></div></div>
      <button class="pskip">${t('pro_skip')} ›</button><div class="ptap">${t('pro_tap')}</div>`;
    document.body.appendChild(el);
    const cv = el.querySelector('canvas'), c = cv.getContext('2d'), txt = el.querySelector('.ptxt'), who = el.querySelector('.pwho'),
      note = el.querySelector('.pnote'), title = el.querySelector('.ptitle'), tap = el.querySelector('.ptap');
    note.textContent = t('pro_note');
    /* the room, from your seat: drawn once (with and without the eyes), then only scaled and faded */
    let room = null, eyes = null;
    try { if (SC && SC.table) { room = proRoom(W, H, false); eyes = proRoom(W, H, true); } } catch (e) { room = eyes = null; }
    const cur = {light: 0, zoom: 1, eyes: 0, dim: 0};
    let eyeAt = null; try { eyeAt = project(PRO_CAM, [0, 1.62, -1.5], W, H); } catch (e) {}
    let bi = -1, beat = null, bt0 = 0, chars = [], shown = 0, typed = false, typedAt = 0, done = false, timers = [];
    const later = (ms, f) => timers.push(setTimeout(f, ms));
    const say = line => {
      if (voiceMode === 'off') return;
      const l = line.replace(/[「」"“”]/g, '').replace(/\n/g, lang === 'en' ? ' ' : '');
      VO.last = {id: 'dealer', line: l};   // recorded since v88: the first typed character starts the clip
      if (voiceMode === 'tts') return voiceSpeak('dealer', l);
      [...l].forEach((ch, i) => { if (i % 2 === 0) later(i * 55, () => voiceBlip('dealer', ch, i)); });
    };
    const hush = () => { if (VO.src) try { VO.src.forEach(s => s.stop()); } catch (e) {} VO.src = null; VO.until = 0; VO.last = null; };
    /* the house's clips must be decoded before its first word (about 8 s in) */
    const warm = setInterval(() => { try { voIndex(lang); voPrefetch('dealer'); } catch (e) {} }, 400);
    const go = i => {
      timers.forEach(clearTimeout); timers = []; hush();
      bi = i; beat = PRO_BEATS[i]; bt0 = performance.now(); typed = false; shown = 0;
      if (!beat) return finish();
      (beat.fx || []).forEach(([ms, k]) => later(ms, () => sfx(k)));
      if (beat.flick) {
        const pat = RM ? [[0, 1]] : [[0, 0.7], [90, 0], [260, 1], [330, 0.1], [520, 0.9], [580, 0.2], [760, 1]];
        cur.flick = 0; pat.forEach(([ms, v]) => later(ms, () => { cur.flick = v; sfx(v > 0.5 ? 'p_pop' : 'p_buzz'); }));
        later(900, () => { cur.flick = null; });
      }
      if (beat.note) note.classList.add('on'); else if (note.classList.contains('on')) { note.classList.remove('on'); note.classList.add('away'); }
      who.classList.toggle('on', !!beat.who);
      title.classList.toggle('on', !!beat.title);
      txt.classList.toggle('q', !!beat.who);
      tap.classList.remove('on');
      if (beat.title) { txt.innerHTML = ''; later(1900, finish); return; }
      const s = t(beat.txt);
      txt.innerHTML = [...s].map(ch => ch === '\n' ? '<br>' : `<i>${ch.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</i>`).join('');
      chars = [...txt.querySelectorAll('i')];
      later(beat.wait || 300, () => { if (beat.who) say(s); });
    };
    const finish = () => {
      if (done) return; done = true; timers.forEach(clearTimeout); clearInterval(warm); hush();
      document.removeEventListener('keydown', key, true);
      el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 600);
    };
    const advance = () => {
      if (done || !beat) return;
      if (beat.title) return finish();
      if (!typed) { chars.forEach(ch => ch.style.opacity = 1); shown = chars.length; typed = true; typedAt = performance.now(); bt0 = Math.min(bt0, performance.now() - (beat.wait || 300)); return; }
      go(bi + 1);
    };
    const key = e => {
      if (e.code === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(); }
      else if (['Space', 'Enter', 'ArrowRight'].includes(e.code)) { e.preventDefault(); e.stopPropagation(); advance(); }
    };
    document.addEventListener('keydown', key, true);
    el.addEventListener('click', e => { if (e.target.closest('.pskip')) finish(); else advance(); });
    const frame = now => {
      if (done) return;
      const e = now - bt0, b = beat || {};
      /* text: typewriter after the beat's wait */
      if (!b.title && !typed) {
        const n = Math.max(0, Math.floor((e - (b.wait || 300)) / (lang === 'en' ? 16 : 30)));
        while (shown < Math.min(n, chars.length)) chars[shown++].style.opacity = 1;
        if (shown >= chars.length && chars.length) { typed = true; typedAt = now; }
      }
      if (typed && !b.title) {
        const hold = Math.min(2600, 900 + chars.length * (lang === 'en' ? 9 : 20));
        if (now - typedAt > 500) tap.classList.add('on');
        if (now - typedAt > hold && now > VO.until + 60) go(bi + 1);
      }
      /* the picture */
      const k = 1 - Math.pow(0.04, 1 / 60);
      for (const p of ['light', 'zoom', 'eyes', 'dim']) { const tgt = b[p] != null ? b[p] : p === 'zoom' ? 1 : 0; cur[p] += (tgt - cur[p]) * (p === 'zoom' ? k * 0.35 : k); }
      const L = cur.flick != null ? cur.flick : cur.light;
      c.fillStyle = '#020101'; c.fillRect(0, 0, W, H);
      if (room && L > 0.01) {
        const z = cur.zoom, dw = W * z, dh = H * z, dx = (W - dw) / 2, dy = (H * 0.3) - dh * 0.3;
        c.globalAlpha = L * (1 - cur.eyes); c.drawImage(room, dx, dy, dw, dh);
        if (cur.eyes > 0.01) { c.globalAlpha = L * cur.eyes; c.drawImage(eyes, dx, dy, dw, dh); }
        c.globalAlpha = 1;
      } else if (!room && L > 0.01) {
        const g = c.createRadialGradient(W / 2, H * 0.1, 4, W / 2, H * 0.4, H * 0.8); g.addColorStop(0, `rgba(90,66,40,${L})`); g.addColorStop(1, 'rgba(4,3,3,0)');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
      }
      if (cur.dim > 0.01) { c.fillStyle = `rgba(2,1,1,${cur.dim})`; c.fillRect(0, 0, W, H); }
      /* the eyes keep glowing through the dimming */
      if (eyes && eyeAt && cur.eyes > 0.05 && cur.dim > 0.05) {
        const z = cur.zoom, ex = (W - W * z) / 2 + eyeAt[0] * z, ey = H * 0.3 - H * z * 0.3 + eyeAt[1] * z, r = H * 0.05 * z, a = cur.eyes * Math.min(1, cur.dim * 1.6) * (0.75 + 0.25 * Math.sin(now / 420));
        const g = c.createRadialGradient(ex, ey, 0, ex, ey, r); g.addColorStop(0, `rgba(255,40,30,${0.35 * a})`); g.addColorStop(1, 'rgba(255,40,30,0)');
        c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(ex - r, ey - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over';
      }
      const v = c.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.45, H * 0.85); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)');
      c.fillStyle = v; c.fillRect(0, 0, W, H);
      requestAnimationFrame(frame);
    };
    go(0); requestAnimationFrame(frame);
  });
}

/* the first campaign start plays it once; tests (navigator.webdriver) skip it unless window.__PRO is set */
const _newRun54 = newRun;
newRun = function () {
  const a = arguments, kind = (runCfg && runCfg.kind) || 'camp';
  const want = !BOT && kind === 'camp' && !store.get('br_pro', false) && (!navigator.webdriver || window.__PRO);
  if (!want) return _newRun54.apply(this, a);
  return prologue().then(() => { store.set('br_pro', true); _newRun54.apply(this, a); });
};

/* Settings: replay it */
const _showSettings54 = showSettings;
showSettings = function () {
  const r = _showSettings54.apply(this, arguments);
  const vl = $('verline');
  if (vl && !$('s-pro')) {
    vl.insertAdjacentHTML('beforebegin', `<div class="devbox" style="margin-top:14px"><div class="hint" style="margin:0">${t('pro_replay_d')}</div>
      <button class="mbtn" id="s-pro">📜 ${t('pro_replay')}</button></div>`);
    $('s-pro').onclick = () => prologue();
  }
  return r;
};

/* ---------- v49: mixer (music / sound effects / voice), in-run music for each demon, volume sliders and full screen, gamepad ---------- */

/* ===== mixer: three volume buses in front of the speakers; every sound goes through one of them ===== */
const VOLS = Object.assign({music: 0.7, sfx: 0.9, voice: 1}, store.get('br_vol', {}) || {});
if (store.get('br_music', true) === false && !store.get('br_vol', null)) VOLS.music = 0;   // the old music switch, carried over once
const MIXN = {ctx: null};
function mixOut(kind) {
  if (MIXN.ctx !== actx) {
    MIXN.ctx = actx;
    for (const k of ['music', 'sfx', 'voice']) { const g = actx.createGain(); g.gain.value = VOLS[k]; g.connect(actx.destination); MIXN[k] = g; }
    const d = actx.createGain(); d.gain.value = 1; d.connect(MIXN.music); MIXN.duck = d;   // music is ducked under voice lines and cut-scenes
  }
  return kind === 'music' ? MIXN.duck : MIXN[kind];
}
function setVol(k, v) {
  VOLS[k] = Math.max(0, Math.min(1, +v)); store.set('br_vol', VOLS); if (k === 'music') store.set('br_music', VOLS.music > 0);
  if (actx && MIXN.ctx === actx) MIXN[k].gain.setTargetAtTime(VOLS[k], actx.currentTime, 0.04);
}
/* a compressor and a reverb per bus (they share the reverb's impulse) */
const BUSES = {};
function busFor(kind) {
  if (kind === 'sfx') return sfxBus();
  const S0 = sfxBus();
  if (BUSES[kind] && BUSES[kind].ctx === actx) return BUSES[kind];
  const comp = actx.createDynamicsCompressor(); comp.threshold.value = kind === 'voice' ? -18 : -20; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.25; comp.connect(mixOut(kind));
  const dry = actx.createGain(); dry.connect(comp);
  const conv = actx.createConvolver(); conv.buffer = S0.conv.buffer; const wet = actx.createGain(); wet.gain.value = 0.35; conv.connect(wet); wet.connect(comp);
  return BUSES[kind] = {ctx: actx, dry, conv, nb: S0.nb};
}

/* ===== in-run music: a small sequencer with a style for each demon. It grows tenser when the demon rages,
   when you are at 2 HP or less, and in overtime; it ducks under voice lines and stops between duels ===== */
const DMP = {
  //        root Hz, scale (semitones), bpm, steps per bar, swing
  butcher:   {gain: 1.1, root: 55,    sc: [0, 1, 3, 5, 7, 8, 10], bpm: 76,  bar: 8, drone: ['sawtooth', 320, 0.05], bass: [0, 3], kick: [0, 4], hit: [6], lead: ['bell', 0.12, 1]},
  gambler:   {gain: 1.45, root: 98,    sc: [0, 2, 3, 5, 7, 9, 10], bpm: 112, bar: 8, swing: 0.17, drone: ['triangle', 600, 0.018], walk: 1, hat: 1, kick: [0], lead: ['vib', 0.38, 2], dice: 1},
  doctor:    {gain: 0.95, root: 73.4,  sc: [0, 1, 3, 5, 6, 8, 10], bpm: 60,  bar: 8, drone: ['sine', 900, 0.05, 1], heart: 1, lead: ['box', 0.26, 3]},
  tactician: {gain: 2.4, root: 87.3,  sc: [0, 2, 3, 5, 7, 8, 10], bpm: 92,  bar: 8, drone: ['triangle', 500, 0.02], tick: 1, arp: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [0, 2, 4]], bass: [0]},
  digger:    {gain: 0.7, root: 49,    sc: [0, 3, 5, 7, 10],       bpm: 54,  bar: 8, drone: ['sine', 220, 0.07], wind: 1, thump: [0, 5], toll: 1, lead: ['bell', 0.08, 1]},
  collector: {gain: 2.2, root: 110,   sc: [0, 2, 3, 5, 7, 8, 11], bpm: 88,  bar: 6, drone: ['sawtooth', 700, 0.012, 1], waltz: 1, lead: ['box', 0.5, 2]},
  dealer:    {gain: 2.4, root: 82.4,  sc: [0, 1, 4, 5, 7, 8, 11], bpm: 118, bar: 8, drone: ['sawtooth', 420, 0.02], tango: 1, rim: [4], lead: ['acc', 0.24, 2]},
  mimic:     {gain: 1.55, root: 92.5,  sc: [0, 2, 4, 6, 8, 10],    bpm: 96,  bar: 8, drone: ['sine', 1200, 0.03, 1], mirror: 1, swell: 1},
  pale:      {gain: 1.9, root: 61.7,  sc: [0, 2, 3, 7, 8],        bpm: 46,  bar: 8, drone: ['triangle', 1500, 0.03, 1], choir: 1, lead: ['bell', 0.18, 2], heartHi: 1}
};
const DM = {on: false, id: null, timer: null, nodes: [], master: null, lp: null, next: 0, step: 0, bar: 0, I: 0.3, walk: 0, deg: 0};
const dmF = (P, deg, oct = 0) => { const n = P.sc.length, o = Math.floor(deg / n), i = ((deg % n) + n) % n; return P.root * Math.pow(2, (P.sc[i] + 12 * (o + oct)) / 12); };
function dmEnv(t, a, d, v, dest) { const g = actx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(dest || DM.master); return g; }
function dmOsc(t, type, f, dur, g, det) { const o = actx.createOscillator(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.connect(g); o.start(t); o.stop(t + dur + 0.05); return o; }
function dmPluck(t, f, type, v, d, cut) {
  const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(cut || 2400, t); lp.frequency.exponentialRampToValueAtTime(Math.max(200, (cut || 2400) * 0.25), t + d);
  const g = dmEnv(t, 0.004, d, v, lp); lp.connect(DM.master); dmOsc(t, type, f, d + 0.02, g);
}
function dmBell(t, f, v, d = 2.2) { const g = dmEnv(t, 0.003, d, v); [[1, 1], [2.76, 0.4], [5.4, 0.18], [0.5, 0.3]].forEach(([m, k]) => { const og = actx.createGain(); og.gain.value = k; og.connect(g); dmOsc(t, 'sine', f * m, d, og); }); }
function dmBox(t, f, v) { const g = dmEnv(t, 0.002, 1.4, v); dmOsc(t, 'sine', f, 1.4, g, (Math.random() - 0.5) * 18); const g2 = actx.createGain(); g2.gain.value = 0.25; g2.connect(g); dmOsc(t, 'triangle', f * 3, 0.5, g2); }
function dmVib(t, f, v) { const g = dmEnv(t, 0.01, 0.9, v); const o = dmOsc(t, 'triangle', f, 0.9, g); const l = actx.createOscillator(), lg = actx.createGain(); l.frequency.value = 5.5; lg.gain.value = f * 0.012; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + 1); }
function dmAcc(t, f, v, d) { const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.connect(DM.master); const g = dmEnv(t, 0.03, d, v, lp); dmOsc(t, 'sawtooth', f, d, g, -6); dmOsc(t, 'sawtooth', f, d, g, 6); }
function dmNoise(t, d, type, f, v, q, rise) {
  const s = actx.createBufferSource(); s.buffer = sfxBus().nb; const bp = actx.createBiquadFilter(); bp.type = type; bp.frequency.value = f; if (q) bp.Q.value = q;
  const g = actx.createGain(); if (rise) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d); g.gain.linearRampToValueAtTime(0, t + d + 0.02); } else { g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); }
  s.connect(bp); bp.connect(g); g.connect(DM.master); s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
}
function dmKick(t, v, f0 = 110, f1 = 42) { const g = dmEnv(t, 0.002, 0.32, v); const o = dmOsc(t, 'sine', f0, 0.35, g); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + 0.14); }
function dmChord(t, P, degs, oct, type, v, d) { degs.forEach(dg => dmPluck(t, dmF(P, dg, oct), type, v, d, 1600)); }

/* one 8th-note step */
function dmStep(t, P) {
  const s = DM.step % P.bar, I = DM.I, hot = I > 0.55, beat = 60 / P.bpm / 2;
  if (s === 0) DM.bar++;
  if (P.bass && P.bass.includes(s)) dmPluck(t, dmF(P, s === 0 ? 0 : (DM.bar % 2 ? 4 : 3), -1), 'sawtooth', 0.16, beat * 2.6, 700);
  if (P.kick && (P.kick.includes(s) || (hot && s === P.bar / 2 + 2))) dmKick(t, 0.32 + I * 0.25);
  if (P.hit && hot && P.hit.includes(s)) { dmNoise(t, 0.12, 'bandpass', 3200, 0.16, 6); dmPluck(t, 180, 'square', 0.07, 0.12, 900); }
  if (P.hat && (s % 2 === 1 || hot)) dmNoise(t, 0.04, 'highpass', 7000, 0.035 + I * 0.03);
  if (P.walk && s % 2 === 0) { DM.walk += [-1, 1, 1, 2, -2][rnd(5)]; DM.walk = Math.max(-3, Math.min(5, DM.walk)); if (s === 0) DM.walk = [0, 3, 4][DM.bar % 3]; dmPluck(t, dmF(P, DM.walk, -1), 'triangle', 0.22, beat * 1.8, 900); }
  if (P.dice && s === P.bar - 1 && Math.random() < 0.35) for (let i = 0; i < 4; i++) dmNoise(t + i * 0.045, 0.025, 'bandpass', 2600 + rnd(1500), 0.06, 8);
  if (P.heart && s % 4 === 0) { dmKick(t, 0.22 + I * 0.15, 70, 38); dmKick(t + 0.17, 0.14 + I * 0.1, 64, 36); }
  if (P.heartHi && hot && s % 4 === 0) { dmKick(t, 0.18, 66, 36); dmKick(t + 0.18, 0.1, 60, 34); }
  if (P.tick) dmNoise(t, 0.018, 'bandpass', s % 2 ? 2400 : 3400, 0.05 + I * 0.04, 12);
  if (P.arp && (s % 2 === 0 || hot)) { const ch = P.arp[DM.bar % P.arp.length]; dmPluck(t, dmF(P, ch[(s >> (hot ? 0 : 1)) % 3], 1), 'square', 0.035 + I * 0.02, beat * 1.2, 1500); }
  if (P.thump && P.thump.includes(s)) { dmKick(t, 0.3, 90, 40); dmNoise(t, 0.16, 'lowpass', 600, 0.12); }
  if (P.toll && s === 0 && DM.bar % 2 === 0) dmBell(t, dmF(P, 0, 2), 0.06, 3.5);
  if (P.wind && s === 0) dmNoise(t, beat * P.bar, 'bandpass', 500 + rnd(500), 0.03 + I * 0.02, 1.2, true);
  if (P.waltz) { if (s === 0) dmPluck(t, dmF(P, DM.bar % 2 ? 4 : 0, -1), 'triangle', 0.22, beat * 2, 800); if (s === 2 || s === 4) dmChord(t, P, DM.bar % 2 ? [4, 6, 1] : [0, 2, 4], 0, 'triangle', 0.04, beat * 1.2); }
  if (P.tango && (s === 0 || s === 3 || s === 6)) { dmPluck(t, dmF(P, DM.bar % 4 === 3 ? 4 : 0, -1), 'sawtooth', 0.2, beat * 1.3, 800); dmChord(t, P, DM.bar % 4 === 3 ? [4, 6, 8] : [0, 2, 4], 0, 'square', 0.03, beat * 0.5); }
  if (P.rim && P.rim.includes(s)) dmNoise(t, 0.03, 'bandpass', 1800, 0.09, 10);
  if (P.mirror) { const up = DM.bar % 2 === 0, k = up ? s : P.bar - 1 - s; if (s % (hot ? 1 : 2) === 0) dmBox(t, dmF(P, k, 1), 0.05); }
  if (P.swell && s === P.bar - 2) dmNoise(t, beat * 2, 'highpass', 2500, 0.05, 0.7, true);
  if (P.choir && s === 0) { const d = beat * P.bar; [0, 2, 4].forEach((dg, i) => { const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = [700, 1100, 2400][i]; bp.Q.value = 1.4; bp.connect(DM.master); const g = dmEnv(t, d * 0.4, d * 0.6, 0.06, bp); [-7, 7].forEach(dt => dmOsc(t, 'sawtooth', dmF(P, DM.bar % 2 ? dg + 1 : dg, 1), d, g, dt)); }); }
  if (P.lead) {
    const [kind, prob, oct] = P.lead, p = prob * (0.6 + I);
    if (Math.random() < p && (s % 2 === 0 || kind === 'box')) {
      DM.deg = Math.max(0, Math.min(P.sc.length * 2, DM.deg + [-2, -1, -1, 1, 1, 2][rnd(6)]));
      const f = dmF(P, DM.deg, oct);
      if (kind === 'bell') dmBell(t, f, 0.05); else if (kind === 'box') dmBox(t, f, 0.06); else if (kind === 'vib') dmVib(t, f, 0.07); else if (kind === 'acc') dmAcc(t, f, 0.05, beat * 1.6);
    }
  }
  DM.step++;
}
function duelMusicStart(id) {
  const P = DMP[id] || DMP.dealer;
  try {
    const B = busFor('music'), t0 = actx.currentTime;
    DM.on = true; DM.id = id; DM.step = 0; DM.bar = 0; DM.deg = 2; DM.walk = 0;
    const m = DM.master = actx.createGain(); m.gain.setValueAtTime(0.0001, t0); m.gain.exponentialRampToValueAtTime(0.5 * (P.gain || 1), t0 + 2.5); m.connect(B.dry);
    const rv = actx.createGain(); rv.gain.value = 0.5; m.connect(rv); rv.connect(B.conv);
    const [type, cut, vol, wob] = P.drone;
    const lp = DM.lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cut; lp.Q.value = 2;
    const dg = actx.createGain(); dg.gain.value = vol; lp.connect(dg); dg.connect(m);
    for (const [mul, det] of [[1, -7], [1, 7], [1.5, 0]]) { const o = actx.createOscillator(); o.type = type; o.frequency.value = P.root * mul; o.detune.value = det; o.connect(lp); o.start(t0); DM.nodes.push(o); }
    if (wob) { const l = actx.createOscillator(), lg = actx.createGain(); l.frequency.value = 0.13; lg.gain.value = vol * 0.6; l.connect(lg); lg.connect(dg.gain); l.start(t0); DM.nodes.push(l); }
    DM.next = t0 + 0.3;
    DM.timer = setInterval(() => {
      if (!DM.on || !actx) return;
      const beat = 60 / P.bpm / 2;
      while (DM.next < actx.currentTime + 0.3) { const sw = P.swing && DM.step % 2 ? beat * P.swing : 0; dmStep(DM.next + sw, P); DM.next += beat; }
    }, 90);
  } catch (e) { DM.on = false; }
}
function duelMusicStop(fast) {
  if (!DM.on) return; DM.on = false; clearInterval(DM.timer);
  const ns = DM.nodes, m = DM.master; DM.nodes = []; DM.id = null;
  try { const t = actx.currentTime; m.gain.cancelScheduledValues(t); m.gain.setValueAtTime(Math.max(0.0001, m.gain.value), t); m.gain.exponentialRampToValueAtTime(0.0001, t + (fast ? 0.3 : 1.4)); } catch (e) {}
  setTimeout(() => { ns.forEach(n => { try { n.stop(); } catch (e) {} }); try { m.disconnect(); } catch (e) {} }, fast ? 400 : 1600);
}
let dmDuckT = 0;
function duelMusicTick(menuOn) {
  if (!actx || !sound) { if (DM.on) duelMusicStop(true); return; }
  const id = S && S.mode === 'pve' && S.boss && S.boss.id;
  const want = !menuOn && !BOT && SPEED >= 0.5 && VOLS.music > 0 && !document.hidden && S && !S.over && S.phase === 'play' && id && actx.state === 'running';
  if (want && DM.on && DM.id !== id) duelMusicStop(true);
  if (want && !DM.on) duelMusicStart(id); else if (!want && DM.on) duelMusicStop();
  if (DM.on) {
    let I = 0.28;
    if (S.boss.phase2) I += 0.32; if (S.hp && S.hp[1] <= 2) I += 0.25; if (S.hp && S.hp[2] <= 1) I += 0.12; if (typeof overtime === 'function' && overtime()) I += 0.15;
    DM.I += (Math.min(1, I) - DM.I) * 0.02;
    const P = DMP[DM.id] || DMP.dealer; if (DM.lp) DM.lp.frequency.setTargetAtTime(P.drone[1] * (0.8 + DM.I * 1.6), actx.currentTime, 0.5);
  }
  /* duck the music under recorded lines, the typed babble and cut-scenes */
  const now = performance.now(), cine = $('cine').classList.contains('show') || $('qte') !== null;
  const duck = (typeof VO !== 'undefined' && now < VO.until) || cine ? (cine ? 0.35 : 0.45) : 1;
  if (MIXN.duck && MIXN.ctx === actx && Math.abs(MIXN.duck.gain.value - duck) > 0.02 && now - dmDuckT > 120) { dmDuckT = now; MIXN.duck.gain.setTargetAtTime(duck, actx.currentTime, duck < 1 ? 0.08 : 0.6); }
}
const _menuMusicTick49 = menuMusicTick;
menuMusicTick = function (menuOn) {
  _menuMusicTick49(menuOn && VOLS.music > 0);
  try { duelMusicTick(menuOn); } catch (e) {}
};

/* ===== settings: volume sliders replace the sound/music switches' fine control; full screen ===== */
const _showSettings49 = showSettings;
showSettings = function () {
  _showSettings49();
  const box = document.querySelector('#ov-hub .setl'); if (!box) return;
  const mus = $('s-music'); if (mus) { mus.previousElementSibling && mus.previousElementSibling.remove(); mus.remove(); }
  const row = (k, ic) => `<div class="vrow"><span>${ic} ${t('vol_' + k)}</span><input type="range" min="0" max="100" step="5" value="${Math.round(VOLS[k] * 100)}" data-k="${k}" aria-label="${t('vol_' + k)}"><b>${Math.round(VOLS[k] * 100)}</b></div>`;
  const snd = $('s-snd');
  const vol = document.createElement('div'); vol.className = 'vols'; vol.innerHTML = row('music', '🎵') + row('sfx', '💥') + row('voice', '🗣');
  snd.after(vol);
  vol.querySelectorAll('input').forEach(inp => {
    inp.style.setProperty('--p', inp.value + '%');
    inp.oninput = () => { setVol(inp.dataset.k, inp.value / 100); inp.nextElementSibling.textContent = inp.value; inp.style.setProperty('--p', inp.value + '%'); };
    inp.onchange = () => { audioInit(); if (inp.dataset.k === 'sfx') sfx('m_hover'); if (inp.dataset.k === 'voice' && voiceMode !== 'off') { const id = BOSS_IDS[rnd(6)]; const l = pick(TAUNT[lang][id].intro); VO.last = {id, line: l}; [...l].forEach((ch, i) => setTimeout(() => voiceBlip(id, ch, i), i * 55)); } };
  });
  if (GP.active) { const h = document.createElement('div'); h.className = 'hint'; h.textContent = '🎮 ' + t('gp_hint'); box.appendChild(h); }
  if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
    const fsOn = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const tpl = document.createElement('template'); tpl.innerHTML = `<div class="msec">⛶ ${t('set_full')}</div><div class="seg" role="group" id="s-full"><button data-v="0" class="${fsOn ? '' : 'on'}">${t('set_off')}</button><button data-v="1" class="${fsOn ? 'on' : ''}">${t('set_on')}</button></div>`;
    const anchor = $('s-power').previousElementSibling; [...tpl.content.children].forEach(n => anchor.before(n));
    $('s-full').querySelectorAll('[data-v]').forEach(b => b.onclick = async () => { await fsToggle(b.dataset.v === '1'); setTimeout(showSettings, 150); });
  }
};
async function fsToggle(on) {
  try {
    const el = document.documentElement;
    if (on && !(document.fullscreenElement || document.webkitFullscreenElement)) await (el.requestFullscreen ? el.requestFullscreen({navigationUI: 'hide'}) : el.webkitRequestFullscreen());
    else if (!on && (document.fullscreenElement || document.webkitFullscreenElement)) await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen());
  } catch (e) {}
}

/* ===== gamepad: the D-pad / left stick moves a focus ring over the buttons on screen, A presses, B goes back;
   in a duel X shoots yourself and Y shoots the demon; in a QTE the pad acts as the arrow keys and Space ===== */
const GP = {prev: {}, axis: {x: 0, y: 0}, rep: 0, focus: null, active: false};
const KEYS = {12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight'};
function gpKey(code, up) { document.dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', {code, key: code.replace('Key', '').replace('Arrow', 'Arrow'), bubbles: true, cancelable: true})); }
function gpTargets() {
  const top = typeof topOverlay === 'function' ? topOverlay() : null;
  const root = top || ($('ov-menu').classList.contains('show') ? $('ov-menu') : document.getElementById('app'));
  return [...(root || document).querySelectorAll('button, .card, .mitem, [role=button], input[type=range]')].filter(e => {
    if (e.disabled || e.closest('[hidden]')) return false; const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
    const st = getComputedStyle(e); return st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && r.bottom > 0 && r.top < innerHeight;
  });
}
function gpMove(dx, dy) {
  const all = gpTargets(); if (!all.length) return;
  let cur = GP.focus && all.includes(GP.focus) ? GP.focus : null;
  if (!cur) { gpSet(all.find(e => e === document.activeElement) || all[0]); return; }
  const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
  let best = null, bs = 1e9;
  for (const e of all) {
    if (e === cur) continue; const r = e.getBoundingClientRect(), x = r.left + r.width / 2 - ax, y = r.top + r.height / 2 - ay;
    const along = x * dx + y * dy; if (along <= 4) continue;
    const off = Math.abs(x * dy) + Math.abs(y * dx), sc = along + off * 2.2; if (sc < bs) { bs = sc; best = e; }
  }
  if (best) gpSet(best);
}
function gpSet(e) {
  if (GP.focus) GP.focus.classList.remove('gpfocus');
  GP.focus = e; e.classList.add('gpfocus'); try { e.focus({preventScroll: false}); } catch (x) {} e.scrollIntoView && e.scrollIntoView({block: 'nearest'});
  if (typeof sfx === 'function') sfx('m_hover');
}
function gpTick() {
  requestAnimationFrame(gpTick);
  const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; if (!pads.length) return;
  const p = pads[0], now = performance.now(), down = i => !!(p.buttons[i] && p.buttons[i].pressed);
  const press = i => down(i) && !GP.prev[i], release = i => !down(i) && GP.prev[i];
  const any = p.buttons.some(b => b.pressed) || Math.abs(p.axes[0] || 0) > 0.5 || Math.abs(p.axes[1] || 0) > 0.5;
  if (any && !GP.active) { GP.active = true; document.body.classList.add('gpad'); audioInit(); }
  const qte = $('qte');
  // the left stick as a D-pad
  const sx = p.axes[0] || 0, sy = p.axes[1] || 0, dir = Math.abs(sx) > 0.55 ? [Math.sign(sx), 0] : Math.abs(sy) > 0.55 ? [0, Math.sign(sy)] : null;
  if (qte) {
    for (const [i, code] of Object.entries(KEYS)) { if (press(+i)) gpKey(code); if (release(+i)) gpKey(code, true); }
    const stick = dir ? (dir[0] ? (dir[0] > 0 ? 'ArrowRight' : 'ArrowLeft') : (dir[1] > 0 ? 'ArrowDown' : 'ArrowUp')) : null;
    if (stick !== GP.stick) { if (GP.stick) gpKey(GP.stick, true); if (stick) gpKey(stick); GP.stick = stick; }
    if (press(1)) { gpKey('KeyN'); gpKey('KeyN', true); } /* B turns a QTE down while it waits */
    if (press(0)) gpKey('Space'); if (release(0)) gpKey('Space', true);
  } else {
    if (GP.stick) { gpKey(GP.stick, true); GP.stick = null; }
    let mv = null;
    for (const [i, d] of [[12, [0, -1]], [13, [0, 1]], [14, [-1, 0]], [15, [1, 0]]]) if (down(i)) mv = d;
    if (!mv && dir) mv = dir;
    if (mv) { const first = !GP.mv || GP.mv[0] !== mv[0] || GP.mv[1] !== mv[1]; if (first || now > GP.rep) { gpMove(mv[0], mv[1]); GP.rep = now + (first ? 380 : 140); } }
    GP.mv = mv;
    if (press(0)) { const f = GP.focus; if (f && document.contains(f) && gpTargets().includes(f)) { if (f.type === 'range') {} else f.click(); } else gpKey('Enter'); }
    if (press(1)) gpKey('Escape');
    if (press(9)) gpKey('Enter');
    const duel = S && S.phase === 'play' && !(typeof topOverlay === 'function' && topOverlay());
    if (duel && press(2)) gpKey('KeyQ'); if (duel && press(3)) gpKey('KeyE');
    if (press(4) || press(5)) { const f = GP.focus; if (f && f.type === 'range') { f.value = +f.value + (press(5) ? 5 : -5); f.oninput && f.oninput(); f.onchange && f.onchange(); } }
  }
  p.buttons.forEach((b, i) => GP.prev[i] = b.pressed);
}
addEventListener('gamepadconnected', () => { if (!GP.loop) { GP.loop = 1; requestAnimationFrame(gpTick); } });
addEventListener('pointerdown', () => { if (GP.active) { GP.active = false; document.body.classList.remove('gpad'); } }, true);
/* rumble the pad where the phone would vibrate */
const _buzz49 = buzz;
buzz = function (pat) {
  _buzz49(pat);
  try {
    const p = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean);
    if (p && p.vibrationActuator && GP.active) { const ms = Array.isArray(pat) ? pat.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0) : pat || 60; p.vibrationActuator.playEffect('dual-rumble', {duration: Math.min(400, ms), strongMagnitude: 0.6, weakMagnitude: 0.4}); }
  } catch (e) {}
};

/* ===== picture: a soft bloom on the bright parts (the lamp, the demons' eyes, the muzzle flash), made from a small,
   self-multiplied copy of the frame laid back over it ===== */
const BLOOM = {cv: null, x: null};
const _drawScene49 = drawScene;
drawScene = function () {
  _drawScene49();
  if (LOWPOWER || (typeof FXON === 'function' && !FXON())) return;
  try {
    const c = SC.ctx, W = SC.W, H = SC.H, w = Math.max(40, Math.round(W / 6)), h = Math.max(40, Math.round(H / 6));
    if (!BLOOM.cv) { BLOOM.cv = document.createElement('canvas'); BLOOM.x = BLOOM.cv.getContext('2d'); }
    const b = BLOOM.cv, x = BLOOM.x; if (b.width !== w || b.height !== h) { b.width = w; b.height = h; }
    x.globalCompositeOperation = 'copy'; x.imageSmoothingEnabled = true; x.drawImage(SC.cv, 0, 0, w, h);
    x.globalCompositeOperation = 'multiply'; x.drawImage(b, 0, 0); x.drawImage(b, 0, 0);   // ~v^4: only the bright parts survive
    c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.34 + (SC.flash || 0) * 0.3; c.imageSmoothingEnabled = true; c.drawImage(b, 0, 0, W, H); c.restore();
  } catch (e) {}
};

/* ===== irregular blood splatter (instead of flat rectangles): a jagged blob, a few droplets, sometimes a drip ===== */
function gBlob(r, n, seed, jag = 0.35) {
  let s = seed * 9301 + 49297; const rn = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const v = [[0, 0, 0]], t = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 - jag / 2 + rn() * jag + (rn() < 0.18 ? jag * 0.9 : 0); v.push([Math.cos(a) * r * k, Math.sin(a) * r * k * 0.85, 0]); }
  for (let i = 0; i < n; i++) t.push([0, 1 + i, 1 + (i + 1) % n]);
  return {v, t, ref: 'two'};
}
function splat(m, x, y, z, r, col, seed, drip) {
  add(m, gBlob(r, 11, seed), mT(x, y, z), col, 0, 0.012);
  let s = seed; const rn = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 3; i++) { const a = rn() * 6.28, d = r * (1.4 + rn() * 0.9); add(m, gDisc(r * (0.12 + rn() * 0.14), r * (0.1 + rn() * 0.12), 6, 1), mT(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, z), col, 0, 0.012); }
  if (drip) { const h = r * (1.2 + rn()); add(m, gBox(r * 0.16, h, 0.002), mT(x + r * 0.2, y - r * 0.6 - h / 2, z), col, 0, 0.012); add(m, gDisc(r * 0.14, r * 0.16, 6, 1), mT(x + r * 0.2, y - r * 0.6 - h, z), col, 0, 0.012); }
}

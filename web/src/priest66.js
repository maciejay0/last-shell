/* ---------- v66: the Confessor's body, manner, room, entrance, attack and table game ---------- */
/* a blindfolded priest with sewn lips and a crown of candles; the one that talks is the mouth behind the confessional lattice in his chest */
function bPriest() {
  const skin = [168, 156, 142], gold = [214, 170, 70], stole = [92, 34, 118], cloth = [58, 24, 74];
  const c = {w: 1.0, coat: [30, 24, 36], sleeve: [38, 30, 46], skin, hand: skin, eye: [255, 170, 70]}, B = bossShell(c), hm = B.head.mesh, bm = B.body.mesh;
  B.handCol = skin;
  add(bm, gLathe([[0.4, 0.75], [0.37, 1.0], [0.31, 1.24], [0.2, 1.38], [0, 1.42]], 14), mS(1.08, 1, 0.74), [34, 27, 42]);
  add(bm, gLathe([[0.35, 1.2], [0.33, 1.25], [0.27, 1.35], [0.16, 1.425], [0.1, 1.43]], 14), mS(1.12, 1, 0.84), [58, 32, 70]);
  add(bm, gBox(0.07, 0.05, 0.02), mT(0, 1.385, 0.15), [236, 230, 214]);
  /* the stole, with a cross on each end */
  for (const s of [-1, 1]) {
    add(bm, gBox(0.075, 0.6, 0.02), X(mT(s * 0.215, 1.04, 0.262), mRZ(s * 0.05), mRX(-0.1)), stole);
    add(bm, gBox(0.006, 0.6, 0.022), X(mT(s * 0.215 - 0.034, 1.04, 0.263), mRZ(s * 0.05), mRX(-0.1)), gold, 0.2); add(bm, gBox(0.006, 0.6, 0.022), X(mT(s * 0.215 + 0.034, 1.04, 0.263), mRZ(s * 0.05), mRX(-0.1)), gold, 0.2);
    add(bm, gBox(0.012, 0.07, 0.01), mT(s * 0.232, 0.86, 0.29), gold, 0.35, 0.02); add(bm, gBox(0.044, 0.012, 0.01), mT(s * 0.232, 0.872, 0.29), gold, 0.35, 0.02);
  }
  /* the confessional window in his chest: light, teeth, lattice, a pointed gilded frame */
  add(bm, gDisc(0.125, 0.165, 18, 1), mT(0, 1.05, 0.285), [40, 8, 6], 0.2, 0.01);
  add(bm, gDisc(0.1, 0.1, 14, 1), mT(0, 1.045, 0.29), B.eye, 0.9, 0.015);
  add(bm, gDisc(0.088, 0.056, 14, 1), mT(0, 1.04, 0.293), [22, 4, 4], 0, 0.02);
  for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.022, y = Math.sqrt(Math.max(0, 1 - (x / 0.086) ** 2)) * 0.05; for (const s of [-1, 1]) add(bm, gBox(0.016, 0.026, 0.008), X(mT(x, 1.04 + s * (y - 0.01), 0.298), mRZ(s * x * 2)), [250, 238, 208], 0.75, 0.04); }
  for (let i = -3; i <= 3; i++) for (const q of [1, -1]) { const d = i * 0.038, h = 2 * Math.sqrt(0.0196 - d * d); add(bm, gBox(0.006, h, 0.006), X(mT(d * 0.707, 1.05 + q * d * 0.8, 0.306), mRZ(q * 0.72)), [104, 72, 40], 0.1, 0.03); }
  add(bm, gTorus(0.13, 0.014, 22, 5), X(mT(0, 1.05, 0.302), mRX(Math.PI / 2), mS(1, 1, 1.3)), gold, 0.55);
  add(bm, gCyl(0, 0.022, 0.06, 6), mT(0, 1.255, 0.292), gold, 0.55);
  /* a rosary from the belt */
  for (let i = 0; i < 11; i++) { const a = -1.2 + i * 0.24; add(bm, gSphere(0.011, 6, 4), mT(Math.sin(a) * 0.17, 0.885 - Math.cos(a) * 0.055 + 0.02, 0.305), [120, 30, 34]); }
  /* head: long and pale, sunken cheeks, blindfold, stitched mouth */
  add(hm, gCyl(0.06, 0.075, 0.12, 10), mT(0, 0.02, 0), skin);
  add(hm, gSphere(0.17, 14, 11), X(mT(0, 0.22, 0), mS(0.88, 1.22, 0.95)), skin);
  add(hm, gBox(0.15, 0.08, 0.12), X(mT(0, 0.075, 0.05), mRX(-0.1)), skin);
  add(hm, gCyl(0.012, 0.024, 0.075, 6), X(mT(0, 0.19, 0.163), mRX(-0.25)), [190, 176, 160]);
  for (const s of [-1, 1]) add(hm, gDisc(0.03, 0.05, 8, 1), X(mT(s * 0.09, 0.125, 0.125), mRY(s * 0.6), mRZ(s * 0.3)), [160, 146, 134], 0, 0.02);
  add(hm, gCyl(0.156, 0.156, 0.062, 16), X(mT(0, 0.265, 0.006), mS(0.97, 1, 1.06)), cloth);
  add(hm, gCyl(0.158, 0.158, 0.007, 16), X(mT(0, 0.24, 0.006), mS(0.97, 1, 1.06)), [96, 48, 116]);
  for (const s of [-1, 1]) { for (const q of [0.785, -0.785]) add(hm, gBox(0.008, 0.052, 0.004), X(mT(s * 0.058, 0.265, 0.17), mRZ(q)), gold, 0.7, 0.03); add(hm, gBox(0.008, 0.085, 0.003), X(mT(s * 0.06, 0.19, 0.155), mRX(-0.12)), [128, 16, 16], 0, 0.03); dot(hm, s * 0.06, 0.145, 0.15, 0.007, [128, 16, 16]); }
  add(hm, gBox(0.03, 0.16, 0.006), X(mT(0.075, 0.18, -0.17), mRZ(0.2)), cloth);
  add(hm, gBox(0.1, 0.007, 0.012), mT(0, 0.092, 0.122), [70, 26, 26], 0, 0.02);
  for (let i = 0; i < 7; i++) add(hm, gBox(0.005, 0.034, 0.008), X(mT(-0.045 + i * 0.015, 0.092, 0.126), mRZ(i % 2 ? 0.25 : -0.25)), [24, 18, 18], 0, 0.03);
  /* the crown: a gilded hoop of candles, wax run down his brow; the flames are his eyes */
  add(hm, gTorus(0.148, 0.013, 20, 5), X(mT(0, 0.36, 0), mS(1, 1, 1.02)), gold, 0.5);
  const lit = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + Math.PI / 8, x = Math.sin(a) * 0.148, z = Math.cos(a) * 0.15, h = [0.1, 0.07, 0.12, 0.08, 0.11, 0.085, 0.125, 0.075][i];
    add(hm, gCyl(0.017, 0.02, h, 7), mT(x, 0.365 + h / 2, z), [204, 190, 158]);
    add(hm, gSphere(0.013, 5, 4), X(mT(x * 1.1, 0.345, z * 1.1), mS(0.8, 1.8, 0.8)), [196, 182, 150]);
    const f = O(mesh(), B.head); f.pos = [x, 0.375 + h, z]; add(f.mesh, gSphere(0.016, 7, 6), X(mT(0, 0.018, 0), mS(0.8, 1.9, 0.8)), B.eye, 1.5); add(f.mesh, gSphere(0.008, 5, 4), mT(0, 0.012, 0), [255, 246, 214], 1.8, 0.02); lit.push(f);
  }
  B.parts.flames = lit;
  /* on the table: an open prayer book and a stub of candle */
  add(bm, gBox(0.27, 0.02, 0.19), X(mT(0.43, 0.782, 0.62), mRY(-0.25)), [70, 26, 30]);
  for (const s of [-1, 1]) { add(bm, gBox(0.12, 0.018, 0.17), X(mT(0.43, 0.8, 0.62), mRY(-0.25), mT(s * 0.062, 0, 0), mRZ(-s * 0.08)), [232, 222, 196]); for (let i = 0; i < 5; i++) add(bm, gBox(0.085, 0.002, 0.006), X(mT(0.43, 0.812, 0.62), mRY(-0.25), mT(s * 0.062, 0, -0.06 + i * 0.028), mRZ(-s * 0.08)), [90, 74, 62]); }
  dHands(B, skin, {len: 0.075, w: 0.017, nail: 0.018, nailCol: [150, 130, 110], rings: [1, -2], ringCol: gold});
  return B;
}
{ const f = bPriest; BOSS_BUILD.priest = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }
/* the candles flicker all the time, and go out one by one as he is hurt */
const _bossActs66 = bossActs;
bossActs = function (B, dt, frac, noSched) {
  _bossActs66(B, dt, frac, noSched);
  const L = B && B.parts && B.parts.flames; if (!L) return;
  const t = SC.t || 0, n = L.length, lit = frac === undefined || frac === null ? n : Math.max(1, Math.ceil(n * Math.max(0, Math.min(1, frac))));
  L.forEach((f, i) => { const on = (i * 3) % n < lit, k = on ? 1 + 0.16 * Math.sin(t * 11 + i * 2.1) + 0.1 * Math.sin(t * 23 + i) : 0.001; f.scl = [k, k * (1 + 0.12 * Math.sin(t * 7 + i * 1.7)), k]; });
};

Object.assign(ACTS, {
  ps_pray: [2.4, (B, k, s, o) => { o.L = 0.05 * sm(s * 2); o.hx = -0.24 * sm(s * 2) + 0.03 * Math.sin(k * 30) * s; o.eyeK = -0.3 * s; }],
  ps_whisper: [2.2, (B, k, s, o) => { o.L = 0.2 * sm(s * 1.8); o.hz = 0.16 * Math.sin(k * 9) * s; o.hy = 0.22 * Math.sin(k * 6) * s; o.eyeK = 0.35 * Math.abs(Math.sin(k * 34)) * s; }],
  ps_bless: [1.9, (B, k, s, o) => { o.L = -0.05 * s; o.hx = 0.08 * s; o.eyeK = 0.4 * s; }],
  ps_listen: [2.3, (B, k, s, o) => { o.hz = 0.34 * sm(s * 2); o.hy = 0.3 * sm(s * 2); o.L = 0.1 * sm(s * 2); o.eyeK = -0.2 * s; }],
  ps_raise: [1.45, (B, k, s, o, a) => { const r = seg(k, 0, 0.6), l = bump(k, 0.62, 1); o.L = -0.1 * r + 0.24 * l; o.hx = 0.28 * r - 0.35 * l; o.eyeK = r * 1.4; if (k > 0.62 && !a.fired) { a.fired = true; mgTone(196, 0.5, 'sawtooth', 0.08); mgTone(294, 0.5, 'sawtooth', 0.06); } }],
  ps_rapture: [2.1, (B, k, s, o) => { o.L = -0.12 * sm(s * 1.6); o.hx = 0.4 * sm(s * 1.6); o.hz = 0.07 * Math.sin(k * 40) * s; o.eyeK = 1.3 * s; }],
  ps_choke: [1.8, (B, k, s, o) => { o.L = 0.16 * s + 0.03 * Math.sin(k * 60) * s; o.hx = -0.28 * s; o.hy = 0.28 * Math.sin(k * 26) * s; o.eyeK = -0.75 * sm(s * 2); if (Math.floor(k * 16) % 5 === 1) o.tint = [40, 10, 50, 0.4 * s]; }]
});
for (const k of ['ps_pray', 'ps_whisper', 'ps_bless', 'ps_listen', 'ps_raise', 'ps_rapture', 'ps_choke']) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  ps_pray: both((k, s, sd) => ({t: [sd * 0.035, 1.2, 0.42], w: sm(s * 1.6), g: 0})),
  ps_whisper: one(1, (k, s) => ({t: [0.13, 1.18, 0.44], w: sm(s * 1.5), g: 0.15})),
  ps_bless: one(1, (k, s) => ({t: [0.2 + 0.07 * Math.sin(k * 12), 1.44 + 0.09 * Math.cos(k * 12), 0.44], w: sm(s * 1.6), g: 0.2})),
  ps_listen: one(-1, (k, s) => ({t: [-0.2, 1.66, 0.14], w: sm(s * 1.6), g: 0.25})),
  ps_raise: both((k, s, sd) => ({t: [sd * 0.44, 1.62, 0.3], w: k < 0.62 ? gseg(k, 0, 0.5) : 1 - gseg(k, 0.62, 1), g: 0})),
  ps_rapture: both((k, s, sd) => ({t: [sd * 0.52, 1.5, 0.28], w: sm(s * 1.6), g: 0})),
  ps_choke: both((k, s, sd) => ({t: [sd * 0.06, 1.14 + 0.02 * Math.sin(k * 40 + sd), 0.36], w: sm(s * 1.9), g: 0.7}))
});
PERSONA.priest = {idle: [['ps_whisper', 3], ['ps_pray', 3], ['ps_listen', 2], ['ps_bless', 2]], gloat: 'ps_rapture', pre: 'ps_raise', fail: 'ps_rapture', good: 'stagger', perfect: 'ps_choke', ms: 'ps_whisper'};
ACT_SIG.priest = 'ps_whisper';
FOCUS.priest = (B, o, t) => { o.L += 0.12; o.hz += 0.2 * Math.sin(t * 1.1); o.eyeK = 0.5 + 0.5 * Math.abs(Math.sin(t * 6)); };
MANGA.priest = {sfx: ['ヒソ…', 'ギリ…'], p2: 'tilt', roll: 0.05};

/* ---- room: a chapel whose windows have slipped off true ---- */
BG.priest = (w, m, anim) => {
  bgWall(w, [40, 34, 46], [84, 66, 40]);
  const glass = [[150, 40, 50], [50, 70, 150], [170, 130, 50], [60, 120, 84], [110, 50, 140]];
  for (const [x, r, h] of [[-2.15, 0.07, 1.5], [-1.08, -0.05, 1.75], [1.08, 0.06, 1.75], [2.15, -0.08, 1.5]]) {
    const F = (dx, dy) => X(mT(x, 1.95, WALL_Z + 0.06), mRZ(r), mT(dx, dy, 0));
    add(m, gBox(0.62, h, 0.03), F(0, -0.05), [24, 20, 26]); add(m, gDisc(0.31, 0.31, 18, 1), X(F(0, h / 2 - 0.05), mT(0, 0, 0.016)), [24, 20, 26]);
    const rows = 6; for (let j = 0; j < rows; j++) for (let i = 0; i < 3; i++) add(m, gQuad(0.165, h / rows - 0.02), X(F(-0.185 + i * 0.185, -h / 2 + (j + 0.5) * h / rows - 0.05), mT(0, 0, 0.02)), glass[(i * 2 + j * 3 + Math.round(x * 2) + 10) % 5], 0.42);
    add(m, gDisc(0.25, 0.25, 16, 1), X(F(0, h / 2 - 0.05), mT(0, 0, 0.022)), glass[(Math.round(x) + 5) % 5], 0.5, 0.01); add(m, gDisc(0.11, 0.11, 12, 1), X(F(0, h / 2 - 0.05), mT(0, 0, 0.026)), [230, 200, 120], 0.6, 0.02);
  }
  /* confession booths with a lit lattice, benches of candles */
  for (const s of [-1, 1]) {
    bgB(m, s * 1.62, 0.95, -2.72, 0.7, 1.5, 0.3, [58, 36, 26]); bgB(m, s * 1.62, 1.74, -2.7, 0.8, 0.08, 0.36, [84, 54, 34]);
    bgB(m, s * 1.62, 1.2, -2.56, 0.34, 0.42, 0.02, [150, 84, 34], 0.35);
    for (let i = -3; i <= 3; i++) for (const r of [0.785, -0.785]) add(m, gBox(0.012, 0.44 - Math.abs(i) * 0.075, 0.01), X(mT(s * 1.62 + i * 0.055, 1.2, -2.54), mRZ(r)), [44, 26, 18]);
  }
  for (let i = 0; i < 9; i++) { const x = -0.88 + i * 0.22, h = 0.12 + (i * 7 % 5) * 0.04; bgC(m, x, 0.86 + h / 2, -2.75, 0.03, 0.034, h, [226, 214, 186], 0, 7); bgS(m, x, 0.9 + h, -2.75, 0.022, [255, 190, 96], 1.7, 0.8, 1.9, 0.8); }
  bgB(m, 0, 0.82, -2.75, 2.1, 0.07, 0.24, [70, 44, 30]);
  /* the hanging censer */
  const cen = O(mesh(), null); cen.pos = [0.62, 3.1, -2.45]; cen.sway = 0.8;
  bgC(cen.mesh, 0, -0.45, 0, 0.005, 0.005, 0.9, [150, 124, 60]); bgS(cen.mesh, 0, -0.96, 0, 0.085, [176, 140, 60], 0.15, 1, 1.1, 1); bgS(cen.mesh, 0, -0.94, 0.07, 0.03, [255, 140, 60], 1.2);
  anim.push(cen);
};

/* ---- the entrance page: two arched panels like a diptych over a wide altar ---- */
Object.assign(MANGA_SHOT, {chest: {pos: [0.05, 1.12, -0.62], tgt: [0, 1.05, -1.2], fov: 0.5, fovH: 1.0}, crown: {pos: [0.32, 2.08, -0.72], tgt: [0, 1.72, -1.42], fov: 0.56, fovH: 1.0}, altar: {pos: [0.06, 1.34, 0.1], tgt: [0, 1.62, -1.45], fov: 0.84, fovH: 1.15}});
MG2.priest = {acc: [236, 122, 28], tone: 'linesV', layout: 'altar', bub: 'gothic', name: 'altar', exit: 'fog', paper: 'priest', slow: 1.15,
  beats: [{shot: 'crown', lines: 'halo', act: 'ps_pray', ms: 780, sfx: ['ゴーン…', 'sx-chant', 50, 22, 0.8], snd: 'mg_bell'},
    {shot: 'chest', lines: 'halo', act: 'ps_whisper', ms: 820, line: true, sfx: ['ヒソ…', 'sx-chant', 66, 82, 0.75], snd: 'mg_hiss'},
    {shot: 'altar', lines: 'focusHi', act: 'ps_rapture', sig: 1, sfx: ['ギリ…', 'sx-chant big', 24, 50, 1], snd: 'mg_bell', fx: 'sparkle'}]};
MG_LAYOUT.altar = {ph: [arch(3, 1.5, 45, 44), arch(52, 1.5, 45, 44), LR(0, 49, 100, 51)], la: [arch(1, 2, 22, 96), arch(25, 2, 22, 96), LR(50, 0, 50, 100)]};
NAME_HTML.altar = (id, ep) => `<div class="ep">✠ ${ep} ✠</div><div class="nm h">${t('b_' + id)}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-priest{background:radial-gradient(circle at 50% 0,rgba(236,150,60,.35),transparent 55%),repeating-linear-gradient(90deg,#d9cdb4 0 34px,#d2c5aa 34px 36px)}
#cine.mgs-priest .mp2.pl{filter:drop-shadow(0 0 0 #000) drop-shadow(0 5px 0 rgba(60,20,70,.45))}
#cine.mg2 .sx-chant{color:#f7e6c4!important;-webkit-text-stroke:6px #2a1030!important;font-family:"Hiragino Mincho ProN","Noto Serif CJK JP",serif!important;letter-spacing:.12em!important;--sr:0deg}
#cine.mg2 .sx-chant.big{font-size:clamp(34px,11vw,78px)}#cine.land .sx-chant.big{font-size:calc(clamp(36px,6vw,92px) * var(--fs,1))!important}
#cine.mg2 .bb-gothic{background:#f6ecd4!important;border:3px double #4a1c58!important;border-radius:50% 50% 8px 8px / 26px 26px 8px 8px!important;padding:16px 16px 10px!important;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}
#cine.mg2 .nm-altar{background:linear-gradient(180deg,#3a1646,#1c0a24);border:2px solid #c9a24a;box-shadow:0 0 0 4px #1c0a24,0 0 0 5px #c9a24a;padding:8px 22px 12px;align-items:center!important}
#cine.mg2 .nm-altar .nm{color:#f7e2b0;padding:0!important;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}
#cine.mg2 .nm-altar .ep{color:#d9b46a;letter-spacing:.2em;padding:0 0 2px!important;font-size:12px!important}
.tg-bx{display:grid;gap:10px;width:100%}
.tg-box{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:54px;padding:8px 12px;border-radius:12px;background:linear-gradient(180deg,#4a2f20,#2c1a11);border:2px solid #7a5532;color:#f3e6cc;font-size:15px;line-height:1.35;cursor:pointer}
.tg-box b{flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:#1c110a;border:2px solid #c9a24a;color:#f1cf86;font-size:15px}
.tg-box .r{margin-left:auto;font-size:22px;min-width:26px;text-align:center}
.tg-box:disabled{cursor:default;color:#f3e6cc}.tg-box.no{opacity:.45}.tg-box.tr{border-color:#4fbf7a}.tg-box.ly span{text-decoration:line-through;text-decoration-color:#d0503f}
.tg-box.hit{box-shadow:0 0 18px #ffd36b88;border-color:#ffd36b}
@media (orientation:landscape) and (max-height:500px){.tg-bx{grid-template-columns:1fr 1fr;gap:6px}.tg-box{min-height:44px;padding:5px 8px;font-size:13px;gap:7px}.tg-box b{width:26px;height:26px;font-size:13px}.tg-box .r{min-width:20px;font-size:18px}}`; document.head.appendChild(s); })();

/* ---- voice and score ---- */
VOICE2.priest = {f0: 96, src: 'choir', dur: 0.15, fk: 0.86, breath: 1, lp: 2600, rev: 0.6, glide: -0.05, jit: 0.12, vol: 0.5};
TTS_PREF.priest = ['m', 0.45, 0.8];
VO_FX.priest = {gain: 1.15, rate: 0.95, chorus: 2, low: 3, lp: 5200, rev: 0.6};
DMP.priest = {gain: 1.3, root: 65.4, sc: [0, 1, 3, 5, 7, 8, 11], bpm: 58, bar: 6, drone: ['sawtooth', 460, 0.03, 1], choir: 1, toll: 1, bass: [0, 3], lead: ['acc', 0.34, 1]};

/* ---- his attack: sew the mouth shut, hole by hole ----
   the lit hole is where the needle goes next; the hole opposite is false. From the fourth stitch he starts to lie:
   the light can jump to the other row a moment after it appears */
BOSS_QTE.priest = {id: 'sermon', icon: '🪡', kind: 'stitch'};
MG_IDS.push('stitch');
MG.stitch = {
  btns: null,
  init(g) { g.n = 9; g.i = 0; g.err = 0; g.pts = []; g.T = 9200 * Math.sqrt(g.k); g.r = clampN(20 * g.k, 15, 30); g.open = 1; g.words = []; g.nw = 200; g.cool = 0; this.next(g); },
  next(g) { g.row = R01() < 0.5 ? 0 : 1; g.born = g.e; g.flip = g.i >= 3 && R01() < (g.easy ? 0.2 : 0.42) ? 260 + R01() * 190 : 0; g.ok = !g.flip; g.shown = g.flip ? 1 - g.row : g.row; },
  hole(g, i, row) {
    const x = 42 + i * 27, k = (x - 150) / 118, arc = Math.sqrt(Math.max(0, 1 - k * k)), tk = (g.ended ? g.endE : g.e) * 0.001;
    const gap = i < g.i ? 4 : 13 + arc * (17 + 7 * Math.sin(tk * 4.4)), y = 104 + 5 * Math.sin(tk * 2.1) + (row ? gap : -gap) - arc * 2 * (row ? -1 : 1);
    return [x + 5 * Math.sin(tk * 1.6), y];
  },
  step(g, dt) {
    if (g.flip && g.e - g.born > g.flip) { g.flip = 0; g.shown = g.row; g.ok = true; mgTone(330, 0.06, 'square', 0.12); }
    if (g.e > g.nw) { g.nw = g.e + 330; const W = ['…', '罪', '✠', 'amen', '信', '赦', '嘘', 'lie']; g.words.push({s: W[rnd(W.length)], t: g.e, x: 90 + R01() * 120, v: R01() - 0.5}); if (g.words.length > 14) g.words.shift(); }
  },
  put(g, row) {
    if (g.ended || g.e < g.cool) return;
    if (row === g.row && g.ok) { g.pts.push(row); const [x, y] = this.hole(g, g.i, row); g.i++; mgOk(Math.min(6, g.i)); mgPop(g, '✓', x, y - 12); if (g.i >= g.n) g.end(g.err === 0 && g.e < g.T * 0.86 ? 'perfect' : 'good'); else this.next(g); }
    else { g.err++; g.cool = g.e + 420; const [x, y] = this.hole(g, g.i, row); mgBad(); mgPop(g, '✕', x, y - 12, '#ff6b5a'); if (g.err >= 3) g.end('fail'); else this.next(g); }
  },
  at(g, x, y, r) { let b = -1, bd = r; for (const row of [0, 1]) { const [hx, hy] = this.hole(g, g.i, row), d = Math.hypot(x - hx, (y - hy) * 0.9); if (d < bd) { bd = d; b = row; } } return b; },
  down(g, x, y) { const b = this.at(g, x, y, g.r + 12); if (b >= 0) this.put(g, b); g.px = x; g.py = y; },
  move(g, x, y, pd) { g.px = x; g.py = y; if (!pd) return; const b = this.at(g, x, y, g.r * 0.6); if (b >= 0 && b === g.shown) this.put(g, b); },
  key(g, c, dn) { if (!dn) return; if (c === 'ArrowUp' || c === 'KeyW') this.put(g, 0); if (c === 'ArrowDown' || c === 'KeyS') this.put(g, 1); },
  timeout: () => 'fail',
  draw(g, c) {
    mgBg(c, '#2a1c30', '#0d0811');
    const L = i => this.hole(g, i, 0), U = i => this.hole(g, i, 1);
    /* the words he is getting out */
    for (const w of g.words) { const k = (g.e - w.t) / 1500; if (k > 1) continue; mgTx(c, w.s, w.x + w.v * 80 * k, 100 - k * 95, 12 + 6 * k, `rgba(255,190,110,${0.5 * (1 - k)})`); }
    /* lips and the dark between them */
    const lip = (f, off) => { c.beginPath(); for (let i = -1; i <= g.n; i++) { const [x, y] = f(clampN(i, 0, g.n - 1)); const X0 = i < 0 ? 18 : i >= g.n ? 282 : x, Y0 = i < 0 || i >= g.n ? 104 : y + off; i < 0 ? c.moveTo(X0, Y0) : c.lineTo(X0, Y0); } };
    c.fillStyle = '#140406'; c.beginPath(); c.moveTo(18, 104); for (let i = 0; i < g.n; i++) c.lineTo(...L(i)); c.lineTo(282, 104); for (let i = g.n - 1; i >= 0; i--) c.lineTo(...U(i)); c.closePath(); c.fill();
    c.fillStyle = '#e9dcbc'; for (let i = g.i; i < g.n - 1; i++) { const [x, y] = L(i), [x2, y2] = U(i); mgRR(c, x + 6, y + 6, 14, 8, 3); c.fill(); mgRR(c, x2 + 6, y2 - 14, 14, 8, 3); c.fill(); }
    c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = 17; c.strokeStyle = '#8a5a58'; lip(L, -5); c.stroke(); lip(U, 5); c.stroke();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,220,200,.18)'; lip(L, -10); c.stroke();
    /* holes, thread, needle */
    for (let i = 0; i < g.n; i++) for (const r of [0, 1]) { const [x, y] = this.hole(g, i, r); c.fillStyle = '#2a1210'; c.beginPath(); c.arc(x, y + (r ? 4 : -4), 3.6, 0, 7); c.fill(); }
    c.strokeStyle = '#efe6d2'; c.lineWidth = 2.2; c.beginPath(); g.pts.forEach((r, i) => { const [x, y] = this.hole(g, i, r), [x2, y2] = this.hole(g, i, 1 - r); c.moveTo(x, y); c.lineTo(x2, y2); if (i + 1 < g.pts.length) { const [x3, y3] = this.hole(g, i + 1, g.pts[i + 1]); c.moveTo(x2, y2); c.lineTo(x3, y3); } }); c.stroke();
    if (!g.ended && g.i < g.n) {
      const pu = 0.5 + 0.5 * Math.sin(g.e * 0.012), [x, y0] = this.hole(g, g.i, g.shown), y = y0 + (g.shown ? 4 : -4), [fx, fy] = this.hole(g, g.i, 1 - g.shown);
      const gl = c.createRadialGradient(x, y, 1, x, y, 20); gl.addColorStop(0, 'rgba(255,214,110,.95)'); gl.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill();
      c.strokeStyle = '#ffe08a'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 8 + 3 * pu, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(220,80,70,.65)'; c.lineWidth = 1.6; c.beginPath(); c.arc(fx, fy + (g.shown ? -4 : 4), 7, 0, 7); c.stroke();
      const ny = y + (g.shown ? 34 : -34); c.strokeStyle = '#dfe6ee'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x, y + (g.shown ? 12 : -12)); c.lineTo(x + 5, ny); c.stroke();
      mgTx(c, g.shown ? '▲' : '▼', x + 5, ny + (g.shown ? 8 : -8), 9, '#dfe6ee');
    }
    for (let i = 0; i < 3; i++) mgTx(c, '✕', 262 + i * 13, 14, 12, i < g.err ? '#ff6b5a' : 'rgba(255,255,255,.18)');
    mgTx(c, g.i + '/' + g.n, 20, 14, 12, '#ffd36b'); mgTx(c, t('mg_sew'), 150, 190, 11, 'rgba(255,255,255,.45)');
  }
};

/* ---- his table game: boxes that lie. Exactly one sentence is true, and only one box can hold the coin ---- */
TG_SIG.priest = 'boxes'; TG_ICON.boxes = '⚱️'; TG_BOTP.boxes = 0.8; TG_PEN.priest = 'sin';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'boxes');
const TB_NAMES = {zh: ['甲', '乙', '丙', '丁'], en: ['A', 'B', 'C', 'D'], ja: ['甲', '乙', '丙', '丁']};
const tbName = i => (TB_NAMES[lang] || TB_NAMES.en)[i];
function tbTruth(s, i, coin, T) { switch (s.k) { case 'here': return coin === i; case 'not': return coin !== i; case 'at': return coin === s.a; case 'nat': return coin !== s.a; case 'or': return coin === s.a || coin === s.b; case 'true': return T[s.a]; case 'lie': return !T[s.a]; } }
/* every (coin, which one is true) that is consistent */
function tbWorlds(st) { const n = st.length, W = []; for (let c = 0; c < n; c++) for (let j = 0; j < n; j++) { const T = st.map((_, i) => i === j); if (st.every((s, i) => tbTruth(s, i, c, T) === T[i])) W.push([c, j]); } return W; }
/* v74: easier — three boxes that speak only about the coin; no "that one lies" any more. Four boxes only at stage 5 and later */
function tbMake(n, or) {
  for (let q = 0; q < 4000; q++) {
    const st = Array.from({length: n}, (_, i) => {
      const o = shuffle(Array.from({length: n}, (_, j) => j).filter(j => j !== i)), k = pick(or ? ['here', 'not', 'at', 'nat', 'or'] : ['here', 'not', 'at', 'nat']);
      return {k, a: o[0], b: o[1]};
    });
    if (new Set(st.map(s => s.k)).size < Math.min(3, n)) continue;
    const W = tbWorlds(st); if (W.length === 1) return {st, coin: W[0][0], t: W[0][1]};
  }
  return {st: [{k: 'here'}, {k: 'not'}, {k: 'nat', a: 0}], coin: 1, t: 2};
}
const tbText = s => t('tb_' + s.k, {x: s.a === undefined ? '' : tbName(s.a), y: s.b === undefined ? '' : tbName(s.b)});
TGAMES.boxes = function (done) {
  const area = tgEl('area'), lv = tgS(), G = tbMake(lv >= 5 ? 4 : 3, lv >= 4), n = G.st.length; window.__tb = G;
  const gone = tgIntel() ? pick(G.st.map((_, i) => i).filter(i => i !== G.coin)) : -1;
  area.innerHTML = `<div class="tg-bx">${G.st.map((s, i) => `<button class="tg-box ${i === gone ? 'no' : ''}" data-b="${i}"><b>${tbName(i)}</b><span>「${esc(tbText(s))}」</span><i class="r"></i></button>`).join('')}</div>`;
  tgMsg(gone >= 0 ? t('tg_boxes_tip', {x: tbName(gone)}) : t('tg_boxes_go')); tgBtns([]);
  const go = i => {
    const bs = [...area.querySelectorAll('.tg-box')]; if (bs[0].disabled) return; bs.forEach(b => b.disabled = true); sfx('clink');
    bs[i].querySelector('.r').textContent = '…';
    later(() => {
      bs.forEach((b, j) => { b.classList.add(j === G.t ? 'tr' : 'ly'); b.querySelector('.r').textContent = j === G.coin ? '🪙' : ''; if (j === G.coin) b.classList.add('hit'); });
      const win = i === G.coin; sfx(win ? 'coin' : 'empty'); tgMsg(win ? t('tg_boxes_yes') : t('tg_boxes_no', {x: tbName(G.coin)}), win ? 'good' : 'bad'); tgBtns([[t('tb_next'), () => done(win), 'go']]);
    }, 600);
  };
  area.querySelectorAll('.tg-box').forEach(b => b.onclick = () => go(+b.dataset.b));
};
if (devUnlocked()) devUnlockAll();

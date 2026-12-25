/* ---------- v77: the Writer's body, his stage, entrance, the show, attack and table game ---------- */
/* a playwright whose head has become his typewriter: round glasses, keys for teeth, a page that never stops growing out of the top */
function bWriter() {
  const blk = [30, 30, 38], red = [176, 34, 46], paper = [238, 228, 204], met = [64, 92, 96], dk = [24, 30, 34], ink = [22, 24, 40], brass = [214, 172, 90];
  const c = {w: 0.74, coat: blk, sleeve: [40, 40, 52], skin: [206, 190, 170], hand: [214, 198, 178], neck: [30, 30, 38], eye: [255, 214, 120]}, B = bossShell(c), hm = B.head.mesh, bm = B.body.mesh; B.handCol = [214, 198, 178];
  add(bm, gLathe([[0.37, 0.6], [0.33, 0.8], [0.31, 1.05], [0.31, 1.2], [0.2, 1.34], [0.1, 1.42]], 14), mS(0.95, 1, 0.64), blk);
  /* turtleneck, and a long scarf thrown over one shoulder */
  for (let i = 0; i < 3; i++) add(bm, gTorus(0.1 - 0.006 * i, 0.022, 16, 6), mT(0, 1.33 + i * 0.03, 0.01), [44, 44, 54]);
  add(bm, gTorus(0.15, 0.05, 18, 8), X(mT(0, 1.29, 0.03), mRX(0.18), mS(1.1, 1, 0.9)), red);
  add(bm, gBox(0.13, 0.56, 0.035), X(mT(0.13, 1.0, 0.24), mRZ(0.08), mRX(-0.1)), red, 0, 0.03); add(bm, gBox(0.12, 0.4, 0.03), X(mT(-0.17, 1.08, 0.235), mRZ(-0.2), mRX(-0.1)), [150, 26, 38], 0, 0.02);
  for (let i = 0; i < 5; i++) add(bm, gBox(0.012, 0.06, 0.012), mT(0.09 + i * 0.026, 0.7, 0.265), [206, 60, 66], 0, 0.04);
  for (let i = 0; i < 4; i++) add(bm, gBox(0.134, 0.014, 0.037), X(mT(0.13 + (-0.02 + i * 0.012), 1.18 - i * 0.12, 0.243), mRZ(0.08), mRX(-0.1)), [226, 196, 150], 0, 0.05);
  /* the machine */
  add(hm, gBox(0.36, 0.2, 0.25), mT(0, 0.17, -0.02), met); add(hm, gBox(0.31, 0.09, 0.22), mT(0, 0.3, -0.03), met); add(hm, gBox(0.36, 0.09, 0.12), X(mT(0, 0.075, 0.13), mRX(0.45)), dk);
  for (const s of [-1, 1]) { add(hm, gBox(0.012, 0.19, 0.255), mT(s * 0.176, 0.17, -0.02), brass, 0, 0.01); add(hm, gCyl(0.03, 0.03, 0.014, 14), X(mT(s * 0.185, 0.2, -0.02), mRZ(Math.PI / 2)), dk, 0, 0.02); }
  add(hm, gBox(0.12, 0.018, 0.006), mT(0, 0.296, 0.082), brass, 0, 0.03);
  for (const s of [-1, 1]) { add(hm, gDisc(0.058, 0.058, 20, 1), mT(s * 0.078, 0.215, 0.112), [30, 22, 16], 0, 0.03); add(hm, gTorus(0.06, 0.009, 22, 5), X(mT(s * 0.078, 0.215, 0.118), mRX(Math.PI / 2)), brass, 0, 0.05); add(hm, gSphere(0.021, 9, 6), mT(s * 0.074, 0.213, 0.118), B.eye, 1.25, 0.06); }
  add(hm, gBox(0.03, 0.009, 0.008), mT(0, 0.222, 0.12), brass, 0, 0.05);
  /* beret */
  add(hm, gSphere(0.12, 14, 8), X(mT(0.13, 0.43, -0.01), mRZ(-0.34), mS(1.15, 0.4, 1.05)), [120, 24, 36], 0, 0.04); add(hm, gCyl(0.008, 0.01, 0.04, 6), mT(0.15, 0.487, -0.01), [120, 24, 36], 0, 0.05);
  /* what moves: the carriage with its page, and the keys */
  const car = O(mesh(), B.head); car.pos = [0, 0.365, -0.05]; const cm = car.mesh;
  add(cm, gCyl(0.042, 0.042, 0.42, 14), mRZ(Math.PI / 2), [26, 26, 30]); for (const s of [-1, 1]) add(cm, gCyl(0.055, 0.055, 0.035, 14), X(mT(s * 0.225, 0, 0), mRZ(Math.PI / 2)), [206, 164, 84]); add(cm, gCyl(0.007, 0.007, 0.12, 6), X(mT(-0.28, 0.035, 0.05), mRZ(0.9)), [210, 210, 216]);
  const pg = O(mesh(), car); pg.pos = [-0.02, 0, -0.035]; const pm = pg.mesh; add(pm, gBox(0.25, 0.3, 0.006), X(mT(0, 0.165, 0), mRX(-0.12)), paper, 0, 0.01);
  for (let i = 0; i < 7; i++) add(pm, gBox([0.18, 0.2, 0.13, 0.19, 0.16, 0.2, 0.09][i], 0.008, 0.004), X(mT([-0.02, 0, -0.045, -0.005, -0.02, 0, -0.06][i], 0.28 - i * 0.034, 0.02 - i * 0.0042), mRX(-0.12)), i === 3 ? red : [70, 66, 70], 0, 0.05);
  const keys = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const k = O(mesh(), B.head); k.pos = [-0.135 + i * 0.045 + (r ? 0.012 : 0), 0.092 - r * 0.034, 0.168 + r * 0.03]; k.y0 = k.pos[1]; add(k.mesh, gCyl(0.016, 0.018, 0.02, 9), mRX(0.5), i === 3 && r === 0 ? red : paper, 0, 0.06); keys.push(k); }
  B.parts.wr = {car, pg, keys, n: 0, page: 1};
  /* his table: pages, an ink pot with a quill, a clapper board */
  for (let i = 0; i < 4; i++) add(bm, gBox(0.2, 0.004, 0.27), X(mT(-0.5 + i * 0.02, 0.772 + i * 0.005, 0.5), mRY(0.25 + i * 0.09)), i % 2 ? paper : [224, 212, 186]);
  for (let i = 0; i < 6; i++) add(bm, gBox(0.13, 0.003, 0.006), X(mT(-0.44 + Math.sin(0.5) * (i * 0.03 - 0.08), 0.792, 0.5 + Math.cos(0.5) * (i * 0.03 - 0.08)), mRY(0.52)), [80, 74, 78], 0, 0.05);
  add(bm, gCyl(0.035, 0.045, 0.06, 12), mT(-0.26, 0.8, 0.58), ink); add(bm, gCyl(0.022, 0.022, 0.012, 10), mT(-0.26, 0.836, 0.58), brass); add(bm, gCyl(0.003, 0.004, 0.2, 5), X(mT(-0.235, 0.93, 0.57), mRZ(-0.25)), [230, 224, 214]); add(bm, gBox(0.035, 0.12, 0.004), X(mT(-0.215, 0.985, 0.567), mRZ(-0.25)), [206, 60, 66]);
  const cb = X(mT(0.5, 0.86, 0.48), mRY(-0.35), mRX(-0.3)); add(bm, gBox(0.28, 0.18, 0.015), cb, [32, 32, 36]); add(bm, gBox(0.24, 0.004, 0.018), X(cb, mT(0, 0.03, 0)), paper, 0, 0.03); add(bm, gBox(0.24, 0.004, 0.018), X(cb, mT(0, -0.02, 0)), paper, 0, 0.03);
  const clp = O(mesh(), B.body); clp.pos = [0.5 - 0.13, 0.86 + 0.088, 0.48 - 0.07]; clp.rot = [-0.3, -0.35, 0.3]; for (let i = 0; i < 7; i++) add(clp.mesh, gBox(0.04, 0.036, 0.02), mT(0.02 + i * 0.04, 0.02, 0), i % 2 ? [32, 32, 36] : paper, 0, 0.03); B.parts.wr.clp = clp;
  B.pcam = {pos: [0.16, 1.72, -0.5], tgt: [0, 1.66, -1.45], fov: 0.6};
  dHands(B, [214, 198, 178], {len: 0.09, w: 0.013, nail: 0.01, nailCol: [40, 40, 70], rings: [1], ringCol: brass});
  return B;
}
{ const f = bWriter; BOSS_BUILD.writer = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }

const WM = {type: 0, clap: 0, shift: 0};
const _bossActs77 = bossActs;
bossActs = function (B, dt) {
  const r = _bossActs77.apply(this, arguments), W = B && B.parts && B.parts.wr; if (!W) return r;
  const t = SC.t || 0, a = B.act && /^w_(type|scrawl)$/.test(B.act.id) ? 1 : 0; WM.type += (a - WM.type) * Math.min(1, dt * 10); W.n += dt * (0.5 + WM.type * 9);
  const c = (W.n % 7) / 7, back = c > 0.93 ? (1 - c) / 0.07 : c / 0.93; W.car.pos[0] = 0.05 - back * 0.1; W.pg.rot = [0.03 * Math.sin(t * 1.3), 0, 0.02 * Math.sin(t * 0.9)];
  W.keys.forEach((k, i) => { k.pos[1] = k.y0 - 0.011 * WM.type * Math.max(0, Math.sin(t * 34 + i * 2.7)) - (B.wrGrin ? 0.004 * Math.sin(t * 30 + i) : 0); });
  WM.clap = Math.max(0, WM.clap - dt * 1.6); W.clp.rot[2] = 0.3 * (1 - Math.min(1, WM.clap * 3)); return r;
};
Object.assign(ACTS, {
  w_type: [1.7, (B, k, s, o) => { o.L = 0.13 * sm(s * 2); o.hx = -0.12 * sm(s * 2); o.hy = 0.05 * Math.sin(k * 20) * s; o.eyeK = 0.3 * s; }],
  w_scrawl: [1.2, (B, k, s, o) => { o.L = 0.2 * sm(s * 2); o.hx = -0.32 * sm(s * 2); o.hy = -0.3 * sm(s * 2) + 0.05 * Math.sin(k * 40) * s; o.eyeK = 1 * s; }],
  w_glasses: [1.8, (B, k, s, o) => { o.hx = 0.12 * s; o.hz = 0.1 * s; o.eyeK = 0.9 * bump(k, 0.4, 0.7); }],
  w_read: [2.4, (B, k, s, o) => { o.hx = -0.26 * sm(s * 2); o.hy = 0.28 * Math.sin(k * Math.PI * 4) * s; }],
  w_think: [2.2, (B, k, s, o) => { o.hz = 0.26 * sm(s * 1.6); o.hx = 0.16 * s; o.hy = -0.2 * s; }],
  w_bow: [2.0, (B, k, s, o) => { o.L = 0.42 * sm(s * 1.8); o.hx = -0.25 * s; o.eyeK = -0.3 * s; }],
  w_direct: [1.5, (B, k, s, o, a) => { const r = seg(k, 0, 0.4), l = bump(k, 0.42, 0.85); o.L = -0.1 * r + 0.26 * l; o.hx = 0.18 * r - 0.2 * l; o.eyeK = 1.1 * r; if (k > 0.46 && !a.fired) { a.fired = true; WM.clap = 1; sfx('w_clap'); } }],
  w_laugh: [1.7, (B, k, s, o, a) => { o.hx = 0.2 * s; o.hz = 0.1 * Math.sin(k * 30) * s; o.by = 0.014 * Math.sin(k * 30) * s; o.eyeK = 0.8 * s; if (k > 0.1 && !a.fired) { a.fired = true; sfx('w_keys'); } }],
  w_jam: [2.0, (B, k, s, o) => { o.hz = 0.22 * Math.sin(k * 44) * s * (1 - k); o.hx = 0.24 * s; o.L = -0.18 * s; o.eyeK = 1.2 * Math.abs(Math.sin(k * 26)) * s; }]
});
for (const k of ['w_type', 'w_scrawl', 'w_glasses', 'w_read', 'w_think', 'w_bow', 'w_direct', 'w_laugh', 'w_jam']) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  w_type: both((k, s, sd) => ({t: [sd * 0.17, 1.47 + 0.035 * Math.sin(k * 60 + sd * 1.6), 0.42], w: sm(s * 2), g: 0.3})),
  w_scrawl: one(-1, (k, s) => ({t: [-0.4 + 0.07 * Math.sin(k * 40), 0.84, 0.58], w: sm(s * 2), g: 0.9})),
  w_glasses: one(1, (k, s) => ({t: [0.16, 1.62, 0.3], w: sm(s * 1.8), g: 0.6})),
  w_read: one(-1, (k, s) => ({t: [-0.2, 1.16, 0.5], w: sm(s * 1.7), g: 0.7})),
  w_think: one(1, (k, s) => ({t: [0.12, 1.44, 0.34], w: sm(s * 1.7), g: 0.8})),
  w_bow: one(1, (k, s) => ({t: [0.05, 1.1, 0.4], w: sm(s * 1.8), g: 0.2})),
  w_direct: one(1, (k, s) => ({t: k < 0.42 ? [0.3, 1.78, 0.2] : [0.16, 1.2, 0.72], w: sm(s * 2), g: k < 0.42 ? 0.2 : 0.7})),
  w_laugh: both((k, s, sd) => ({t: [sd * 0.4, 1.24, 0.4], w: sm(s * 1.7), g: 0})),
  w_jam: both((k, s, sd) => ({t: [sd * 0.24, 1.6 + 0.03 * Math.sin(k * 40), 0.2], w: sm(s * 2.2), g: 0.5}))
});
PERSONA.writer = {idle: [['w_type', 3], ['w_read', 3], ['w_glasses', 2], ['w_think', 3]], gloat: 'w_bow', pre: 'w_direct', fail: 'w_laugh', good: 'stagger', perfect: 'w_jam', ms: 'w_direct'};
ACT_SIG.writer = 'w_type';
FOCUS.writer = (B, o, t) => { o.L += 0.12; o.hy += 0.12 * Math.sin(t * 1.8); o.hx -= 0.08; o.eyeK = 0.5 + 0.4 * Math.abs(Math.sin(t * 4)); };
MANGA.writer = {sfx: ['カタ…', 'カチンッ'], p2: 'w_type', roll: 0.03};

/* ---- the show: lights down, the clapper, one scene after another ---- */
const wrLight = on => { let e = document.querySelector('.wrspot'); if (on && !e) { e = document.createElement('div'); e.className = 'wrspot'; $('table').appendChild(e); anim(e, [{opacity: 0}, {opacity: 1}], 260, {fill: 'none'}); } else if (!on && e) { anim(e, [{opacity: 1}, {opacity: 0}], 260, {fill: 'forwards'}); setTimeout(() => e.remove(), D(280)); } };
async function wrOpen() { if (BOT || !SC.boss) return; bossAct('w_direct', true); wrLight(true); atkBanner(`<small>${esc(t('wr_act', {n: S.sc.no}))}</small><b class="h">${esc(t('wr_action'))}</b>`, 'pre', 900); await wait(860); }
function wrClose(lost, dealt) { if (BOT) return; wrLight(false); sfx(lost > 0 && lost >= dealt ? 'w_boo' : 'w_applause'); if (SC.boss) bossAct(lost > dealt ? 'w_bow' : dealt > 0 ? 'w_jam' : 'w_think', true); }
/* a scene without a gun: a thing passes between the two of you. The shell pops out unused */
async function wrProp(a, n, land) {
  if (BOT || !SC.boss) return land();
  const sh = glShell(a.sh === 1), p0 = V3.add(CHAMBER(), [0, 0.04, 0]); sh.scl = [1.3, 1.3, 1.3]; sh.pos = p0.slice(); SC.props.push(sh); sfx('cock'); tween(520, q => { sh.pos = V3.add(p0, [0.5 * q, 0.42 * Math.sin(q * Math.PI) - 0.05 * q, 0.35 * q]); sh.rot = [q * 9, q * 5, 0]; }, ease.lin).then(() => killProp(sh));
  if (a.cut) { const r = land(); sfx('w_strike'); await wait(480); return r; }
  const him = [0, 1.5, -0.98], me = [0.1, 0.86, 0.9], take = a.k[1] === 's', k = take ? 'pills' : 'beer', o = take ? wrSack() : propMesh(k), to = a.k[0] === 'h' ? him : me, from = take ? (a.k[0] === 'h' ? me : [0.3, 1.0, -0.7]) : V3.add(to, [0.34, -0.5, 0.2]); o.scl = [1.1, 1.1, 1.1]; o.pos = from.slice(); SC.props.push(o);
  if (a.k[0] === 'h') bossAct(take ? 'w_read' : 'w_glasses', true); sfx(take ? 'u_mirror' : 'm_hover');
  await tween(480, q => { o.pos = V3.add(V3.lerp(from, to, q), [0, Math.sin(q * Math.PI) * 0.14, 0]); o.rot = [take ? 0 : -1.1 * q, q * 2, 0]; }); const r = land(); if (!take) sfx('gl_gulp'); else sfx('w_flip'); await wait(420); killProp(o); return r;
}
function wrSack() { const o = O(mesh()); add(o.mesh, gSphere(0.075, 10, 8), X(mT(0, 0, 0), mS(1.1, 0.95, 0.9)), [138, 92, 52]); add(o.mesh, gCyl(0.024, 0.042, 0.035, 8), mT(0, 0.075, 0), [96, 64, 38]); add(o.mesh, gTorus(0.03, 0.007, 10, 4), mT(0, 0.062, 0), [214, 166, 76]); return o; }
const _abortCine77 = abortCine;
abortCine = function () { const e = document.querySelector('.wrspot'); if (e) e.remove(); return _abortCine77.apply(this, arguments); };
const _resetScene77 = resetScene;
resetScene = function () { const e = document.querySelector('.wrspot'); if (e) e.remove(); return _resetScene77.apply(this, arguments); };

/* ---- room: an empty theatre, a painted town under a painted moon ---- */
BG.writer = (w, m, anim) => {
  bgWall(w, [40, 26, 34], [80, 44, 40]);
  bgB(m, 0, 1.9, -2.78, 3.0, 2.0, 0.02, [38, 52, 84]); add(m, gDisc(0.2, 0.2, 24, 2), mT(0.85, 2.5, -2.74), [244, 232, 190], 0.6); for (const [x, y] of [[-1.1, 2.6], [-0.5, 2.72], [0.2, 2.55], [0.5, 2.74], [-0.8, 2.45]]) bgS(m, x, y, -2.76, 0.012, [240, 236, 210], 1);
  for (const [x, h, wd, col] of [[-1.15, 0.95, 0.42, [58, 64, 92]], [-0.7, 1.3, 0.36, [72, 70, 100]], [-0.3, 0.8, 0.4, [54, 60, 88]], [0.35, 1.05, 0.44, [66, 66, 96]], [0.8, 0.75, 0.4, [54, 60, 88]], [1.2, 1.2, 0.36, [72, 70, 100]]]) { bgB(m, x, 0.9 + h / 2, -2.7, wd, h, 0.03, col); add(m, gCyl(0, wd * 0.62, 0.2, 4), X(mT(x, 1.0 + h, -2.7), mS(1, 1, 0.1), mRY(Math.PI / 4)), [90, 44, 56]); for (let r = 0; r < Math.floor(h / 0.28); r++) for (const q of [-1, 1]) if ((r * 3 + q + Math.round(x * 10)) % 3) bgB(m, x + q * wd * 0.22, 1.08 + r * 0.27, -2.675, 0.07, 0.1, 0.01, [255, 208, 110], 1); }
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) add(m, gCyl(0.085, 0.1, 2.6, 9), mT(s * (1.32 + i * 0.15), 1.75, -2.45 + (i % 2) * 0.07), i % 2 ? [150, 22, 34] : [112, 14, 26]);
  for (const s of [-1, 1]) add(m, gTorus(0.13, 0.02, 14, 5), mT(s * 1.42, 1.32, -2.36), [214, 166, 76]);
  for (let i = 0; i < 21; i++) add(m, gCyl(0.09, 0.07, 0.42 + 0.1 * Math.abs(Math.sin(i * 0.52)), 9), mT(-2.0 + i * 0.2, 2.82 - 0.03 * Math.abs(Math.sin(i * 0.52)), -2.36), i % 2 ? [158, 26, 38] : [122, 16, 28]);
  bgB(m, 0, 2.6, -2.28, 4.4, 0.03, 0.03, [214, 166, 76]); bgB(m, 0, 0.88, -2.25, 4.4, 0.1, 0.12, [92, 58, 34]);
  for (let i = 0; i < 9; i++) { const x = -1.6 + i * 0.4; bgS(m, x, 0.98, -2.2, 0.035, [255, 226, 150], 1.2); bgC(m, x, 0.93, -2.2, 0.05, 0.05, 0.05, [90, 66, 40]); }
  for (const s of [-1, 1]) { const o = O(mesh(), null); o.pos = [s * 0.62, 2.9, -2.4]; o.sway = 0.4 + 0.15 * s; bgC(o.mesh, 0, -0.2, 0, 0.003, 0.003, 0.4, [180, 170, 150]); bgS(o.mesh, 0, -0.44, 0, 0.05, s > 0 ? [230, 224, 200] : [214, 170, 90], 0.3, 1.8, 0.7, 0.3); anim.push(o); }
};

/* ---- the entrance: three frames of a script ---- */
Object.assign(MANGA_SHOT, {wrkeys: {pos: [0.12, 1.56, -0.86], tgt: [0, 1.53, -1.45], fov: 0.5, fovH: 1.0}, wrface: {pos: [-0.22, 1.76, -0.5], tgt: [0, 1.7, -1.45], fov: 0.62, fovH: 1.0}, wrfull: {pos: [0.1, 1.24, 0.5], tgt: [0.04, 1.6, -1.45], fov: 0.86, fovH: 1.15}});
MG2.writer = {acc: [186, 30, 44], tone: 'lines', layout: 'script', bub: 'box', name: 'title', exit: 'fog', paper: 'writer', slow: 1.05,
  beats: [{shot: 'wrkeys', lines: 'speedH', act: 'w_type', ms: 760, sfx: ['カタカタカタ', 'sx-type', 50, 84, 0.62], snd: 'w_type'},
    {shot: 'wrface', lines: 'halo', act: 'w_glasses', ms: 820, line: true, sfx: ['チーン', 'sx-type', 74, 84, 0.8], snd: 'w_ding'},
    {shot: 'wrfull', lines: 'focusHi', act: 'w_direct', sig: 1, sfx: ['カチンッ!', 'sx-type big', 36, 41, 0.72], snd: 'w_clap', fx: 'flash'}]};
MG_LAYOUT.script = {ph: [LR(5, 3, 66, 21), LR(29, 26, 66, 22), LR(5, 51, 90, 46)], la: [LR(3, 6, 26, 40), LR(21, 52, 26, 42), LR(50, 4, 47, 92)]};
NAME_HTML.title = (id, ep) => `<div class="ep">— THE END —</div><div class="nm h">${t('b_' + id)}</div><div class="ep">${ep}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-writer{background:linear-gradient(90deg,#0000 0 9%,#c4414a66 9% 9.6%,#0000 9.6%),repeating-linear-gradient(0deg,#efe6d0 0 25px,#d9cdb0 25px 26px)}
#cine.mg2 .sx-type{color:#f6ecd6!important;-webkit-text-stroke:6px #1a1214!important;--sr:0deg;letter-spacing:.06em!important;font-family:"Courier New","Hiragino Mincho ProN","Noto Serif CJK JP",monospace!important;font-weight:900}
#cine.mg2 .sx-type.big{color:#e23a44!important;font-size:clamp(36px,12vw,84px)}#cine.land .sx-type.big{font-size:calc(clamp(36px,6.4vw,96px) * var(--fs,1))!important}
#cine.mg2 .nm-title{background:#120c0e;border:2px solid #efe6d0;padding:12px 24px 13px;box-shadow:0 0 0 5px #120c0e;align-items:center!important}
#cine.mg2 .nm-title .nm{color:#f6ecd6;padding:0!important;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}#cine.mg2 .nm-title .ep{color:#d9695f;letter-spacing:.12em;padding:0!important;font-size:12px!important}
.tg-sc{display:grid;gap:6px;justify-items:center;width:100%}.tg-sc .r{display:flex;gap:7px;padding:3px 5px;border-radius:9px}.tg-sc .r.on{background:rgba(255,211,107,.12);box-shadow:0 0 0 1.5px rgba(255,211,107,.5)}
.tg-sc .r>*{font-style:normal;width:42px;height:42px;border-radius:7px;display:grid;place-items:center;font-size:23px;background:#efe5cd;border:3px solid #171012;padding:0;color:#171012}.tg-sc .r>.e{background:#0000;border:1.5px dashed rgba(239,229,205,.3);color:rgba(239,229,205,.45);font-size:15px;opacity:1}.tg-sc .r.on>.e{border-color:rgba(255,211,107,.75);color:#ffd36b}.tg-sc .r>.f{cursor:pointer}
.tg-sc .r>.y,.tg-sc .k .y{background:#3f9e5c;border-color:#8ff0ae;opacity:1}.tg-sc .r>.m,.tg-sc .k .m{background:#d39a1e;border-color:#ffdf8a}.tg-sc .r>.n,.tg-sc .k .n{background:#453a38;border-color:#6a5a56}
.tg-sc .k{display:flex;gap:12px;font-size:12px;color:#d8c7a8;flex-wrap:wrap;justify-content:center}.tg-sc .k span{display:flex;gap:4px;align-items:center}.tg-sc .k i{width:12px;height:12px;border-radius:3px}
.tg-sc .p{display:flex;gap:7px;max-width:100%}.tg-sc .p button{width:46px;min-width:0;flex-shrink:1;height:46px;border-radius:8px;border:2px solid #171012;background:#efe5cd;font-size:24px;cursor:pointer;padding:0}.tg-sc .p button:disabled{opacity:.25}.tg-sc .p button.n{background:#453a38;opacity:.4}
@media (orientation:landscape) and (max-height:500px){.tg-sc{gap:3px}.tg-sc .r{padding:1px 4px}.tg-sc .r>*{width:29px;height:29px;font-size:16px;border-width:2px}.tg-sc .k{font-size:10.5px}.tg-sc{grid-template-columns:auto auto;justify-content:center;column-gap:18px;align-items:center}.tg-sc .r,.tg-sc .k{grid-column:1}.tg-sc .k{grid-column:1/3}.tg-sc .p{grid-column:2;grid-row:1/4;display:grid;grid-template-columns:repeat(3,38px);gap:6px}.tg-sc .p button{width:38px;height:38px;font-size:19px}}
@media (orientation:portrait) and (max-height:600px){.tg-sc{gap:4px}.tg-sc .r>*{width:34px;height:34px;font-size:18px}.tg-sc .p button{width:40px;height:40px;font-size:20px}}`; document.head.appendChild(s); })();

/* ---- voice, typewriter noises and score ---- */
VOICE2.writer = {f0: 132, src: 'square', dur: 0.075, fk: 1.05, crush: 0.25, lp: 3200, rev: 0.3, glide: 0, jit: 0.12, vol: 0.46};
TTS_PREF.writer = ['m', 0.9, 1.1];
VO_FX.writer = {gain: 1.1, rate: 1.02, hp: 220, lp: 4200, crush: 0.15, rev: 0.35};
DMP.writer = {gain: 1.35, root: 69.3, sc: [0, 2, 3, 5, 7, 8, 11], bpm: 96, bar: 8, drone: ['triangle', 380, 0.03], tick: 1, bass: [0, 3, 6], lead: ['pluck', 0.42, 1]};
Object.assign(SFX2, {
  w_type: t => { for (let i = 0; i < 9; i++) { const q = t + i * 0.085 + Math.random() * 0.03; sN(q, 0.022, 'bandpass', 2600 + Math.random() * 1200, 1400, 0.4, {q: 1.4, rev: 0.12}); sO(q, 'square', 210 + Math.random() * 60, 120, 0.025, 0.1, {}); } },
  w_keys: t => { for (let i = 0; i < 16; i++) { const q = t + i * 0.055; sN(q, 0.02, 'bandpass', 2200 + (i % 4) * 500, 1500, 0.34, {q: 1.6, rev: 0.15}); } },
  w_ding: t => { sO(t, 'sine', 2093, 2093, 0.7, 0.2, {rev: 0.5}); sO(t, 'sine', 4186, 4186, 0.35, 0.07, {rev: 0.5}); sN(t + 0.16, 0.16, 'bandpass', 900, 2200, 0.22, {q: 2, rev: 0.15}); },
  w_pen: t => { for (let i = 0; i < 4; i++) sN(t + i * 0.12, 0.1, 'bandpass', 3200, 4600, 0.24, {q: 2.4, rev: 0.1}); },
  w_slide: t => { sN(t, 0.13, 'bandpass', 1200, 2600, 0.3, {q: 1.2, rev: 0.12}); sN(t + 0.12, 0.03, 'highpass', 2400, 1600, 0.3, {rev: 0.1}); },
  w_stamp: t => { sO(t, 'sine', 170, 62, 0.14, 0.6, {rev: 0.2}); sN(t, 0.05, 'lowpass', 1600, 400, 0.6, {rev: 0.2}); },
  w_strike: t => { sN(t, 0.12, 'bandpass', 2400, 4200, 0.35, {q: 1.6, rev: 0.12}); sN(t + 0.15, 0.12, 'bandpass', 4200, 2400, 0.35, {q: 1.6, rev: 0.12}); },
  w_flip: t => { sN(t, 0.14, 'highpass', 1500, 4200, 0.3, {rev: 0.15}); },
  w_clap: t => { sN(t, 0.05, 'bandpass', 1700, 900, 0.9, {q: 0.9, rev: 0.45}); sO(t, 'square', 420, 150, 0.05, 0.3, {rev: 0.3}); },
  w_applause: t => { for (let i = 0; i < 26; i++) sN(t + Math.random() * 1.1, 0.03, 'bandpass', 1100 + Math.random() * 1500, 900, 0.16, {q: 1, rev: 0.4}); },
  w_boo: t => { sO(t, 'sawtooth', 150, 96, 0.8, 0.12, {rev: 0.5}); sO(t, 'sawtooth', 157, 101, 0.8, 0.1, {rev: 0.5}); }
});
for (const k of ['w_type', 'w_keys', 'w_ding', 'w_pen', 'w_slide', 'w_stamp', 'w_strike', 'w_flip', 'w_clap', 'w_applause', 'w_boo']) SFX_TRIM[k] = SFX_TRIM[k] || 1;

/* ---- his attack (v85): the first picture of a little story is given. Which one comes next? Three stories.
   Only things that can happen in one direction (a moon or a clock read the same both ways, so they went) ---- */
BOSS_QTE.writer = {id: 'plot', icon: '🎞️', kind: 'plot'};
Object.assign(QX, {plot: {p: [['ra', 1], ['it', 1], ['hp', 1]], g: [['it', 1]], f: [['hl', 1], ['li', 1]]}}); QXN.plot = [['li', 1]];
MG_IDS.push('plot');
const PLOT_X = [48, 116, 184, 252];
const PLOT_ART = {
  /* s = how far along the story is, 0–1 */
  candle(c, s) { const h = 46 - 38 * s; c.fillStyle = '#c23c34'; c.fillRect(-8, 24 - h, 16, h); c.fillStyle = '#8a5a2a'; c.fillRect(-15, 24, 30, 5); if (s < 0.99) { c.fillStyle = '#ff9a2a'; c.beginPath(); c.ellipse(0, 15 - h, 5, 9, 0, 0, 7); c.fill(); c.fillStyle = '#fff0b0'; c.beginPath(); c.ellipse(0, 17 - h, 2.4, 5, 0, 0, 7); c.fill(); } else { c.strokeStyle = '#8a8480'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 14); c.quadraticCurveTo(7, 4, 0, -6); c.quadraticCurveTo(-6, -14, 1, -22); c.stroke(); } },
  glass(c, s) { c.fillStyle = '#c9862e'; const h = 40 * (1 - s); c.fillRect(-12, 24 - h, 24, h); if (h > 3) { c.fillStyle = '#fff4d8'; c.fillRect(-12, 21 - h, 24, 5); } c.strokeStyle = '#5a4a40'; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, -22); c.lineTo(-12, 25); c.lineTo(12, 25); c.lineTo(14, -22); c.stroke(); },
  plant(c, s) { c.fillStyle = '#a8603a'; c.beginPath(); c.moveTo(-13, 8); c.lineTo(13, 8); c.lineTo(9, 26); c.lineTo(-9, 26); c.fill(); if (s < 0.05) { c.fillStyle = '#5a3a26'; c.beginPath(); c.ellipse(0, 7, 5, 3, 0, 0, 7); c.fill(); return; } const h = 34 * s; c.strokeStyle = '#4f8a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 8); c.lineTo(0, 8 - h); c.stroke(); c.fillStyle = '#5fa648'; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 8, 8 - h * 0.5, 8 * (0.5 + s * 0.6), 4.5, d * -0.5, 0, 7); c.fill(); } if (s > 0.95) { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; c.fillStyle = '#e0486a'; c.beginPath(); c.arc(Math.cos(a) * 8, 6 - h + Math.sin(a) * 8, 5.5, 0, 7); c.fill(); } c.fillStyle = '#ffd35a'; c.beginPath(); c.arc(0, 6 - h, 5, 0, 7); c.fill(); } },
  door(c, s) { c.fillStyle = '#171012'; c.fillRect(-17, -28, 34, 56); if (s > 0) { c.fillStyle = `rgba(255,214,120,${0.25 + 0.6 * s})`; c.fillRect(-17 + 34 * (1 - s), -28, 34 * s, 56); } c.fillStyle = '#8a4a2a'; const w = 34 * (1 - s * 0.88); c.fillRect(-17, -28, w, 56); c.fillStyle = '#6a3418'; if (w > 14) { c.fillRect(-13, -22, w - 8, 20); c.fillRect(-13, 4, w - 8, 18); } c.fillStyle = '#e2b85a'; c.beginPath(); c.arc(-17 + w - 4, 2, 2.4, 0, 7); c.fill(); c.strokeStyle = '#4a2a18'; c.lineWidth = 3; c.strokeRect(-18, -29, 36, 58); },
  shell(c, s) { const n = Math.round(4 - s * 3); for (let i = 0; i < 4; i++) { const x = -19.5 + i * 13; c.fillStyle = i < n ? '#c2382c' : '#d8ccb2'; c.fillRect(x - 5, -18, 10, 26); c.fillStyle = i < n ? '#d9a441' : '#c4b698'; c.fillRect(x - 5, 8, 10, 10); } },
  egg(c, s) { const k = Math.round(s * 3), sh = (y0, y1) => { c.save(); c.beginPath(); c.rect(-30, y0, 60, y1 - y0); c.clip(); c.fillStyle = '#fff6e2'; c.strokeStyle = '#8a6a48'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 2, 17, 22, 0, 0, 7); c.fill(); c.stroke(); c.restore(); };
    if (k > 1) { const y = k > 2 ? 4 : -4; c.fillStyle = '#ffcf3a'; c.beginPath(); c.arc(0, y, k > 2 ? 17 : 13, 0, 7); c.fill(); if (k > 2) { c.fillStyle = '#e2912a'; c.fillRect(-7, 20, 3, 7); c.fillRect(4, 20, 3, 7); c.fillStyle = '#f0b522'; c.beginPath(); c.ellipse(-13, 6, 5, 9, 0.5, 0, 7); c.fill(); } c.fillStyle = '#2a1c1c'; c.beginPath(); c.arc(-5, y - 4, 2, 0, 7); c.arc(5, y - 4, 2, 0, 7); c.fill(); c.fillStyle = '#e2712a'; c.beginPath(); c.moveTo(-4, y); c.lineTo(4, y); c.lineTo(0, y + 6); c.fill(); }
    if (k < 2) sh(-24, 28); if (k === 2) sh(5, 28); if (k === 1 || k === 2) { c.strokeStyle = '#8a6a48'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-17, 4); [-10, -4, 3, 9, 17].forEach((x, i) => c.lineTo(x, i % 2 ? 9 : -2)); c.stroke(); } },
  balloon(c, s) { const k = Math.round(s * 3), r = [7, 14, 22][k]; if (k > 2) { c.strokeStyle = '#e0383f'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const q = i / 9 * 6.283; c.beginPath(); c.moveTo(Math.cos(q) * 11, -6 + Math.sin(q) * 11); c.lineTo(Math.cos(q) * 22, -6 + Math.sin(q) * 20); c.stroke(); } return; } c.strokeStyle = '#6a5a50'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 14); c.lineTo(0, 28); c.stroke(); c.fillStyle = '#e0383f'; c.beginPath(); c.ellipse(0, 14 - r, r * 0.88, r, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-4, 18); c.lineTo(4, 18); c.lineTo(0, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-r * 0.35, 14 - r * 1.4, r * 0.16, r * 0.26, 0.4, 0, 7); c.fill(); }
};
const PLOT_C = [70, 150, 230];
MG.plot = {
  init(g) { g.T = 15000; g.need = 3; g.n = 0; g.bad = 0; g.kinds = shuffle(Object.keys(PLOT_ART)).slice(0, 3); this.round(g); },
  /* o = the three loose pictures (story step 1–3), at = the step to find now, fly = the picture on its way up */
  round(g) { g.o = shuffle([1, 2, 3]); g.at = 1; g.nxt = 0; g.shk = -9e3; g.fly = null; g.t0 = g.e || 0; },
  tap(g, i) {
    if (g.ended || g.nxt || !(i >= 0 && i < 3) || g.o[i] < g.at) return;
    if (g.o[i] !== g.at) { g.bad++; g.shk = g.e; g.shi = i; mgBad(); mgPop(g, '✕', PLOT_C[i], 140, '#ff6b5a'); if (g.bad >= 3) g.end('fail'); return; }
    g.fly = {i, k: g.at, t: g.e}; g.at++; mgOk(g.n * 2 + g.at);
    if (g.at === 3) { g.at = 4; g.last = g.e + 180; g.n++; if (g.n >= g.need) return g.end(g.bad === 0 ? 'perfect' : 'good'); g.nxt = g.e + 900; } /* one picture left: it places itself */
  },
  down(g, x, y) { this.tap(g, y < 104 ? -1 : PLOT_C.findIndex(q => Math.abs(q - x) < 40)); },
  key(g, c, dn) { if (!dn) return; const m = /^(?:Digit|Numpad)([1-3])$/.exec(c); if (m) this.tap(g, +m[1] - 1); },
  step(g) { if (g.nxt && g.e >= g.nxt) this.round(g); },
  timeout: g => (g.n >= g.need - 1 ? 'good' : 'fail'),
  draw(g, c) {
    mgBg(c, '#3a2228', '#120a0d'); const e = g.ended ? g.endE : g.e, kind = g.kinds[Math.min(g.need - 1, g.nxt || g.at === 4 ? g.n - 1 : g.n)];
    const card = (x, y, z, k, col, lw) => { c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#efe5cd'; mgRR(c, -31, -37, 62, 74, 5); c.fill(); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); c.translate(0, -1); PLOT_ART[kind](c, k / 3); c.restore(); };
    c.fillStyle = '#171012'; c.fillRect(0, 20, 300, 68);
    PLOT_X.forEach((x, k) => { const on = k < g.at || g.at === 4, f = g.fly && g.fly.k === k ? Math.min(1, Math.max(0, (e - g.fly.t) / 200)) : 1;
      if (k) mgTx(c, '›', x - 34, 53, 15, 'rgba(239,229,205,.5)');
      if (on && f >= 1 && !(k === 3 && e < g.last)) return card(x, 54, 0.8, k, k ? '#4fae6a' : '#c9b48a', 3);
      const now = k === g.at; c.setLineDash([5, 4]); c.strokeStyle = now ? `rgba(255,211,107,${0.65 + 0.35 * Math.sin(e / 160)})` : 'rgba(239,229,205,.22)'; c.lineWidth = now ? 2.6 : 1.6; mgRR(c, x - 25, 24, 50, 60, 4); c.stroke(); c.setLineDash([]); mgTx(c, now ? '?' : String(k + 1), x, 55, now ? 24 : 15, now ? '#ffd36b' : 'rgba(239,229,205,.3)'); });
    if (!g.ended && g.at < 4) mgTx(c, t('plot_ask'), 150, 98, 12.5, '#ffe7a8');
    PLOT_C.forEach((x, i) => { const k = g.o[i]; if (k < g.at) return; const sh = i === g.shi && e - g.shk < 260 ? Math.sin((e - g.shk) / 14) * 4 : 0; card(x + sh, 151, 1.08, k, e - g.shk < 260 && i === g.shi ? '#ff5a4a' : '#2a1c1c', 2.4); });
    if (g.fly) { const f = Math.min(1, (e - g.fly.t) / 200), u = f * (2 - f); if (f < 1) card(PLOT_C[g.fly.i] + (PLOT_X[g.fly.k] - PLOT_C[g.fly.i]) * u, 151 - 97 * u, 1.08 - 0.28 * u, g.fly.k, '#4fae6a', 3); }
    mgTx(c, g.n + '/' + g.need, 20, 11, 12, '#ffd36b'); for (let i = 0; i < 3; i++) mgTx(c, '✕', 260 + i * 13, 11, 11, i < g.bad ? '#ff6b5a' : 'rgba(255,255,255,.18)');
  }
};

/* ---- his table game (v85): three hidden props in an order, three tries. Every prop is coloured on its own (right / wrong place / not in it),
   right ones stay where they are, wrong ones leave the tray, so only the open question is left on the table ---- */
TG_SIG.writer = 'script'; TG_ICON.script = '📜'; TG_BOTP.script = 0.66; TG_PEN.writer = 'items';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'script');
TGAMES.script = function (done) {
  const area = tgEl('area'), P = ['🔪', '🌹', '🕯️', '🗝️', '🎩', '🎭'].slice(0, Math.max(4, Math.min(6, tgS() + 2))), sec = shuffle(P.slice()).slice(0, 3), out = new Set(), hist = [], N = 3; let cur = [null, null, null], end = false;
  if (tgIntel()) out.add(pick(P.filter(x => !sec.includes(x))));
  const mk = (x, i) => x === sec[i] ? 'y' : sec.includes(x) ? 'm' : 'n', lock = i => hist.some(g => g[i] === sec[i]);
  window.__scr = {sec, P, left: () => N - hist.length, cur: () => cur, mk};
  const draw = () => {
    const rows = []; for (let r = 0; r < (end ? hist.length : N); r++) { const g = hist[r], on = !end && r === hist.length;
      rows.push(`<div class="r${on ? ' on' : ''}">${[0, 1, 2].map(i => g ? `<i class="${mk(g[i], i)}">${g[i]}</i>` : on ? `<button class="${cur[i] ? (lock(i) ? 'y' : 'f') : 'e'}" data-c="${i}" ${cur[i] && !lock(i) ? '' : 'disabled'}>${cur[i] || i + 1}</button>` : '<i class="e"></i>').join('')}</div>`); }
    area.innerHTML = `<div class="tg-sc">${rows.join('')}${end ? '' : `<div class="k"><span><i class="y"></i>${t('scr_y')}</span><span><i class="m"></i>${t('scr_m')}</span><span><i class="n"></i>${t('scr_n')}</span></div><div class="p">${P.map(x => `<button data-x="${x}" class="${out.has(x) ? 'n' : ''}" ${cur.includes(x) || out.has(x) ? 'disabled' : ''}>${x}</button>`).join('')}</div>`}</div>`;
    area.querySelectorAll('button[data-x]').forEach(b => b.onclick = () => put(b.dataset.x)); area.querySelectorAll('button[data-c]').forEach(b => b.onclick = () => { if (end) return; cur[+b.dataset.c] = null; sfx('tick'); draw(); });
  };
  const put = x => {
    const at = cur.indexOf(null); if (end || at < 0 || cur.includes(x)) return; cur[at] = x; sfx('w_slide'); if (cur.includes(null)) return draw();
    const g = cur; hist.push(g); g.forEach(y => { if (!sec.includes(y)) out.add(y); }); cur = g.map((y, i) => y === sec[i] ? y : null);
    if (g.every((y, i) => y === sec[i])) return over(true); if (hist.length >= N) return over(false); draw(); tgMsg(t('tg_script_left', {n: N - hist.length}));
  };
  const over = win => { end = true; draw(); sfx(win ? 'coin' : 'empty'); tgMsg(t(win ? 'tg_script_yes' : 'tg_script_no', {s: sec.join(' ')}), win ? 'good' : 'bad'); tgBtns([[t('tb_next'), () => done(win), 'go']]); };
  tgMsg(t('tg_script_go', {n: N})); draw();
};
if (devUnlocked()) devUnlockAll();

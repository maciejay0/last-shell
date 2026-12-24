/* ---------- v75: the Glutton's body, appetite, kitchen, entrance, attack and table game ---------- */
/* a mountain of a man under a dish cover, a bib, a jaw that comes off its hinges, and a brass porthole where his stomach is */
function bGlutton() {
  const skin = [206, 158, 138], pink = [188, 128, 116], cloth = [96, 40, 38], brass = [212, 164, 74], steel = [186, 192, 200];
  const c = {w: 1.5, coat: cloth, sleeve: [226, 214, 196], skin, hand: skin, eye: [255, 214, 90]}, B = bossShell(c), hm = B.head.mesh, bm = B.body.mesh;
  B.handCol = skin;
  /* the belly: a barrel that pushes the waistcoat open */
  add(bm, gLathe([[0.16, 0.6], [0.42, 0.68], [0.55, 0.86], [0.57, 1.02], [0.5, 1.2], [0.36, 1.34], [0.14, 1.42]], 18), mS(1.06, 1, 0.74), [226, 212, 192]);
  add(bm, gLathe([[0.43, 0.7], [0.565, 0.86], [0.585, 1.02], [0.515, 1.2], [0.38, 1.34]], 18), mS(1.06, 1, 0.74), cloth, 0, -0.03);
  /* shirt front in the open waistcoat, buttons under strain */
  add(bm, gSphere(0.33, 16, 10), X(mT(0, 1.0, 0.235), mS(1.08, 1.0, 0.62)), [232, 220, 202], 0, 0.02);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) dot(bm, s * (0.29 + 0.015 * i), 1.22 - i * 0.16, 0.35 - Math.abs(i - 1) * 0.02, 0.014, brass, 0, 0.06);
  /* the porthole: glass over a red glow, a riveted brass ring */
  add(bm, gDisc(0.185, 0.185, 22, 2), mT(0, 1.0, 0.44), [96, 22, 14], 0.7, 0.05);
  add(bm, gDisc(0.15, 0.06, 16, 1), mT(0, 0.9, 0.442), [190, 78, 30], 0.75, 0.055);
  add(bm, gTorus(0.195, 0.024, 26, 7), X(mT(0, 1.0, 0.452), mRX(Math.PI / 2)), brass, 0, 0.09);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; dot(bm, Math.cos(a) * 0.195, 1.0 + Math.sin(a) * 0.195, 0.482, 0.0095, [250, 214, 130], 0, 0.12); }
  add(bm, gBox(0.05, 0.075, 0.03), mT(0.232, 1.0, 0.445), brass, 0, 0.08); add(bm, gBox(0.045, 0.02, 0.05), mT(-0.23, 1.0, 0.45), brass, 0, 0.08);
  /* the bib, tied under three chins and thoroughly used */
  add(bm, gLathe([[0.2, 1.3], [0.27, 1.27], [0.3, 1.2]], 16), mS(1.1, 1, 0.94), [240, 234, 222], 0, 0.02);
  for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.09; add(bm, gCyl(0, 0.05, 0.075, 4), X(mT(x, 1.215 - (2 - Math.abs(i - 2)) * 0.012, 0.31 - Math.abs(x) * 0.22), mRX(Math.PI - 0.25)), [240, 234, 222], 0, 0.04); }
  if (typeof splat === 'function') { splat(bm, -0.1, 1.255, 0.292, 0.026, [168, 48, 26], 3, 0); splat(bm, 0.12, 1.235, 0.29, 0.02, [126, 74, 24], 7, 0); }
  /* head: more jowl than skull, eyes like raisins, a nose for it */
  add(hm, gSphere(0.17, 14, 10), X(mT(0, 0.02, 0.02), mS(1.5, 0.56, 1.12)), pink);
  add(hm, gSphere(0.2, 16, 11), X(mT(0, 0.24, 0), mS(1.06, 0.92, 0.95)), skin);
  for (const s of [-1, 1]) { add(hm, gSphere(0.105, 11, 8), X(mT(s * 0.145, 0.15, 0.075), mS(1, 0.98, 0.9)), pink); add(hm, gSphere(0.036, 7, 5), mT(s * 0.215, 0.25, -0.01), pink); add(hm, gBox(0.085, 0.02, 0.03), X(mT(s * 0.08, 0.318, 0.168), mRZ(-s * 0.32)), [96, 60, 48], 0, 0.03); }
  add(hm, gSphere(0.043, 9, 6), X(mT(0, 0.228, 0.203), mS(1.15, 0.86, 1)), [196, 112, 100], 0, 0.02);
  for (const s of [-1, 1]) add(hm, gDisc(0.036, 0.024, 9, 1), mT(s * 0.083, 0.277, 0.183), [92, 52, 48], 0, 0.02);
  eyes(hm, B.eye, 0.083, 0.277, 0.187, 0.0165);
  /* the mouth: upper lip and teeth stay on the head, the jaw is a part of its own */
  add(hm, gDisc(0.135, 0.085, 18, 1), X(mT(0, 0.13, 0.178), mRX(-0.02)), [44, 8, 10], 0, 0.03);
  const up = [[-0.1, 0.03], [-0.07, 0.036], [-0.04, 0.03], [-0.012, 0.038], [0.02, 0.031], [0.05, 0.037], [0.08, 0.03], [0.105, 0.026]];
  for (const [x, h] of up) add(hm, gBox(0.025, h, 0.014), mT(x, 0.185 - h / 2 - Math.abs(x) * 0.22, 0.196), [238, 224, 178], 0, 0.05);
  const J = O(mesh(), B.head); J.pos = [0, 0.12, 0.05]; B.parts.jaw = J; const jm = J.mesh;
  add(jm, gSphere(0.142, 14, 9), X(mT(0, -0.045, 0.062), mS(1.08, 0.5, 0.86)), skin, 0, 0.01); add(jm, gSphere(0.1, 12, 7), X(mT(0, -0.085, 0.075), mS(1.35, 0.42, 0.9)), pink);
  add(jm, gDisc(0.118, 0.075, 16, 1), X(mT(0, -0.006, 0.082), mRX(-Math.PI / 2 + 0.12)), [62, 12, 12], 0, 0.02); add(jm, gSphere(0.055, 9, 5), X(mT(0, -0.002, 0.085), mS(1, 0.34, 1.25)), [196, 74, 70], 0, 0.03);
  for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.032, h = 0.024 + (i * 3 % 4) * 0.004; if (i === 4) { add(jm, gBox(0.025, 0.03, 0.013), mT(x, 0.012, 0.166 - Math.abs(x) * 0.2), brass, 0, 0.05); continue; } add(jm, gBox(0.024, h, 0.013), mT(x, 0.008, 0.166 - Math.abs(x) * 0.2), [232, 216, 168], 0, 0.05); }
  add(jm, gSphere(0.012, 6, 4), X(mT(0.1, -0.05, 0.14), mS(0.7, 2.2, 0.7)), [210, 226, 220], 0, 0.04);
  /* a silver dish cover worn as a hat */
  add(hm, gCyl(0.235, 0.24, 0.016, 22), X(mT(0, 0.385, -0.01), mRZ(0.08)), steel, 0);
  add(hm, gLathe([[0.21, 0], [0.205, 0.07], [0.16, 0.135], [0.08, 0.17], [0, 0.178]], 20), X(mT(0, 0.392, -0.01), mRZ(0.08)), [206, 212, 220]);
  add(hm, gSphere(0.026, 8, 6), X(mT(-0.018, 0.588, -0.01)), brass, 0); for (const s of [-1, 1]) add(hm, gBox(0.012, 0.1, 0.004), X(mT(s * 0.085 - 0.01, 0.47, 0.172), mRZ(-s * 0.35 + 0.08), mRX(-0.5)), [250, 252, 255], 0.9, 0.03);
  /* what stands on his side of the table */
  for (let i = 0; i < 6; i++) add(bm, gCyl(0.115 - (i % 2) * 0.006, 0.1, 0.014, 16), mT(0.62 + (i % 3) * 0.004, 0.775 + i * 0.018, 0.5), i % 2 ? [226, 222, 212] : [200, 196, 188]);
  add(bm, gLathe([[0.03, 0], [0.012, 0.02], [0.012, 0.09], [0.05, 0.12], [0.056, 0.19], [0.05, 0.2]], 12), mT(-0.6, 0.765, 0.5), [150, 40, 46]);
  add(bm, gBox(0.012, 0.004, 0.17), mT(0.44, 0.772, 0.6), steel, 0, 0.02); add(bm, gBox(0.03, 0.004, 0.1), mT(0.44, 0.772, 0.47), steel, 0, 0.02);
  /* the things floating behind the glass */
  B.pcam = {pos: [0.2, 1.7, -0.3], tgt: [0, 1.62, -1.45], fov: 0.56};
  B.parts.sto = O(null, B.body); B.parts.sto.pos = [0, 1.0, 0.47]; B.parts.stoKey = '';
  dHands(B, skin, {len: 0.05, w: 0.028, spread: 1.2, knuckle: [220, 170, 150], rings: [2, -3], ringCol: brass});
  return B;
}
{ const f = bGlutton; BOSS_BUILD.glutton = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }

/* ---- what he has eaten turns slowly in the porthole; the jaw follows appetite, chewing and speech ---- */
function glShell(live) { const m = mesh(); add(m, gCyl(0.022, 0.022, 0.07, 10), mT(0, 0.012, 0), live ? [230, 52, 40] : [84, 160, 220], 0.85); add(m, gCyl(0.0235, 0.0235, 0.022, 10), mT(0, -0.032, 0), [232, 188, 96], 0.8); return O(m); }
const GL_SPOT = {1: [[0, 0]], 2: [[-0.07, 0.01], [0.07, -0.01]], 3: [[-0.085, 0.045], [0.085, 0.035], [0, -0.075]], 4: [[-0.08, 0.06], [0.08, 0.055], [-0.07, -0.07], [0.08, -0.065]]};
const _bossActs75 = bossActs;
bossActs = function (B, dt, frac, noSched) {
  _bossActs75.apply(this, arguments);
  const J = B && B.parts && B.parts.jaw; if (!J) return;
  const t = SC.t || 0, G = B.glm || (B.glm = {open: 0, want: 0, chew: 0, bump: 0}), a = B.act, k = a ? Math.max(0, Math.min(1, (t - a.t0) / a.d)) : 0, own = a && GL_JAW[a.id] ? GL_JAW[a.id](k) : 0;
  G.chew = Math.max(0, G.chew - dt); G.bump = Math.max(0, G.bump - dt * 2.6);
  const w = Math.max(G.want, own, G.chew > 0 ? 0.16 + 0.16 * Math.sin(t * 17) : 0.05 + 0.04 * Math.sin(t * 1.9)); G.open += (w - G.open) * (1 - Math.exp(-dt * (w > G.open ? 15 : 11)));
  J.rot = [0.95 * G.open, G.chew > 0 ? 0.08 * Math.sin(t * 8.5) : 0, 0]; J.pos = [0, 0.12 - 0.075 * G.open, 0.05 + 0.01 * G.open];
  const b = Math.sin(G.bump * 14) * G.bump, br = 1 + 0.014 * Math.sin(t * 1.7); B.body.scl = [B.body.scl[0] * (1 + 0.07 * b), B.body.scl[1], (B.body.scl[2] || 1) * br * (1 + 0.1 * b)];
  /* contents */
  const sto = !noSched && B === SC.boss && S && S.gl && dm('glutton') ? S.gl.sto : [], key = sto.map(x => x.k).join(), P = B.parts.sto;
  if (B.parts.stoKey !== key) { B.parts.stoKey = key; P.kids = sto.map(x => { const o = x.k === 'live' || x.k === 'blank' ? glShell(x.k === 'live') : propMesh(x.k); o.gs = x.k === 'live' || x.k === 'blank' ? 1.25 : 0.62; setLayer(o, 0.7); for (const q of (o.mesh ? o.mesh.t : [])) { q[6] = (q[6] || 0) + 0.16; q[4] = Math.max(q[4] || 0, 0.8); } return o; }); }
  const sp = GL_SPOT[Math.max(1, Math.min(4, P.kids.length))] || []; P.kids.forEach((o, i) => { const q = sp[i] || [0, 0]; o.pos = [q[0] + 0.006 * Math.sin(t * 1.3 + i * 2), q[1] + 0.01 * Math.sin(t * 1.8 + i * 1.7), 0.012]; o.rot = [0.35 * Math.sin(t * 0.9 + i), 0.5 * Math.sin(t * 0.7 + i * 2), (i - 1) * 0.5 + 0.25 * Math.sin(t * 0.8 + i)]; o.scl = [o.gs, o.gs, o.gs]; });
};
const GL_JAW = {gl_bite: k => (k < 0.42 ? k / 0.42 : k < 0.52 ? 1 - (k - 0.42) * 10 : 0), gl_lick: k => 0.35 * Math.sin(k * Math.PI), gl_sick: k => 0.3 + 0.25 * Math.abs(Math.sin(k * 16)), gl_burp: k => (k > 0.25 && k < 0.75 ? 0.95 : 0), gl_roar: k => 0.9 * Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * (k < 0.85 ? 1 : 0), gl_beg: k => 0.55 * Math.abs(Math.sin(k * 9)), gl_wipe: () => 0};
Object.assign(ACTS, {
  gl_beg: [1.9, (B, k, s, o) => { o.L = 0.2 * sm(s * 1.8); o.hx = -0.1 * s; o.hz = 0.1 * Math.sin(k * 14) * s; o.eyeK = 0.5 * s; }],
  gl_wipe: [2.0, (B, k, s, o) => { o.hz = -0.16 * sm(s * 2); o.hy = 0.2 * Math.sin(k * 12) * s; o.L = -0.04 * s; }],
  gl_pat: [1.8, (B, k, s, o) => { o.L = -0.12 * sm(s * 2); o.hx = 0.14 * s; o.sx = 1 + 0.02 * Math.sin(k * 40) * s; }],
  gl_sniff: [2.0, (B, k, s, o) => { o.L = 0.22 * sm(s * 2); o.hx = 0.16 * s + 0.04 * Math.sin(k * 46) * s; o.hy = 0.35 * Math.sin(k * 6) * s; o.eyeK = 0.4 * s; }],
  gl_lick: [1.5, (B, k, s, o) => { o.L = -0.08 * s; o.hx = 0.12 * s; o.hz = 0.14 * Math.sin(k * 10) * s; o.eyeK = 0.7 * s; }],
  gl_bite: [1.15, (B, k, s, o, a) => { const r = seg(k, 0, 0.36), l = bump(k, 0.34, 0.8); o.L = -0.2 * r * (1 - l) + 0.62 * l; o.hx = 0.32 * r - 0.42 * l; o.by = 0.05 * l; o.eyeK = 1.3 * r; if (k > 0.44 && !a.fired) { a.fired = true; mgTone(70, 0.25, 'square', 0.2); mgTone(1200, 0.05, 'square', 0.1); } }],
  gl_sick: [1.6, (B, k, s, o) => { o.L = 0.12 * s + 0.03 * Math.sin(k * 40) * s; o.hx = -0.2 * s; o.hz = 0.16 * Math.sin(k * 22) * s; o.eyeK = -0.6 * s; if (Math.floor(k * 14) % 4 === 1) o.tint = [70, 130, 40, 0.3 * s]; }],
  gl_burp: [1.4, (B, k, s, o) => { o.L = -0.1 * seg(k, 0, 0.25) + 0.22 * bump(k, 0.25, 0.8); o.hx = 0.2 * bump(k, 0.2, 0.8); o.sx = 1 + 0.05 * bump(k, 0.1, 0.4); }],
  gl_roar: [1.5, (B, k, s, o, a) => { o.L = 0.16 * sm(s * 1.8); o.hx = 0.22 * sm(s * 2); o.hz = 0.04 * Math.sin(k * 70) * s; o.eyeK = 1.4 * s; if (k > 0.2 && !a.fired) { a.fired = true; mgTone(110, 0.8, 'sawtooth', 0.16); mgTone(82, 0.8, 'sawtooth', 0.16); } }]
});
for (const k of ['gl_beg', 'gl_wipe', 'gl_pat', 'gl_sniff', 'gl_lick', 'gl_bite', 'gl_sick', 'gl_burp', 'gl_roar']) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  gl_beg: both((k, s, sd) => ({t: [sd * 0.34, 0.8 + 0.1 * Math.abs(Math.sin(k * 14 + (sd > 0 ? 1.6 : 0))), 0.66], w: sm(s * 1.8), g: 0.9})),
  gl_wipe: one(1, (k, s) => ({t: [0.05 + 0.07 * Math.sin(k * 14), 1.52, 0.38], w: sm(s * 1.7), g: 0.5})),
  gl_pat: both((k, s, sd) => ({t: [sd * 0.3, 1.02 + 0.07 * Math.sin(k * 30 + sd), 0.56], w: sm(s * 1.8), g: 0.1})),
  gl_sniff: both((k, s, sd) => ({t: [sd * 0.3, 0.8, 0.74], w: sm(s * 1.5), g: 0.2})),
  gl_lick: both((k, s, sd) => ({t: [sd * 0.13, 1.2, 0.56], w: sm(s * 1.6), g: 0.4})),
  gl_bite: both((k, s, sd) => ({t: k < 0.4 ? [sd * 0.62, 1.3, 0.3] : [sd * 0.4, 0.82, 0.9], w: sm(s * 2), g: k < 0.4 ? 0.1 : 0.8})),
  gl_sick: both((k, s, sd) => ({t: [sd * 0.24, 0.98, 0.56], w: sm(s * 1.8), g: 0.6})),
  gl_burp: one(-1, (k, s) => ({t: [-0.12, 1.36, 0.46], w: sm(s * 1.8), g: 0.6})),
  gl_roar: both((k, s, sd) => ({t: [sd * 0.42, k < 0.5 ? 1.2 : 0.82, 0.66], w: sm(s * 2), g: 1}))
});
PERSONA.glutton = {idle: [['gl_beg', 3], ['gl_sniff', 3], ['gl_wipe', 2], ['gl_pat', 2], ['gl_lick', 1]], gloat: 'gl_lick', pre: 'gl_roar', fail: 'gl_bite', good: 'gl_burp', perfect: 'gl_sick', ms: 'gl_roar'};
ACT_SIG.glutton = 'gl_beg';
FOCUS.glutton = (B, o, t) => { o.L += 0.2; o.hz += 0.06 * Math.sin(t * 5); o.eyeK = 0.7 + 0.4 * Math.abs(Math.sin(t * 5)); if (B.glm) B.glm.want = 0.45 + 0.3 * Math.sin(t * 6); };

/* ---- down the hatch: the thing flies into the open mouth, he chews, the belly takes it ---- */
const GL_MOUTH = () => { const B = SC.boss; return B ? V3.add([0, 1.53, -1.2], [0, 0, 0.18 * (B.act ? 0 : 1)]) : [0, 1.53, -1.2]; };
async function glFly(k, land) {
  const B = SC.boss, G = B && B.glm; if (BOT || !B) { land(); return; }
  const sh = k === 'live' || k === 'blank', o = sh ? glShell(k === 'live') : propMesh(k), s0 = sh ? 1.5 : 1.25; if (G) G.want = 1; B.act = null;
  o.scl = [s0, s0, s0]; o.pos = sh ? V3.add(CHAMBER(), [0, 0.04, 0]) : [0.1, 0.86, 0.9]; SC.props.push(o); sfx(sh ? 'cock' : 'm_hover');
  /* an unknown shell shows what it is only when it is already on its way */
  const from = o.pos.slice(), to = GL_MOUTH(), up = V3.add(from, [0, 0.3, 0.08]);
  if (sh) await tween(260, q => { o.pos = V3.lerp(from, up, q); o.rot = [0, 0, q * 1.2]; }, ease.out);
  const st = o.pos.slice();
  await tween(sh ? 340 : 430, q => { o.pos = V3.add(V3.lerp(st, to, q), [0, Math.sin(q * Math.PI) * 0.26, 0]); o.rot = [q * 7, q * 3, q * 5]; const z = s0 * (1 - 0.35 * q); o.scl = [z, z, z]; }, ease.lin);
  killProp(o); const r = land(); if (G) { G.want = 0; G.open = 0; G.chew = 0.62; }
  sfx(k === 'live' ? 'gl_gulp2' : 'gl_gulp'); if (k === 'live') SC.shake = 0.03; if (sh) bigWord75(k === 'live');
  await wait(430); if (G) G.bump = 0.7; sfx('gl_drop'); await wait(160);
  return r;
}
function bigWord75(live) { const s = toApp([0, 1.62, -1.1]); if (s) pf({type: 'glyph', ch: live ? '🔴' : '🔵', x: s.x + 46, y: s.y - 10, size: 26, life: 0.9, vy: -40, drag: 1.4}); }
/* ---- the punch: your fist, then the belly answers ---- */
async function glBoom(D, land) {
  const B = SC.boss, G = B && B.glm; if (BOT || !B) return land();
  SC.gunBusy = true; B.act = null; const P = [0, 1.02, -0.95], s = toApp(P), app = $('app');
  /* the fist: drawn, not modelled — it is on screen for a third of a second */
  const e = document.createElement('div'); e.style.cssText = `position:absolute;left:${s ? s.x : 180}px;top:${s ? s.y : 260}px;width:110px;height:110px;margin:-55px;z-index:30;pointer-events:none`;
  e.innerHTML = `<svg viewBox="0 0 110 110" width="110" height="110"><g stroke="#2a1510" stroke-width="3.4" stroke-linejoin="round"><path d="M34 62 L30 110 H82 L78 62Z" fill="#3b4048"/><rect x="24" y="24" width="62" height="46" rx="15" fill="#d9a184"/><path d="M39 25 V46 M54 24 V46 M69 25 V46" fill="none" stroke-width="3"/><path d="M27 47 Q50 56 74 47 Q80 55 72 62 Q48 70 30 60Z" fill="#c98a6d"/></g></svg>`; app.appendChild(e);
  const kf = [{transform: 'translate(0,190px) scale(1.5)', opacity: 1}, {transform: 'translate(0,215px) scale(1.6)', opacity: 1, offset: 0.45}, {transform: 'translate(0,0) scale(.86)', opacity: 1, offset: 0.62}, {transform: 'translate(0,6px) scale(.86)', opacity: 1, offset: 0.78}, {transform: 'translate(0,170px) scale(1.4)', opacity: 0}];
  anim(e, kf, 760, {fill: 'forwards'}); setTimeout(() => e.remove(), D_(800)); sfx('m_hover'); await wait(470);
  sfx('impact'); SC.shake = 0.06; if (G) G.bump = 1; await wait(D.hit ? 330 : 240);
  if (D.names.length) atkBanner(`<small>${esc(t('gl_served'))}</small><b class="h">${esc(D.names.map(k => t('gld_' + k)).join(' + '))}</b>`, 'post r-perfect', 1350);
  const r = land(); if (!r) { SC.gunBusy = false; return r; }
  if (r.live) {
    const n = Math.min(4, r.dmg || 1); SC.flash = 1; SC.flashPos = [0, 1.02, -0.9]; sfx('gl_boom'); if (n > 2) sfx('bang'); SC.shake = 0.06 + 0.03 * n; SC.kick = 0.3 + 0.12 * n; SC.stopUntil = performance.now() + D_(60 + 15 * n); SC.hit = 1; buzz([50, 30, 60 + 30 * n]);
    anim($('wf'), [{opacity: 0.55}, {opacity: 0}], 170, {fill: 'none', easing: 'ease-out'}); if (s) impactAt(s.x, s.y, n); if (G) { G.want = 1; G.bump = 1; }
    retrigger($('boss'), 'hitshake'); retrigger($('boss'), 'hitred'); retrigger(app, 'shake' + (n >= 3 ? 3 : n >= 2 ? 2 : 1));
    const hot = D.mults.includes('smoke') || D.names.includes('flame'); for (let i = 0; i < 3; i++) setTimeout(() => { smokeAt([0, 1.56, -1.15], 7, hot ? '90,70,60' : '70,66,62'); if (hot) sparkAt([0, 1.54, -1.12], 16, 25); }, D_(i * 140));
    if (D.poison) smokeAt([0, 1.5, -1.1], 12, '110,170,60'); bossAct(r.dmg > 2 ? 'gl_sick' : 'hurt', true); await wait(880);
  } else { sfx('gl_burp'); if (G) G.want = 1; smokeAt([0, 1.55, -1.1], 9, D.poison ? '110,170,60' : '150,140,120'); bossAct('gl_burp', true); await wait(760); }
  if (G) G.want = 0; SC.gunBusy = false; await wait(200); return r;
}
const D_ = x => D(x);

/* ---- room: a kitchen that never closes ---- */
BG.glutton = (w, m, anim) => {
  bgWall(w, [92, 58, 40], [58, 34, 24]);
  /* tiled range hood, copper pans, a fire under a cauldron */
  for (let y = 0; y < 4; y++) for (let x = 0; x < 9; x++) add(m, gQuad(0.29, 0.2), mT(-1.24 + x * 0.31, 1.06 + y * 0.22, WALL_Z + 0.05), (x + y) % 2 ? [196, 178, 148] : [176, 150, 116]);
  bgB(m, 0, 2.18, -2.72, 1.9, 0.1, 0.5, [70, 46, 34]); for (let i = 0; i < 3; i++) bgB(m, 0, 2.32 + i * 0.2, -2.78, 1.7 - i * 0.34, 0.22, 0.4 - i * 0.06, [104 - i * 8, 66 - i * 5, 48]);
  for (let i = 0; i < 6; i++) { const x = -0.8 + i * 0.32, r = 0.1 - (i % 3) * 0.014; bgC(m, x, 2.03, -2.5, 0.004, 0.004, 0.16, [40, 34, 30]); add(m, gCyl(r, r * 0.9, 0.05, 14), X(mT(x, 1.88 - r, -2.5), mRX(Math.PI / 2)), i % 2 ? [198, 110, 56] : [176, 92, 48]); }
  bgB(m, 0, 0.86, -2.7, 2.3, 0.1, 0.5, [54, 48, 46]);
  for (const x of [-0.72, 0.72]) { bgS(m, x, 1.0, -2.6, 0.2, [52, 50, 54], 0, 1, 0.8, 1); add(m, gTorus(0.19, 0.018, 18, 5), mT(x, 1.12, -2.6), [80, 78, 84]); add(m, gDisc(0.17, 0.17, 16, 1), X(mT(x, 1.122, -2.6), mRX(-Math.PI / 2)), x < 0 ? [150, 60, 30] : [110, 130, 40], 0.7); }
  for (let i = 0; i < 7; i++) bgS(m, -0.95 + i * 0.075, 0.93, -2.42, 0.03, [255, 140 + i * 8, 40], 1.4, 0.8, 1.7, 0.8);
  /* hams, sausages and geese on hooks to either side */
  for (const s of [-1, 1]) {
    bgB(m, s * 1.95, 2.5, -2.6, 1.3, 0.05, 0.05, [44, 36, 32]);
    for (let i = 0; i < 3; i++) { const x = s * (1.5 + i * 0.42), h = 2.0 - (i % 2) * 0.12; bgC(m, x, 2.38, -2.6, 0.006, 0.006, 0.24, [150, 150, 156]); if (i === 1) { for (let j = 0; j < 5; j++) bgS(m, x + Math.sin(j) * 0.03, 2.24 - j * 0.14, -2.6, 0.055, [170, 70, 56], 0, 0.9, 1.4, 0.9); } else { bgS(m, x, h, -2.6, 0.15, [176, 92, 76], 0, 0.95, 1.35, 0.8); bgS(m, x, h - 0.1, -2.5, 0.09, [226, 190, 160], 0, 1, 1, 0.6); bgC(m, x, h + 0.26, -2.6, 0.022, 0.03, 0.12, [232, 222, 200]); } }
    /* shelves of jars */
    for (let r = 0; r < 2; r++) { bgB(m, s * 2.05, 1.05 + r * 0.42, -2.78, 1.1, 0.04, 0.2, [84, 54, 36]); for (let i = 0; i < 5; i++) { const x = s * (1.62 + i * 0.21); bgC(m, x, 1.16 + r * 0.42, -2.76, 0.065, 0.065, 0.17, [[140, 60, 40], [90, 110, 50], [170, 130, 60], [110, 50, 70], [70, 90, 100]][(i + r * 2) % 5], 0, 9); bgC(m, x, 1.255 + r * 0.42, -2.76, 0.068, 0.068, 0.02, [190, 170, 120], 0, 9); } }
  }
  const steam = O(mesh(), null); steam.pos = [-0.72, 1.3, -2.55]; steam.sway = 0.5; bgS(steam.mesh, 0, 0, 0, 0.07, [150, 140, 128], 0.6, 1, 1.5, 0.6); bgS(steam.mesh, 0.05, 0.16, 0, 0.05, [140, 130, 118], 0.6, 1, 1.4, 0.6); anim.push(steam);
  const pan = O(mesh(), null); pan.pos = [1.1, 2.48, -2.5]; pan.sway = 0.9; bgC(pan.mesh, 0, -0.14, 0, 0.005, 0.005, 0.28, [60, 50, 44]); add(pan.mesh, gCyl(0.13, 0.12, 0.05, 14), X(mT(0, -0.4, 0), mRX(Math.PI / 2)), [206, 118, 60]); anim.push(pan);
};

/* ---- the entrance: a menu card, then a mouth, then the bill ---- */
Object.assign(MANGA_SHOT, {glbelly: {pos: [0.12, 1.16, -0.18], tgt: [0, 1.0, -1.2], fov: 0.6, fovH: 1.0}, glmouth: {pos: [0.1, 1.66, -0.62], tgt: [0, 1.6, -1.42], fov: 0.62, fovH: 1.0}, glfull: {pos: [-0.1, 1.2, 0.32], tgt: [0, 1.3, -1.45], fov: 0.86, fovH: 1.15}});
MANGA.glutton = {sfx: ['グゥゥ…', 'バクッ'], p2: 'gl_lick', roll: -0.05};
MG2.glutton = {acc: [214, 84, 30], tone: 'dotsBig', layout: 'plates', bub: 'round', name: 'menu', exit: 'fog', paper: 'glutton', slow: 1.05,
  beats: [{shot: 'glbelly', lines: 'burst', act: 'gl_pat', ms: 760, sfx: ['グゥゥ…', 'sx-fat', 60, 78, 0.8], snd: 'gl_groan'},
    {shot: 'glmouth', lines: 'burst', act: 'gl_lick', ms: 820, line: true, sfx: ['ジュルッ', 'sx-fat', 70, 82, 0.75], snd: 'gl_chew'},
    {shot: 'glfull', lines: 'focusHi', act: 'gl_roar', sig: 1, sfx: ['バクゥッ!!', 'sx-fat big', 28, 46, 1.15], snd: 'gl_bite', fx: 'splat'}]};
MG_LAYOUT.plates = {ph: [LR(4, 2, 44, 25, {round: 1}), LR(47, 17, 49, 28, {round: 1}), LR(0, 48, 100, 52)], la: [LR(2, 4, 22, 46, {round: 1}), LR(18, 48, 26, 48, {round: 1}), LR(48, 0, 52, 100)]};
NAME_HTML.menu = (id, ep) => `<div class="ep">～ MENU ～</div><div class="nm h">${t('b_' + id)}</div><div class="ep">${ep}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-glutton{background:repeating-conic-gradient(#a8322a 0 25%,#efe4d0 0 50%) 0 0/44px 44px}
#cine.mg2 .sx-fat{color:#f7a83c!important;-webkit-text-stroke:7px #2a0e08!important;--sr:-6deg;letter-spacing:-.03em!important;font-weight:900}
#cine.mg2 .sx-fat.big{font-size:clamp(38px,12.5vw,88px)}#cine.land .sx-fat.big{font-size:calc(clamp(38px,6.6vw,98px) * var(--fs,1))!important}
#cine.mg2 .nm-menu{background:#f5ecd6;border:2px solid #6a2018;outline:1px solid #6a2018;outline-offset:-7px;padding:12px 24px 13px;box-shadow:4px 6px 0 #0007;transform:rotate(-2.5deg);align-items:center!important}
#cine.mg2 .nm-menu .nm{color:#6a1a12;padding:0!important;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}#cine.mg2 .nm-menu .ep{color:#8a5a3a;letter-spacing:.14em;padding:0!important;font-size:12px!important}
.tg-pl{display:flex;flex-wrap:wrap;justify-content:center;gap:5px 7px;max-width:330px;margin:0 auto}
.tg-pl i{width:40px;height:30px;border-radius:50%;background:radial-gradient(ellipse at 50% 38%,#fffaf0 0 38%,#d8ccb6 40% 62%,#b9aa90 64%);box-shadow:0 3px 0 #6b5a44;font-style:normal;display:grid;place-items:center;font-size:17px;transition:opacity .25s,transform .25s}
.tg-pl i.x{opacity:.16;transform:scale(.8)}.tg-pl i.me{outline:2px solid #7fd89a}.tg-pl i.him{outline:2px solid #ff8a6a}.tg-pl i.bad{background:radial-gradient(ellipse at 50% 38%,#ffb09a 0 38%,#a83a28 40%)}
@media (orientation:landscape) and (max-height:500px){.tg-pl{gap:3px 5px;max-width:420px}.tg-pl i{width:34px;height:23px;font-size:13px}}`; document.head.appendChild(s); })();

/* ---- voice, table noises and score ---- */
VOICE2.glutton = {f0: 74, src: 'saw', dur: 0.14, fk: 0.8, breath: 0.6, rasp: 0.5, sub: 0.5, lp: 2200, rev: 0.25, glide: -0.12, jit: 0.25, vol: 0.62};
TTS_PREF.glutton = ['m', 0.3, 0.85];
VO_FX.glutton = {gain: 1.1, rate: 0.9, low: 6, drive: 0.15, lp: 4600, rev: 0.25};
DMP.glutton = {gain: 1.35, root: 58.3, sc: [0, 2, 3, 5, 6, 7, 10], bpm: 84, bar: 6, drone: ['triangle', 300, 0.04], thump: [0, 3], bass: [0, 2, 4], tick: 1, lead: ['pluck', 0.4, 1]};
Object.assign(SFX2, {
  gl_gulp: t => { sO(t, 'sine', 320, 120, 0.12, 0.4, {rev: 0.2}); sN(t, 0.05, 'bandpass', 900, 500, 0.35, {q: 2, rev: 0.2}); sO(t + 0.12, 'sine', 170, 80, 0.14, 0.4, {rev: 0.2}); },
  gl_gulp2: t => { sO(t, 'sine', 300, 100, 0.13, 0.45, {rev: 0.2}); sO(t + 0.02, 'triangle', 1500, 700, 0.09, 0.18, {rev: 0.4}); sO(t + 0.13, 'sine', 150, 60, 0.18, 0.5, {rev: 0.3}); },
  gl_drop: t => { sO(t, 'sine', 130, 55, 0.16, 0.45, {rev: 0.25}); sN(t + 0.03, 0.12, 'lowpass', 500, 160, 0.25, {rev: 0.3}); },
  gl_chew: t => { for (let i = 0; i < 4; i++) { sN(t + i * 0.13, 0.07, 'bandpass', 1300 + Math.random() * 700, 500, 0.36, {q: 1.6, rev: 0.12}); sO(t + i * 0.13, 'sine', 120, 70, 0.08, 0.2, {}); } },
  gl_bite: t => { sO(t, 'sawtooth', 70, 150, 0.35, 0.28, {rev: 0.3}); sN(t + 0.36, 0.05, 'highpass', 2600, 1200, 0.7, {rev: 0.25}); sO(t + 0.36, 'square', 160, 50, 0.16, 0.4, {rev: 0.3}); },
  gl_burp: t => { sO(t, 'sawtooth', 120, 62, 0.55, 0.32, {rev: 0.35}); sN(t, 0.5, 'bandpass', 420, 220, 0.3, {q: 3, rev: 0.3}); },
  gl_groan: t => { sO(t, 'triangle', 90, 130, 0.45, 0.3, {rev: 0.4}); sO(t + 0.4, 'triangle', 130, 58, 0.5, 0.3, {rev: 0.4}); },
  gl_boom: t => { sO(t, 'sine', 150, 28, 0.6, 0.9, {rev: 0.4}); sN(t, 0.45, 'lowpass', 900, 90, 0.9, {rev: 0.35}); sO(t + 0.05, 'square', 80, 36, 0.25, 0.25, {rev: 0.3}); }
});
for (const k of ['gl_gulp', 'gl_gulp2', 'gl_drop', 'gl_chew', 'gl_bite', 'gl_burp', 'gl_groan', 'gl_boom']) SFX_TRIM[k] = SFX_TRIM[k] || 1;

/* ---- his attack: he opens wide and you throw. The mouth drifts and snaps shut; food takes a moment to get there ---- */
BOSS_QTE.glutton = {id: 'gulp', icon: '🍗', kind: 'toss'};
Object.assign(QX, {gulp: {p: [['it', 2], ['hp', 1]], g: [['it', 1]], f: [['hl', 1], ['li', 1]]}}); QXN.gulp = [['li', 1]];
MG_IDS.push('toss');
const TS_FL = 320;
MG.toss = {
  init(g) { g.T = 12500; g.need = 5; g.ok = 0; g.miss = 0; g.fly = []; g.per = 3900 * Math.sqrt(g.k); g.cyc = 1500 * Math.sqrt(g.k); g.op = 0.6; g.tol = clampN(32 * g.k, 25, 40); g.bite = 0; g.next = 0; g.F = ['🍗', '🍖', '🥩', '🌭', '🥔']; g.ph = R01() * 6; },
  mx(g, e) { return 150 + 78 * Math.sin(e / g.per * Math.PI * 2 + g.ph) + 14 * Math.sin(e / g.per * 9 + g.ph); },
  open(g, e) { const q = ((e % g.cyc) + g.cyc) % g.cyc / g.cyc; return q < g.op ? Math.min(1, Math.min(q, g.op - q) * 11) : 0; },
  toss(g, x) { if (g.ended || g.e < g.next || g.e < 0) return; g.next = g.e + 420; g.fly.push({t: g.e, x: clampN(x, 40, 260), f: g.F[rnd(g.F.length)]}); mgTone(500, 0.05, 'triangle', 0.12); },
  down(g, x) { this.toss(g, x); },
  key(g, c, dn) { if (dn && (c === 'Space' || c === 'ArrowUp' || c === 'Enter')) this.toss(g, this.mx(g, g.e + TS_FL * 0.8)); },
  step(g, dt) {
    g.bite = Math.max(0, g.bite - dt / 260);
    for (const f of g.fly) if (!f.done && g.e - f.t >= TS_FL) {
      f.done = 1; const x = this.mx(g, g.e), in_ = Math.abs(f.x - x) < g.tol && this.open(g, g.e) > 0.35;
      if (in_) { g.ok++; f.eat = 1; g.bite = 1; mgOk(g.ok); mgPop(g, '+1', x, 64); if (g.ok >= g.need) return g.end(g.miss === 0 ? 'perfect' : 'good'); }
      else { g.miss++; mgBad(); f.off = f.x < x ? -1 : 1; mgPop(g, '✕', f.x, 74, '#ff6b5a'); if (g.miss >= 3) return g.end('fail'); }
    }
    g.fly = g.fly.filter(f => !f.eat && g.e - f.t < 1100);
  },
  timeout: () => 'fail',
  draw(g, c) {
    mgBg(c, '#3a1e14', '#140a07'); const e = g.ended ? g.endE : g.e, x = this.mx(g, Math.max(0, e)), o = Math.max(this.open(g, Math.max(0, e)), 0) * (1 - 0.7 * g.bite);
    c.fillStyle = 'rgba(255,190,110,.06)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x, 78); c.lineTo(i * 40 - 10, 200); c.lineTo(i * 40 + 10, 200); c.fill(); }
    /* face */
    c.fillStyle = '#ce9e8a'; c.beginPath(); c.ellipse(x, 66, 62, 52, 0, 0, 7); c.fill(); c.fillStyle = '#bc8074'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(x + s * 44, 84, 26, 24, 0, 0, 7); c.fill(); }
    c.fillStyle = '#c6ccd4'; c.beginPath(); c.ellipse(x, 22, 46, 24, 0, Math.PI, 0); c.fill(); c.fillRect(x - 54, 20, 108, 6); c.fillStyle = '#d4a44a'; c.beginPath(); c.arc(x, -2, 6, 0, 7); c.fill();
    for (const s of [-1, 1]) { c.fillStyle = '#ffd65a'; c.beginPath(); c.arc(x + s * 21, 47, 4.6, 0, 7); c.fill(); c.fillStyle = '#2a1008'; c.beginPath(); c.arc(x + s * 21, 48, 2, 0, 7); c.fill(); c.strokeStyle = '#603c30'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + s * 11, 40); c.lineTo(x + s * 31, 34); c.stroke(); }
    c.fillStyle = '#c47064'; c.beginPath(); c.ellipse(x, 58, 10, 8, 0, 0, 7); c.fill();
    /* mouth */
    const h = 4 + 24 * o; c.fillStyle = '#2c0608'; c.beginPath(); c.ellipse(x, 84, 32, h, 0, 0, 7); c.fill(); if (o > 0.2) { c.fillStyle = '#c44a46'; c.beginPath(); c.ellipse(x, 84 + h * 0.5, 17, h * 0.4, 0, 0, 7); c.fill(); }
    c.fillStyle = '#eee0b2'; for (let i = -3; i <= 3; i++) { const w = Math.sqrt(1 - (i / 3.8) ** 2) * h; c.fillRect(x + i * 8.4 - 3.6, 84 - w, 7.2, 8); c.fillRect(x + i * 8.4 - 3.6, 84 + w - 7, 7.2, 7); }
    if (o > 0.35) { c.strokeStyle = `rgba(127,216,154,${0.35 + 0.35 * o})`; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.ellipse(x, 84, g.tol + 8, h + 8, 0, 0, 7); c.stroke(); c.setLineDash([]); }
    for (const f of g.fly) { const q = Math.min(1, (e - f.t) / TS_FL), z = (e - f.t - TS_FL) / 700; c.font = `${f.done ? 20 : 30 - 10 * q}px system-ui`; c.textAlign = 'center'; c.globalAlpha = f.done ? Math.max(0, 1 - z) : 1; c.fillText(f.f, f.done ? f.x + f.off * z * 60 : 150 + (f.x - 150) * q, f.done ? 92 + z * z * 110 - z * 30 : 186 - 100 * q - Math.sin(q * Math.PI) * 14); c.globalAlpha = 1; }
    c.fillStyle = '#5a3a26'; c.beginPath(); c.ellipse(150, 197, 40, 11, 0, 0, 7); c.fill(); if (e >= g.next) { c.font = '24px system-ui'; c.textAlign = 'center'; c.fillText(g.F[g.ok % 5], 150, 192); }
    for (let i = 0; i < 3; i++) mgTx(c, '✕', 262 + i * 13, 14, 12, i < g.miss ? '#ff6b5a' : 'rgba(255,255,255,.18)');
    mgTx(c, g.ok + '/' + g.need, 22, 14, 13, '#ffd36b');
  }
};

/* ---- his table game: whoever eats the last plate bursts. One, two or three plates a turn ---- */
TG_SIG.glutton = 'plates'; TG_ICON.plates = '🍽️'; TG_BOTP.plates = 0.62; TG_PEN.glutton = 'items';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'plates');
TGAMES.plates = function (done) {
  const area = tgEl('area'), lv = tgS(), N = pick(lv >= 3 ? [14, 15, 16] : [10, 11, 12]), eat = Array(N).fill(0), wise = Math.min(0.9, 0.35 + 0.12 * lv + tgEdge()); let left = N, end = false;
  const food = ['🍗', '🍖', '🥩', '🍤', '🥟', '🍰'], tip = tgIntel(); window.__pl = {left: () => left};
  const draw = () => { area.innerHTML = `<div class="tg-pl">${eat.map((w, i) => `<i class="${w ? 'x ' + (w === 1 ? 'me' : 'him') : i === N - 1 ? 'bad' : ''}">${w ? '' : i === N - 1 ? '💣' : food[i % 6]}</i>`).join('')}</div>`; };
  const take = (who, k) => { for (let i = 0; i < k; i++) eat[N - left + i] = who; left -= k; };
  const over = lost => { end = true; draw(); sfx(lost ? 'gl_boom' : 'gl_burp'); tgMsg(t(lost ? 'tg_plates_no' : 'tg_plates_yes'), lost ? 'bad' : 'good'); tgBtns([[t('tb_next'), () => done(!lost), 'go']]); };
  const mine = () => { draw(); tgMsg(t(tip ? 'tg_plates_tip' : 'tg_plates_go', {n: left})); tgBtns([1, 2, 3].filter(k => k <= left).map(k => [t('tg_plates_eat', {n: k}), () => { if (end) return; take(1, k); sfx('gl_chew'); draw(); if (left <= 0) return over(true); his(); }])); };
  const his = () => {
    tgMsg(t('tg_plates_his', {n: left})); tgBtns([]);
    later(() => { const r = (left - 1) % 4, k = Math.min(left, left > 1 && r > 0 && Math.random() < wise ? r : left === 1 ? 1 : 1 + rnd(Math.min(3, left - 1 || 1))); take(2, k); sfx('gl_chew'); draw(); if (left <= 0) return over(false); mine(); }, 850);
  };
  mine();
};
if (devUnlocked()) devUnlockAll();

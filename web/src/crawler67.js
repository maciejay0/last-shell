/* ---------- v67: the Crawler's body, gait, corridor, entrance, bite and table game ---------- */
/* six arms from six people, a starved torso, and a head that is on upside down */
function bCrawler() {
  const skin = [146, 140, 128], pale = [124, 118, 108], cloth = [72, 80, 66];
  const c = {w: 0.62, coat: [110, 104, 92], sleeve: [96, 92, 82], skin, hand: skin, eye: [198, 235, 40]}, B = bossShell(c), hm = B.head.mesh, bm = B.body.mesh;
  B.handCol = skin;
  /* torso: ribs, spine, a torn gown with a number on it */
  add(bm, gLathe([[0.12, 0.72], [0.15, 0.82], [0.13, 0.92], [0.2, 1.08], [0.23, 1.2], [0.17, 1.33], [0.07, 1.4]], 14), mS(1.05, 1, 0.72), [122, 116, 104]);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) add(bm, gBox(0.15, 0.014, 0.02), X(mT(s * 0.085, 1.22 - i * 0.055, 0.158 - i * 0.006), mRZ(s * 0.28), mRY(s * 0.5)), [160, 152, 134], 0, 0.02);
  for (let i = 0; i < 9; i++) add(bm, gBox(0.036, 0.03, 0.04), X(mT(0, 0.8 + i * 0.066, -0.14 - Math.sin(i / 8 * Math.PI) * 0.03), mRX(0.2)), [190, 182, 164], 0, 0.02);
  add(bm, gLathe([[0.2, 0.66], [0.19, 0.8], [0.16, 0.93], [0.15, 0.94]], 9), mS(1.05, 1, 0.8), cloth);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(bm, gCyl(0, 0.035, 0.12 + (i % 3) * 0.05, 4), X(mT(Math.sin(a) * 0.17, 0.62, Math.cos(a) * 0.13), mRX(Math.PI)), cloth); }
  add(bm, gQuad(0.1, 0.05), mT(0.02, 0.84, 0.158), [214, 208, 188], 0, 0.03); for (let i = 0; i < 4; i++) add(bm, gQuad(0.007, 0.034), mT(-0.01 + i * 0.018, 0.84, 0.16), [40, 34, 30], 0, 0.04);
  if (typeof splat === 'function') { splat(bm, -0.05, 1.12, 0.17, 0.035, [104, 20, 18], 4, 1); splat(bm, 0.08, 0.99, 0.15, 0.028, [104, 20, 18], 8, 1); }
  /* six arms: each its own length, skin and sleeve */
  const mk = (s, y, rest, L1, L2, th, hcol, ccol, scol, pole) => ({s, sh: [s * 0.17, y, 0.01], rest, wr: rest.slice(), el: [s * 0.4, y - 0.1, 0.1], L1, L2, pole, fwd: [0, -0.18, 1], tgt: null, grip: 0, thin: th, hcol, ccol, scol});
  B.arm.sides = [
    mk(-1, 1.24, [-0.24, 0.8, 0.62], 0.46, 0.5, 0.78, [134, 125, 112], [55, 62, 79], [55, 62, 79], [-0.8, 0.5, -0.2]), mk(1, 1.24, [0.26, 0.8, 0.6], 0.44, 0.5, 0.82, [114, 85, 67], [114, 85, 67], [114, 85, 67], [0.8, 0.5, -0.2]),
    mk(-1, 1.1, [-0.52, 1.42, 0.34], 0.48, 0.5, 0.7, [157, 144, 131], [157, 144, 131], [157, 144, 131], [-1, -0.4, -0.2]), mk(1, 1.1, [0.54, 1.38, 0.36], 0.46, 0.5, 0.72, [128, 119, 106], [91, 38, 35], [91, 38, 35], [1, -0.4, -0.2]),
    mk(-1, 0.94, [-0.66, 0.92, 0.12], 0.46, 0.52, 0.74, [97, 73, 59], [64, 59, 53], [97, 73, 59], [-0.6, 0.8, -0.3]), mk(1, 0.94, [0.68, 0.96, 0.14], 0.48, 0.5, 0.68, [144, 135, 122], [144, 135, 122], [144, 135, 122], [0.6, 0.8, -0.3])];
  B.arm.sides.forEach((a, i) => { a.i = i; });
  /* head: a face set the wrong way up — mouth on top, eyes under it, hair hanging past the chin that is a brow */
  add(hm, gCyl(0.045, 0.06, 0.14, 9), mT(0, 0.02, 0), pale);
  add(hm, gSphere(0.165, 14, 11), X(mT(0, 0.21, 0), mS(0.88, 1.2, 0.95)), skin);
  add(hm, gSphere(0.1, 12, 8), X(mT(0, 0.37, 0.05), mS(1, 0.72, 0.95)), skin);
  add(hm, gDisc(0.082, 0.05, 14, 1), X(mT(0, 0.325, 0.162), mRX(-0.05)), [26, 6, 8], 0, 0.02);
  for (let i = 0; i < 9; i++) { const x = (i - 4) * 0.0165, h = 0.026 + (i * 5 % 3) * 0.006, w = Math.sqrt(Math.max(0, 1 - (x / 0.082) ** 2)) * 0.044; for (const s of [-1, 1]) add(hm, gCyl(0, 0.0085, h, 4), X(mT(x, 0.325 + s * (w - h * 0.35), 0.172), mRX(s > 0 ? Math.PI : 0)), [232, 222, 188], 0.25, 0.03); }
  for (const s of [-1, 1]) add(hm, gBox(0.01, 0.05, 0.004), X(mT(s * 0.09, 0.335, 0.142), mRY(s * 0.5), mRZ(-s * 0.9)), [96, 20, 20], 0, 0.03);
  add(hm, gCyl(0.024, 0.01, 0.07, 6), X(mT(0, 0.235, 0.158), mRX(0.25)), pale);
  for (const s of [-1, 1]) add(hm, gDisc(0.038, 0.03, 10, 1), X(mT(s * 0.06, 0.16, 0.152), mRY(s * 0.3)), [44, 34, 36], 0, 0.02);
  eyes(hm, B.eye, 0.06, 0.158, 0.158, 0.017);
  for (let i = 0; i < 16; i++) { const a = -2.6 + i * 0.347, l = 0.2 + (i * 7 % 5) * 0.045; add(hm, gBox(0.026, l, 0.008), X(mT(Math.sin(a) * 0.15, 0.1 - l / 2, Math.cos(a) * 0.13 - 0.01), mRY(a), mRX(0.08 * Math.cos(i * 2.1))), [26 + (i % 3) * 6, 22, 22]); }
  add(hm, gSphere(0.17, 12, 6), X(mT(0, 0.13, -0.02), mS(0.95, 0.72, 0.98)), [28, 23, 23]);
  dHands(B, skin, {len: 0.095, w: 0.017, nail: 0.022, nailCol: [70, 60, 50], spread: 1.35});
  return B;
}
{ const f = bCrawler; BOSS_BUILD.crawler = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }

/* ---- where it is: from the far door to your face, on the floor or upside down on the ceiling ---- */
const CR_Z = [-0.55, -1.15, -2.05, -2.9, -3.75, -4.6, -5.5], CR_FLOOR = 0.3, CR_CEIL = 2.62;
const crFloor = d => (d <= 1.5 ? 0.76 : d >= 2 ? CR_FLOOR : CR_FLOOR + (0.76 - CR_FLOOR) * (2 - d) * 2);
const crZ = d => { const i = Math.max(0, Math.min(5, Math.floor(d))), k = d - i; return CR_Z[i] + (CR_Z[i + 1] - CR_Z[i]) * k; };
/* eases a body toward {q: crawling 0–1, r: roll 0 floor – 1 ceiling, d} and places root, head and limbs */
function crPose(B, want, dt) {
  const P = B.cp || (B.cp = {q: want.q, r: want.r, d: want.d, ph: 0, v: 0}), e = r => 1 - Math.exp(-Math.min(0.1, dt || 0.016) * r), d0 = P.d, r0 = P.r;
  P.q += (want.q - P.q) * e(6); P.r += (want.r - P.r) * e(5); P.d += Math.max(-3.4 * (dt || 0.016), Math.min(3.4 * (dt || 0.016), (want.d - P.d) * e(7)));
  const sp = (Math.abs(P.d - d0) + Math.abs(P.r - r0) * 1.6) / Math.max(0.004, dt || 0.016); P.v += (sp - P.v) * e(9); P.ph += (dt || 0.016) * (0.9 + Math.min(4, P.v) * 5.5);
  const t = SC.t || 0, q = P.q, pitch = 1.32 * q, z = crZ(P.d), h = 0.36 + 0.02 * Math.sin(P.ph * 2), yF = crFloor(P.d) + h, yC = CR_CEIL - h, k = sm(P.r), side = Math.sin(Math.PI * k) * 0.72;
  const y = yF + (yC - yF) * k;
  B.root.rot = [pitch, 0, Math.PI * k * q];
  B.root.pos = V3.lerp([0, 0, -1.45], [side, y, z - 1.12], q);
  B.root.scl = [1, 1, 1];
  const tw = Math.sin(t * 0.9) > 0.93 ? Math.sin(t * 60) * 0.12 : 0;
  B.head.rot = [B.head.rot[0] - (1.2 + 0.3 * (1 - k) * Math.max(0, Math.min(1, (3 - P.d) / 2))) * q, B.head.rot[1] + tw, B.head.rot[2] + 0.12 * Math.sin(P.ph * 0.5) * q + tw];
  return P;
}
/* limbs: resting pose upright; crawling, each hand holds a spot on the surface and swings to the next one */
function crArms(B, dt) {
  const A = B.arm, P = B.cp || {q: 0, ph: 0, v: 0}, t = SC.t || 0, a = B.act, k = a ? Math.max(0, Math.min(1, (t - a.t0) / a.d)) : 0, s = Math.sin(Math.PI * k), G = a && GEST[a.id];
  const pitch = 1.32 * P.q, cs = Math.cos(pitch), sn = Math.sin(pitch), h = 0.36, go = Math.min(1, P.v * 1.2);
  for (const sd of A.sides) {
    const i = sd.i, pair = i >> 1; let up = V3.add(sd.rest, [0.012 * Math.sin(t * 1.3 + i * 2), 0.02 * Math.sin(t * 1.7 + i * 1.3), 0.012 * Math.cos(t * 1.1 + i)]), grip = pair ? 0.25 + 0.2 * Math.sin(t * 2 + i) : 0.1;
    if (G && pair < 2 && P.q < 0.5) { const g = G(k, s, sd.s, B); if (g && g.w > 0) { const tg = pair ? V3.add(g.t, [sd.s * 0.16, 0.16, -0.05]) : g.t; up = V3.lerp(up, tg, Math.min(1, g.w)); if (g.g !== undefined) grip = g.g; } }
    /* frame of the crawl: x side, y away from the surface, z forward; the body's own up axis points forward */
    const ph = P.ph + (i % 2) * Math.PI + pair * 2.1, reach = [0.42, 0.02, -0.36][pair], fz = 1.12 + reach + (0.05 + 0.17 * go) * Math.sin(ph), lift = (0.015 + 0.13 * go) * Math.max(0, Math.cos(ph));
    const F = [sd.s * (0.4 + 0.1 * (pair === 1 ? 1 : 0)), -h + 0.03 + lift, fz], cr = [F[0], F[1] * cs + F[2] * sn, -F[1] * sn + F[2] * cs];
    const tgt = V3.lerp(up, cr, P.q), kk = 1 - Math.exp(-(dt || 0.016) * (P.q > 0.5 ? 26 : 10));
    sd.wr = V3.lerp(sd.wr, tgt, kk); sd.grip += ((P.q > 0.5 ? 0.12 : grip) - sd.grip) * kk;
    sd.pole = P.q > 0.5 ? [sd.s * 0.7, -0.1, -0.9] : [sd.s * 0.9, pair === 0 ? -0.5 : 0.2, -0.35];
    sd.fwd = P.q > 0.5 ? [sd.s * 0.25, 0.9, 0.35] : [0, -0.18, 1];
  }
  armBuild(B);
}
const _armTick67 = armTick;
armTick = function (B, dt, bid) { if ((bid || SC.bossId) === 'crawler' && B && B.arm && B.arm.sides.length === 6) { if (!B.crFree) B.cp = {q: 0, r: 0, d: 6, ph: SC.t || 0, v: 0}; return crArms(B, dt); } return _armTick67.apply(this, arguments); };
const crLive = () => !!(S && S.cr && SC.bossId === 'crawler' && S.loadNo > 0 && !SC.dying && !$('cine').classList.contains('show') && dm('crawler'));
const _bossActs67 = bossActs;
bossActs = function (B, dt, frac, noSched) {
  const on = SC.bossId === 'crawler' && B === SC.boss && crLive() && !noSched;
  if (B && SC.bossId === 'crawler') B.crFree = on;
  _bossActs67.apply(this, arguments);
  SC.crOn = on; if (!on) { SC.under = null; SC.over = null; SC.underL = null; SC.headAt = null; if (SC.bossId === 'crawler' && B && B.root && !SC.dying) { B.root.pos = [0, 0, -1.45]; B.root.rot = [0, 0, 0]; } return; }
  const c = S.cr, rear = c.rear || SC.atk;
  B.head.pos = [B.head.pos[0], 1.4, B.head.pos[2] * 0.3];
  const P = crPose(B, {q: rear ? 0 : 1, r: c.lane === 'ceil' && !rear ? 1 : 0, d: c.d}, dt); crArms(B, dt);
  const under = [], over = [];
  if (!(rear && P.q < 0.4) && P.d > 1.45) { setLayer(B.root, 1); under.push(B.root); } else setLayer(B.root, 0.7);
  /* the shed skin: same shape, and nothing here says which is which */
  if (c.skin && !rear) {
    let K = SC.crSkin; if (!K) { K = SC.crSkin = BOSS_BUILD.crawler(); if (K.body) bakeShade(K.body, 0.55, 1.45, 0.4); if (K.head) bakeShade(K.head, -0.1, 0.45, 0.14); }
    if (K.sid !== c.sid) { K.sid = c.sid; K.cp = {q: 1, r: P.r, d: P.d, ph: P.ph + 1, v: 0}; }
    for (let i = 0; i < 3; i++) K.eye[i] = B.eye[i]; K.root.tint = B.root.tint; K.head.rot = [Math.sin(SC.t * 1.3) * 0.03, Math.sin(SC.t * 0.55 + 1) * 0.13, 0]; K.crFree = true;
    const Q = crPose(K, {q: 1, r: c.skin.lane === 'ceil' ? 1 : 0, d: c.skin.d}, dt); crArms(K, dt);
    if (Q.d > 1.45) { setLayer(K.root, 1); under.push(K.root); } else { setLayer(K.root, 0.7); over.push(K.root); }
  }
  under.sort((a, b) => a.pos[2] - b.pos[2]); SC.under = under.length ? under : null; SC.over = over.length ? over : null;
  const f = P.q > 0.5 ? [B.root.pos[0], B.root.pos[1] + (P.r > 0.5 ? -0.1 : 0.1), B.root.pos[2] + 1.55] : null; SC.headAt = f;
  SC.underL = [{pos: [0, 1.45, crZ(P.d) + 1.3], c: [0.9, 1, 0.75], i: 1.3 + 0.35 * P.d, k: 0.3}];
};
/* the gun points along the corridor or up at the ceiling, at whatever is there */
const _gunPose67 = gunPose;
gunPose = function (kind) {
  if (SC.crOn && S && S.cr && S.cr.dir && (kind === 'pEnemy' || kind === 'pSelf')) {
    const c = S.cr, up = c.dir === 'ceil', d = c.lane === c.dir ? c.d : c.skin && c.skin.lane === c.dir ? c.skin.d : 3, p = up ? [0.16, 1.02, 0.9] : [0.2, 1.12, 0.95];
    return {pos: p, rot: aimRot(p, [0, up ? CR_CEIL - 0.3 : crFloor(d) + 0.35, crZ(d) + 0.3])};
  }
  return _gunPose67.apply(this, arguments);
};

Object.assign(ACTS, {
  cr_twitch: [1.5, (B, k, s, o) => { const j = Math.floor(k * 14) % 3 === 1 ? 1 : 0; o.hz = 0.5 * j * s; o.hy = 0.4 * Math.sin(k * 50) * j * s; o.eyeK = 0.5 * j; }],
  cr_sniff: [2.0, (B, k, s, o) => { o.L = 0.16 * sm(s * 2); o.hx = 0.1 * Math.sin(k * 34) * s; o.hy = 0.35 * Math.sin(k * 7) * s; }],
  cr_mimic: [2.2, (B, k, s, o) => { o.hz = 0.32 * sm(s * 2); o.hx = 0.05 * Math.sin(k * 40) * s; o.eyeK = 0.3 * Math.abs(Math.sin(k * 26)) * s; }],
  cr_unfold: [2.0, (B, k, s, o) => { o.L = -0.08 * sm(s * 2); o.sx = 1 + 0.04 * s; o.hz = -0.24 * sm(s * 2); o.eyeK = 0.6 * s; }],
  cr_rear: [1.4, (B, k, s, o, a) => { const r = seg(k, 0, 0.55), l = bump(k, 0.6, 1); o.L = -0.16 * r + 0.42 * l; o.hx = 0.3 * r - 0.3 * l; o.hz = 0.1 * Math.sin(k * 60) * r; o.eyeK = 1.2 * r; if (k > 0.6 && !a.fired) { a.fired = true; mgTone(90, 0.35, 'sawtooth', 0.22); mgTone(1900, 0.3, 'sawtooth', 0.04); } }],
  cr_feed: [1.9, (B, k, s, o) => { o.L = 0.34 * sm(s * 1.8) + 0.04 * Math.sin(k * 44) * s; o.hz = 0.25 * Math.sin(k * 30) * s; o.eyeK = 1; }],
  cr_curl: [1.7, (B, k, s, o) => { o.L = 0.3 * s; o.by = -0.12 * s; o.hx = -0.4 * s; o.hz = 0.2 * Math.sin(k * 40) * s; o.eyeK = -0.7 * s; }]
});
for (const k of ['cr_twitch', 'cr_sniff', 'cr_mimic', 'cr_unfold', 'cr_rear', 'cr_feed', 'cr_curl']) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  cr_sniff: both((k, s, sd) => ({t: [sd * 0.2, 0.8, 0.78], w: sm(s * 1.5), g: 0.1})),
  cr_mimic: one(1, (k, s) => ({t: [0.1, 1.72, 0.26], w: sm(s * 1.5), g: 0.3})),
  cr_unfold: both((k, s, sd) => ({t: [sd * 0.62, 1.5 + 0.05 * Math.sin(k * 20 + sd), 0.36], w: sm(s * 1.6), g: 0})),
  cr_rear: both((k, s, sd) => ({t: k < 0.6 ? [sd * 0.6, 1.72, 0.2] : [sd * 0.16, 1.15, 0.95], w: sm(s * 2), g: k < 0.6 ? 0 : 0.7})),
  cr_feed: both((k, s, sd) => ({t: [sd * 0.14, 1.22 + 0.05 * Math.sin(k * 40 + sd), 0.62], w: sm(s * 1.8), g: 0.8})),
  cr_curl: both((k, s, sd) => ({t: [sd * 0.12, 1.5, 0.3], w: sm(s * 1.8), g: 0.6}))
});
PERSONA.crawler = {idle: [['cr_twitch', 3], ['cr_sniff', 2], ['cr_mimic', 2], ['cr_unfold', 1]], gloat: 'cr_feed', pre: 'cr_rear', fail: 'cr_feed', good: 'stagger', perfect: 'cr_curl', ms: 'cr_unfold'};
ACT_SIG.crawler = 'cr_unfold';
FOCUS.crawler = (B, o, t) => { o.L += 0.2; o.hz += 0.22 * Math.sin(t * 2.3); o.hy += Math.sin(t * 1.3) > 0.8 ? 0.2 * Math.sin(t * 50) : 0; o.eyeK = 0.8; };
MANGA.crawler = {sfx: ['カサ…', 'ガサッ'], p2: 'cr_twitch', roll: 0};

/* ---- the corridor behind the table ---- */
BG.crawler = (w, m, anim) => {
  const wall = [74, 84, 70], wall2 = [52, 60, 50], trim = [98, 90, 60], dark = [16, 17, 15], X0 = 1.18, H = 2.78, Z0 = -1.72;
  /* the room's end wall, open in the middle */
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) bgB(w, s * (X0 + 0.42 + i * 0.84), 1.5, Z0, 0.84, 3.2, 0.06, wall); bgB(w, s * (X0 + 0.04), 1.4, Z0 + 0.05, 0.1, 2.9, 0.06, trim); for (let i = 0; i < 3; i++) bgB(w, s * (X0 + 0.5 + i * 0.84), 0.95, Z0 + 0.04, 0.8, 0.05, 0.03, wall2); }
  bgB(w, 0, H + 0.22, Z0, 2.4, 0.5, 0.06, wall); bgB(w, 0, H, Z0 + 0.05, 2.4, 0.1, 0.06, trim);
  /* floor, ceiling and side walls in short lengths, far ones first */
  const N = 7, L = 0.86, seg0 = O(mesh(), null).mesh;
  for (let i = N - 1; i >= 0; i--) {
    const z = Z0 - 0.05 - (i + 0.5) * L, f = 1 - i * 0.055, cc = (c, k) => c.map(v => v * f * (k || 1));
    for (let j = 0; j < 4; j++) add(w, gGrid(X0 / 2, L, 2, 2), mT(-X0 * 0.75 + j * X0 / 2, CR_FLOOR, z), cc((i + j) % 2 ? [92, 90, 78] : [60, 60, 54]));
    for (let j = 0; j < 3; j++) add(w, gGrid(X0 * 2 / 3, L, 2, 2), X(mT(-X0 * 0.667 + j * X0 * 0.667, H, z), mRX(Math.PI)), cc([66, 68, 58], 0.9 + 0.1 * (j % 2)));
    for (const s of [-1, 1]) { for (let j = 0; j < 3; j++) add(w, gGrid(0.84, L, 2, 2), X(mT(s * X0, CR_FLOOR + 0.42 + j * 0.83, z), mRZ(s * Math.PI / 2)), cc(j === 0 ? wall2 : wall)); add(w, gBox(0.03, 0.05, L), mT(s * (X0 - 0.02), CR_FLOOR + 0.84, z), cc(trim)); }
    /* doors on both sides, some ajar with dark behind */
    if (i % 2 === 1) for (const s of [-1, 1]) { add(m, gBox(0.03, 1.72, 0.62), mT(s * (X0 - 0.03), CR_FLOOR + 0.88, z), cc([44, 40, 34])); add(m, gBox(0.04, 1.6, 0.5), mT(s * (X0 - 0.045), CR_FLOOR + 0.82, z), (i + s) % 4 === 0 ? dark : cc([84, 62, 44])); add(m, gBox(0.02, 0.09, 0.14), mT(s * (X0 - 0.07), CR_FLOOR + 1.32, z), [190, 184, 160]); }
    if (i % 2 === 0) { add(m, gBox(0.3, 0.05, 0.4), mT(0, H - 0.03, z), cc([120, 124, 110])); if (i !== 2) add(m, gBox(0.22, 0.02, 0.32), mT(0, H - 0.065, z), [214, 226, 190], i === 0 ? 0.7 : 0.35, 0.02); }
  }
  /* scratch marks where the hands went */
  for (const [x, y, r] of [[-1.62, 1.75, 0.5], [1.7, 1.35, -0.3], [2.5, 2.0, 0.2]]) for (let i = 0; i < 5; i++) bgB(m, x + i * 0.045, y - Math.abs(i - 2) * 0.03, Z0 + 0.05, 0.012, 0.3 - Math.abs(i - 2) * 0.05, 0.01, [30, 32, 26], 0, r);
  for (const [x, y, s] of [[-2.1, 1.2, 0.34], [2.05, 0.95, 0.26]]) bgB(m, x, y, Z0 + 0.04, s, s * 0.6, 0.01, [70, 20, 18], 0, s * 2);
  /* the far door and its one lit exit sign */
  const ez = Z0 - 0.05 - N * L; bgB(w, 0, 1.5, ez, 2.4, 2.7, 0.04, [30, 34, 28]); bgB(m, 0, CR_FLOOR + 0.9, ez + 0.04, 0.78, 1.8, 0.03, [58, 46, 36]); bgB(m, 0, 2.38, ez + 0.05, 0.42, 0.16, 0.03, [70, 220, 110], 1.1);
  const lamp = O(mesh(), null); add(lamp.mesh, gBox(0.22, 0.02, 0.32), mT(0, H - 0.065, Z0 - 0.05 - 2.5 * L), [226, 240, 200], 1.2); lamp.flick = 1; anim.push(lamp);
};

/* ---- the entrance: three frames, each closer than the last ---- */
Object.assign(MANGA_SHOT, {
  crfar: {pos: [0, 1.5, 3.2], tgt: [0, 1.5, -1.45], fov: 0.62, fovH: 0.8}, crmid: {pos: [-0.5, 1.95, 0.35], tgt: [0, 1.42, -1.45], fov: 0.72, fovH: 1.0},
  crnear: {pos: [0.1, 1.5, -0.12], tgt: [0, 1.52, -1.45], fov: 0.86, fovH: 1.15}});
MG2.crawler = {acc: [168, 214, 28], tone: 'scratch', layout: 'closer', bub: 'broken', name: 'tag6', exit: 'snap', paper: 'crawler',
  beats: [{shot: 'crfar', lines: 'speedH', act: 'cr_twitch', ms: 620, sfx: ['カサ…', 'sx-crawl', 78, 40, 0.7], snd: 'cr_step'},
    {shot: 'crmid', lines: 'rain', act: 'cr_mimic', ms: 820, line: true, sfx: ['カサカサ', 'sx-crawl', 76, 76, 0.85], snd: 'cr_step'},
    {shot: 'crnear', lines: 'focusHi', act: 'cr_unfold', sig: 1, sfx: ['ガサガサッ', 'sx-crawl big', 34, 40, 1], snd: 'cr_rush', fx: 'dirt'}]};
MG_LAYOUT.closer = {ph: [LR(30, 3, 40, 12), LR(14, 18, 72, 25), LR(0, 46, 100, 54)], la: [LR(3, 34, 15, 32), LR(20.5, 16, 24, 68), LR(47, 0, 53, 100)]};
NAME_HTML.tag6 = (id, ep) => `<div class="nm h">${t('b_' + id)}</div><div class="ep">No.6 · ${ep}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-crawler{background:linear-gradient(180deg,#0d0f0b,#23281d 45%,#0d0f0b),#14170f}
#cine.mgs-crawler .mp2{border-color:#e6ead2!important;box-shadow:0 0 30px #000!important}#cine.mgs-crawler .skip{color:#c9cfb6}
#cine.mg2 .sx-crawl{color:#d4ee4a!important;-webkit-text-stroke:5px #10140a!important;--sr:-7deg;letter-spacing:-.02em!important;font-style:italic}
#cine.mg2 .sx-crawl.big{font-size:clamp(34px,11vw,76px)}#cine.land .sx-crawl.big{font-size:calc(clamp(36px,6vw,92px) * var(--fs,1))!important}
#cine.mg2 .bb-broken{background:#f1f3e2!important;border:2px solid #10140a!important;border-radius:3px!important;clip-path:polygon(0 6%,18% 0,43% 5%,70% 0,100% 7%,97% 48%,100% 92%,72% 100%,40% 95%,16% 100%,2% 90%,4% 45%);padding:15px 17px!important}
#cine.mg2 .nm-tag6{background:#e8e4cf;border:2px solid #10140a;border-left:12px solid #a8261e;padding:7px 18px 9px;box-shadow:5px 6px 0 #0008;transform:rotate(-2deg)}
#cine.mg2 .nm-tag6 .nm{color:#15180f;padding:0!important}#cine.mg2 .nm-tag6 .ep{color:#5b6040;letter-spacing:.14em;padding:0!important;font:700 12px/1.4 ui-monospace,Menlo,monospace!important}
.tg-dk{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;width:min(100%,264px)}
.tg-dk button{height:46px;border-radius:8px;background:#1b2017;border:1px solid #39422d;color:#5f6a49;font:700 18px/1 Oswald,sans-serif;padding:0}
.tg-dk button.can{background:#39431f;border-color:#c8dc40;color:#e9f59a;cursor:pointer}.tg-dk button.ok{background:#2c3224;color:#f1e3c2;border-color:#56613f}
.tg-dk button.cur1{background:#5d6b1f;color:#fff;border-color:#e6f27a}.tg-dk button.nest{background:#4a1c18;border-color:#8f342c}.tg-dk button.mk{background:#38201d;border-color:#8f342c;color:#ff9d8f}
.tg-dk .lab{grid-column:1/-1;text-align:center;font-size:12px;color:#9fb5a5}
@media (orientation:landscape) and (max-height:500px){.tg-dk{gap:3px}.tg-dk button{height:27px;font-size:14px}.tgov .tg-area{flex-shrink:0;padding:8px}}`; document.head.appendChild(s); })();

/* ---- voice, steps and score ---- */
VOICE2.crawler = {f0: 188, src: 'noise', dur: 0.09, fk: 1.2, dual: 0.52, rasp: 0.6, breath: 1, lp: 3800, rev: 0.5, glide: -0.22, jit: 0.6, vol: 0.62};
TTS_PREF.crawler = ['f', 0.2, 0.75];
VO_FX.crawler = {gain: 1.1, rate: 0.92, double: 0.6, hp: 180, lp: 5200, rev: 0.5, breath: 0.03};
DMP.crawler = {gain: 1.5, root: 51.9, sc: [0, 1, 4, 6, 7, 10, 11], bpm: 66, bar: 8, drone: ['sawtooth', 240, 0.05], wind: 1, tick: 1, heart: 1, thump: [0, 3], lead: ['bell', 0.1, 2]};
Object.assign(SFX2, {
  cr_step: t => { for (let i = 0; i < 6; i++) sN(t + i * 0.085 + Math.random() * 0.03, 0.05, 'bandpass', 1500 + Math.random() * 900, 500, 0.4, {q: 2.5, rev: 0.45}); sO(t, 'sine', 70, 48, 0.2, 0.25, {rev: 0.3}); },
  cr_rush: t => { for (let i = 0; i < 15; i++) sN(t + i * 0.042, 0.045, 'bandpass', 1700 + Math.random() * 1200, 480, 0.3 + i * 0.03, {q: 2, rev: 0.4}); sO(t + 0.2, 'sawtooth', 60, 130, 0.5, 0.18, {rev: 0.4}); },
  cr_hiss: t => { sN(t, 0.7, 'bandpass', 3800, 1600, 0.3, {q: 1.2, rev: 0.6}); }
});
for (const k of ['cr_step', 'cr_rush', 'cr_hiss']) SFX_TRIM[k] = SFX_TRIM[k] || 1;

/* ---- its bite (v70): the light is out and you have a torch. Whatever stands in the beam shrinks back; whatever does not, keeps coming ----
   in the dark only their eyes glint now and then. One pair of eyes is an empty skin: it never moves, and it only wastes your light */
BOSS_QTE.crawler = {id: 'grab', icon: '🔦', kind: 'torch'};
MG_IDS.push('torch'); if (mgBest.pry) delete mgBest.pry;
const TO_A = 1.22, TO_B = 0.24; /* how far the beam turns to either side, half its width */
MG.torch = {
  init(g) { g.T = 11500; g.a = 0; g.want = 0; g.hit = 0; g.n = 0; g.v = (g.easy ? 0.85 : 1) / (2400 * Math.sqrt(g.k)); g.c = [this.mk(g, -0.75, 1), this.mk(g, 0.65, 1.12)]; g.husk = null; g.red = 0; },
  mk(g, a, d) { return {a, d, to: a, nx: 0, gl: g.e + R01() * 700, lit: 0, back: 0, wob: R01() * 6}; },
  xy(a, d) { const r = 22 + d * 158; return [150 + Math.sin(a) * r, 196 - Math.cos(a) * r]; },
  /* eyes: seen for a third of a second about once a second, more often the closer they are */
  glint(g, h) { const per = h.husk ? 1000 : 620 + 620 * h.d; return ((g.e - h.gl) % per + per) % per < 340; },
  inBeam: (g, a) => Math.abs(a - g.a) < TO_B,
  step(g, dt) {
    const turn = 0.0034 * dt; if (g.hL()) g.want -= turn; if (g.hR()) g.want += turn; g.want = clampN(g.want, -TO_A, TO_A); g.a += (g.want - g.a) * (1 - Math.exp(-dt / 55)); g.red = Math.max(0, g.red - dt / 500);
    const late = g.e / g.T;
    if (g.c.length < 3 && late > 0.30) g.c.push(this.mk(g, g.a > 0 ? -1.05 : 1.05, 1.1));
    if (!g.husk && late > 0.24) { let a = 0; do a = (R01() * 2 - 1) * 1.05; while (g.c.some(h => Math.abs(h.a - a) < 0.35)); g.husk = {a, d: 0.55 + R01() * 0.25, husk: true, gl: g.e, lit: 0, wob: 0}; }
    for (const h of g.c) {
      if (this.inBeam(g, h.a) && h.d < 1.05) { h.lit += dt; if (h.lit > 110) { if (!h.back) { h.back = 1; mgTone(420 + R01() * 160, 0.09, 'sawtooth', 0.045); } h.d += g.v * 3.1 * dt; h.a += (h.a < g.a ? -1 : 1) * 0.00016 * dt; } }
      else {
        h.lit = 0; h.back = 0;
        /* it comes in rushes: scuttle, stop, listen, scuttle — and never quite straight */
        if (g.e > h.nx) { h.go = !h.go; h.nx = g.e + (h.go ? 420 + R01() * 380 : 160 + R01() * 260); if (h.go) h.to = clampN(h.a + (R01() * 2 - 1) * 0.55, -1.1, 1.1); }
        if (h.go) { h.d -= g.v * (1.25 + late * 0.5) * dt; h.a += (h.to - h.a) * dt / 900; if (R01() < dt / 260) mgTone(1500 + R01() * 700, 0.012, 'square', 0.02 + 0.03 * (1 - Math.min(1, h.d))); }
      }
      if (h.d > 1.12 && h.back) { Object.assign(h, this.mk(g, clampN(-g.a + (R01() - 0.5) * 1.4, -1.1, 1.1), 1.1)); g.n++; mgOk(3); }
      if (h.d <= 0) { g.hit++; g.red = 1; mgBad(); buzz(60); mgPop(g, '✕', 150, 150, '#ff6b5a'); Object.assign(h, this.mk(g, (R01() * 2 - 1) * 1.05, 1.1)); if (g.hit >= 3) return g.end('fail'); }
    }
  },
  aim(g, x, y) { g.want = clampN(Math.atan2(x - 150, Math.max(6, 196 - y)), -TO_A, TO_A); },
  down(g, x, y) { this.aim(g, x, y); }, move(g, x, y) { this.aim(g, x, y); },
  timeout: g => (g.hit === 0 ? 'perfect' : 'good'),
  body(c, x, y, a, k, husk, e, wob) {
    /* a small crawler from above: long arms, ribs, a turned head */
    c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); c.lineCap = 'round'; c.strokeStyle = husk ? '#8f8a6a' : '#b7a894'; c.lineWidth = 3.4;
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const w = husk ? 0 : Math.sin(e * 0.02 + i * 2 + (s > 0 ? 3 : 0) + wob) * 5; c.beginPath(); c.moveTo(s * 5, -8 + i * 8); c.lineTo(s * 17, -12 + i * 9 + w); c.lineTo(s * 21, -3 + i * 10 + w * 1.4); c.stroke(); }
    if (husk) { c.setLineDash([3, 3]); c.lineWidth = 1.6; c.beginPath(); c.ellipse(0, 1, 8, 15, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 18, 7, 0, 7); c.stroke(); c.setLineDash([]); }
    else { c.fillStyle = '#a08e7c'; c.beginPath(); c.ellipse(0, 1, 8.5, 15, 0, 0, 7); c.fill(); c.strokeStyle = '#5b4a40'; c.lineWidth = 1.2; for (let i = -1; i < 3; i++) { c.beginPath(); c.moveTo(-6, i * 5); c.lineTo(6, i * 5); c.stroke(); } c.fillStyle = '#d8ccb8'; c.beginPath(); c.arc(0, 19, 8, 0, 7); c.fill(); c.fillStyle = '#1a1210'; c.beginPath(); c.ellipse(0, 22, 4, 2.6, 0, 0, 7); c.fill(); }
    c.restore();
  },
  draw(g, c) {
    mgBg(c, '#07090a', '#020303'); const R = 200, a0 = g.a - TO_B, a1 = g.a + TO_B, fl = 0.92 + 0.08 * Math.sin(g.e * 0.05);
    const cone = () => { c.beginPath(); c.moveTo(150, 196); c.arc(150, 196, R, a0 - Math.PI / 2, a1 - Math.PI / 2); c.closePath(); };
    c.save(); cone(); c.clip();
    const lg = c.createRadialGradient(150, 196, 8, 150, 196, R); lg.addColorStop(0, `rgba(255,240,190,${0.62 * fl})`); lg.addColorStop(0.5, `rgba(214,190,130,${0.36 * fl})`); lg.addColorStop(1, 'rgba(120,100,60,.12)'); c.fillStyle = '#1c1912'; c.fillRect(0, 0, MGW, MGH);
    /* floor boards running toward you */
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1.4; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(150 + i * 10, 200); c.lineTo(150 + i * 36, 0); c.stroke(); } for (const y of [22, 58, 100, 146]) { c.beginPath(); c.moveTo(0, y); c.lineTo(300, y); c.stroke(); }
    c.fillStyle = lg; c.fillRect(0, 0, MGW, MGH);
    for (const h of g.c.concat(g.husk || [])) { const [x, y] = this.xy(h.a, h.d); this.body(c, x + (h.back ? (R01() - 0.5) * 3 : 0), y, h.a, 0.62 + (1 - Math.min(1, h.d)) * 0.62, h.husk, g.e, h.wob); }
    c.restore();
    c.strokeStyle = 'rgba(255,236,180,.16)'; c.lineWidth = 1; cone(); c.stroke();
    /* eyes in the dark */
    for (const h of g.c.concat(g.husk || [])) {
      if (this.inBeam(g, h.a) || !this.glint(g, h)) continue; const [x, y] = this.xy(h.a, h.d), k = 1 + (1 - Math.min(1, h.d)) * 1.1, near = !h.husk && h.d < 0.34;
      c.fillStyle = near ? '#ff5a3c' : '#d9ec5a'; c.shadowColor = c.fillStyle; c.shadowBlur = 8; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(x + s * 4.4 * k, y, 1.9 * k, 1.5 * k, 0, 0, 7); c.fill(); } c.shadowBlur = 0;
    }
    /* you, with the torch */
    c.save(); c.translate(150, 198); c.rotate(g.a); c.fillStyle = '#3a3f45'; mgRR(c, -5, -22, 10, 22, 3); c.fill(); c.fillStyle = '#6a727a'; mgRR(c, -7.5, -28, 15, 8, 2); c.fill(); c.fillStyle = '#fff3c8'; c.fillRect(-6, -29.5, 12, 2.4); c.restore();
    c.strokeStyle = `rgba(255,90,64,${0.35 + 0.4 * g.red})`; c.setLineDash([4, 4]); c.lineWidth = 1.3; c.beginPath(); c.arc(150, 196, 34, Math.PI, 0); c.stroke(); c.setLineDash([]);
    if (g.red) { c.fillStyle = `rgba(170,20,10,${0.34 * g.red})`; c.fillRect(0, 0, MGW, MGH); }
    for (let i = 0; i < 3; i++) mgTx(c, '✕', 262 + i * 13, 14, 12, i < g.hit ? '#ff6b5a' : 'rgba(255,255,255,.18)');
    if (g.e < 1600) mgTx(c, t('mg_torch_in'), 150, 14, 11, 'rgba(255,236,180,.8)');
  }
};
const html_fine = () => document.documentElement.classList.contains('fine');

/* ---- its table game: cross the dark room. Each safe tile tells how many of the tiles around it something is lying in ---- */
TG_SIG.crawler = 'dark'; TG_ICON.dark = '🚪'; TG_BOTP.dark = 0.6; TG_PEN.crawler = 'lure';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'dark');
const DK_W = 4, DK_H = 5;
const dkAround = i => { const x = i % DK_W, y = Math.floor(i / DK_W), o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && x + dx >= 0 && x + dx < DK_W && y + dy >= 0 && y + dy < DK_H) o.push(i + dx + dy * DK_W); return o; };
const dkStep = i => { const x = i % DK_W; return [i - DK_W, i + DK_W, x ? i - 1 : -1, x < DK_W - 1 ? i + 1 : -1].filter(j => j >= 0 && j < DK_W * DK_H); };
function dkMake(n) {
  for (let q = 0; q < 500; q++) {
    const nest = new Set(shuffle(Array.from({length: DK_W * (DK_H - 1)}, (_, i) => i)).slice(0, n)); /* the bottom row, where you stand, is safe */
    const seen = new Set(), st = [DK_W * (DK_H - 1)]; while (st.length) { const i = st.pop(); if (seen.has(i) || nest.has(i)) continue; seen.add(i); st.push(...dkStep(i)); }
    if ([...seen].some(i => i < DK_W) && [...Array(DK_W)].some((_, i) => nest.has(i))) return nest;
  }
  return new Set([1, 6]);
}
TGAMES.dark = function (done) {
  const area = tgEl('area'), n = 5 + (tgS() >= 3 ? 1 : 0) + (tgS() >= 5 ? 1 : 0), nest = dkMake(n), open = new Set(), mark = new Set(); let me = -1, end = false; window.__dk = {nest, step: i => go(i)};
  for (let i = DK_W * (DK_H - 1); i < DK_W * DK_H; i++) open.add(i);
  if (tgIntel()) mark.add(pick([...nest]));
  const num = i => dkAround(i).filter(j => nest.has(j)).length;
  const draw = () => {
    const can = end ? [] : [...open].flatMap(dkStep).filter(i => !open.has(i) && !mark.has(i));
    area.innerHTML = `<div class="tg-dk"><div class="lab">🚪 ${t('tg_dark_door')}</div>${Array.from({length: DK_W * DK_H}, (_, i) => { const o = open.has(i), c = can.includes(i); return `<button data-i="${i}" class="${i === me ? 'cur1' : ''} ${o ? 'ok' : c ? 'can' : ''} ${end && nest.has(i) ? 'nest' : mark.has(i) ? 'mk' : ''}" ${c ? '' : 'disabled'}>${end && nest.has(i) ? '🕷️' : mark.has(i) ? '✕' : o ? num(i) : c ? '?' : ''}</button>`; }).join('')}</div>`;
    area.querySelectorAll('button.can').forEach(b => b.onclick = () => go(+b.dataset.i));
  };
  const go = i => {
    if (end) return; me = i;
    if (nest.has(i)) { end = true; sfx('cr_rush'); draw(); tgMsg(t('tg_dark_no'), 'bad'); return tgBtns([[t('tb_next'), () => done(false), 'go']]); }
    open.add(i); sfx('tick');
    if (i < DK_W) { end = true; draw(); sfx('coin'); tgMsg(t('tg_dark_yes'), 'good'); return tgBtns([[t('tb_next'), () => done(true), 'go']]); }
    draw(); tgMsg(t('tg_dark_n', {n: num(i)}));
  };
  tgBtns([]); draw(); tgMsg(t(mark.size ? 'tg_dark_tip' : 'tg_dark_go', {n}));
};
if (devUnlocked()) devUnlockAll();

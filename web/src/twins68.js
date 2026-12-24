/* ---------- v68: the Twins' bodies, theatre, entrance, attack and table game ---------- */
/* v70: two separate puppets — a red jester and a blue pierrot — who keep doing things to each other; masks can change places */
const TW_X = 0.36;
function twMaskMesh(parent, eye) {
  const L = O(mesh(), parent), W = O(mesh(), parent), l = L.mesh, w = W.mesh;
  /* laughing: warm porcelain, arched eyes, a grin too wide for the face */
  add(l, gSphere(0.158, 16, 12), X(mT(0, 0.205, 0.022), mS(0.9, 1.16, 0.93)), [214, 196, 172]);
  for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { const a = Math.PI * (0.12 + i * 0.152), x = s * 0.056 + Math.cos(a) * 0.03, y = 0.235 + Math.sin(a) * 0.022; add(l, gBox(0.026, 0.027, 0.006), X(mT(x, y, 0.163 - Math.abs(x) * 0.16), mRZ(a + Math.PI / 2)), [46, 14, 16], 0, 0.02); add(l, gBox(0.019, 0.012, 0.008), X(mT(x, y, 0.168 - Math.abs(x) * 0.16), mRZ(a + Math.PI / 2)), eye, 0.75, 0.03); } add(l, gDisc(0.026, 0.022, 10, 1), X(mT(s * 0.09, 0.172, 0.142), mRY(s * 0.6)), [206, 70, 62], 0, 0.03); }
  add(l, gDisc(0.079, 0.012, 14, 1), mT(0, 0.156, 0.158), [96, 14, 14], 0, 0.02);
  for (let i = 0; i < 11; i++) { const x = (i - 5) * 0.0142, d = 0.05 * Math.sqrt(Math.max(0, 1 - (x / 0.082) ** 2)); if (d > 0.012) { add(l, gQuad(0.0118, d * 0.42), mT(x, 0.154 - d * 0.21, 0.176 - Math.abs(x) * 0.1), [250, 240, 214], 0.45, 0.05); add(l, gQuad(0.0118, d * 0.3), mT(x, 0.156 - d * 0.82, 0.176 - Math.abs(x) * 0.1), [236, 222, 190], 0.4, 0.05); } }
  for (let i = 0; i < 12; i++) { const a = Math.PI + Math.PI * i / 11, x = Math.cos(a) * 0.082, y = 0.156 + Math.sin(a) * 0.054; add(l, gBox(0.026, 0.009, 0.006), X(mT(x, y, 0.173 - Math.abs(x) * 0.12), mRZ(a + Math.PI / 2)), [150, 26, 24], 0, 0.04); }
  add(l, gCyl(0.006, 0.02, 0.05, 6), X(mT(0, 0.2, 0.172), mRX(-0.2)), [206, 186, 162]);
  add(l, gQuad(0.02, 0.034), X(mT(0, 0.315, 0.142), mRZ(0.785), mRX(-0.4)), [196, 40, 40], 0, 0.03);
  /* weeping: blue-white porcelain, fallen eyes, painted tears that glow, a small bent mouth */
  add(w, gSphere(0.158, 16, 12), X(mT(0, 0.205, 0.022), mS(0.9, 1.16, 0.93)), [172, 188, 206]);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) { const k = i / 4, x = s * (0.03 + k * 0.056), y = 0.246 - k * k * 0.03; add(w, gBox(0.026, 0.03, 0.006), X(mT(x, y, 0.163 - Math.abs(x) * 0.17), mRZ(-s * (0.15 + k * 0.7))), [18, 28, 48], 0, 0.02); add(w, gBox(0.02, 0.013, 0.008), X(mT(x, y, 0.168 - Math.abs(x) * 0.17), mRZ(-s * (0.15 + k * 0.7))), eye, 0.75, 0.03); }
    add(w, gBox(0.009, 0.1, 0.005), X(mT(s * 0.06, 0.176, 0.156), mRX(0.1)), [70, 150, 235], 0.9, 0.03); add(w, gSphere(0.011, 6, 5), X(mT(s * 0.061, 0.122, 0.148), mS(1, 1.35, 0.6)), [96, 176, 250], 1.0, 0.04);
  }
  for (let i = 0; i < 7; i++) { const a = Math.PI * (0.14 + i * 0.12), x = Math.cos(a) * 0.034, y = 0.098 + Math.sin(a) * 0.026; add(w, gBox(0.016, 0.009, 0.006), X(mT(x, y, 0.157), mRZ(a + Math.PI / 2)), [40, 58, 84], 0, 0.04); }
  add(w, gCyl(0.006, 0.019, 0.05, 6), X(mT(0, 0.2, 0.172), mRX(-0.2)), [160, 176, 194]);
  add(w, gQuad(0.02, 0.034), X(mT(0, 0.315, 0.142), mRZ(0.785), mRX(-0.4)), [58, 110, 176], 0, 0.03);
  return [L, W];
}
function twPerson(B, body, head, col, side) {
  const bm = body.mesh, hm = head.mesh, gold = [206, 164, 76], ivory = [214, 206, 190], red = side < 0;
  add(bm, gLathe([[0.31, 0.56], [0.3, 0.76], [0.27, 0.95], [red ? 0.24 : 0.215, 1.18], [0.14, 1.34], [0, 1.37]], 14), mS(1, 1, 0.72), col.coat);
  if (red) {
    /* the jester: harlequin diamonds, gold buttons, a stiff two-tone ruff */
    for (let r = 0; r < 4; r++) for (let i = -1; i <= 1; i++) { const x = (i + (r % 2 ? 0.5 : 0)) * 0.105, y = 0.84 + r * 0.115; if (Math.abs(x) > 0.17) continue; add(bm, gQuad(0.064, 0.064), X(mT(x, y, 0.205 - r * 0.012 - Math.abs(x) * 0.22), mRY(x * 1.6), mS(0.72, 1.12, 1), mRZ(0.785)), (r + i + 4) % 2 ? col.dia : ivory, 0, 0.02); }
    for (let i = 0; i < 3; i++) add(bm, gSphere(0.013, 7, 5), mT(0, 1.0 + i * 0.09, 0.205 - i * 0.018), gold, 0, 0.04);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(bm, gBox(0.05, 0.1, 0.012), X(mT(Math.sin(a) * 0.135, 1.372, Math.cos(a) * 0.125), mRY(a), mRX(1.05 + (i % 2) * 0.3)), i % 2 ? ivory : [206, 164, 76]); }
  } else {
    /* the pierrot: big white pompoms, a wide soft collar in two layers hanging over the shoulders */
    for (let i = 0; i < 3; i++) { add(bm, gSphere(0.036, 9, 7), mT(0, 0.9 + i * 0.135, 0.212 - i * 0.02), ivory, 0, 0.04); }
    for (const [n, r, y, tl, c] of [[14, 0.2, 1.31, 0.52, [178, 188, 204]], [12, 0.15, 1.365, 0.75, [226, 226, 222]]]) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; add(bm, gBox(r * 0.5, 0.012, 0.13), X(mT(Math.sin(a) * r * 0.85, y - (i % 2) * 0.012, Math.cos(a) * r * 0.7), mRY(a), mRX(tl)), i % 2 ? c : c.map(v => v * 0.86)); }
  }
  add(hm, gCyl(0.045, 0.055, 0.12, 9), mT(0, 0.02, 0), [150, 128, 104]);
  add(hm, gSphere(0.15, 14, 10), X(mT(0, 0.205, -0.03), mS(0.98, 1.12, 0.9)), red ? [48, 34, 30] : [26, 30, 42]);
  add(hm, gSphere(0.172, 14, 8), X(mT(0, 0.3, -0.006), mS(1, 0.74, 1)), col.coat); add(hm, gTorus(0.17, 0.018, 20, 5), X(mT(0, 0.312, 0.0), mRX(0.14)), red ? gold : ivory, 0);
  const horn = (pts, r0, c1, bell) => { for (let i = 1; i < pts.length; i++) { const k = (i - 1) / (pts.length - 1), r = r0 * (1 - k * 0.8), a = pts[i - 1], q = pts[i]; add(hm, gCyl(r * 0.84, r, V3.len(V3.sub(q, a)) + 0.012, 8), mLimb(a, q), c1); } const e = pts[pts.length - 1]; bell(e); };
  if (red) for (const s of [-1, 1]) horn([[s * 0.06, 0.37, -0.01], [s * 0.12, 0.45, -0.01], [s * 0.185, 0.49, -0.01], [s * 0.25, 0.485, -0.01], [s * 0.3, 0.43, -0.01], [s * 0.325, 0.36, -0.01]], 0.06, s < 0 ? col.dia : col.coat, e => add(hm, gSphere(0.026, 8, 6), mT(e[0], e[1] - 0.02, e[2]), gold));
  else horn([[0.0, 0.38, -0.02], [0.03, 0.5, -0.03], [0.09, 0.59, -0.03], [0.17, 0.62, -0.02], [0.24, 0.57, 0], [0.275, 0.47, 0.02], [0.285, 0.36, 0.03]], 0.115, col.coat, e => add(hm, gSphere(0.042, 9, 7), mT(e[0], e[1] - 0.03, e[2]), ivory));
  B.wood = [168, 140, 110];
}
function bTwins() {
  const red = {coat: [142, 30, 38], dia: [60, 18, 26]}, blue = {coat: [44, 78, 138], dia: [18, 28, 58]};
  const wood = [170, 142, 112], c = {w: 0.7, coat: red.coat, sleeve: red.coat, skin: wood, hand: wood, eye: [255, 196, 84]}, B = bossShell(c);
  const body2 = O(mesh(), B.root), head2 = O(mesh(), B.root); bodyParts(body2.mesh, {w: 0.7, coat: blue.coat, skin: wood}); head2.pos = [0, 1.4, 0];
  const T = {root: B.root, body: body2, head: head2, eye: B.eye, parts: {}}; armSetup(T, {w: 0.7, coat: blue.coat, sleeve: blue.coat, skin: wood, hand: wood});
  B.two = T; B.handCol = wood;
  twPerson(B, B.body, B.head, red, -1); twPerson(T, body2, head2, blue, 1);
  B.masks = [twMaskMesh(B.head, B.eye), twMaskMesh(head2, B.eye)];
  /* each has her own two arms; one sleeve of the jester is dark, the pierrot has pale cuffs */
  B.arm.sides[0].ccol = red.dia.map(v => v * 1.3); for (const a of T.arm.sides) a.scol = [150, 164, 190];
  [[B, 0, -0.6], [B, 1, -0.17], [T, 0, 0.17], [T, 1, 0.6]].forEach(([N, i, x]) => { const sd = N.arm.sides[i], inner = i === (N === B ? 1 : 0); sd.rest = [x, 0.8, inner ? 0.62 : 0.56]; if (inner) sd.pole = [sd.s * 0.12, -1, -0.25]; });
  /* strings, going up out of the light: head and both wrists of each */
  B.strings = [0, 1].map(i => { const o = O(mesh(), B.root); for (const [x, y, z] of [[0, 1.74, -0.02], [-0.2, 1.24, 0], [0.2, 1.24, 0]]) add(o.mesh, gBox(0.004, 1.7, 0.004), mT(x, y + 0.85, z), [104, 98, 92]); return o; });
  B.ball = O(mesh(), B.root); add(B.ball.mesh, gSphere(0.045, 10, 8), mT(0, 0, 0), [240, 200, 80]); add(B.ball.mesh, gTorus(0.045, 0.008, 12, 4), mRX(0.5), [170, 40, 40]); B.ball.vis = false; B.ball.layer = 0.7;
  dHands(B, wood, {len: 0.06, w: 0.018, rings: [], knuckle: [120, 96, 74]}); dHands(T, wood, {len: 0.06, w: 0.018, knuckle: [120, 96, 74]});
  bakeShade(body2, 0.55, 1.45, 0.4); bakeShade(head2, -0.1, 0.45, 0.14);
  B.pcam = {pos: [0.06, 1.68, -0.02], tgt: [0, 1.66, -1.45], fov: 0.66};
  B.st = [0, 1].map(() => ({dn: 0, ld: 0, flash: 0})); twPlace(B, 0, null);
  return B;
}
{ const f = bTwins; BOSS_BUILD.twins = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }
/* ---- what they do to each other ----
   TWA[id](k, s, w) → [pose of the red one, pose of the blue one]; k 0..1, s = sin(πk), w = which of them wears the weeping mask.
   pose: L lean, S sway (− = to the right), x / y shift, hx hy hz head, a = [left hand, right hand] as {p: place, w: pull, g: grip} */
const twIn = (i, p, w, g) => (i ? [{p, w, g}, null] : [null, {p, w, g}]); /* the hand on the partner's side */
const twEach = f => (k, s, w) => [0, 1].map(i => f(k, s, i, i ? 1 : -1, i === w));
const TWA = {
  /* clap hands together, twice */
  tw_five: twEach((k, s, i, m) => { const h = Math.pow(Math.abs(Math.sin(k * Math.PI * 2)), 1.5); return {S: m * 0.13 * h, hy: -m * 0.55 * sm(s * 2), hz: m * 0.1 * h, L: 0.05 * h, a: twIn(i, [m * (0.035 + 0.13 * (1 - h)), 1.44, 0.42], sm(s * 2.5), 0)}; }),
  /* the red one whispers behind her hand; the blue one listens, then covers her mouth */
  tw_gossip: twEach((k, s, i, m) => { const e = sm(s * 2); return i ? {S: 0.03 * e, hy: -0.3 * e, hz: 0.16 * e, hx: k > 0.55 ? -0.18 * e : 0, a: [{p: [TW_X - 0.03, 1.5, 0.3], w: seg(k, 0.5, 0.62) * e, g: 0.1}, null]} : {S: -0.14 * e, hy: 0.8 * e, hz: -0.12 * e, hx: 0.03 * Math.sin(k * 44) * e, a: [null, {p: [-0.02, 1.52, 0.34], w: e, g: 0}]}; }),
  /* hand in hand, swinging the same way */
  tw_dance: twEach((k, s, i, m) => { const e = sm(s * 2.4), q = Math.sin(k * Math.PI * 6) * e, u = Math.abs(Math.sin(k * Math.PI * 6)); const o = {p: [m * (TW_X + 0.34), 1.42 + 0.16 * (m * q), 0.2], w: e, g: 0}, n = {p: [-0.08 * q, 1.12 + 0.05 * u, 0.34], w: e, g: 0.5}; return {S: 0.13 * q, x: -0.05 * q, y: 0.03 * u * e, hz: 0.18 * q, hy: -m * 0.3 * e, a: i ? [n, o] : [o, n]}; }),
  /* one shoves the other, who swings right back */
  tw_shove: twEach((k, s, i, m) => { const a = bump(k, 0.1, 0.42), b = bump(k, 0.5, 0.86); return i ? {S: -0.42 * a + 0.2 * b, x: 0.07 * a, hy: -0.7 * sm(s * 2), hz: -0.25 * a, a: [{p: [-0.16, 1.3, 0.2], w: b, g: 0.6}, a > 0.1 ? {p: [TW_X + 0.42, 1.4, 0.2], w: a, g: 0} : null]} : {S: -0.2 * a + 0.42 * b, x: -0.07 * b, hy: 0.7 * sm(s * 2), hz: 0.25 * b, a: [b > 0.1 ? {p: [-TW_X - 0.42, 1.4, 0.2], w: b, g: 0} : null, {p: [0.16, 1.3, 0.2], w: a, g: 0}]}; }),
  /* the weeping one lays her head on the other's shoulder and gets a pat */
  tw_comfort: twEach((k, s, i, m, wp) => { const e = sm(s * 2), pat = 0.03 * Math.abs(Math.sin(k * 26)); return wp ? {S: m * 0.21 * e, x: -m * 0.05 * e, hz: m * 0.42 * e, hx: 0.22 * e, y: 0.008 * Math.sin(k * 60) * e, a: [{p: [m * TW_X - 0.1, 1.02, 0.3], w: e, g: 0.7}, {p: [m * TW_X + 0.1, 1.02, 0.3], w: e, g: 0.7}]} : {S: m * 0.05 * e, hy: -m * 0.6 * e, hx: 0.16 * e, a: twIn(i, [-m * 0.09, 1.72 + pat, 0.12], e, 0)}; }),
  /* a bell-ball thrown from one to the other and back */
  tw_toss: twEach((k, s, i, m) => { const e = sm(s * 3), u = k * 4, leg = Math.floor(u), f = u - leg, to = leg % 2 ? 0 : 1, busy = i === to ? sm(f) : 1 - sm(f); return {hy: -m * (0.25 + 0.2 * busy) * e, hx: -0.22 * Math.sin(Math.PI * f) * e, S: m * 0.05 * busy * e, a: twIn(i, [m * 0.2, 1.08 + 0.12 * (i === to ? 1 - bump(f, 0.8, 1) : bump(f, 0, 0.3)), 0.5], e, 0.35)}; }),
  /* she laughs and points at you; the other cannot look */
  tw_clap: twEach((k, s, i, m, wp) => { const e = sm(s * 2); return wp ? {hx: 0.3 * e, hz: m * 0.12 * e, L: 0.08 * e, y: 0.006 * Math.sin(k * 70) * e, a: [-1, 1].map(d => ({p: [m * TW_X + d * 0.055, 1.53, 0.27], w: e, g: 0.1}))} : {L: 0.14 * e + 0.05 * Math.abs(Math.sin(k * 24)) * e, hx: -0.18 * e, hz: 0.14 * Math.sin(k * 24) * e, a: i ? [{p: [0.26, 0.82 + 0.1 * Math.abs(Math.sin(k * 16)), 0.5], w: e, g: 0.9}, {p: [0.36, 1.3, 0.78], w: e, g: 0.5}] : [{p: [-0.36, 1.3, 0.78], w: e, g: 0.5}, {p: [-0.26, 0.82 + 0.1 * Math.abs(Math.sin(k * 16)), 0.5], w: e, g: 0.9}]}; }),
  /* a bow, holding hands */
  tw_bow: twEach((k, s, i, m) => { const e = sm(s * 1.8), n = {p: [0, 1.12 - 0.1 * e, 0.4], w: sm(s * 2.4), g: 0.5}, o = {p: [m * (TW_X + 0.38), 1.25, 0.15], w: e, g: 0}; return {L: 0.28 * e, hx: -0.26 * e, hy: -m * 0.12 * e, a: i ? [n, o] : [o, n]}; }),
  /* left alone, she tugs at the one who fell (i = the one standing) */
  tw_tug: (k, s, w, up) => [0, 1].map(i => { const m = i ? 1 : -1, e = sm(s * 2), j = Math.sin(k * 30) * e; if (i !== up) return {S: m * 0.03 * j, hz: 0.12 * j}; const q = {p: [-m * 0.18, 1.0 + 0.03 * j, 0.24], w: e, g: 0.8}; return {S: m * (0.26 * e + 0.03 * j), L: 0.12 * e, hy: -m * 0.8 * e, hx: 0.34 * e, a: [q, i ? {p: [0.12, 0.9, 0.34], w: e, g: 0.6} : {p: [-0.12, 0.9, 0.34], w: e, g: 0.6}]}; }),
  /* and pulls her up again: both hands to hers */
  tw_lift: (k, s, w, up) => [0, 1].map(i => { const m = i ? 1 : -1, e = sm(s * 2.2), y = 0.95 + 0.42 * sm(k * 1.5); return {S: i === up ? -m * 0.2 * bump(k, 0.15, 0.7) + m * 0.12 * e : m * 0.1 * e, hy: -m * 0.6 * e, a: twIn(i, [i === up ? 0.02 * m : 0, y, 0.3], e, 0.7)}; }),
  /* one is hit: she is thrown back, the other grabs for her */
  tw_struck: (k, s, w, up) => [0, 1].map(i => { const m = i ? 1 : -1, h = bump(k, 0, 0.7), r = sm(bump(k, 0.12, 1)); return i === up ? {S: m * 0.16 * r, x: -m * 0.03 * r, hy: -m * 0.95 * r, hx: 0.08 * r, a: twIn(i, [-m * 0.16, 1.28, 0.2], r, 0.2)} : {L: -0.3 * h, S: -m * 0.2 * h, hx: -0.4 * h, hz: -m * 0.25 * h, a: [-1, 1].map(d => ({p: [m * TW_X + d * 0.3, 1.45, 0.3], w: h, g: 0}))}; }),
  /* the other one has the gun: hands over the ears */
  ears: (i) => { const m = i ? 1 : -1; return {L: -0.06, S: -m * 0.07, hx: 0.24, hz: -m * 0.12, a: [-1, 1].map(d => ({p: [m * TW_X + m * 0.02 + d * 0.17, 1.6, 0.05], w: 1, g: 0.1}))}; }
};
const TW0 = {};
/* puts both where they belong: a pose each on top of the shared motion; the one acting leans in, the fallen one hangs with her strings cut */
function twPlace(B, dt, live) {
  const T = B.two, t = SC.t || 0, L = B.body.rot[0] || 0, Sw = B.body.rot[2] || 0, hr = B.head.rot.slice(), by = B.body.pos[1] || 0, e = r => 1 - Math.exp(-Math.min(0.1, dt || 0) * r);
  const act = B.act, id = act && act.id, k0 = act ? clampN((t - act.t0) / act.d, 0, 1) : 0, s0 = Math.sin(Math.PI * k0), wp = live ? live.mask.indexOf(1) : 1, up = live && live.hp[0] <= 0 ? 1 : live && live.hp[1] <= 0 ? 0 : live ? 1 - live.hitI : 0;
  const struck = id === 'hurt' && live, duo = struck ? TWA.tw_struck : TWA[id], P = duo ? duo(k0, s0, wp, up) : [TW0, TW0];
  const gun = live && live.lead >= 0 && SC.gunBusy; B.ears = (B.ears || 0) + ((gun ? 1 : 0) - (B.ears || 0)) * e(9);
  B.duo = P;
  [0, 1].forEach(i => {
    const N = i ? T : B, m = i ? 1 : -1, st = B.st[i], down = live ? (live.hp[i] <= 0 ? 1 : 0) : 0, lead = live && live.lead === i && !down ? 1 : 0;
    st.dn += (down - st.dn) * e(down ? 7 : 2.6); st.ld += (lead - st.ld) * e(5); const d = st.dn, k = sm(d), jerk = down ? 0 : d > 0.03 ? Math.sin(t * 34) * 0.12 * d : 0, q = P[i] || TW0, Z = v => v || 0;
    const er = !lead && !down ? B.ears : 0, E = er > 0.01 ? TWA.ears(i) : TW0, base = struck ? 0 : 1;
    const l = L * base + Z(q.L) * (1 - k) + Z(E.L) * er + 0.09 * st.ld * (1 - k) + 0.16 * k, s = m * Sw * base + Z(q.S) * (1 - k * 0.6) + Z(E.S) * er + m * 0.02 * Math.sin(t * 0.8 + i) - m * 0.24 * k + jerk, y = by * base + Z(q.y) - 0.36 * k + 0.012 * Math.sin(t * 1.6 + i * 1.7) * (1 - k), x = m * TW_X + Z(q.x) + m * 0.03 * k;
    N.body.rot = [l, 0, s]; N.body.pos = [x, y, -0.02 * k]; N.body.scl[1] = 1 + Math.sin(t * 2.1 + i) * 0.007;
    N.head.pos = [x - 1.4 * Math.sin(s), y + 1.4 * Math.cos(l) * Math.cos(s), 1.4 * Math.sin(l)];
    N.head.rot = [(hr[0] * base + Z(q.hx) + Z(E.hx) * er) * (1 - k) + 0.05 * st.ld - 0.95 * k, ((i ? -hr[1] * 0.8 + 0.1 * Math.sin(t * 0.7 + 2) : hr[1]) * base + Z(q.hy)) * (1 - k) - m * 0.1 * (1 - k), ((i ? -hr[2] : hr[2]) * base + Z(q.hz) + Z(E.hz) * er) * (1 - k * 0.7) - m * 0.35 * k + jerk * 2];
    if (B.strings) { B.strings[i].vis = d < 0.5; B.strings[i].pos = [x, 0, 0]; }
    const mask = live ? live.mask[i] : i; B.masks[i][0].vis = mask === 0; B.masks[i][1].vis = mask === 1;
  });
  B.ball.vis = id === 'tw_toss' && k0 > 0.02 && k0 < 0.98;
  if (B.ball.vis) { const u = k0 * 4, g = Math.floor(u), f = u - g, a = g % 2 ? 1 : -1; B.ball.pos = [a * 0.2 * (1 - 2 * f), 1.16 + 0.34 * 4 * f * (1 - f), 0.6]; B.ball.rot = [t * 6, 0, t * 4]; }
}
function twArms(B, dt, id, live) {
  const T = B.two; T.act = B.act; T.flags = T.flags || {}; T.props = null;
  _armTick68(B, dt, id); _armTick68(T, dt, id);
  [B, T].forEach((N, i) => {
    const P = B.duo && B.duo[i], k = B.st[i].dn, er = B.st[i].dn < 0.3 && !(live && live.lead === i) ? B.ears || 0 : 0;
    N.arm.sides.forEach((sd, j) => {
      const h = P && P.a && P.a[j]; if (h && h.w > 0.001) { sd.wr = V3.lerp(sd.wr, unlean(N, h.p), Math.min(1, h.w) * (1 - k * 0.8)); sd.grip += ((h.g || 0) - sd.grip) * Math.min(1, h.w); }
      if (er > 0.02) { sd.wr = V3.lerp(sd.wr, unlean(N, TWA.ears(i).a[j].p), er); sd.grip *= 1 - er; }
      if (k > 0.05) { sd.wr = V3.lerp(sd.wr, [sd.s * 0.3, 0.62, 0.22], Math.min(1, k * 0.5)); sd.grip = 0.1; }
    });
  });
  armBuild(B); armBuild(T);
}
const _armTick68 = armTick;
armTick = function (B, dt, bid) {
  if ((bid || SC.bossId) !== 'twins' || !B || !B.two) return _armTick68.apply(this, arguments);
  if (bid) { B.body.rot = [0, 0, 0]; B.body.pos = [0, 0, 0]; twPlace(B, dt, null); return twArms(B, dt, bid); } /* the menu */
};
const _bossActs68 = bossActs;
bossActs = function (B, dt, frac, noSched) {
  const r = _bossActs68.apply(this, arguments);
  if (SC.bossId !== 'twins' || !B || !B.two) { SC.twBars = null; return r; }
  if (SC.dying) { SC.twBars = null; return r; }
  const live = twOn() && !noSched && S.loadNo > 0 && !$('cine').classList.contains('show') ? S.tw : null;
  if (live) live.lead = S.turn === 2 ? live.act : -1;
  twPlace(B, dt, live); twArms(B, dt, 'twins', live);
  if (live && B.revs !== undefined && live.revs > B.revs) bossAct('tw_lift', true); B.revs = live ? live.revs : undefined;
  const hx = i => (i ? B.two.head : B.head), tint = B.root.tint;
  /* only the one who is hit flashes */
  B.root.tint = null; [0, 1].forEach(i => { const N = i ? B.two : B, k = B.st[i].dn, tt = live && SC.hit > 0.02 && live.hitI === i ? tint : k > 0.3 ? [14, 12, 20, 0.45 * k] : null; N.body.tint = tt; N.head.tint = tt; });
  if (!live) { SC.twBars = null; SC.headAt = null; return r; }
  SC.twBars = [0, 1].map(i => ({at: [hx(i).pos[0], 2.16 - 0.3 * B.st[i].dn, -1.45], hp: live.hp[i], max: live.max[i], col: i === 0 ? '#e2473b' : '#4f9fdc'}));
  twLook();
  return r;
};
/* v83: the head everything points at. Called every frame and again the moment you pick a target, so the gun never comes up at the last one;
   a twin who is down is only looked at while the shot that felled her is still playing. */
function twLook() {
  const B = SC.boss, c = S && S.tw; if (!c || SC.bossId !== 'twins' || !B || !B.two) return;
  let i = S.turn === 1 ? c.aim : c.act; if (c.hp[i] <= 0 && !(SC.gunBusy && c.hitI === i)) i = 1 - i;
  const h = i ? B.two.head : B.head; SC.headAt = [h.pos[0], h.pos[1] + 0.2, h.pos[2] - 1.45];
}

/* the shared part of each act is only sound and eyes; the poses are in TWA */
const twSnd = (at, f) => (B, k, s, o, a) => { a.n = a.n || 0; if (!B.two || SC.dying) return; while (a.n < at.length && k >= at[a.n]) { a.n++; if (SC.bossId === 'twins') f(a.n); } };
const twTap = n => mgTone(n % 2 ? 1568 : 1319, 0.12, 'triangle', 0.05);
Object.assign(ACTS, {
  tw_bow: [2.2, () => {}], tw_gossip: [2.6, () => {}], tw_dance: [3.4, twSnd([0.12, 0.29, 0.46, 0.63, 0.8], twTap)], tw_comfort: [2.8, () => {}], tw_lift: [1.6, () => {}], tw_tug: [2.0, () => {}],
  tw_five: [1.7, twSnd([0.25, 0.75], n => { mgTone(n > 1 ? 1175 : 988, 0.09, 'square', 0.05); mgTone(300, 0.05, 'square', 0.05); })],
  tw_shove: [1.9, twSnd([0.26, 0.68], n => mgTone(n > 1 ? 190 : 230, 0.09, 'square', 0.08))],
  tw_toss: [2.8, twSnd([0.02, 0.25, 0.5, 0.75], n => mgTone(n % 2 ? 1760 : 1480, 0.18, 'triangle', 0.05))],
  tw_clap: [2.0, (B, k, s, o) => { o.eyeK = 0.7 * s; }],
  tw_raise: [1.45, (B, k, s, o, a) => { const r = seg(k, 0, 0.6), l = bump(k, 0.62, 1); o.L = -0.1 * r + 0.3 * l; o.hx = 0.2 * r - 0.3 * l; o.hz = 0.2 * r; o.eyeK = 1.2 * r; if (k > 0.62 && !a.fired) { a.fired = true; mgTone(988, 0.3, 'triangle', 0.16); mgTone(740, 0.4, 'triangle', 0.12); } }],
  tw_snarl: [1.8, (B, k, s, o) => { o.by = -0.06 * s; o.Sw = 0.16 * Math.sin(k * 36) * s; o.hz = 0.4 * Math.sin(k * 30) * s; o.hx = -0.25 * s; o.eyeK = -0.7 * s; }]
});
for (const k in ACTS) if (k.startsWith('tw_')) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  tw_raise: both((k, s, sd) => ({t: [sd * 0.36, k < 0.62 ? 1.66 : 1.0, k < 0.62 ? 0.24 : 0.8], w: sm(s * 2), g: 0})),
  tw_snarl: both((k, s, sd) => ({t: [sd * 0.2, 1.5 + 0.05 * Math.sin(k * 40 + sd), 0.3], w: sm(s * 1.7), g: 0.5}))
});
PERSONA.twins = {idle: [['tw_five', 3], ['tw_gossip', 3], ['tw_dance', 2], ['tw_shove', 3], ['tw_comfort', 3], ['tw_toss', 3]], gloat: 'tw_clap', pre: 'tw_raise', fail: 'tw_clap', good: 'stagger', perfect: 'tw_snarl', ms: 'tw_bow'};
/* with one of them down there is nobody to play with: she pulls at her instead, and lifts her when the time comes */
const _bossAct70 = bossAct;
bossAct = function (id, force) {
  if (SC.bossId === 'twins' && twOn() && !(twAlive(0) && twAlive(1)) && ['tw_five', 'tw_gossip', 'tw_dance', 'tw_shove', 'tw_comfort', 'tw_toss'].includes(id)) id = 'tw_tug';
  return _bossAct70.call(this, id, force);
};
ACT_SIG.twins = 'tw_bow';
FOCUS.twins = (B, o, t) => { o.L += 0.12; o.hz += 0.16 * Math.sin(t * 2); o.eyeK = 0.5 + 0.4 * Math.sin(t * 5); };
MANGA.twins = {sfx: ['カタ…', 'カタカタ'], p2: 'tw_five', roll: 0};

/* ---- the little theatre ---- */
BG.twins = (w, m, anim) => {
  bgWall(w, [34, 30, 52]);
  /* painted flat: a moon, stars, two hills, a paper town */
  add(w, gDisc(0.46, 0.46, 24, 2), mT(0, 2.32, WALL_Z + 0.06), [214, 196, 140], 0.5); add(w, gDisc(0.4, 0.4, 22, 1), mT(0.16, 2.4, WALL_Z + 0.065), [34, 30, 52], 0, 0.01);
  for (let i = 0; i < 26; i++) { const x = -1.9 + (i * 0.71 % 3.8), y = 1.7 + (i * 0.37 % 1.35); if (Math.hypot(x, y - 2.32) < 0.55) continue; bgB(m, x, y, WALL_Z + 0.07, 0.03, 0.03, 0.01, [236, 220, 160], 0.7, 0.785); }
  for (const [x, r, c] of [[-1.1, 1.3, [38, 50, 70]], [1.2, 1.5, [30, 42, 62]]]) add(w, gDisc(r, 0.62, 26, 1), mT(x, 0.98, WALL_Z + 0.08), c, 0, 0.01);
  for (let i = 0; i < 9; i++) { const x = -1.35 + i * 0.34, h = 0.3 + (i * 5 % 4) * 0.11; bgB(m, x, 1.05 + h / 2, WALL_Z + 0.12, 0.26, h, 0.02, [58, 46, 66]); add(m, gCyl(0, 0.17, 0.2, 4), X(mT(x, 1.15 + h, WALL_Z + 0.12), mS(1, 1, 0.1), mRY(0.785)), [90, 48, 58]); bgB(m, x, 1.12 + h / 2, WALL_Z + 0.135, 0.05, 0.07, 0.01, [250, 206, 110], (i * 7) % 3 ? 0.9 : 0); }
  /* curtains drawn to the sides, a scalloped pelmet, gold ropes */
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) { const x = s * (1.42 + i * 0.235), c = i % 2 ? [120, 18, 30] : [84, 12, 24]; add(m, gCyl(0.13, 0.15 + (i < 3 ? 0.05 : 0), 2.5, 7), mT(x - s * (i < 3 ? 0.05 : 0), 1.85, WALL_Z + 0.3 + (i % 2) * 0.05), c); }
    add(m, gTorus(0.19, 0.028, 12, 5), X(mT(s * 1.5, 1.35, WALL_Z + 0.36), mS(1.2, 1, 0.8)), [206, 160, 70], 0.3); bgS(m, s * 1.38, 1.16, WALL_Z + 0.46, 0.05, [206, 160, 70], 0.3, 1, 1.7, 1);
  }
  for (let i = 0; i < 13; i++) { const x = -3.3 + i * 0.55; add(m, gDisc(0.3, 0.36, 14, 1), mT(x, 3.0, WALL_Z + 0.44 + (i % 2) * 0.03), i % 2 ? [132, 20, 34] : [98, 14, 26], 0, 0.01); bgS(m, x, 2.62, WALL_Z + 0.48, 0.035, [206, 160, 70], 0.4); }
  /* footlights along the edge of the stage */
  bgB(m, 0, 0.86, WALL_Z + 0.52, 3.0, 0.1, 0.12, [66, 40, 26]); for (let i = 0; i < 9; i++) { const x = -1.3 + i * 0.325; add(m, gDisc(0.07, 0.07, 10, 1), X(mT(x, 0.95, WALL_Z + 0.57), mRX(0.5)), [170, 132, 64], 0.2); bgS(m, x, 0.95, WALL_Z + 0.53, 0.035, [255, 214, 130], 1.7); }
  /* a paper cloud and a star on threads, swinging */
  for (const [x, y, k] of [[-0.86, 2.86, 0], [0.92, 2.92, 1]]) { const o = O(mesh(), null); o.pos = [x, 3.3, WALL_Z + 0.34]; o.sway = k * 2.1; bgB(o.mesh, 0, (y - 3.3) / 2 - 0.2, 0, 0.005, 0.8, 0.005, [170, 160, 140]); if (k) for (const r of [0, 0.785]) bgB(o.mesh, 0, y - 3.75, 0, 0.13, 0.13, 0.01, [240, 206, 110], 0.6, r); else for (const [dx, dy, rr] of [[-0.12, 0, 0.09], [0, 0.05, 0.12], [0.13, 0, 0.09]]) add(o.mesh, gDisc(rr, rr * 0.8, 12, 1), mT(dx, y - 3.75 + dy, 0), [190, 196, 214]); anim.push(o); }
};

/* ---- the entrance: two halves of a stage, then both together ---- */
Object.assign(MANGA_SHOT, {
  twl: {pos: [-0.2, 1.62, -0.62], tgt: [-TW_X, 1.6, -1.45], fov: 0.6, fovH: 0.62}, twr: {pos: [0.2, 1.62, -0.62], tgt: [TW_X, 1.6, -1.45], fov: 0.6, fovH: 0.62},
  twfull: {pos: [0, 1.42, 0.35], tgt: [0, 1.46, -1.45], fov: 0.82, fovH: 1.0}});
MG2.twins = {acc: [226, 42, 70], tone: 'dotsFine', layout: 'stage', bub: 'round', name: 'bill', exit: 'fog', paper: 'twins',
  beats: [{shot: 'twl', lines: 'burst', act: 'tw_clap', ms: 760, line: true, sfx: ['ケラケラ', 'sx-stage', 60, 88, 0.72], snd: 'mg_chime'},
    {shot: 'twr', lines: 'rain', act: 'tw_clap', ms: 760, sfx: ['シクシク', 'sx-stage b', 44, 12, 0.72], snd: 'mg_hiss'},
    {shot: 'twfull', lines: 'focusHi', act: 'tw_bow', sig: 1, sfx: ['カタカタッ', 'sx-stage big', 32, 30, 0.95], snd: 'mg_cards', fx: 'sparkle'}]};
MG_LAYOUT.stage = {ph: [LP([0, 0], [49, 0], [49, 40], [0, 46]), LP([51, 0], [100, 0], [100, 46], [51, 40]), LP([0, 48.5], [50, 42.5], [100, 48.5], [100, 100], [0, 100])],
  la: [LP([0, 0], [21, 0], [24, 50], [21, 100], [0, 100]), LP([79, 0], [100, 0], [100, 100], [79, 100], [76, 50]), LP([22.5, 0], [77.5, 0], [74.5, 50], [77.5, 100], [22.5, 100], [25.5, 50])]};
NAME_HTML.bill = (id, ep) => `<div class="ep">★ ${ep} ★</div><div class="nm h">${t('b_' + id)}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-twins{background:repeating-linear-gradient(90deg,#5a0f1a 0 16px,#7c1626 16px 30px,#4a0b15 30px 38px)}
#cine.mgs-twins .skip{color:#f1d9b0}
#cine.mg2 .sx-stage{color:#ffe08a!important;-webkit-text-stroke:5px #4a0b15!important;--sr:-6deg;font-family:"Hiragino Mincho ProN","Noto Serif CJK JP",serif!important;letter-spacing:0!important}
#cine.mg2 .sx-stage.b{color:#a9d8ff!important;-webkit-text-stroke:5px #12263c!important;--sr:6deg}
#cine.mg2 .sx-stage.big{font-size:clamp(32px,10vw,72px)}#cine.land .sx-stage.big{font-size:calc(clamp(34px,5.6vw,86px) * var(--fs,1))!important}
#cine.mg2 .nm-bill{background:#f3e4c2;border:3px solid #4a0b15;outline:2px solid #c9a24a;outline-offset:3px;padding:8px 22px 11px;align-items:center!important;clip-path:none}
#cine.mg2 .nm-bill .nm{color:#7c1626;padding:0!important;letter-spacing:.22em;text-indent:.22em;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}
#cine.mg2 .nm-bill .ep{color:#4a3018;padding:0!important;font-size:12px!important;letter-spacing:.12em}
.tg-cd{display:flex;gap:12px;width:100%;justify-content:center}
.tg-cd .pl{flex:1;max-width:165px;min-height:132px;border-radius:12px;padding:8px 6px;display:flex;flex-wrap:wrap;align-content:flex-start;justify-content:center;gap:6px;border:2px solid #6b3440;background:#2b161c}
.tg-cd .pl.w{border-color:#33506e;background:#152230}.tg-cd .pl .lb{width:100%;text-align:center;font-size:13px;font-weight:800;color:#ffb3a6}.tg-cd .pl.w .lb{color:#a9d2f5}
.tg-cd button{width:32px;height:32px;padding:0;border-radius:50%;border:2px solid #0004;background:radial-gradient(circle at 35% 30%,#ffb7a8,#d23c34 60%,#8d1f1b);cursor:pointer;transition:transform .12s,opacity .25s}
.tg-cd .w button{background:radial-gradient(circle at 35% 30%,#cfeaff,#3f8fd2 60%,#1d4a78)}
.tg-cd button.s{transform:scale(.8);box-shadow:0 0 0 3px #ffd36b}.tg-cd button.go{opacity:.12;transform:scale(.4)}.tg-cd button:disabled{cursor:default}
@media (orientation:landscape) and (max-height:500px){.tg-cd .pl{min-height:84px;padding:4px}.tg-cd button{width:25px;height:25px}}`; document.head.appendChild(s); })();

/* ---- voice, sounds and score ---- */
VOICE2.twins = {f0: 236, src: 'square', dur: 0.075, fk: 1.3, dual: 0.749, vib: [7, 0.05], lp: 4600, rev: 0.35, glide: 0.12, jit: 0.4, vol: 0.34};
TTS_PREF.twins = ['f', 1.5, 1.05];
VO_FX.twins = {gain: 1.0, rate: 1.03, double: 1.26, chorus: 1, lp: 8500, rev: 0.32};
DMP.twins = {gain: 2.0, root: 98, sc: [0, 2, 4, 5, 7, 8, 11], bpm: 132, bar: 6, drone: ['triangle', 640, 0.014, 1], waltz: 1, tick: 1, bass: [0], lead: ['box', 0.62, 2]};
Object.assign(SFX2, {
  tw_fall: t => { [988, 880, 740, 587, 440].forEach((f, i) => sO(t + i * 0.09, 'triangle', f, f * 0.94, 0.3, 0.2, {rev: 0.5})); for (let i = 0; i < 5; i++) sN(t + 0.38 + i * 0.06, 0.05, 'bandpass', 900 - i * 90, 300, 0.45, {q: 3, rev: 0.3}); sO(t + 0.4, 'sine', 90, 42, 0.35, 0.5); },
  tw_up: t => { for (let i = 0; i < 9; i++) sN(t + i * 0.055, 0.03, 'bandpass', 2300, 1500, 0.3, {q: 6}); [440, 587, 740, 880, 1175].forEach((f, i) => sO(t + 0.42 + i * 0.1, 'triangle', f, f, 0.4, 0.2, {rev: 0.6})); },
  tw_snip: t => { sN(t, 0.05, 'highpass', 3800, 6000, 0.4, {q: 1}); sO(t, 'square', 2600, 1300, 0.04, 0.12); sN(t + 0.05, 0.04, 'highpass', 5200, 3000, 0.35); sO(t + 0.06, 'triangle', 330, 180, 0.35, 0.25, {rev: 0.4}); }
});
for (const k of ['tw_fall', 'tw_up', 'tw_snip']) SFX_TRIM[k] = SFX_TRIM[k] || 1;

/* ---- their attack: they have their strings on you — cut the ones of the colour called, in the lower half ----
   round one shows every string in colour; after that only the top is coloured, so you have to follow it down */
BOSS_QTE.twins = {id: 'tangle', icon: '✂️', kind: 'snip'};
MG_IDS.push('snip');
MG.snip = {
  init(g) { g.T = 17000 * Math.sqrt(g.k); g.rd = 0; g.err = 0; this.deal(g); },
  deal(g) {
    const n = 5 + g.rd, want = g.rd < 2 ? 2 : 3, top = Array.from({length: n}, (_, i) => i), bot = shuffle(top.slice());
    g.col = rnd(2); const cs = shuffle(top.map((_, i) => (i < want ? g.col : 1 - g.col)));
    g.s = top.map(i => ({a: i, b: bot[i], c: cs[i], cut: 0, w: R01() * 6})); g.n = n; g.left = want; g.vis = g.easy ? [200, 120, 95][g.rd] : [200, 88, 64][g.rd]; g.born = g.e; if (g.rd) mgPop(g, t(g.col ? 'mg_cut_b' : 'mg_cut_r'), 150, 120, g.col ? '#8fd0ff' : '#ff8a7a');
  },
  sx(g, i) { return 150 + (i - (g.n - 1) / 2) * (252 / (g.n - 1)); },
  at(g, s, y) { const k = clampN((y - 26) / 146, 0, 1), e = k * k * (3 - 2 * k); return this.sx(g, s.a) + (this.sx(g, s.b) - this.sx(g, s.a)) * e + Math.sin(k * 3.14) * Math.sin(g.e * 0.0016 + s.w) * 3; },
  cutS(g, s, y) {
    if (!s || s.cut || g.e < (g.mute || 0)) return; const x = this.at(g, s, y);
    s.cut = g.e; s.cy = y; sfx('tw_snip');
    if (s.c === g.col) { g.left--; mgOk(2 + g.rd * 2); mgPop(g, '✓', x, y - 10); if (!g.left) { g.rd++; if (g.rd >= 3) return g.end(g.err === 0 && g.e < g.T * 0.85 ? 'perfect' : 'good'); g.next = g.e + 480; } }
    else { g.err++; g.mute = g.e + 420; mgBad(); mgPop(g, '✕', x, y - 10, '#ff6b5a'); if (g.err >= 3) g.end('fail'); }
  },
  step(g) { if (g.next && g.e > g.next) { g.next = 0; this.deal(g); } },
  down(g, x, y) { if (g.next || y < 92) return; let b = null, bd = 16; const yy = clampN(y, 96, 170); for (const s of g.s) { if (s.cut) continue; const d = Math.abs(this.at(g, s, yy) - x); if (d < bd) { bd = d; b = s; } } this.cutS(g, b, yy); },
  key(g, c, dn) { if (!dn || g.next) return; const n = digit(c); if (n >= 1 && n <= g.n) this.cutS(g, g.s.find(s => s.b === n - 1), 150); },
  timeout: () => 'fail',
  draw(g, c) {
    mgBg(c, '#2a1420', '#0b060a'); const col = [['#ff6a58', '#8f2a24'], ['#62b6f5', '#1f4f78']];
    c.fillStyle = '#5a3a22'; mgRR(c, 14, 14, 272, 9, 3); c.fill(); c.fillStyle = 'rgba(255,214,120,.07)'; c.fillRect(0, 92, MGW, 82); c.strokeStyle = 'rgba(255,214,120,.35)'; c.setLineDash([5, 5]); c.lineWidth = 1; c.beginPath(); c.moveTo(8, 92); c.lineTo(292, 92); c.stroke(); c.setLineDash([]);
    for (const s of g.s) {
      const seg = (y0, y1, st, lw) => { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); for (let y = y0; y <= y1; y += 6) { const x = this.at(g, s, y); y === y0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.lineTo(this.at(g, s, y1), y1); c.stroke(); }, V = Math.min(172, g.vis);
      c.lineCap = 'round'; const drop = s.cut ? Math.min(60, (g.e - s.cut) * 0.12) : 0, end = s.cut ? s.cy : 172;
      seg(26, end, 'rgba(0,0,0,.45)', 4.4); seg(26, end, '#a59a8c', 2.4); seg(26, Math.min(V, end), col[s.c][0], 2.8);
      if (s.cut) { c.save(); c.translate(0, drop); c.globalAlpha = Math.max(0, 1 - drop / 60); seg(s.cy, 172, col[s.c][0], 2.4); c.restore(); }
      const tx = this.sx(g, s.a); c.fillStyle = col[s.c][1]; c.strokeStyle = col[s.c][0]; c.lineWidth = 2; c.beginPath(); c.arc(tx, 22, 7, 0, 7); c.fill(); c.stroke();
      const bx = this.sx(g, s.b); c.fillStyle = s.cut ? '#3a2f2a' : '#c9b48e'; c.beginPath(); c.arc(bx, 176, 6, 0, 7); c.fill(); mgTx(c, String(s.b + 1), bx, 176, 8, '#1b120c');
    }
    const cc = col[g.col][0]; c.fillStyle = 'rgba(0,0,0,.55)'; mgRR(c, 78, 183, 144, 17, 8); c.fill(); c.strokeStyle = cc; c.lineWidth = 1.5; mgRR(c, 78, 183, 144, 17, 8); c.stroke(); mgTx(c, t(g.col ? 'mg_cut_b' : 'mg_cut_r') + ' ×' + g.left, 150, 192, 13, '#fff');
    for (let i = 0; i < 3; i++) mgTx(c, '✕', 266 + i * 11, 7, 10, i < g.err ? '#ff6b5a' : 'rgba(255,255,255,.18)');
    mgTx(c, Math.min(3, g.rd + 1) + '/3', 16, 7, 10, '#ffd36b');
  }
};

/* ---- their table game: two jars of sweets. Take any number from one jar, or the same number from both; whoever takes the last one wins ---- */
TG_SIG.twins = 'candy'; TG_ICON.candy = '🍬'; TG_BOTP.candy = 0.58; TG_PEN.twins = 'twin';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'candy');
/* a position is lost for whoever has to move when no move reaches another lost one */
const CD_LOST = (() => { const M = 13, L = {}; for (let s = 0; s <= 2 * M; s++) for (let a = 0; a <= Math.min(s, M); a++) { const b = s - a; if (b > M) continue; let win = false; for (let k = 1; k <= a && !win; k++) if (L[(a - k) + ',' + b]) win = true; for (let k = 1; k <= b && !win; k++) if (L[a + ',' + (b - k)]) win = true; for (let k = 1; k <= Math.min(a, b) && !win; k++) if (L[(a - k) + ',' + (b - k)]) win = true; L[a + ',' + b] = !win; } return L; })();
const cdMoves = (a, b) => { const o = []; for (let k = 1; k <= a; k++) o.push([k, 0]); for (let k = 1; k <= b; k++) o.push([0, k]); for (let k = 1; k <= Math.min(a, b); k++) o.push([k, k]); return o; };
const cdBest = (a, b) => cdMoves(a, b).filter(([x, y]) => CD_LOST[(a - x) + ',' + (b - y)]);
TGAMES.candy = function (done) {
  const area = tgEl('area'), lv = tgS(), hi = lv >= 5 ? 10 : lv >= 3 ? 8 : 6, lo = lv >= 3 ? 4 : 3; let P; do { P = [lo + rnd(hi - lo + 1), lo + rnd(hi - lo + 1)]; } while (P[0] === P[1] || CD_LOST[P.join()]);
  let pickd = [0, 0], turn = 1, end = false, hint = tgIntel(); window.__cd = {P, best: () => cdBest(P[0], P[1]), take: (a, b) => take([a, b])};
  const ok = () => { const [a, b] = pickd; return (a || b) && (!a || !b || a === b); };
  const draw = gone => {
    area.innerHTML = `<div class="tg-cd">${[0, 1].map(j => `<div class="pl ${j ? 'w' : ''}"><div class="lb">${t(j ? 'tw_weep' : 'tw_laugh')} · ${P[j]}</div>${Array.from({length: P[j]}, (_, i) => { const s = i >= P[j] - pickd[j]; return `<button data-j="${j}" data-i="${i}" class="${s ? (gone ? 'go' : 's') : ''}" ${turn === 1 && !end ? '' : 'disabled'} aria-label="${i + 1}"></button>`; }).join('')}</div>`).join('')}</div>`;
    area.querySelectorAll('button').forEach(b => b.onclick = () => { const j = +b.dataset.j, n = P[j] - +b.dataset.i; pickd[j] = pickd[j] === n ? 0 : n; sfx('tick'); draw(); btn(); });
  };
  const btn = () => {
    if (end || turn !== 1) return tgBtns([]);
    const [a, b] = pickd; tgMsg(!a && !b ? t('tg_candy_go') : ok() ? t(a && b ? 'tg_candy_both' : 'tg_candy_one', {n: Math.max(a, b)}) : t('tg_candy_bad'), ok() || (!a && !b) ? '' : 'bad');
    tgBtns([[t('tg_candy_take'), () => (ok() ? take(pickd.slice()) : btn()), 'go']].concat(hint ? [[t('tg_candy_hint'), () => { hint = false; const m = cdBest(P[0], P[1]); if (m.length) pickd = m[0].slice(); draw(); btn(); if (!m.length) tgMsg(t('tg_candy_none')); }]] : []));
    const g = tgEl('btns').querySelector('button'); if (g) g.disabled = !ok();
  };
  const take = m => {
    if (end) return; pickd = m; draw(true); sfx('clink'); tgBtns([]); const who = turn;
    later(() => {
      P[0] -= m[0]; P[1] -= m[1]; pickd = [0, 0];
      if (!P[0] && !P[1]) { end = true; draw(); const win = who === 1; sfx(win ? 'coin' : 'empty'); tgMsg(t(win ? 'tg_candy_yes' : 'tg_candy_no'), win ? 'good' : 'bad'); return tgBtns([[t('tb_next'), () => done(win), 'go']]); }
      turn = 3 - who; draw(); if (turn === 1) return btn();
      tgMsg(t('tg_candy_them')); const best = cdBest(P[0], P[1]), all = cdMoves(P[0], P[1]), sharp = lv >= 5 ? 0.92 : lv >= 3 ? 0.8 : 0.5, last = best.find(x => x[0] === P[0] && x[1] === P[1]);
      const mv = last || (best.length && Math.random() < sharp ? pick(best) : pick(all)); later(() => { tgMsg(t('tg_candy_took', {a: mv[0], b: mv[1]})); take(mv); }, 850);
    }, 420);
  };
  draw(); btn();
};
if (devUnlocked()) devUnlockAll();

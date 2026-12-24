/* ---------- v76: the Weigher's body, the great scale, the hall, entrance, attack and table game ---------- */
/* a judge whose head is a brass weight: a knob, a coin slot for a mouth, two unequal coins for eyes, and nothing behind his ribs but a shelf for a heart */
function bWeigher() {
  const brass = [206, 158, 70], dark = [120, 86, 36], robe = [26, 40, 38], trim = [150, 32, 40], wig = [226, 222, 208];
  const c = {w: 0.86, coat: robe, sleeve: [34, 54, 50], skin: [196, 184, 160], hand: [214, 204, 182], neck: dark, eye: [255, 226, 130]}, B = bossShell(c), hm = B.head.mesh, bm = B.body.mesh;
  B.handCol = [214, 204, 182];
  /* the robe: straight, heavy, scarlet facings, a chain of office */
  add(bm, gLathe([[0.42, 0.6], [0.38, 0.8], [0.34, 1.05], [0.34, 1.22], [0.24, 1.35], [0.1, 1.4]], 14), mS(0.98, 1, 0.66), robe);
  for (const s of [-1, 1]) { add(bm, gBox(0.085, 0.66, 0.022), X(mT(s * 0.155, 1.0, 0.225), mRZ(s * 0.05), mRX(-0.12)), trim, 0, 0.02); add(bm, gBox(0.008, 0.66, 0.024), X(mT(s * 0.113, 1.0, 0.227), mRZ(s * 0.05), mRX(-0.12)), brass, 0, 0.03); }
  for (let i = 0; i < 11; i++) { const a = -1.25 + i * 0.25; add(bm, gTorus(0.02, 0.006, 8, 4), X(mT(Math.sin(a) * 0.24, 1.33 - Math.cos(a) * 0.15, 0.24 + Math.cos(a) * 0.02), mRX(Math.PI / 2 - 0.2), mRY(i % 2 ? 0.8 : 0)), brass, 0, 0.05); }
  /* the open chest: ribs of brass, a red shelf, room for one thing */
  add(bm, gDisc(0.075, 0.095, 16, 1), mT(0, 1.0, 0.245), [40, 8, 12], 0, 0.04); add(bm, gTorus(0.082, 0.012, 20, 5), X(mT(0, 1.0, 0.25), mRX(Math.PI / 2), mS(1, 1, 1.24)), brass, 0, 0.06);
  for (let i = 0; i < 3; i++) add(bm, gBox(0.14, 0.008, 0.008), mT(0, 1.05 - i * 0.042, 0.262), dark, 0, 0.09);
  /* bands at the throat */
  for (const s of [-1, 1]) add(bm, gBox(0.045, 0.14, 0.012), X(mT(s * 0.028, 1.29, 0.2), mRZ(s * 0.12), mRX(-0.2)), [244, 240, 230], 0, 0.05);
  /* the head: a five-pound weight */
  add(hm, gLathe([[0.07, 0], [0.165, 0.03], [0.185, 0.07], [0.185, 0.27], [0.165, 0.315], [0.09, 0.335], [0.05, 0.36], [0.05, 0.385], [0.085, 0.41], [0.095, 0.445], [0.07, 0.48], [0, 0.49]], 20), IDM, brass);
  for (const y of [0.075, 0.268]) add(hm, gTorus(0.186, 0.006, 24, 4), mT(0, y, 0), dark, 0, 0.02);
  add(hm, gDisc(0.052, 0.052, 16, 1), X(mT(-0.066, 0.205, 0.176), mRY(-0.25)), [90, 62, 24], 0, 0.03); add(hm, gDisc(0.036, 0.036, 14, 1), X(mT(0.07, 0.212, 0.174), mRY(0.28)), [90, 62, 24], 0, 0.03);
  add(hm, gTorus(0.052, 0.007, 18, 4), X(mT(-0.066, 0.205, 0.18), mRY(-0.25), mRX(Math.PI / 2)), [246, 208, 120], 0, 0.05); add(hm, gTorus(0.036, 0.006, 16, 4), X(mT(0.07, 0.212, 0.178), mRY(0.28), mRX(Math.PI / 2)), [214, 218, 224], 0, 0.05);
  add(hm, gSphere(0.021, 9, 6), mT(-0.066, 0.205, 0.184), B.eye, 1.25, 0.06); add(hm, gSphere(0.013, 8, 5), mT(0.07, 0.212, 0.182), B.eye, 1.25, 0.06);
  add(hm, gBox(0.115, 0.015, 0.014), mT(0, 0.118, 0.181), [20, 12, 8], 0, 0.04); add(hm, gBox(0.135, 0.034, 0.008), mT(0, 0.118, 0.178), dark, 0, 0.02);
  /* a judge's wig in tight rolls */
  for (const s of [-1, 1]) for (let r = 0; r < 5; r++) { const y = 0.3 - r * 0.075; add(hm, gCyl(0.036, 0.036, 0.085, 9), X(mT(s * (0.185 + (r > 2 ? 0.012 : 0)), y, 0.045 - r * 0.004), mRX(Math.PI / 2)), wig); add(hm, gCyl(0.034, 0.034, 0.08, 9), X(mT(s * 0.2, y - 0.01, -0.05), mRX(Math.PI / 2)), [206, 202, 188]); }
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; add(hm, gCyl(0.035, 0.035, 0.12, 8), X(mT(Math.sin(a) * 0.165, 0.315 + Math.cos(a) * 0.045, 0.02), mRZ(-a), mRX(Math.PI / 2)), i % 2 ? wig : [212, 208, 194]); }
  add(hm, gSphere(0.17, 12, 8), X(mT(0, 0.2, -0.08), mS(1.1, 1, 0.8)), [206, 202, 188]);
  /* a row of weights and a ledger on his side */
  for (let i = 0; i < 4; i++) { const k = 1 - i * 0.2; add(bm, gLathe([[0.045 * k, 0], [0.045 * k, 0.07 * k], [0.02 * k, 0.082 * k], [0.026 * k, 0.1 * k], [0, 0.11 * k]], 10), mT(0.42 + i * 0.09, 0.768, 0.52 + (i % 2) * 0.03), i % 2 ? [190, 196, 204] : brass); }
  add(bm, gBox(0.24, 0.03, 0.17), X(mT(-0.5, 0.782, 0.5), mRY(0.3)), trim); add(bm, gBox(0.225, 0.022, 0.155), X(mT(-0.5, 0.803, 0.5), mRY(0.3)), [232, 222, 198]);
  B.pcam = {pos: [0.16, 1.7, -0.6], tgt: [0, 1.61, -1.45], fov: 0.56};
  { const h = O(mesh(), B.body); h.pos = [0, 1.0, 0.27]; wgHeartMesh(h.mesh, 0.9); B.parts.heart = h; }
  dHands(B, [214, 204, 182], {len: 0.075, w: 0.016, nail: 0.012, nailCol: [120, 96, 50], rings: [2], ringCol: brass});
  return B;
}
function wgHeartMesh(m, k) { for (const s of [-1, 1]) add(m, gSphere(0.036 * k, 9, 7), X(mT(s * 0.021 * k, 0.014 * k, 0), mS(0.95, 1.05, 0.8)), [206, 34, 52], 0.75, 0.12); add(m, gCyl(0, 0.05 * k, 0.07 * k, 9), X(mT(0, -0.025 * k, 0), mRX(Math.PI), mS(1, 1, 0.7)), [186, 26, 44], 0.7, 0.12); add(m, gCyl(0.009 * k, 0.011 * k, 0.04 * k, 6), X(mT(0.012 * k, 0.055 * k, 0), mRZ(-0.3)), [232, 96, 110], 0.8, 0.12); }
{ const f = bWeigher; BOSS_BUILD.weigher = () => { HI_RES = LOWPOWER ? 0 : 1.5; try { return f(); } finally { HI_RES = 0; } }; }

/* ---- the great scale: it stands on the table between you; your pan is on the left, his on the right ---- */
const WS = {o: null, tilt: 0, v: 0, drop: [0, 0], key: ''};
const WS_Y = 1.33, WS_Z = -0.86, WS_R = 0.6, WS_L = 0.44;
function wgScale() {
  if (WS.o) return WS.o;
  const brass = [214, 166, 76], dk = [142, 102, 44], st = O(mesh(), null), beam = O(mesh(), null), pans = [];
  add(st.mesh, gCyl(0.1, 0.13, 0.025, 14), mT(0, 0.765, 0), dk); add(st.mesh, gCyl(0.035, 0.06, 0.05, 12), mT(0, 0.8, 0), brass); add(st.mesh, gCyl(0.012, 0.016, WS_Y - 0.82, 8), mT(0, (WS_Y + 0.82) / 2, 0), brass);
  add(st.mesh, gSphere(0.03, 9, 7), mT(0, WS_Y + 0.02, 0.01), brass, 0, 0.03);
  for (const s of [-1, 1]) { add(beam.mesh, gCyl(0.011, 0.017, WS_R, 8), X(mT(s * WS_R / 2, 0, 0), mRZ(s * -Math.PI / 2)), brass); add(beam.mesh, gSphere(0.02, 8, 6), mT(s * WS_R, 0, 0), dk); add(beam.mesh, gTorus(0.05, 0.007, 14, 4), X(mT(s * 0.13, 0.02, 0), mRX(Math.PI / 2)), dk); }
  add(beam.mesh, gCyl(0, 0.009, 0.12, 6), mT(0, 0.075, 0), [230, 60, 50], 0.8);
  for (const s of [-1, 1]) {
    const p = O(mesh(), null); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5, q = [Math.sin(a) * 0.15, -WS_L, Math.cos(a) * 0.1]; add(p.mesh, gCyl(0.0035, 0.0035, V3.len(q), 4), mLimb([0, 0, 0], q), [196, 176, 130]); }
    add(p.mesh, gLathe([[0, -0.028], [0.1, -0.022], [0.155, 0.004], [0.168, 0.02]], 18), X(mT(0, -WS_L - 0.005, 0), mS(1, 1, 0.7)), brass); add(p.mesh, gLathe([[0.168, 0.02], [0.15, 0.008], [0.09, -0.012], [0, -0.016]], 18), X(mT(0, -WS_L - 0.004, 0), mS(1, 1, 0.7)), [112, 80, 36], 0, 0.01);
    p.load = O(null, p); pans.push(p);
  }
  WS.o = {st, beam, pans}; for (const x of [st, beam, ...pans]) setLayer(x, 0.9); return WS.o;
}
const WG_AT = i => { const r = i < 3 ? 0.055 : 0.1, a = i * 2.4 + 0.4; return [Math.cos(a) * r, -WS_L + 0.035 + Math.floor(i / 5) * 0.04, Math.sin(a) * r * 0.6]; };
function wgLoads(P, c) {
  const mk = (L, extra) => { const out = L.map(x => { const sh = x.k === 'live' || x.k === 'blank', o = sh ? glShell(x.k === 'live') : propMesh(x.k); o.gs = sh ? (Math.abs(x.w) > 3 ? 1.5 : 1.15) : 0.62; o.fl = x.w < 0; return o; }); return extra.concat(out); };
  const wt = k => { const o = O(mesh()); add(o.mesh, gLathe([[0.045 * k, 0], [0.045 * k, 0.06 * k], [0.02 * k, 0.072 * k], [0.026 * k, 0.09 * k], [0, 0.1 * k]], 12), IDM, [190, 196, 204]); o.gs = 1; o.wt = 1; return o; };
  /* your bag: one bundle that grows with what you carry */
  const bag = n => { const o = O(mesh()), k = 0.5 + Math.min(1, n / 10) * 0.75; add(o.mesh, gSphere(0.06 * k, 10, 8), X(mT(0, 0.045 * k, 0), mS(1.1, 0.95, 0.9)), [122, 86, 52]); add(o.mesh, gCyl(0.02 * k, 0.034 * k, 0.03 * k, 8), mT(0, 0.106 * k, 0), [96, 64, 38]); add(o.mesh, gTorus(0.024 * k, 0.006, 10, 4), mT(0, 0.096 * k, 0), [214, 166, 76]); o.gs = 1; o.wt = 1; return o; };
  const hrt = () => { const o = O(mesh()); wgHeartMesh(o.mesh, 1.5); o.gs = 1; o.ht = 1; return o; };
  const n = wgHand(); P[0].load.kids = mk(c.me, n ? [bag(n)] : []); P[1].load.kids = mk(c.him, [S.boss.phase2 ? hrt() : wt(1.15)]);
  for (const p of P) { p.load.kids.forEach((o, i) => { o.pos = WG_AT(i); if (o.wt) o.pos[1] -= 0.035; o.y0 = o.pos[1]; o.rot = [0, i * 1.3, o.wt || o.ht ? 0 : 1.25 + i * 0.3]; if (o.fl) o.rot = [0.3, i, 0.2]; o.scl = [o.gs, o.gs, o.gs]; }); setLayer(p.load, 0.92); }
}
const _bossActs76 = bossActs;
bossActs = function (B, dt, frac, noSched) {
  _bossActs76.apply(this, arguments);
  if (!B || !B.parts || !B.parts.heart || SC.bossId !== 'weigher') { return; }
  const t = SC.t || 0, on = !noSched && B === SC.boss && wgOn() && S.loadNo > 0 && !$('cine').classList.contains('show'), bt = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * 5.2)), 6);
  B.parts.heart.scl = [bt, bt, bt]; B.parts.heart.vis = !(on && S.boss.phase2);
  if (!on || SC.dying) { SC.over = null; return; }
  const W = wgScale(), c = S.wg, d = Math.max(-11, Math.min(11, wgDiff())), want = WS.hold !== undefined && WS.hold !== null ? WS.hold : d / WG_LIM * 0.36;
  WS.v += ((want - WS.tilt) * 46 - WS.v * 5.2) * Math.min(0.04, dt); WS.tilt += WS.v * Math.min(0.04, dt);
  const key = JSON.stringify([c.me, c.him, wgHand(), S.boss.phase2]); if (WS.key !== key) { WS.key = key; wgLoads(W.pans, c); }
  /* tilt > 0: your (left) side goes down */
  W.st.pos = [0, 0, WS_Z]; W.beam.pos = [0, WS_Y + 0.02, WS_Z]; W.beam.rot = [0, 0, WS.tilt];
  [-1, 1].forEach((s, i) => {
    const p = W.pans[i], x = s * WS_R * Math.cos(WS.tilt), y = WS_Y + 0.02 + s * WS_R * Math.sin(WS.tilt); p.pos = [x, y - (WS.drop[i] || 0), WS_Z]; p.rot = [0.02 * Math.sin(t * 1.4 + i), 0, Math.max(-0.3, Math.min(0.3, -WS.v * 0.05)) + 0.015 * Math.sin(t * 1.1 + i * 2)];
    for (const o of p.load.kids) { if (o.fl) o.pos[1] = o.y0 + 0.05 + 0.014 * Math.sin(t * 2.2 + o.pos[0] * 30); if (o.ht) { const q = (S.wg.heart ? 1.15 : 0.62) * (1 + 0.14 * Math.pow(Math.max(0, Math.sin(t * 5.2)), 6)); o.scl = [q, q, q]; } }
  });
  SC.over = [W.st, W.beam, ...W.pans];
};
const wgPanAt = side => { const W = wgScale(), p = W.pans[side === 'me' ? 0 : 1].pos; return [p[0], p[1] - WS_L + 0.08, p[2] + 0.02]; };

Object.assign(ACTS, {
  wg_tap: [1.7, (B, k, s, o) => { o.L = 0.1 * s; o.hy = 0.25 * sm(s * 2); o.eyeK = 0.4 * s; }],
  wg_note: [2.2, (B, k, s, o) => { o.L = 0.14 * sm(s * 2); o.hx = -0.28 * sm(s * 2); o.hy = -0.35 * sm(s * 2) + 0.05 * Math.sin(k * 30) * s; }],
  wg_tilt: [2.0, (B, k, s, o) => { o.hz = 0.4 * Math.sin(k * Math.PI * 2) * s; o.eyeK = 0.3 * s; }],
  wg_chime: [1.5, (B, k, s, o, a) => { o.hx = 0.1 * s; o.hz = 0.06 * Math.sin(k * 60) * s * (1 - k); if (k > 0.15 && !a.fired) { a.fired = true; mgTone(880, 0.6, 'sine', 0.1); mgTone(1320, 0.5, 'sine', 0.05); } }],
  wg_judge: [1.6, (B, k, s, o, a) => { const r = seg(k, 0, 0.5), l = bump(k, 0.52, 0.9); o.L = -0.12 * r + 0.32 * l; o.hx = 0.2 * r - 0.3 * l; o.eyeK = 1.2 * r; if (k > 0.56 && !a.fired) { a.fired = true; mgTone(120, 0.3, 'square', 0.22); mgTone(60, 0.4, 'sine', 0.3); } }],
  wg_laugh: [1.7, (B, k, s, o) => { o.hx = 0.18 * s; o.hz = 0.08 * Math.sin(k * 34) * s; o.by = 0.012 * Math.sin(k * 34) * s; o.eyeK = 0.8 * s; }],
  wg_fall: [2.0, (B, k, s, o) => { const d = k < 0.22 ? (k / 0.22) ** 2 : k < 0.6 ? 1 : 1 - sm((k - 0.6) / 0.4); o.by = -0.62 * d; o.L = 0.12 * d; o.hz = 0.3 * Math.sin(k * 26) * s; o.eyeK = -0.6 * d; }]
});
for (const k of ['wg_tap', 'wg_note', 'wg_tilt', 'wg_chime', 'wg_judge', 'wg_laugh', 'wg_fall']) ACT_DUR[k] = ACTS[k][0];
Object.assign(GEST, {
  wg_tap: one(1, (k, s) => ({t: [0.4, 0.98 + 0.03 * Math.sin(k * 40), 0.52], w: sm(s * 1.7), g: 0.5})),
  wg_note: one(-1, (k, s) => ({t: [-0.46 + 0.05 * Math.sin(k * 40), 0.84, 0.56], w: sm(s * 1.7), g: 0.8})),
  wg_tilt: both((k, s, sd) => ({t: [sd * 0.42, 1.1 + sd * 0.14 * Math.sin(k * Math.PI * 2), 0.42], w: sm(s * 1.7), g: 0})),
  wg_judge: one(1, (k, s) => ({t: k < 0.52 ? [0.34, 1.66, 0.24] : [0.3, 0.82, 0.62], w: sm(s * 2), g: 0.9})),
  wg_laugh: one(-1, (k, s) => ({t: [-0.05, 1.5, 0.3], w: sm(s * 1.7), g: 0.4})),
  wg_fall: both((k, s, sd) => ({t: [sd * 0.6, 1.62, 0.2], w: sm(s * 2.2), g: 0}))
});
PERSONA.weigher = {idle: [['wg_tilt', 3], ['wg_note', 3], ['wg_tap', 2], ['wg_chime', 2]], gloat: 'wg_laugh', pre: 'wg_judge', fail: 'wg_laugh', good: 'stagger', perfect: 'wg_fall', ms: 'wg_judge'};
ACT_SIG.weigher = 'wg_tilt';
FOCUS.weigher = (B, o, t) => { o.L += 0.12; o.hz += 0.14 * Math.sin(t * 2.2); o.eyeK = 0.5 + 0.4 * Math.abs(Math.sin(t * 4)); };
MANGA.weigher = {sfx: ['カチ…', 'ゴトン'], p2: 'wg_tilt', roll: 0.05};

/* ---- things travel to a pan; a dropped side goes through the floor ---- */
async function wgFly(k, side, pid, land) {
  if (BOT || !SC.boss) return land();
  const sh = k === 'live' || k === 'blank', o = sh ? glShell(k === 'live') : propMesh(k), s0 = sh ? 1.6 : 1.15, from = sh ? V3.add(CHAMBER(), [0, 0.04, 0]) : [0.1, 0.86, 0.9]; o.scl = [s0, s0, s0]; o.pos = from.slice(); SC.props.push(o); sfx(sh ? 'cock' : 'm_hover');
  if (pid === 2 && !SC.atk) bossAct('wg_tap', true);
  const up = V3.add(from, [0, sh ? 0.36 : 0.2, 0.05]); await tween(sh ? 300 : 180, q => { o.pos = V3.lerp(from, up, q); o.rot = [0, 0, q * 1.2]; }, ease.out); if (sh) { const s = toApp(up); if (s) pf({type: 'glyph', ch: k === 'live' ? '🔴' : '🔵', x: s.x + 34, y: s.y - 14, size: 22, life: 0.9, vy: -30, drag: 1.4}); await wait(180); }
  const to = V3.add(wgPanAt(side), [0, 0.1, 0]), st = o.pos.slice(); await tween(340, q => { o.pos = V3.add(V3.lerp(st, to, q), [0, Math.sin(q * Math.PI) * 0.12, 0]); o.rot = [q * 4, q * 2, 1.2 + q * 3]; const z = s0 * (1 - 0.25 * q); o.scl = [z, z, z]; });
  killProp(o); const r = land(); sfx(k === 'blank' ? 'wg_float' : 'wg_clank'); WS.v += (side === 'me' ? 1 : -1) * (k === 'blank' ? -0.8 : 1.6); if (k !== 'blank') SC.shake = 0.025; await wait(560); return r;
}
async function wgDrop(who, n, land) {
  const B = SC.boss; if (BOT || !B) return land();
  SC.gunBusy = true; WS.hold = who === 1 ? 0.5 : -0.5; sfx('wg_creak'); $('app').classList.add('tense'); buzz([20, 40, 20, 40]); await wait(720); $('app').classList.remove('tense');
  const i = who - 1; tween(420, q => { WS.drop[i] = 1.1 * q * q; }, ease.lin); sfx('wg_drop'); let r;
  if (who === 2) {
    bossAct('wg_fall', true); await wait(300); r = land(); const s = toApp([0.5, 0.86, WS_Z]);
    if (r) { SC.hit = 1; SC.shake = 0.06 + 0.03 * n; SC.kick = 0.2 + 0.1 * n; if (s) impactAt(s.x, s.y, n); smokeAt([0.5, 0.82, WS_Z], 10, '150,130,90'); retrigger($('boss'), 'hitshake'); retrigger($('boss'), 'hitred'); retrigger($('app'), 'shake' + Math.min(3, n)); } await wait(1050);
  } else {
    const p0 = SC.base.pos.slice(); tween(330, q => { SC.base.pos = [p0[0], p0[1] - 0.5 * q * q, p0[2]]; }, ease.lin); await wait(330); r = land();
    SC.shake = 0.1 + 0.03 * n; if (r && r.dmg) { blackout(1000); sfx('hurt'); retrigger($('merow'), 'hitshake'); } else sfx('clink'); buzz([80, 40, 160]); setTimeout(() => bossReact('gloat'), 500); await wait(420); await tween(620, q => { SC.base.pos = [p0[0], p0[1] - 0.5 * (1 - q), p0[2]]; }, ease.out); SC.base.pos = p0; await wait(200);
  }
  WS.hold = null; WS.tilt = 0; WS.v = 0; await tween(320, q => { WS.drop[i] = 1.1 * (1 - q); }, ease.out); WS.drop[i] = 0; SC.gunBusy = false; return r;
}
const _abortCine76 = abortCine;
abortCine = function () { WS.hold = null; WS.drop = [0, 0]; return _abortCine76.apply(this, arguments); };

/* ---- room: a hall of drawers, each one somebody's account ---- */
BG.weigher = (w, m, anim) => {
  bgWall(w, [44, 58, 52], [96, 74, 40]);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) { const X0 = -2.0 + x * 0.5, Y0 = 1.02 + y * 0.32, open = (x * 7 + y * 5) % 11 === 0; bgB(m, X0, Y0, -2.8 + (open ? 0.09 : 0), 0.46, 0.28, open ? 0.3 : 0.12, (x + y) % 2 ? [86, 62, 38] : [98, 70, 42]); bgB(m, X0, Y0 + 0.06, -2.73 + (open ? 0.18 : 0), 0.16, 0.07, 0.01, [216, 206, 176]); bgS(m, X0, Y0 - 0.06, -2.72 + (open ? 0.18 : 0), 0.018, [214, 166, 76]); }
  for (const s of [-1, 1]) { bgC(m, s * 2.45, 1.7, -2.6, 0.13, 0.15, 2.2, [150, 146, 132], 0, 12); bgB(m, s * 2.45, 2.85, -2.6, 0.42, 0.12, 0.36, [166, 160, 144]); bgB(m, s * 2.45, 0.86, -2.6, 0.42, 0.14, 0.36, [140, 134, 120]); }
  bgB(m, 0, 2.86, -2.76, 4.6, 0.1, 0.2, [120, 92, 48]); add(m, gDisc(0.24, 0.24, 24, 2), mT(0, 2.5, -2.64), [232, 222, 196]); add(m, gTorus(0.25, 0.022, 24, 5), X(mT(0, 2.5, -2.63), mRX(Math.PI / 2)), [214, 166, 76]);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; bgB(m, Math.sin(a) * 0.2, 2.5 + Math.cos(a) * 0.2, -2.625, 0.012, 0.034, 0.004, [40, 32, 26], 0, -a); }
  const hand = O(mesh(), null); hand.pos = [0, 2.5, -2.61]; hand.sway = 0.6; bgB(hand.mesh, 0, 0.07, 0, 0.012, 0.16, 0.004, [150, 32, 40]); anim.push(hand);
  for (const s of [-1, 1]) { const sc = O(mesh(), null); sc.pos = [s * 1.5, 2.86, -2.45]; sc.sway = 0.45 + 0.2 * s; bgC(sc.mesh, 0, -0.2, 0, 0.004, 0.004, 0.4, [196, 176, 130]); bgB(sc.mesh, 0, -0.4, 0, 0.44, 0.012, 0.012, [214, 166, 76]); for (const q of [-1, 1]) { bgC(sc.mesh, q * 0.21, -0.5, 0, 0.003, 0.003, 0.2, [196, 176, 130]); bgC(sc.mesh, q * 0.21, -0.605, 0, 0.07, 0.04, 0.02, [214, 166, 76]); } anim.push(sc); }
};

/* ---- the entrance: two halves of a page in balance, and the verdict under them ---- */
Object.assign(MANGA_SHOT, {wgface: {pos: [-0.3, 1.74, -0.6], tgt: [0, 1.61, -1.45], fov: 0.52, fovH: 1.0}, wgchest: {pos: [0.16, 1.12, -0.52], tgt: [0, 1.02, -1.3], fov: 0.5, fovH: 1.0}, wgfull: {pos: [0.1, 1.2, 0.3], tgt: [0, 1.4, -1.45], fov: 0.84, fovH: 1.15}});
MG2.weigher = {acc: [188, 146, 40], tone: 'linesV', layout: 'balance', bub: 'gothic', name: 'verdict', exit: 'fog', paper: 'weigher', slow: 1.05,
  beats: [{shot: 'wgchest', lines: 'halo', act: 'wg_chime', ms: 740, sfx: ['ドクン…', 'sx-brass', 50, 80, 0.8], snd: 'wg_heart'},
    {shot: 'wgface', lines: 'halo', act: 'wg_tilt', ms: 820, line: true, sfx: ['カチリ', 'sx-brass', 60, 84, 0.75], snd: 'wg_clank'},
    {shot: 'wgfull', lines: 'focusHi', act: 'wg_judge', sig: 1, sfx: ['ゴトンッ!!', 'sx-brass big', 28, 48, 1.1], snd: 'wg_drop', fx: 'sparkle'}]};
MG_LAYOUT.balance = {ph: [LP([0, 3], [47, 7], [47, 45], [0, 41]), LP([53, 9], [100, 13], [100, 51], [53, 47]), LP([0, 45], [100, 55], [100, 100], [0, 100])], la: [LP([0, 0], [24, 3], [24, 60], [0, 57]), LP([26, 40], [49, 43], [49, 100], [26, 97]), LR(51, 0, 49, 100)]};
NAME_HTML.verdict = (id, ep) => `<div class="ep">⚖ ${ep}</div><div class="nm h">${t('b_' + id)}</div>`;
(() => { const s = document.createElement('style'); s.textContent = `
#cine.mgs-weigher{background:linear-gradient(#0000 0 49.6%,#b8902f 49.6% 50.4%,#0000 50.4%),repeating-linear-gradient(0deg,#e3dcc4 0 26px,#d6cdb0 26px 27px)}
#cine.mg2 .sx-brass{color:#f2cf6a!important;-webkit-text-stroke:6px #1c1a10!important;--sr:0deg;letter-spacing:.04em!important;font-family:"Hiragino Mincho ProN","Noto Serif CJK JP",serif!important}
#cine.mg2 .sx-brass.big{font-size:clamp(34px,11vw,78px)}#cine.land .sx-brass.big{font-size:calc(clamp(36px,6vw,92px) * var(--fs,1))!important}
#cine.mg2 .nm-verdict{background:linear-gradient(180deg,#20382f,#101e19);border:2px solid #c9a24a;box-shadow:0 0 0 4px #101e19,0 0 0 5px #c9a24a;padding:9px 22px 12px;align-items:center!important}
#cine.mg2 .nm-verdict .nm{color:#f7e2a0;padding:0!important;font-family:Georgia,"Hiragino Mincho ProN","Noto Serif CJK SC",serif}#cine.mg2 .nm-verdict .ep{color:#d2b468;letter-spacing:.16em;padding:0 0 2px!important;font-size:12px!important}
.tg-cn{display:grid;gap:9px;justify-items:center;width:100%}.tg-cn .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:48px;align-items:center}
.tg-cn button{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#ffe9a8,#c89a3c 60%,#8a6420);border:2px solid #6a4a16;color:#3a2608;font:700 17px/1 Oswald,sans-serif;cursor:pointer}
.tg-cn button.l{box-shadow:0 0 0 3px #7fd89a}.tg-cn button.r{box-shadow:0 0 0 3px #ff9a86}.tg-cn button.no{opacity:.32}.tg-cn button.hit{box-shadow:0 0 16px #fff2a8,0 0 0 3px #fff}
.tg-cn .pn{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;width:min(100%,320px)}.tg-cn .pn div{min-height:34px;border-bottom:4px solid #c9a24a;border-radius:0 0 40px 40px;display:flex;gap:4px;justify-content:center;align-items:flex-end;padding-bottom:3px;font:700 15px Oswald,sans-serif;color:#f4e2b0;transition:transform .4s}.tg-cn .pn.L div:first-child,.tg-cn .pn.R div:last-child{transform:translateY(9px)}.tg-cn .pn.L div:last-child,.tg-cn .pn.R div:first-child{transform:translateY(-7px)}
@media (orientation:landscape) and (max-height:500px){.tg-cn{gap:4px}.tg-cn button{width:36px;height:36px;font-size:14px}.tg-cn .row{min-height:38px;gap:6px}.tg-cn .pn div{min-height:24px}}`; document.head.appendChild(s); })();

/* ---- voice, brass noises and score ---- */
VOICE2.weigher = {f0: 112, src: 'square', dur: 0.11, fk: 0.95, ring: 0.35, lp: 2800, rev: 0.45, glide: 0, jit: 0.05, vol: 0.5};
TTS_PREF.weigher = ['m', 0.6, 0.9];
VO_FX.weigher = {gain: 1.1, rate: 0.96, ring: 30, ringMix: 0.18, hp: 140, lp: 4400, rev: 0.45};
DMP.weigher = {gain: 1.35, root: 61.7, sc: [0, 2, 3, 5, 7, 8, 11], bpm: 72, bar: 4, drone: ['triangle', 420, 0.035], tick: 1, toll: 1, bass: [0, 2], lead: ['bell', 0.32, 1]};
Object.assign(SFX2, {
  wg_clank: t => { sO(t, 'triangle', 1700, 1500, 0.4, 0.26, {rev: 0.45}); sO(t, 'sine', 2660, 2500, 0.3, 0.12, {rev: 0.5}); sN(t, 0.04, 'bandpass', 3000, 1500, 0.3, {q: 1.5, rev: 0.3}); },
  wg_float: t => { sO(t, 'sine', 700, 1250, 0.4, 0.14, {rev: 0.6}); sN(t, 0.3, 'highpass', 4200, 6500, 0.08, {rev: 0.5}); },
  wg_creak: t => { for (let i = 0; i < 7; i++) sO(t + i * 0.095 + Math.random() * 0.02, 'sawtooth', 190 + i * 22, 150 + i * 20, 0.075, 0.12, {rev: 0.3}); },
  wg_drop: t => { sN(t, 0.4, 'bandpass', 700, 200, 0.35, {q: 1, rev: 0.3}); sO(t, 'sine', 420, 60, 0.4, 0.3, {rev: 0.3}); sO(t + 0.36, 'sine', 90, 34, 0.5, 0.9, {rev: 0.4}); sN(t + 0.36, 0.25, 'lowpass', 1100, 200, 0.7, {rev: 0.4}); for (let i = 0; i < 4; i++) sO(t + 0.42 + i * 0.07, 'triangle', 1300 + i * 170, 1100, 0.2, 0.1, {rev: 0.5}); },
  wg_heart: t => { sO(t, 'sine', 74, 42, 0.16, 0.7, {rev: 0.25}); sO(t + 0.2, 'sine', 62, 38, 0.18, 0.5, {rev: 0.25}); }
});
for (const k of ['wg_clank', 'wg_float', 'wg_creak', 'wg_drop', 'wg_heart']) SFX_TRIM[k] = SFX_TRIM[k] || 1;

/* ---- his attack: level the scale. Pick weights until they add up to exactly what lies on the other pan; three rounds ---- */
BOSS_QTE.weigher = {id: 'level', icon: '⚖️', kind: 'level'};
Object.assign(QX, {level: {p: [['it', 2], ['ar', 1]], g: [['it', 1]], f: [['hl', 1], ['lc', 2]]}}); QXN.level = [['lc', 1]];
MG_IDS.push('level');
MG.level = {
  init(g) { g.T = 17000; g.need = 3; g.n = 0; g.over = 0; g.til = 0; this.round(g); },
  round(g) { const pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), W = pool.slice(0, 5).sort((a, b) => a - b), c = shuffle([0, 1, 2, 3, 4]).slice(0, g.n < 1 ? 2 : 3); g.W = W; g.goal = c.reduce((a, i) => a + W[i], 0); g.on = [0, 0, 0, 0, 0]; g.lock = 0; },
  sum: g => g.W.reduce((a, w, i) => a + (g.on[i] ? w : 0), 0),
  tap(g, i) {
    if (g.ended || g.e < g.lock || i < 0 || i > 4) return; g.on[i] = g.on[i] ? 0 : 1; mgTone(g.on[i] ? 520 + g.W[i] * 30 : 300, 0.07, 'triangle', 0.16); const s = this.sum(g);
    if (s === g.goal) { g.n++; mgOk(g.n * 2); mgPop(g, '=', 150, 60, '#8fe8a8'); if (g.n >= g.need) return g.end(g.over === 0 && g.e < g.T * 0.8 ? 'perfect' : 'good'); g.lock = g.e + 420; g.nxt = g.e + 420; }
    else if (s > g.goal && g.on[i]) { g.over++; mgBad(); mgPop(g, '✕', 90, 86, '#ff6b5a'); if (g.over >= 4) g.end('fail'); }
  },
  at(g, x, y) { if (y < 130) return -1; for (let i = 0; i < 5; i++) if (Math.abs(x - (38 + i * 56)) < 27) return i; return -1; },
  down(g, x, y) { this.tap(g, this.at(g, x, y)); },
  key(g, c, dn) { if (!dn) return; const m = /^(?:Digit|Numpad)([1-5])$/.exec(c); if (m) this.tap(g, +m[1] - 1); },
  step(g, dt) { if (g.nxt && g.e >= g.nxt) { g.nxt = 0; this.round(g); } const s = this.sum(g), w = Math.max(-1, Math.min(1, (s - g.goal) / 8)); g.til += (w - g.til) * (1 - Math.exp(-dt / 110)); },
  timeout: g => (g.n >= g.need - 1 ? 'good' : 'fail'),
  draw(g, c) {
    mgBg(c, '#1f2a24', '#0b100d'); const a = g.til * 0.2, L = [150 - 92 * Math.cos(a), 34 + 92 * Math.sin(a)], R = [150 + 92 * Math.cos(a), 34 - 92 * Math.sin(a)], s = this.sum(g);
    c.strokeStyle = '#c9a24a'; c.lineCap = 'round'; c.lineWidth = 6; c.beginPath(); c.moveTo(150, 34); c.lineTo(150, 118); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(...L); c.lineTo(...R); c.stroke(); c.fillStyle = '#ffe7a0'; c.beginPath(); c.arc(150, 34, 7, 0, 7); c.fill();
    const pan = (P, txt, col) => { c.strokeStyle = 'rgba(214,196,150,.7)'; c.lineWidth = 1.3; for (const q of [-34, 34]) { c.beginPath(); c.moveTo(P[0], P[1]); c.lineTo(P[0] + q, P[1] + 52); c.stroke(); } c.fillStyle = '#b8902f'; c.beginPath(); c.ellipse(P[0], P[1] + 53, 38, 9, 0, 0, Math.PI); c.fill(); c.fillStyle = '#7a5a20'; c.beginPath(); c.ellipse(P[0], P[1] + 53, 38, 5, 0, 0, 7); c.fill(); mgTx(c, txt, P[0], P[1] + 38, 25, col); };
    pan(L, String(s), s > g.goal ? '#ff8a72' : s === g.goal ? '#8fe8a8' : '#fff1c4'); pan(R, String(g.goal), '#ffd36b');
    g.W.forEach((w, i) => { const x = 38 + i * 56, k = 0.72 + w * 0.045, y = 176, on = g.on[i]; c.globalAlpha = on ? 1 : 0.92; c.fillStyle = on ? '#ffe08a' : '#a9aeb6'; c.strokeStyle = on ? '#fff6cf' : '#5c626b'; c.lineWidth = 2; mgRR(c, x - 21 * k, y - 26 * k, 42 * k, 38 * k, 6); c.fill(); c.stroke(); c.beginPath(); c.arc(x, y - 33 * k, 8 * k, 0, 7); c.fill(); c.stroke(); mgTx(c, String(w), x, y - 7 * k, 20 * k + 3, '#1c1710'); c.globalAlpha = 1; if (typeof html_fine === 'function' && html_fine()) mgTx(c, String(i + 1), x + 20, y + 14, 8, 'rgba(255,255,255,.4)'); });
    mgTx(c, g.n + '/' + g.need, 22, 14, 13, '#ffd36b'); for (let i = 0; i < 4; i++) mgTx(c, '✕', 250 + i * 13, 14, 12, i < g.over ? '#ff6b5a' : 'rgba(255,255,255,.18)');
  }
};

/* ---- his table game: one coin is false and weighs less. Two weighings, then you name it ---- */
TG_SIG.weigher = 'coins'; TG_ICON.coins = '🪙'; TG_BOTP.coins = 0.7; TG_PEN.weigher = 'chips';
TG_ALL.splice(TG_ALL.indexOf(TG_COMMON[0]), 0, 'coins');
TGAMES.coins = function (done) {
  const area = tgEl('area'), lv = tgS(), N = lv >= 3 ? 8 : 6, bad = rnd(N), at = Array(N).fill(0), out = new Set(), hist = []; let left = 2, end = false, res = ''; window.__cn = {bad, at};
  if (tgIntel()) out.add(pick(at.map((_, i) => i).filter(i => i !== bad)));
  const side = v => at.map((x, i) => x === v ? i + 1 : 0).filter(Boolean);
  const draw = () => {
    area.innerHTML = `<div class="tg-cn"><div class="pn ${res}"><div>${side(1).join(' ')}</div><span>⚖️</span><div>${side(2).join(' ')}</div></div><div class="row">${at.map((v, i) => `<button data-i="${i}" class="${v === 1 ? 'l' : v === 2 ? 'r' : ''} ${out.has(i) ? 'no' : ''} ${end && i === bad ? 'hit' : ''}" ${end ? 'disabled' : ''}>${i + 1}</button>`).join('')}</div></div>`;
    area.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => tap(+b.dataset.i));
    if (end) return; if (!left) return tgBtns([]);
    const a = side(1).length, b = side(2).length; tgBtns([[t('tg_coins_w', {n: left}), () => { if (a && a === b) weigh(); else tgMsg(t('tg_coins_same'), 'bad'); }, a && a === b ? 'go' : '']]);
  };
  const tap = i => { if (end) return; if (!left) return name(i); at[i] = (at[i] + 1) % 3; res = ''; sfx('tick'); draw(); };
  const weigh = () => {
    left--; const L = at[bad] === 1, Rr = at[bad] === 2; res = L ? 'R' : Rr ? 'L' : ''; sfx('wg_clank'); hist.push(1);
    at.forEach((v, i) => { if (L ? v !== 1 : Rr ? v !== 2 : v !== 0) out.add(i); });
    const keep = res; draw(); tgMsg(t(L ? 'tg_coins_l' : Rr ? 'tg_coins_r' : 'tg_coins_eq') + ' ' + t(left ? 'tg_coins_again' : 'tg_coins_name')); tgBtns([]);
    later(() => { if (end) return; at.fill(0); res = ''; draw(); }, keep ? 1500 : 1200);
  };
  const name = i => { end = true; const win = i === bad; draw(); sfx(win ? 'coin' : 'empty'); tgMsg(t(win ? 'tg_coins_yes' : 'tg_coins_no', {n: bad + 1}), win ? 'good' : 'bad'); tgBtns([[t('tb_next'), () => done(win), 'go']]); };
  tgMsg(t('tg_coins_go', {n: N})); draw();
};
if (devUnlocked()) devUnlockAll();

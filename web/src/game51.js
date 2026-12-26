/* ---------- v51: table games — once per duel, between the first and second load, the demon puts the gun down and deals a game ---------- */
/* stages 1–2: you may refuse; from stage 3 you must play. Each demon has its own game and also plays the common ones. */
const TG_SIG = {butcher: 'duel', gambler: 'sicbo', doctor: 'cups', tactician: 'rps', digger: 'straws', collector: 'hilo', dealer: 'bj', mimic: 'hands', pale: 'lowcard'};
const TG_COMMON = ['bigsmall', 'coin', 'oddeven'];
const TG_ICON = {duel: '🎲', sicbo: '🎲', cups: '🧪', rps: '✊', straws: '🥢', hilo: '🃏', bj: '🂡', hands: '🪙', lowcard: '🂠', bigsmall: '🎲', coin: '🪙', oddeven: '🎲'};
/* what losing costs, by the demon's nature; the Dealer and the Mirror pick one of these at random */
const TG_PEN = {butcher: 'hp', gambler: 'chips', doctor: 'poison', tactician: 'items', digger: 'maxhp', collector: 'relic', pale: 'pale'};
const TG_PEN_ANY = ['hp', 'chips', 'items', 'maxhp', 'relic'];
/* the bot's chance to win each game (used only by the balance bot) */
const TG_BOTP = {duel: 0.5, sicbo: 0.486, cups: 0.6, rps: 0.5, straws: 0.5, hilo: 0.5, bj: 0.45, hands: 0.5, lowcard: 0.5, bigsmall: 0.486, coin: 0.5, oddeven: 0.5};
const tgTier = () => (S.stage <= 2 ? 1 : 2);
const tgN = () => (S.stage >= 6 ? 3 : S.stage >= 4 ? 2 : 1);
/* the house edge: from stage 3 the demon quietly re-rolls some of your wins */
/* v53: the codex can deal a practice game outside a run — TGP holds its opponent and stage, and practice is fair with no school bonuses */
let TGP = null;
const tgS = () => (TGP ? TGP.stage : S.stage), tgB = () => (TGP ? TGP.boss : S.boss.id);
const tgEdge = () => (TGP ? 0 : [0, 0, 0, 0.05, 0.08, 0.1, 0.14][Math.max(0, Math.min(6, S.stage))]);
const tgLuck = () => !TGP && (S.talent === 'luck' || set2('luck'));
const tgIntel = () => !TGP && (S.talent === 'eye' || set2('intel'));
const tgMem = () => (TGP || S);
const cheat = () => Math.random() < tgEdge();

(function () {
  const ov = document.createElement('div'); ov.id = 'ov-tg'; ov.className = 'ov tgov'; $('app').appendChild(ov); OVS.push('ov-tg');
  const st = document.createElement('style');
  st.textContent = `
.tgov{background:radial-gradient(ellipse at 50% 30%,#1d3a26 0,#10221a 45%,#070a08 100%)}
.tgov .h{color:var(--gold)}
.tg-who{color:#e8dcc0;font-size:15px;max-width:380px}
.tg-who b{color:#ff9d7a}
.tg-rule{color:#bdb6a6;font-size:13px;max-width:380px;line-height:1.5}
.tg-stake{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:380px}
.tg-stake span{font-size:12.5px;padding:5px 9px;border-radius:8px;border:1px solid}
.tg-stake .w{color:#9ff0bf;border-color:#2f6b45;background:#10261a}.tg-stake .l{color:#ffc0b8;border-color:#7a3030;background:#2a1212}
.tg-area{min-height:150px;width:min(100%,380px);display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;position:relative;
  background:#0f2a1b;border:2px solid #3b2a17;border-radius:16px;box-shadow:inset 0 0 30px #000a;padding:14px}
.tg-row{display:flex;gap:10px;align-items:center;justify-content:center;width:100%}
.tg-lbl{width:100%;font-size:12px;color:#9fb5a5;letter-spacing:.08em}
.tg-msg{min-height:22px;color:#f1e3c2;font-size:15px;font-weight:600;max-width:380px}
.tg-msg.good{color:#9ff0bf}.tg-msg.bad{color:#ff9d8f}
.tg-btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:min(100%,380px)}
.tg-btns .mbtn{flex:1 1 140px;width:auto;min-height:50px;font-size:16px}
/* v84: on a phone held sideways the buttons lay below the edge with nothing to say so — they stick to the bottom now */
@media (max-height:560px){.tg-btns:not(:empty){position:sticky;bottom:-22px;z-index:5;padding:8px 0 10px;background:linear-gradient(180deg,#0b080800,#0b0808f2 30%)}.tg-btns .mbtn{min-height:44px}}
.tg-die{width:46px;height:46px;border-radius:10px;background:linear-gradient(145deg,#fffaf0,#e2d9c6);box-shadow:0 3px 0 #9b917f,0 6px 12px #0008;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:6px;gap:2px}
.tg-die.red{background:linear-gradient(145deg,#c43b32,#8f1f1a);box-shadow:0 3px 0 #5a110e,0 6px 12px #0008}
.tg-die i{border-radius:50%;background:transparent}.tg-die i.p{background:#1c1714}.tg-die.red i.p{background:#fff3e6}
.tg-die.roll{animation:tgshake .12s infinite}
.tg-die.dim{opacity:.35}
@keyframes tgshake{0%{transform:rotate(-8deg) translateY(-2px)}50%{transform:rotate(7deg) translateY(1px)}100%{transform:rotate(-3deg)}}
.tg-card{width:54px;height:78px;border-radius:8px;background:#fbf7ee;color:#1a1614;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px/1 Oswald,sans-serif;box-shadow:0 4px 10px #0009;position:relative}
.tg-card small{font-size:18px}.tg-card.r{color:#c4241c}
.tg-card.back{background:repeating-linear-gradient(45deg,#5b1414 0 6px,#3d0d0d 6px 12px);border:3px solid #d8c9a6;color:transparent}
.tg-card.pick{cursor:pointer;transition:transform .15s}.tg-card.pick:hover{transform:translateY(-6px)}
.tg-card.flip{animation:tgflip .35s}
@keyframes tgflip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.tg-cups{position:relative;width:300px;height:120px}
.tg-cup{position:absolute;bottom:10px;width:74px;height:84px;cursor:pointer;transition:left .3s ease-in-out}
.tg-cup .c{position:absolute;inset:0;background:linear-gradient(90deg,#6b4a2a,#a57a4a 45%,#5b3b20);clip-path:polygon(14% 0,86% 0,100% 100%,0 100%);border-radius:6px 6px 2px 2px;transition:transform .35s}
.tg-cup .v{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);font-size:28px}
.tg-cup.up .c{transform:translateY(-46px)}
.tg-straws{display:flex;gap:16px;align-items:flex-end;height:140px}
.tg-straw{width:16px;border-radius:4px;background:linear-gradient(90deg,#c9a466,#f3dca6,#b48c4c);cursor:pointer;position:relative;transition:transform .3s,height .3s}
.tg-straw.hid{height:70px}.tg-straw.long{height:130px}.tg-straw.short{height:46px;background:linear-gradient(90deg,#8a2a22,#d0503f,#7a1e18)}
.tg-straw.taken{opacity:.35;cursor:default}.tg-straw.glint{box-shadow:0 0 10px 2px #8fd0ff}
.tg-straw::after{content:'';position:absolute;left:-10px;right:-10px;bottom:-4px;height:40px;background:#2a1c12;border-radius:10px}
.tg-coin{width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a0,#d4a73a 55%,#8a6514);display:flex;align-items:center;justify-content:center;font:700 30px/1 serif;color:#5a3d06;box-shadow:0 6px 14px #000a}
.tg-coin.spin{animation:tgspin .25s linear infinite}
@keyframes tgspin{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}
.tg-hand{font-size:58px;cursor:pointer;transition:transform .2s}.tg-hand:hover{transform:scale(1.08)}
.tg-big{font:700 34px/1 Oswald,sans-serif;color:#f1e3c2}
.tg-res{font:700 34px/1.2 Oswald,sans-serif;animation:tgstamp .55s cubic-bezier(.2,1.6,.4,1) both;letter-spacing:.06em}
.tg-res.good{color:#9ff0bf;text-shadow:0 0 18px #3cff9a66}.tg-res.bad{color:#ff8f80;text-shadow:0 0 18px #ff3a2a66}
@keyframes tgstamp{0%{transform:scale(2.6) rotate(-14deg);opacity:0}55%{opacity:1}100%{transform:scale(1) rotate(-4deg)}}
.tg-area{transition:box-shadow .3s,border-color .3s}
.tg-area.win{border-color:#4fbf7a;animation:tgwin .9s ease-out}.tg-area.lose{border-color:#b33a2a;animation:tglose .5s}
@keyframes tgwin{0%{box-shadow:inset 0 0 30px #000a,0 0 0 #3cff9a00}30%{box-shadow:inset 0 0 30px #000a,0 0 40px #3cff9acc}100%{box-shadow:inset 0 0 30px #000a,0 0 12px #3cff9a33}}
@keyframes tglose{0%,100%{transform:none}20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}
.tg-spark{position:absolute;left:50%;top:50%;color:#ffe08a;font-size:16px;pointer-events:none;text-shadow:0 0 6px #ffcf4a}
.tg-row{perspective:700px}
.tg-die.roll{animation:tgtumble .42s linear infinite}
@keyframes tgtumble{0%{transform:translateY(0) rotate(0) scale(1)}25%{transform:translateY(-16px) rotate(95deg) scale(.9)}50%{transform:translateY(0) rotate(180deg) scale(1)}75%{transform:translateY(-9px) rotate(275deg) scale(.94)}100%{transform:translateY(0) rotate(360deg)}}
.tg-die.land{animation:tgland .38s cubic-bezier(.3,1.7,.5,1)}
@keyframes tgland{0%{transform:scale(1.28,.72) translateY(5px)}55%{transform:scale(.92,1.08) translateY(-2px)}100%{transform:none}}
.tg-card.deal{animation:tgdeal .38s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes tgdeal{0%{transform:translate(90px,-70px) rotate(22deg) scale(.8);opacity:0}100%{transform:none;opacity:1}}
.tg-card.flip{animation:tgflip .5s cubic-bezier(.3,.7,.3,1.2) both}
@keyframes tgflip{0%{transform:rotateY(180deg) scale(1.08);filter:brightness(.4)}50%{transform:rotateY(90deg) scale(1.12)}100%{transform:rotateY(0);filter:none}}
.tg-coin.toss{animation:tgtoss 1.1s cubic-bezier(.25,.65,.4,1) both}
@keyframes tgtoss{0%{transform:translateY(0) rotateX(0) scale(1)}45%{transform:translateY(-110px) rotateX(1260deg) scale(.82)}100%{transform:translateY(0) rotateX(2520deg) scale(1)}}
.tg-coin.land{animation:tgland .4s cubic-bezier(.3,1.7,.5,1)}
.tg-hand.shake{animation:tghshake .5s ease-in-out}
@keyframes tghshake{0%,100%{transform:none}20%,60%{transform:translateY(-14px) rotate(-6deg)}40%,80%{transform:translateY(2px) rotate(4deg)}}
.tg-hand.open{animation:tgland .4s cubic-bezier(.3,1.7,.5,1)}
.tg-big.bob{animation:tgbob 1.8s ease-in-out infinite;font-size:54px}
@keyframes tgbob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-8px) rotate(4deg)}}
.tg-big.pump{animation:tgpump .6s ease-in-out}
@keyframes tgpump{0%,100%{transform:none}16%,50%,84%{transform:translateY(-12px)}33%,67%{transform:translateY(4px)}}
.tg-big.pop{animation:tgland .4s cubic-bezier(.3,1.7,.5,1)}
.tg-straw.pull{animation:tgpull .55s cubic-bezier(.3,.8,.4,1.2)}
@keyframes tgpull{0%{transform:translateY(30px)}60%{transform:translateY(-18px)}100%{transform:none}}
.tg-cup .v{filter:drop-shadow(0 0 8px #7dffb0)}
.tg-cups::after{content:'';position:absolute;left:0;right:0;bottom:4px;height:10px;border-radius:50%;background:radial-gradient(ellipse,#0006,transparent 70%)}
.tgov .h{animation:tgin .45s ease-out both}
@keyframes tgin{0%{transform:translateY(-14px);opacity:0}100%{transform:none;opacity:1}}
.tg-stake span{animation:tgin .45s .1s ease-out both}
@media (prefers-reduced-motion:reduce){.tgov *{animation:none!important;transition:none!important}}
`;
  document.head.appendChild(st);
})();

/* ---- small drawing helpers ---- */
const PIPS = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]};
const dieHTML = (n, cls) => `<div class="tg-die ${cls || ''}">${Array.from({length: 9}, (_, i) => `<i class="${PIPS[n].includes(i) ? 'p' : ''}"></i>`).join('')}</div>`;
const SUITS = ['♠', '♥', '♦', '♣'];
const RANK = v => ({1: 'A', 11: 'J', 12: 'Q', 13: 'K'}[v] || String(v));
const cardHTML = (v, s, cls) => v ? `<div class="tg-card ${s === 1 || s === 2 ? 'r' : ''} ${cls || ''}">${RANK(v)}<small>${SUITS[s]}</small></div>` : `<div class="tg-card back ${cls || ''}"></div>`;
const d6 = () => 1 + rnd(6), card13 = () => 1 + rnd(13);
const tgEl = id => $('tg-' + id);
function tgBtns(list) {
  const b = tgEl('btns'); b.innerHTML = list.map((x, i) => `<button class="mbtn ${x[2] || ''}" data-i="${i}">${x[0]}</button>`).join('');
  b.querySelectorAll('button').forEach(el => el.onclick = () => { if (el.disabled) return; b.querySelectorAll('button').forEach(z => z.disabled = true); sfx('click'); list[+el.dataset.i][1](); });
}
const tgMsg = (s, cls) => { const m = tgEl('msg'); m.className = 'tg-msg ' + (cls || ''); m.innerHTML = s; };
/* shake dice for a moment, then show the real faces */
const setFace = (e, n) => { e.innerHTML = Array.from({length: 9}, (_, i) => `<i class="${PIPS[n].includes(i) ? 'p' : ''}"></i>`).join(''); };
function rollDice(ids, finals, ms, then) {
  sfx('rattle');
  const els = ids.map(id => $(id)).filter(Boolean);
  els.forEach(e => { e.classList.remove('dim', 'land'); e.classList.add('roll'); e.style.animationDelay = `-${rnd(400)}ms`; });
  const tm = setInterval(() => els.forEach(e => { if (e.classList.contains('roll')) setFace(e, d6()); }), 80);
  /* the dice settle one after another */
  els.forEach((e, k) => setTimeout(() => { e.classList.remove('roll'); e.style.animationDelay = ''; setFace(e, finals[k]); void e.offsetWidth; e.classList.add('land'); sfx('clink'); }, D(ms + k * 170)));
  setTimeout(() => { clearInterval(tm); then(); }, D(ms + (els.length - 1) * 170 + 260));
}
const diceRow = (pre, n, red) => Array.from({length: n}, (_, i) => dieHTML(1 + (i % 6), red ? 'red dim' : 'dim').replace('<div ', `<div id="${pre}${i}" `)).join('');
/* a hint that is right 75% of the time — for the intel school */
const hint75 = (truth, other) => (Math.random() < 0.75 ? truth : other);

/* ---- the games: each draws into #tg-area and calls done(win) ---- */
const TGAMES = {
  /* common: big or small with three dice; a triple goes to the house */
  bigsmall(done, sicbo) {
    const area = tgEl('area');
    let d = [d6(), d6(), d6()];
    const peek = tgIntel() ? 0 : -1;
    area.innerHTML = `<div class="tg-row">${diceRow('tgd', 3)}</div>`;
    if (peek === 0) { $('tgd0').outerHTML = dieHTML(d[0]).replace('<div ', '<div id="tgd0" '); tgMsg(t('tg_peek_die', {n: d[0]})); } else tgMsg(t('tg_pick'));
    const go = big => {
      const sum = a => a[0] + a[1] + a[2], won = a => !(a[0] === a[1] && a[1] === a[2]) && (big ? sum(a) >= 11 : sum(a) <= 10);
      if (won(d) && cheat()) { const k = d[0]; d = [peek === 0 ? k : d6(), d6(), d6()]; }
      rollDice(peek === 0 ? ['tgd1', 'tgd2'] : ['tgd0', 'tgd1', 'tgd2'], peek === 0 ? [d[1], d[2]] : d, 900, () => {
        const s = sum(d), tri = d[0] === d[1] && d[1] === d[2];
        tgMsg(tri ? t('tg_triple', {n: s}) : t('tg_sum', {n: s, r: t(s >= 11 ? 'tg_big' : 'tg_small')}));
        later(() => done(won(d)), 900);
      });
    };
    tgBtns([[t('tg_big') + ' 11–17', () => go(true), 'go'], [t('tg_small') + ' 4–10', () => go(false), 'red']]);
  },
  sicbo(done) { TGAMES.bigsmall(done, true); },
  coin(done) {
    const area = tgEl('area'); let face = Math.random() < 0.5 ? 1 : 0;
    area.innerHTML = `<div class="tg-coin" id="tgcoin">?</div>`;
    tgMsg(tgIntel() ? t('tg_tell', {r: t(hint75(face, 1 - face) ? 'tg_heads' : 'tg_tails')}) : t('tg_pick'));
    const go = pickHeads => {
      if ((pickHeads ? face === 1 : face === 0) && cheat()) face = 1 - face;
      const c = $('tgcoin'); c.classList.add('toss'); c.textContent = ''; sfx('coin');
      later(() => { c.classList.remove('toss'); c.textContent = face ? t('tg_heads_s') : t('tg_tails_s'); void c.offsetWidth; c.classList.add('land'); sfx('clink'); tgMsg(t('tg_landed', {r: t(face ? 'tg_heads' : 'tg_tails')})); later(() => done(pickHeads ? face === 1 : face === 0), 900); }, 1100);
    };
    tgBtns([[t('tg_heads'), () => go(true), 'go'], [t('tg_tails'), () => go(false), 'red']]);
  },
  oddeven(done) {
    const area = tgEl('area'); let d = [d6(), d6()];
    area.innerHTML = `<div class="tg-row">${diceRow('tgd', 2)}</div>`;
    const odd = (d[0] + d[1]) % 2 === 1;
    tgMsg(tgIntel() ? t('tg_tell', {r: t(hint75(odd, !odd) ? 'tg_odd' : 'tg_even')}) : t('tg_pick'));
    const go = pickOdd => {
      const won = a => ((a[0] + a[1]) % 2 === 1) === pickOdd;
      if (won(d) && cheat()) d = [d6(), d6()];
      rollDice(['tgd0', 'tgd1'], d, 900, () => { const s = d[0] + d[1]; tgMsg(t('tg_sum', {n: s, r: t(s % 2 ? 'tg_odd' : 'tg_even')})); later(() => done(won(d)), 900); });
    };
    tgBtns([[t('tg_odd'), () => go(true), 'go'], [t('tg_even'), () => go(false), 'red']]);
  },
  /* Butcher: two dice each, higher total wins; you may re-roll yours once before he rolls */
  duel(done) {
    const area = tgEl('area');
    area.innerHTML = `<div class="tg-lbl">${esc(t('b_' + tgB()))}</div><div class="tg-row">${diceRow('tgb', 2, true)}</div><div class="tg-lbl">${t('tg_you')}</div><div class="tg-row">${diceRow('tgp', 2)}</div>`;
    let me = [d6(), d6()], rerolled = false;
    const his = () => {
      let h = [d6(), d6()];
      const hs = () => h[0] + h[1], ms = me[0] + me[1];
      if (ms > hs() && cheat()) h = [d6(), d6()];
      rollDice(['tgb0', 'tgb1'], h, 900, () => {
        if (hs() === ms) { tgMsg(t('tg_tie')); later(() => { me = [d6(), d6()]; rollDice(['tgp0', 'tgp1'], me, 700, his); }, 700); return; }
        tgMsg(t('tg_vs', {a: ms, b: hs()})); later(() => done(ms > hs()), 900);
      });
    };
    const mine = () => rollDice(['tgp0', 'tgp1'], me, 800, () => {
      tgMsg(t('tg_you_rolled', {n: me[0] + me[1]}));
      if (rerolled) return his();
      tgBtns([[t('tg_keep'), his, 'go'], [t('tg_reroll'), () => { rerolled = true; me = [d6(), d6()]; mine(); }]]);
    });
    tgMsg(t('tg_duel_go')); tgBtns([[t('tg_roll'), mine, 'go']]);
  },
  /* Plague Doctor: three cups, one vial — follow it */
  cups(done) {
    const area = tgEl('area'), X = [8, 113, 218];
    area.innerHTML = `<div class="tg-cups">${[0, 1, 2].map(i => `<div class="tg-cup up" id="tgc${i}" style="left:${X[i]}px"><span class="v">${i === 1 ? '🧪' : ''}</span><div class="c"></div></div>`).join('')}</div>`;
    let pos = [0, 1, 2]; /* pos[cup] = slot */
    const n = 4 + tgS(), gap = Math.max(200, 430 - 35 * tgS()) * (tgIntel() ? 1.5 : 1);
    tgMsg(t('tg_cups_watch')); tgBtns([]);
    later(() => {
      [0, 1, 2].forEach(i => $('tgc' + i).classList.remove('up'));
      [0, 1, 2].forEach(i => $('tgc' + i).style.transition = `left ${gap * 0.85 / 1000}s ease-in-out`);
      let k = 0;
      const step = () => {
        if (k++ >= n) return pickNow();
        const a = rnd(3); let b = rnd(2); if (b >= a) b++;
        const ca = pos.indexOf(a), cb = pos.indexOf(b); pos[ca] = b; pos[cb] = a;
        const ea = $('tgc' + ca), eb = $('tgc' + cb), dur = gap * 0.85;
        ea.style.left = X[b] + 'px'; eb.style.left = X[a] + 'px'; sfx('tick');
        if (!RM && ea.animate) { ea.animate([{transform: 'none'}, {transform: 'translateY(-16px) scale(1.05)'}, {transform: 'none'}], {duration: D(dur)}); eb.animate([{transform: 'none'}, {transform: 'translateY(8px) scale(.95)'}, {transform: 'none'}], {duration: D(dur)}); }
        later(step, gap);
      };
      later(step, 500);
    }, 1100);
    const pickNow = () => {
      tgMsg(t('tg_cups_pick'));
      /* buttons too, for keyboard and gamepad: the cup now standing in slot k */
      tgBtns([0, 1, 2].map(k => [t('tg_slot' + k), () => $('tgc' + pos.indexOf(k)).onclick()]));
      [0, 1, 2].forEach(i => $('tgc' + i).onclick = () => {
        tgEl('btns').querySelectorAll('button').forEach(z => z.disabled = true);
        [0, 1, 2].forEach(j => { $('tgc' + j).onclick = null; $('tgc' + j).classList.add('up'); });
        sfx('clink'); const win = i === 1;
        tgMsg(win ? t('tg_cups_yes') : t('tg_cups_no'));
        later(() => done(win), 1000);
      });
    };
  },
  /* Tactician: rock-paper-scissors, first to two; it reads what you throw most */
  rps(done) {
    const area = tgEl('area'), H = tgMem().tgRps || (tgMem().tgRps = [0, 0, 0]), E = ['✊', '✋', '✌️'];
    let me = 0, it = 0;
    const draw = (a, b) => { area.innerHTML = `<div class="tg-row"><div class="tg-big">${a}</div><div class="tg-big">${t('tg_score', {a: me, b: it})}</div><div class="tg-big">${b}</div></div>`; };
    const plan = () => {
      const fav = H.indexOf(Math.max(...H));
      return Math.random() < 0.3 + 0.06 * tgS() && H.some(x => x) ? (fav + 1) % 3 : rnd(3);
    };
    const round = () => {
      if (me >= 2 || it >= 2) return later(() => done(me >= 2), 700);
      const p = plan(); draw('❔', '❔');
      tgMsg(tgIntel() ? t('tg_tell', {r: E[hint75(p, (p + 1 + rnd(2)) % 3)]}) : t('tg_rps_go'));
      tgBtns(E.map((e, k) => [e, () => {
        H[k]++; let q = p; const r = (k - q + 3) % 3;
        if (r === 1 && cheat()) q = (k + 1) % 3;
        const res = (k - q + 3) % 3; if (res === 1) me++; else if (res === 2) it++;
        draw('✊', '✊'); area.querySelectorAll('.tg-big').forEach((z, j) => { if (j !== 1) z.classList.add('pump'); }); sfx('tick');
        later(() => {
          draw(e, E[q]); area.querySelectorAll('.tg-big').forEach((z, j) => { if (j !== 1) z.classList.add('pop'); });
          sfx(res === 1 ? 'chip' : res === 2 ? 'thud' : 'click');
          tgMsg(res === 0 ? t('tg_tie') : res === 1 ? t('tg_rps_win') : t('tg_rps_lose'));
          later(round, 900);
        }, 620);
      }]));
    };
    round();
  },
  /* Gravedigger: four straws, one short; it draws first, then you, in turn */
  straws(done) {
    const area = tgEl('area'), short = rnd(4), taken = [];
    const draw = () => { const nw = taken[taken.length - 1]; area.innerHTML = `<div class="tg-straws">${[0, 1, 2, 3].map(i => `<div class="tg-straw ${taken.includes(i) ? (i === short ? 'short' : 'long') + ' taken' : 'hid'} ${glint === i && !taken.includes(i) ? 'glint' : ''} ${i === nw ? 'pull' : ''}" id="tgs${i}"></div>`).join('')}</div>`; };
    const longs = [0, 1, 2, 3].filter(i => i !== short), glint = tgIntel() ? pick(longs) : -1;
    const demon = () => {
      let left = [0, 1, 2, 3].filter(i => !taken.includes(i)), k = pick(left);
      if (k === short && left.length > 1 && cheat()) k = pick(left.filter(i => i !== short));
      taken.push(k); draw(); sfx('thud');
      if (k === short) { tgMsg(t('tg_straw_it')); return later(() => done(true), 1000); }
      tgMsg(t('tg_straw_your')); you();
    };
    const you = () => { const left = [0, 1, 2, 3].filter(i => !taken.includes(i)); tgBtns(left.map(i => [t('tg_straw_n', {n: i + 1}), () => $('tgs' + i).onclick()])); left.forEach(i => { const e = $('tgs' + i); if (e) e.onclick = () => {
      tgEl('btns').querySelectorAll('button').forEach(z => z.disabled = true); [0, 1, 2, 3].forEach(j => { const z = $('tgs' + j); if (z) z.onclick = null; });
      taken.push(i); draw(); sfx('thud');
      if (i === short) { tgMsg(t('tg_straw_you')); return later(() => done(false), 1000); }
      tgMsg(t('tg_straw_safe')); tgBtns([]); later(demon, 800);
    }; }); };
    draw(); tgBtns([]); tgMsg(glint >= 0 ? t('tg_straw_glint') : t('tg_straw_first')); later(demon, 1100);
  },
  /* Collector: high or low on the next card; two right in a row wins, one wrong loses */
  hilo(done) {
    const area = tgEl('area'); let cur = card13(), right = 0;
    let first = true;
    const show = (v, nx) => { area.innerHTML = `<div class="tg-row">${cardHTML(v, rnd(4), first ? 'deal' : '')}${nx ? cardHTML(nx, rnd(4), 'flip') : cardHTML(0, 0, first ? 'deal' : '')}</div><div class="tg-lbl">${t('tg_hilo_n', {n: right})}</div>`; };
    const ask = () => { show(cur); first = false; tgMsg(t('tg_hilo_go')); tgBtns([[t('tg_high'), () => go(true), 'go'], [t('tg_low'), () => go(false), 'red']]); };
    const go = high => {
      let nx = card13(); const ok = v => (high ? v > cur : v < cur);
      if (ok(nx) && cheat()) nx = card13();
      sfx('shuffle'); show(cur, nx);
      if (ok(nx)) { right++; cur = nx; tgMsg(t('tg_hilo_ok')); if (right >= 2) return later(() => done(true), 900); return later(ask, 900); }
      tgMsg(nx === cur ? t('tg_hilo_eq') : t('tg_hilo_bad')); later(() => done(false), 1000);
    };
    ask();
  },
  /* Dealer: a short game of 21 — hit or stand, the house draws to 17 */
  bj(done) {
    const area = tgEl('area'), val = v => Math.min(10, v);
    const tot = h => { let s = h.reduce((a, v) => a + val(v), 0); if (h.includes(1) && s + 10 <= 21) s += 10; return s; };
    let me = [card13(), card13()], him = [card13(), card13()], open = tgIntel(), redeal = 0;
    let seenMe = 0, seenHim = 0, wasOpen = open;
    const show = () => {
      const fresh = (i, n) => (i >= n ? 'deal' : '');
      area.innerHTML = `<div class="tg-lbl">${esc(t('b_' + tgB()))} · ${open ? tot(him) : '?'}</div><div class="tg-row">${him.map((v, i) => i === 1 && !open ? cardHTML(0, 0, fresh(i, seenHim)) : cardHTML(v, (v + i) % 4, i === 1 && open && !wasOpen ? 'flip' : fresh(i, seenHim))).join('')}</div><div class="tg-lbl">${t('tg_you')} · ${tot(me)}</div><div class="tg-row">${me.map((v, i) => cardHTML(v, (v + i + 1) % 4, fresh(i, seenMe))).join('')}</div>`;
      seenMe = me.length; seenHim = him.length; wasOpen = open;
    };
    const end = () => {
      open = true;
      const house = () => {
        if (tot(him) < 17) { let c = card13(); if (tot(him.concat(c)) > 21 && cheat()) c = card13(); him.push(c); sfx('shuffle'); show(); return later(house, 600); }
        const a = tot(me), b = tot(him);
        if (b > 21) { tgMsg(t('tg_bj_bust_it')); return later(() => done(true), 900); }
        if (a === b) { if (redeal++ < 1) { tgMsg(t('tg_tie')); return later(() => { me = [card13(), card13()]; him = [card13(), card13()]; open = tgIntel(); seenMe = seenHim = 0; wasOpen = open; show(); turn(); }, 900); } tgMsg(t('tg_bj_push')); return later(() => done(false), 900); }
        tgMsg(t('tg_vs', {a, b})); later(() => done(a > b), 900);
      };
      show(); later(house, 500);
    };
    const turn = () => {
      if (tot(me) > 21) { tgMsg(t('tg_bj_bust')); tgBtns([]); return later(() => done(false), 900); }
      if (tot(me) === 21) { tgBtns([]); return end(); }
      tgMsg(t('tg_bj_go')); tgBtns([[t('tg_hit'), () => { me.push(card13()); sfx('shuffle'); show(); turn(); }, 'go'], [t('tg_stand'), end, 'red']]);
    };
    show(); turn();
  },
  /* Mirror: which hand holds the coin — it tends to copy the hand you chose last time */
  hands(done) {
    const area = tgEl('area'), last = tgMem().tgHand;
    const coin = last !== undefined && Math.random() < 0.6 ? last : rnd(2);
    area.innerHTML = `<div class="tg-row"><div class="tg-hand" id="tgh0">✊</div><div class="tg-hand" id="tgh1">✊</div></div>`;
    tgMsg(tgIntel() ? t('tg_tell', {r: t(hint75(coin, 1 - coin) ? 'tg_right' : 'tg_left')}) : t('tg_hands_go'));
    const go = k => {
      tgMem().tgHand = k; let c = coin; if (k === c && cheat()) c = 1 - c;
      [0, 1].forEach(i => { $('tgh' + i).onclick = null; $('tgh' + i).classList.add('shake'); }); sfx('tick');
      later(() => {
        [0, 1].forEach(i => { const h = $('tgh' + i); h.classList.remove('shake'); h.textContent = i === c ? '🪙' : '🖐️'; void h.offsetWidth; h.classList.add('open'); }); sfx('coin');
        tgMsg(k === c ? t('tg_hands_yes') : t('tg_hands_no')); later(() => done(k === c), 1000);
      }, 560);
    };
    tgBtns([[t('tg_left'), () => go(0)], [t('tg_right'), () => go(1)]]);
    [0, 1].forEach(i => $('tgh' + i).onclick = () => { tgEl('btns').querySelectorAll('button').forEach(z => z.disabled = true); go(i); });
  },
  /* Pale One: pick one of three face-down cards; it draws one; the lower card loses */
  lowcard(done) {
    const area = tgEl('area'), mine = [card13(), card13(), card13()], peek = tgIntel() ? rnd(3) : -1;
    area.innerHTML = `<div class="tg-row">${mine.map((v, i) => i === peek ? cardHTML(v, i, 'pick deal').replace('<div ', `<div id="tgk${i}" `) : cardHTML(0, 0, 'pick deal').replace('<div ', `<div id="tgk${i}" `).replace('class="', `style="animation-delay:${i * 90}ms" class="`)).join('')}</div>`;
    tgMsg(peek >= 0 ? t('tg_low_peek') : t('tg_low_go'));
    tgBtns([0, 1, 2].map(i => [t('tg_card_n', {n: i + 1}), () => $('tgk' + i).onclick()]));
    [0, 1, 2].forEach(i => $('tgk' + i).onclick = () => {
      [0, 1, 2].forEach(j => $('tgk' + j).onclick = null); tgEl('btns').querySelectorAll('button').forEach(z => z.disabled = true);
      let a = mine[i], b = card13();
      const cmp = () => { while (a === b) b = card13(); };
      cmp(); if (a > b && cheat()) { b = card13(); cmp(); }
      sfx('shuffle');
      area.innerHTML = `<div class="tg-lbl">${t('tg_you')}</div><div class="tg-row">${cardHTML(a, 1, 'flip')}</div><div class="tg-lbl">${esc(t('b_' + tgB()))}</div><div class="tg-row">${cardHTML(b, 0, 'flip')}</div>`;
      tgMsg(t('tg_vs', {a: RANK(a), b: RANK(b)})); later(() => done(a > b), 1000);
    });
  }
};

/* ---- stakes ---- */
function tgPenalty() { const p = TG_PEN[S.boss.id]; return p || pick(TG_PEN_ANY); }
function tgStakeText(win) {
  const g = S.tg, n = tgN();
  if (g.tier === 1) return win ? t('tg_w1') : t('tg_l1');
  if (win) return t('tg_w2', {n});
  return t('tg_lp_' + g.pen, {n, c: 3 * n, k: g.pen === 'items' ? n : n + 1});
}
function takeItems(k) {
  let got = 0;
  for (let j = 0; j < k; j++) { const own = ITEMS.filter(x => S.items[1][x] > 0); if (!own.length) break; S.items[1][pick(own)]--; got++; }
  return got;
}
/* a relic the Collector can take: never legendary, never one whose loss undoes a pickup bonus, and preferably one outside your active sets */
function tgRelicToTake() {
  const ids = Object.keys(S.rel).filter(id => REL[id] && REL[id].r !== 3 && !['maxhp', 'bloodbond', 'bag'].includes(id));
  if (!ids.length) return null;
  const safe = ids.filter(id => relTags(id).every(tg => { const c = tagCount(tg); return c !== 2 && c !== 4; }));
  return pick(safe.length ? safe : ids);
}
function tgApply(win) {
  const g = S.tg, n = tgN(), mul = g.doubled ? 2 : 1, out = [];
  if (g.tier === 1) {
    if (win) { give(1, rollItem(1)); out.push(t('tg_r_item')); }
    else if (takeItems(1)) out.push(t('tg_r_lostitem', {n: 1}));
    else { give(2, rollItem(2)); out.push(t('tg_r_dgift')); }
    return out.join(' · ');
  }
  if (win) {
    const d = Math.min(n * mul, Math.max(0, S.hp[2] - 1)); if (d) { S.hp[2] -= d; S.dmgDuel = (S.dmgDuel || 0) + d; }
    out.push(t('tg_r_dhp', {n: d})); /* v87: the item is the prize of the first two stages only */
    return out.join(' · ');
  }
  const loseHp = k => { S.hp[1] = Math.max(0, S.hp[1] - k); S.tookDmg = true; out.push(t('tg_r_hp', {n: k})); };
  switch (g.pen) {
    case 'hp': loseHp(n); break;
    case 'chips': { const c = 3 * n, paid = Math.min(S.chips, c); S.chips -= paid; out.push(t('tg_r_chips', {n: paid})); if (paid < c) loseHp(1); break; }
    case 'poison': S.poison[1] = Math.max(S.poison[1] || 0, n + 1); out.push(t('tg_r_poison', {n: n + 1})); break;
    case 'items': { const k = takeItems(n); if (k) out.push(t('tg_r_lostitem', {n: k})); if (k < n) loseHp(1); break; }
    case 'maxhp': { const k = Math.min(n, Math.max(0, S.maxHp[1] - 3)); S.maxHp[1] -= k; S.hp[1] = Math.min(S.hp[1], S.maxHp[1]); out.push(t('tg_r_maxhp', {n: k})); if (!k) loseHp(1); break; }
    case 'relic': { const id = tgRelicToTake(); if (id) { if (S.rel[id] > 1) S.rel[id]--; else delete S.rel[id]; out.push(t('tg_r_relic', {r: t('rl_' + id)})); } else loseHp(2); break; }
    case 'twin': { const k = takeItems(1); if (k) out.push(t('tg_r_lostitem', {n: k})); loseHp(k ? 1 : 2); break; }
    case 'lure': { if (S.cr) S.cr.d = Math.max(1, S.cr.d - 2); out.push(t('tg_r_lure')); loseHp(1); break; }
    case 'sin': { const c = freshCurse(); if (c) { addCurse(c); out.push(t('tg_r_curse', {c: t('cu_' + c)})); } loseHp(1); break; }
    case 'pale': { const c = freshCurse(); if (c) { addCurse(c); out.push(t('tg_r_curse', {c: t('cu_' + c)})); } loseHp(2); break; }
  }
  return out.join(' · ');
}

/* the demon says it aloud (recorded pack, or synth) without the speech bubble — the line is printed in the overlay instead */
function tgSay(line) {
  if (!line || voiceMode === 'off' || BOT) return;
  const id = tgB();
  if (voiceMode === 'tts') return voiceSpeak(id, line);
  [...line].forEach((ch, i) => { if (i % 2 === 0) setTimeout(() => voiceBlip(id, ch, i), D(i * 52)); });
}
/* ---- the flow: invite → game → result ---- */
function tableGame(cb) {
  const id = S.boss.id, game = window.__TG || (Math.random() < 0.5 ? TG_SIG[id] : pick(TG_COMMON));
  S.tg = {game, tier: tgTier(), pen: tgPenalty(), rerolled: false, doubled: false}; see('tg', game);
  const finish = () => { hide('ov-tg'); S.tg = null; render(); if (S.hp[1] <= 0) { rescue(); if (S.hp[1] <= 0) return endDuel(); } cb(); };
  if (BOT) {
    const p = TG_BOTP[game] * (1 - tgEdge());
    let win = Math.random() < p;
    if (!win && tgLuck()) win = Math.random() < p;
    const r = tgApply(win); addLog(win ? 'log_tg_win' : 'log_tg_lose', {g: '$tg_' + game, r});
    (S.tgLog || (S.tgLog = [])).push([S.stage, game, win ? 1 : 0]);
    return finish();
  }
  const g = S.tg, forced = g.tier > 1, line = bossLine('tbl');
  tgSay(line);
  const frame = () => show('ov-tg', `<h2 class="h">${TG_ICON[game]} ${t('tg_' + game)}</h2>
    ${line ? `<p class="tg-who"><b>${esc(t('b_' + id))}</b>：「${esc(line)}」</p>` : ''}
    <p class="tg-rule">${t('tgd_' + game)}${tgLuck() ? '<br>' + t('tg_luck_note') : ''}${tgIntel() ? '<br>' + t('tg_intel_note') : ''}</p>
    <div class="tg-stake"><span class="w">${t('tg_win_lbl')}${tgStakeText(true)}</span><span class="l">${t('tg_lose_lbl')}${tgStakeText(false)}</span></div>
    <div class="tg-area" id="tg-area"></div><p class="tg-msg" id="tg-msg"></p><div class="tg-btns" id="tg-btns"></div>`);
  const play = () => { frame(); TGAMES[game](result); };
  const result = win => {
    if (win && game === 'sicbo' && !g.doubled && forced) {
      tgMsg(t('tg_double_q'), 'good');
      return tgBtns([[t('tg_double'), () => { g.doubled = true; play(); }, 'go'], [t('tg_cash'), () => settle(true)]]);
    }
    if (!win && tgLuck() && !g.rerolled) {
      tgMsg(t('tg_lost_luck'), 'bad');
      return tgBtns([[t('tg_again'), () => { g.rerolled = true; play(); }, 'go'], [t('tg_accept'), () => settle(false), 'red']]);
    }
    settle(win);
  };
  const settle = win => {
    const r = tgApply(win); sfx(win ? 'win' : 'hurt'); if (!win) buzz([40, 30, 90]);
    addLog(win ? 'log_tg_win' : 'log_tg_lose', {g: '$tg_' + game, r});
    (S.tgLog || (S.tgLog = [])).push([S.stage, game, win ? 1 : 0]);
    const re = bossLine(win ? 'tbllose' : 'tblwin'); tgSay(re);
    tgEl('area').innerHTML = `<div class="tg-res ${win ? 'good' : 'bad'}">${t(win ? 'tg_you_win' : 'tg_you_lose')}</div>${re ? `<p class="tg-who" style="width:100%"><b>${esc(t('b_' + id))}</b>：「${esc(re)}」</p>` : ''}`;
    tgMsg(r, win ? 'good' : 'bad'); render();
    const ar = tgEl('area'); ar.classList.add(win ? 'win' : 'lose');
    if (win && !RM && !LOWPOWER) for (let k = 0; k < 16; k++) {
      const sp = document.createElement('span'); sp.className = 'tg-spark'; sp.textContent = k % 3 ? '✦' : '💠'; ar.appendChild(sp);
      const a = Math.PI * 2 * k / 16 + Math.random() * 0.3, r0 = 60 + rnd(70);
      if (sp.animate) sp.animate([{transform: 'translate(-50%,-50%) scale(.4)', opacity: 1}, {transform: `translate(calc(-50% + ${Math.cos(a) * r0}px),calc(-50% + ${Math.sin(a) * r0}px)) scale(1)`, opacity: 0}], {duration: 900 + rnd(300), easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards'});
    }
    tgBtns([[t('tg_continue'), finish, 'go']]);
  };
  /* the invitation */
  frame();
  tgEl('area').innerHTML = `<div class="tg-big bob">${TG_ICON[game]}</div>`;
  tgMsg(forced ? t('tg_forced') : t('tg_offer'));
  tgBtns(forced ? [[t('tg_sit'), play, 'go']] : [[t('tg_sit'), play, 'go'], [t('tg_refuse'), () => { addLog('log_tg_refuse'); finish(); later(() => taunt('tblno', undefined, true), 300); }, 'red']]);
}

const _startLoad51 = startLoad;
startLoad = function () {
  if (S && pve() && !S.over && S.loadNo === 1 && !S.tgDone && S.boss) {
    S.tgDone = true; S.busy = true; sel = null; render(); save();
    return tableGame(() => { if (S && !S.over) _startLoad51(); });
  }
  return _startLoad51.apply(this, arguments);
};
const _startDuel51 = startDuel;
startDuel = function () { if (S) S.tgDone = false; return _startDuel51.apply(this, arguments); };

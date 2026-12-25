/* ---------- v56: mini-games can show a row of big action buttons under the canvas (G.btns, used by the knives game) ---------- */
(() => {
  const s = document.createElement('style');
  s.textContent = `.qbtns{display:flex;gap:10px;margin-top:8px;width:100%;align-self:stretch;box-sizing:border-box}
.qbtn2{flex:1;min-height:58px;border-radius:14px;border:2px solid rgba(255,211,107,.45);background:linear-gradient(180deg,#2c2118,#16100b);color:#ffe7a8;
  font-size:20px;font-weight:900;letter-spacing:.1em;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.qbtn2.on{background:linear-gradient(180deg,#5a3f1c,#2c1f10);border-color:#ffd36b;transform:scale(.97);box-shadow:0 0 14px rgba(255,211,107,.35) inset}
@media (max-height:520px){.qbtn2{min-height:44px;font-size:17px}}
/* landscape phones: the box was taller than the screen (402 px on a 390 px screen even before the buttons), so it goes
   two columns — title, rules and keys on the left, the game (and its buttons) on the right, the timer along the bottom */
@media (orientation:landscape) and (max-height:700px){
  .qte .qbox{width:min(96vw,860px);display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"hd w" "ins w" "kb w" "tm tm";
    grid-template-rows:auto auto 1fr auto;column-gap:14px;row-gap:6px;align-items:start;justify-items:stretch;padding:10px}
  .qte .qhd{grid-area:hd}.qte .qins{grid-area:ins}.qte .qkb{grid-area:kb}.qte .qw{grid-area:w;align-self:center}.qte .qtime{grid-area:tm}
  .qte .qhd small{display:-webkit-box}
  .qte .qbox.qbox .qhd small:not(.open){-webkit-line-clamp:4;font-size:12px}
  .qte .qins{font-size:12.5px}
  .qte .qcv{width:auto;max-width:none;height:min(360px,calc(100vh - 78px),calc((100vw - 300px) / 1.5))}
  .qte .qw:has(.qbtns) .qcv,.qte .qw:has(.qbtn) .qcv{height:min(320px,calc(100vh - 128px),calc((100vw - 300px) / 1.5))}
}`;
  document.head.appendChild(s);
})();

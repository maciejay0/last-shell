/* ---------- v55: QTE mini-games no longer start on their own. The instructions show, the game holds on its ready
   screen, and the timer starts only when the player taps 「▶ 开始」 / the game, or presses Space / Enter (gamepad A).
   Bots skip it; automated tests (navigator.webdriver) skip it unless window.__QWAIT is set. ---------- */
function QTE_WAIT() { return !BOT && (!navigator.webdriver || !!window.__QWAIT); }
(() => {
  const s = document.createElement('style');
  s.textContent = `.qw{position:relative}
.qstart{position:absolute;left:50%;transform:translate(-50%,-50%);z-index:3;display:flex;flex-direction:column;align-items:center;gap:2px;
  padding:12px 30px;border-radius:99px;border:2px solid #ffd36b;background:linear-gradient(180deg,#3a2a14,#1c140b);color:#ffe7a8;
  font-size:19px;font-weight:900;letter-spacing:.12em;box-shadow:0 0 0 0 rgba(255,211,107,.5),0 6px 18px rgba(0,0,0,.6);cursor:pointer;
  animation:qstartp 1.4s ease-in-out infinite;touch-action:manipulation}
.qstart small{display:none;font-size:10px;font-weight:600;letter-spacing:.08em;color:rgba(255,231,168,.6)}
html.fine .qstart small{display:block}
.qstart:active{transform:translate(-50%,-50%) scale(.95)}
@keyframes qstartp{50%{box-shadow:0 0 0 10px rgba(255,211,107,0),0 6px 18px rgba(0,0,0,.6)}}
.qbox:not(.qgo) .qins{color:#fff3d6}
.gpad .qstart{outline:2px solid #ffd36b;outline-offset:3px}
.qte .qbox:not(.qgo) .qhd small{-webkit-line-clamp:unset;color:#d8cdb8}
@media (max-height:520px){.qte .qbox:not(.qgo) .qhd small{-webkit-line-clamp:5}}
@media (prefers-reduced-motion:reduce){.qstart{animation:none}}
/* v55: on short screens (360×640, landscape phones) the column overlays squeezed their cards below their content height,
   so titles and school tags spilled over the card border; cards keep their height and the page scrolls instead */
.ov button.card{flex-shrink:0}`;
  document.head.appendChild(s);
})();

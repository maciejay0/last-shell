/* what the simulators switch off: every bit of drawing. The rules run untouched; animations that must finish finish at once. */
const nop=()=>{};
const _raf=window.requestAnimationFrame.bind(window),_q=[],_ch=new MessageChannel();_ch.port1.onmessage=()=>{const f=_q.shift();if(f)f(performance.now())};
window.requestAnimationFrame=f=>{if(f===scLoop||f.name==='pfLoop'||f.name==='gpTick')return 0;_q.push(f);_ch.port2.postMessage(0);return 1};
render3D=nop;drawScene=nop;updateScene=nop;setBoss=id=>{SC.bossId=id;SC.boss=null};renderSideLog=nop;retrigger=nop;floatAt=nop;toApp=()=>null;save=nop;
render=()=>{if(S&&twOn())twSync()};document.documentElement.style.display='none';
Element.prototype.getAnimations=()=>[];document.getAnimations=()=>[];
Element.prototype.animate=function(){const a={cancel(){},finish(){},pause(){},play(){},addEventListener(t,f){if(t==='finish')_q.push(()=>f()),_ch.port2.postMessage(0)},finished:Promise.resolve()};Object.defineProperty(a,'onfinish',{set(f){_q.push(()=>f&&f());_ch.port2.postMessage(0)}});return a};
Element.prototype.insertAdjacentHTML=nop;

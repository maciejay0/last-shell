"""every combination, by lot: single duels with everything drawn at random (demon, stage, difficulty, talent, fate, gun mod, curses, elite, memory, a relic kit of the size a run would have).
sim_relics.py URL SECS OUT.json [smart|plain]  (v86: relics are picked one by one under the real pool rules, 0–6 of them, half of the kits lean to one school) → rows for report_combos.py; also reports duels that never end and script errors, with the draw that caused them"""
import asyncio, sys, json, time, os
FIX=os.environ.get('FIX','{}')  # e.g. {"b":["crawler"],"d":["normal"],"ev":["bomb","normal"],"rel":["press"],"relp":0.5}: draw only from these
from playwright.async_api import async_playwright
URL,SECS,OUT=sys.argv[1],int(sys.argv[2]),sys.argv[3]
HD=os.path.dirname(os.path.abspath(__file__)); TURBO=open(os.path.join(HD,'turbo.js')).read()+('' if 'plain' in sys.argv else ';'+open(os.path.join(HD,'smart.js')).read())
HOOK="""__game._ev(`(()=>{${window.__TURBO};${window.__TUNE||''};
const D=window.__D=[],E=window.__E=[],pk=a=>a[Math.floor(Math.random()*a.length)];
const FX=JSON.parse(window.__FIX||'{}');if(FX.ev)EVENTS.forEach(e=>e[1]=FX.ev.includes(e[0])?1:0);let c=null,t0=0;window.__cur=()=>c;
const SCH=Object.keys(TAGS);
const draw=()=>{const st=pk([2,3,4,5,5]);const c={b:pk(BOSS_POOL),st,d:pk(['easy','normal','normal','hard','hard']),t:pk(TALENTS).id,f:Math.random()<.2?null:pk(Object.keys(FATES)),g:pk(Object.keys(GUN_MODS)),cu:Math.random()<.85?[]:[pk(Object.keys(CURSES))],el:Math.random()<.15?pk(ELITE_PASSIVES):null,le:Math.random()<.2?pk(Object.keys(MEMORY)):null,n:Math.floor(Math.random()*7),sc:Math.random()<.5?pk(SCH):null,rel:[],dm:Math.floor(Math.random()*3)};for(const k of ['b','st','d','t','f','g','el','le','sc'])if(FX[k])c[k]=pk(FX[k]);if(FX.n)c.n=pk(FX.n);if(c.st===1)c.el=null;return c};
const kit=c=>{const L=Object.keys(REL).filter(k=>REL[k].loot);for(let i=0;i<c.n;i++){let P=eligible(Math.random()<.08?'legend':'normal').concat(Math.random()<.35?L:[]).filter(k=>!S.rel[k]&&!(S.fate==='blind'&&relTags(k).includes('intel')));if(c.sc&&Math.random()<.7){const Q=P.filter(k=>relTags(k).includes(c.sc));if(Q.length)P=Q}if(!P.length)break;const id=pk(P);applyRelic(id);c.rel.push(id)}
if(FX.rel&&Math.random()<(FX.relp||.5)){const id=pk(FX.rel);if(!S.rel[id]){applyRelic(id);c.rel.push(id)}}
c.sets=[];for(const g of SCH){if(tagCount(g)>=2)c.sets.push(g+'2');if(tagCount(g)>=4)c.sets.push(g+'4')}};
const go=()=>{c=draw();t0=performance.now();runCfg={kind:'camp',diff:c.d,sys:null};S=null;c.on=1;newRun('pve',c.t,c.f,c.g)};
const _s=startDuel;startDuel=function(){if(c&&c.on){c.on=0;S.stage=c.st;S.order[c.st-1]=c.b;S.rel={};if(c.t==='martyr'&&!c.cu.length)c.cu=[pk(Object.keys(CURSES))];for(const x of c.cu)addCurse(x);S.martyrInit=true;c.cu=c.cu.slice();kit(c);S.hp[1]=Math.max(3,S.maxHp[1]-c.dm);S.elite=c.el;S.learned=c.le;S.tgDone=false}const r=_s.apply(this,arguments);c.h0=S.hp[1];c.mh=S.maxHp[1];c.bh=S.maxHp[2];return r};
endDuel=function(){if(!c||c.end)return;c.end=1;c.w=S.hp[2]<=0?1:0;c.hp=S.hp[1];c.ld=S.loadNo;c.ev=S.event;D.push(c);S.over=true;gen++;abortCine();setTimeout(go,0)};
window.__stuck=()=>{if(c&&!c.end&&performance.now()-t0>25000){E.push({k:'stuck',c,s:[S.busy,S.turn,S.phase,S.mag.length,S.loadNo,S.hp[1],S.hp[2]],ov:[...document.querySelectorAll('.ov.show,#ovf,#qte')].map(e=>e.id)});c.end=1;S.over=true;gen++;abortCine();hideAll();go()}};
setInterval(window.__stuck,3000);go();return 1})()`)"""
async def run(b,i):
    out=[];errs=[];t0=time.time()
    while time.time()-t0<SECS:
        pg=await b.new_page(viewport={'width':360,'height':640}); cur=[None]
        async def oe(e,pg=pg):
            try: errs.append([str(e)[:200],(e.stack or '')[:500],await pg.evaluate("JSON.stringify(window.__cur&&window.__cur())")])
            except Exception: errs.append([str(e)[:200],'',''])
        pg.on("pageerror",lambda e:asyncio.ensure_future(oe(e)))
        await pg.add_init_script("window.__SPEED=0;window.__BOT=true;window.__KIND='camp';window.__K86="+os.environ.get('K86','null')+";window.__FIX="+json.dumps(FIX)); await pg.goto(URL); await pg.evaluate('t=>{window.__TURBO=t[0];window.__TUNE=t[1]}',[TURBO,__import__('os').environ.get('TUNE','')]); await pg.evaluate(HOOK)
        await pg.wait_for_timeout(min(60,max(5,SECS-(time.time()-t0)))*1000)
        r=await pg.evaluate("[window.__D,window.__E]"); print("forged",await pg.evaluate("window.__FN||0"),"of",len(r[0]),flush=True) if os.environ.get("FN") else None; out+=r[0]; errs+=[['stuck','',json.dumps(e)] for e in r[1]]; await pg.close()
        json.dump({'d':out,'e':errs},open(f'{OUT}.{i}','w'))
    return out,errs
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); m=await b.new_page(); await m.goto(URL); open(os.path.join(os.environ.get('TMPDIR','/tmp'),'meta.json'),'w').write(await m.evaluate("__game._ev(`JSON.stringify(Object.fromEntries(Object.keys(REL).map(k=>[k,[REL[k].r,relTags(k)]])))`)")); await m.close(); o=await asyncio.gather(*[run(b,i) for i in range(2)]); await b.close()
    D=sum([x[0] for x in o],[]);E=sum([x[1] for x in o],[]); json.dump({'d':D,'e':E},open(OUT,'w')); print(len(D),'duels',len(E),'problems'); [print(x) for x in E[:12]]
asyncio.run(main())

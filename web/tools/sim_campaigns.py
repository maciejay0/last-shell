"""whole campaigns by school: sim_campaigns.py URL SECS DIFF OUT.json — each run plays one school (its talent, its relics first; fire and survival have no talent of their own), spends chips (soul upgrades, merchant) and uses smart.js.  STY=a,b limits the schools; PLAIN=1 uses the game's own bot"""
import asyncio, sys, json
from playwright.async_api import async_playwright
URL,SECS,DIFF,OUT=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]; EXTRA=sys.argv[5] if len(sys.argv)>5 else ''
TURBO=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'turbo.js')).read()+('' if __import__('os').environ.get('PLAIN') else ';'+open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'smart.js')).read())
HOOK="""__game._ev(`(()=>{${window.__TURBO};${window.__TUNE||''};const STY=(window.__STY||'fire,intel,luck,tank,ctrl,blast,sac,none').split(','),pk=a=>a[Math.floor(Math.random()*a.length)],TAL={intel:'eye',ctrl:'pack',luck:'luck',blast:'demo',sac:'martyr'};let sty='none',st0=null;const ST=window.__ST;
newRun=(f=>function(m,t,fa,...a){sty=pk(STY);if(Math.random()<0.15)fa=null;if(sty==='intel')while(fa==='blind')fa=pk(Object.keys(FATES));st0=null;let tal=TAL[sty]||(sty==='none'?pk(TALENTS).id:pk(['eye','pack','luck']));if(ST){const L=Object.keys(REL).filter(k=>ST==='all'||ST.split(',').includes(k));st0=Math.random()<.06?'none':pk(L);const tg=st0==='none'?[]:relTags(st0);if(tg.includes('blast'))tal='demo';if(tg.includes('sac'))tal='martyr'}return f.call(this,m,tal,fa,...a)})(newRun);
startDuel=(f=>function(){const go=S&&st0&&st0!=='none'&&S.stage===1&&!S.st86;if(go)S.st86=1;if(go&&S.talent==='martyr'&&!S.martyrInit){S.martyrInit=true;if(S.sys)S.sys.curse=true;addCurse(freshCurse())}if(go)applyRelic(st0);return f.apply(this,arguments)})(startDuel);
showReward=(f=>function(){if(S&&S.rewards&&S.rewards.length>1){const W={3:3,4:2,2:2,1:1},v=id=>(sty!=='none'&&relTags(id).includes(sty)?10:0)+(sty==='none'?0:W[REL[id].r])+Math.random();S.rewards=S.rewards.slice().sort((x,y)=>v(y)-v(x))}
if(S&&S.after==='stage'){const own=S.soul||{};for(const [id,,c] of soulList().slice().sort((x,y)=>(y[0]==='insight')-(x[0]==='insight')||(y[0]==='tough')-(x[0]==='tough')))if(!own[id]&&!(id==='greed'&&S.stage>2)&&S.chips>=c){S.chips-=c;S.soul=Object.assign({},S.soul,{[id]:true});if(id==='tough'){S.maxHp[1]++;heal(1,1)}}}
return f.apply(this,arguments)})(showReward);
showEncounter=(f=>function(){window.__ENC=Object.assign({},{merchant:S.chips>=4?'buy':'leave',clinic:S.maxHp[1]-S.hp[1]>=4?'heal':'implant'});return f.apply(this,arguments)})(showEncounter);
const D=window.__D=[];let run=0,last='';
const _s=startDuel;startDuel=function(){const r=_s.apply(this,arguments);if(S.stage===1)run++;S.__h0=S.hp[1];S.__run=run;return r};
const _e=endDuel;endDuel=function(){if(S&&!S.over)D.push({s0:st0,b:S.boss.id,st:S.stage,w:S.hp[1]>0?1:0,dh:S.hp[1]-S.__h0,h0:S.__h0,mx:S.maxHp[1],ld:S.loadNo,t:S.talent,f:S.fate,r:run,rel:Object.keys(S.rel||{}),el:S.boss.elite||0,sy:sty,sets:Object.keys(TAGS).flatMap(g=>tagCount(g)>=4?[g+'2',g+'4']:tagCount(g)>=2?[g+'2']:[]),nr:Object.keys(S.rel||{}).length,ch:S.chips,cu:(S.curses||[]).length,k:typeof runCfg!=='undefined'&&runCfg?runCfg.date||0:0});return _e.apply(this,arguments)};})()`)"""
async def run(b,i):
    pg=await b.new_page(viewport={'width':360,'height':640}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script(f"window.__SPEED=0;window.__BOT=true;window.__LOOP=true;window.__KIND='camp';localStorage.setItem('br_diff',JSON.stringify('{DIFF}'));{EXTRA};window.__ST='{__import__("os").environ.get("ST","")}';window.__STY='{__import__("os").environ.get("STY","")}'")
    await pg.goto(URL); await pg.evaluate('t=>{window.__TURBO=t[0];window.__TUNE=t[1]}',[TURBO,__import__('os').environ.get('TUNE','')]); await pg.evaluate(HOOK)
    await pg.evaluate("window.__game.setCfg({kind:'camp'});window.__game.newRun('pve',['eye','pack','luck','demo','martyr'][Math.floor(Math.random()*5)],null,'none')")
    await pg.wait_for_timeout(SECS*1000)
    r=await pg.evaluate("[window.__D,window.__results||[]]"); 
    for d in r[0]: d['pg']=i
    return r,errs
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); o=await asyncio.gather(*[run(b,i) for i in range(int(__import__('os').environ.get('PAGES','2')))]); await b.close()
    D=sum([x[0][0] for x in o],[]); R=sum([x[0][1] for x in o],[]); json.dump({'d':D,'r':R},open(OUT,'w')); print(DIFF,len(R),'runs',len(D),'duels',sum([x[1] for x in o],[])[:2])
asyncio.run(main())

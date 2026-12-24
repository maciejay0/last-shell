"""whole-game balance: sim_runs_fast.py URL SECS DIFF OUT.json — random talents, random fates, every demon as the campaign deals them"""
import asyncio, sys, json
from playwright.async_api import async_playwright
URL,SECS,DIFF,OUT=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]; EXTRA=sys.argv[5] if len(sys.argv)>5 else ''
TURBO=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'turbo.js')).read()
HOOK="""__game._ev(`(()=>{${window.__TURBO};${window.__TUNE||''};newRun=(f=>function(m,t,fa,...a){if(Math.random()<0.15)fa=null;return f.call(this,m,t,fa,...a)})(newRun);const D=window.__D=[];let run=0,last='';
const _s=startDuel;startDuel=function(){const r=_s.apply(this,arguments);if(S.stage===1)run++;S.__h0=S.hp[1];S.__run=run;return r};
const _e=endDuel;endDuel=function(){if(S&&!S.over)D.push({b:S.boss.id,st:S.stage,w:S.hp[1]>0?1:0,dh:S.hp[1]-S.__h0,h0:S.__h0,mx:S.maxHp[1],ld:S.loadNo,t:S.talent,f:S.fate,r:run,rel:Object.keys(S.rel||{}),el:S.boss.elite||0,k:typeof runCfg!=='undefined'&&runCfg?runCfg.date||0:0});return _e.apply(this,arguments)};})()`)"""
async def run(b,i):
    pg=await b.new_page(viewport={'width':360,'height':640}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script(f"window.__SPEED=0;window.__BOT=true;window.__LOOP=true;window.__KIND='camp';localStorage.setItem('br_diff',JSON.stringify('{DIFF}'));{EXTRA}")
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

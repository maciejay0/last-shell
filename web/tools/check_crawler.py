"""v67 rules check: the Crawler's distance, sides, plans, bite and loot. python3 crawler67.py [URL]"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
bad=0
def ck(n,ok,x=''):
    global bad
    if not ok: bad+=1
    print(('ok  ' if ok else 'FAIL'),n,'' if ok else x)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.add_init_script("localStorage.br_pro='true';localStorage.br_lang='\"zh\"';window.__SPEED=0")
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ev=lambda s: pg.evaluate("s=>__game._ev(s)",s)
        async def start(extra=''):
            await ev("void (hideAll(),runCfg={kind:'camp'},newRun('pve','luck',null,'none'),S.sys={fate:true,gun:true,curse:true,qte:false,soul:true},__game.forceBoss('crawler'))")
            for _ in range(60):
                await pg.wait_for_timeout(80)
                if await ev("!!(S&&S.cr&&S.loadNo&&canAct()&&!document.querySelector('#ovf,#qte'))"): break
            await ev("void (S.tgDone=true,S.event='normal',S.duelEv='normal',S.mods=[],S.gold=[],S.rel={},S.maxHp[2]=S.hp[2]=20,S.armor[2]=0,S.jam={1:0,2:0}"+(','+extra if extra else '')+",render())")
        async def shoot(btn,mag,cr):
            await ev(f"void (Object.assign(S.cr,{cr}),S.mag={mag},S.know={{1:S.mag.map(()=>0),2:S.mag.map(()=>0)}},S.gold=S.mag.map(()=>0),S.mods=S.mag.map(()=>0),render())")
            await ev("void (crawlHold=true)") if False else None
            r=json.loads(await ev("(()=>{const d0=S.cr.d;window.__t=null;const f=crawlTurn;window.__ct=f;return JSON.stringify([d0,S.hp[1],S.hp[2]])})()"))
            await pg.click('#'+btn); await pg.wait_for_timeout(450)
            a=json.loads(await ev("JSON.stringify([S.cr&&S.cr.d,S.hp[1],S.hp[2],S.turn,canAct(),S.cr&&S.cr.lane,S.cr&&S.cr.skin,S.mag.length,S.log.slice(0,9).map(l=>l.k)])")); return r,a
        await start()
        x=json.loads(await ev("JSON.stringify([S.items[2],S.deal,S.cr,S.event])")); ck('it holds nothing, no pact',sum(x[0].values())==0 and not x[1],x)
        r,a=await shoot('b-enemy','[0,0,1]',"{d:4,lane:'floor',plan:'crawl',skin:null}"); ck('live at it: −HP, back 1, then crawls 1',a[2]==r[2]-1 and a[0]==4 and a[4],(r,a))
        r,a=await shoot('b-enemy','[1,1,0]',"{d:4,lane:'floor',plan:'crawl',skin:null}"); ck('blank at it: 2 closer, then crawls 1',a[2]==r[2] and a[0]==1,(r,a))
        r,a=await shoot('b-self','[1,1,0]',"{d:4,lane:'floor',plan:'crawl',skin:null}"); ck('blank away: nothing, act again',a[0]==4 and a[3]==1 and a[4] and a[1]==r[1],(r,a))
        r,a=await shoot('b-self','[1,1,1]',"{d:4,lane:'floor',plan:'crawl',skin:null}"); ck('live away: wasted, then crawls',a[1]==r[1] and a[2]==r[2] and a[0]==3 and 'log_cr_scare' in a[8],(r,a))
        r,a=await shoot('b-enemy','[0,0,1]',"{d:4,lane:'floor',plan:'dash',skin:null}"); ck('a hit stops the lunge',a[0]==5 and a[2]<r[2],(r,a))
        r,a=await shoot('b-self','[0,0,1]',"{d:4,lane:'floor',plan:'dash',skin:null}"); ck('a miss does not',a[0]==1,(r,a))
        r,a=await shoot('b-self','[0,0,1]',"{d:4,lane:'ceil',plan:'crawl',skin:null}"); ck('hit on the ceiling: it falls',a[2]<r[2] and a[5]=='floor' and 'log_cr_fall' in a[8],(r,a))
        r,a=await shoot('b-self','[0,0,1]',"{d:4,lane:'floor',plan:'climb',skin:null}"); ck('switch changes side',a[5]=='ceil',(r,a))
        await start(); r,a=await shoot('b-self','[0,0,1]',"{d:1,lane:'floor',plan:'dash',skin:null}"); await pg.wait_for_timeout(300); a=json.loads(await ev("JSON.stringify([S.cr&&S.cr.d,S.hp[1],S.cr&&S.cr.bites,S.turn])")); ck('at zero it bites and is kicked off',a[1]<r[1] and a[2]==1 and a[0]==3,(r,a))
        # decoy
        await start("S.boss.phase2=true"); r,a=await shoot('b-self','[0,0,1]',"{d:4,lane:'floor',plan:'crawl',skin:{lane:'ceil',d:4}}"); ck('live at the skin tears it',a[6] is None and a[2]==r[2] and a[0]==3,(r,a))
        await start("S.boss.phase2=true"); r,a=await shoot('b-self','[0,0,0,1]',"{d:5,lane:'ceil',plan:'crawl',skin:{lane:'floor',d:5}}"); ck('a hit sheds again; only the real one moves',a[6] and a[6]['d']!=a[0] and a[6]['lane']!=a[5],(r,a))
        # items
        await start(); r=json.loads(await ev("(()=>{S.cr.d=2;S.items[1].mirror=1;const u=useItem('mirror',1);return JSON.stringify([S.cr.d,u.st])})()")); ck('mirror: 2 steps back',r==[4,'used'],r)
        r=json.loads(await ev("(()=>{S.cr.plan='listen';S.cr.used=0;S.items[1].smoke=2;S.hp[1]=3;useItem('smoke',1);const n=crSteps();return JSON.stringify([n])})()")); ck('listen: +1 step per item',r==[2],r)
        # loot
        r=json.loads(await ev("""(()=>{S.rel={};S.fire86=true;const L=lootOf('crawler').length,e=eligible().filter(i=>REL[i].loot).length;const D=()=>dmgCalc(1,'enemy').net;S.mag=[1,1];S.know={1:[0,0],2:[0,0]};S.gold=[0,0];S.mods=[0,0];S.saw=0;S.itemsTurn=0;S.armor[2]=0;const n=S.loadNo;S.loadNo=1;const b0=D();S.rel={sledge:1,press:1,barrage:1};const b1=D();S.itemsTurn=2;const b2=D();S.itemsTurn=0;S.loadNo=3;S.rel={};const c0=D();S.rel={sledge:1};const c1=D();S.armor[2]=1;const c2=D();S.rel={sledge:1,press:1};const c3=D();S.armor[2]=0;S.loadNo=n;return JSON.stringify([L,e,b0,b1,b2,c0,c1,c2,c3])})()"""))
        ck('loot: 4 of its own, not in the common pool',r[0]==4 and r[1]==0,r); ck('sledge only in overtime, press not on load 1, then no armor and +1; barrage after 2 items',r[2]==r[3] and r[4]==r[3]+2 and r[6]==r[5]+1 and r[7]==r[6]-1 and r[8]==r[6]+1,r)
        await start("S.rel={press:1},S.loadNo=3,S.armor[2]=2"); r,a=await shoot('b-enemy','[0,0,1]',"{d:4,lane:'floor',plan:'crawl',skin:null}"); r2=await ev("S.armor[2]"); ck('press: the real shot goes through armor',a[2]<r[2] and r2==2,(r,a,r2))
        r=json.loads(await ev("(()=>{S.boss.id='butcher';S.rel={ember:1};S.saw=1;S.turn=1;S.ember84=false;S.over=false;S.hp[2]=9;S.armor[2]=0;const k=S.items[1].saw;hurt(2,2);return JSON.stringify([S.items[1].saw-k])})()")); ck('ember: the saw comes back',r==[1],r)
        ck('no errors',not errs,errs[:3]); await b.close(); print('FAILED' if bad else 'ALL OK',bad); sys.exit(1 if bad else 0)
asyncio.run(main())

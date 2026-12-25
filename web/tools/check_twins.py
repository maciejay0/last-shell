"""v68 rules check: the Twins' turns, targets, falls and returns, masks, attack and loot. python3 twins68.py [URL]"""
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
        async def js(s): return json.loads(await ev("JSON.stringify("+s+")"))
        async def start(extra='',tw="{hp:[6,6],max:[6,6],mask:[0,1],act:1,fresh:true,aim:0,cd:0,revs:0,falls:0,hitI:0}"):
            await ev("void (hideAll(),runCfg={kind:'camp'},newRun('pve','luck',null,'none'),S.sys={fate:true,gun:true,curse:true,qte:false,soul:true},__game.forceBoss('twins'))")
            for _ in range(80):
                await pg.wait_for_timeout(80)
                if await ev("!!(S&&S.tw&&S.loadNo&&canAct()&&!document.querySelector('#ovf,#qte'))"): break
            await ev(f"void (S.tgDone=true,S.event='normal',S.duelEv='normal',S.rel={{}},S.hp[1]=S.maxHp[1]=20,S.tw={tw},S.maxHp[2]=S.tw.max[0]+S.tw.max[1],S.hp[2]=S.tw.hp[0]+S.tw.hp[1],S.armor[2]=0,S.jam={{1:0,2:0}},S.items[2]=Object.fromEntries(Object.keys(S.items[2]).map(k=>[k,0]))"+(','+extra if extra else '')+",render())")
        async def mag(m,k=0): await ev(f"void (S.mag={m},S.know={{1:S.mag.map(()=>0),2:S.mag.map(()=>{k})}},S.gold=S.mag.map(()=>0),S.mods=S.mag.map(()=>0),render())")
        st=lambda: js("{tw:S.tw,hp:S.hp,turn:S.turn,act:canAct(),log:S.log.slice(0,12).map(l=>l.k)}")
        async def shoot(i):
            await pg.click('#b-enemy')
            if await ev("TWQ.on"): await pg.wait_for_timeout(260); await pg.click(f'#twq [data-i="{i}"]')
        async def wait():
            for _ in range(60):
                await pg.wait_for_timeout(60)
                if await ev("!!(S&&(S.over||canAct()))"): return
        await start(); x=await js("[bossHp()%2,S.hp[2],document.querySelector('#twp').className,document.querySelectorAll('#controls .act').length,S.boss.elite]"); ck('panel, and still two buttons',x[2]=='on' and x[3]==2,x)
        # target
        await mag('[1,1,1,1,1]',1); await shoot(1); await wait(); a=await st(); ck('right button hits the right twin',a['tw']['hp'][0]==6 and a['tw']['hp'][1]==5 or (a['tw']['hp']==[6,5]),a)
        ck('then the laughing one acted (they alternate)',a['tw']['act']==0,a)
        await mag('[1,1,1,1,1]',1); await shoot(0); await wait(); a=await st(); ck('left button hits the left one; the weeping one acts and heals 1',a['tw']['act']==1 and sum(a['tw']['hp'])==11 and 'log_tw_heal' in a['log'],a)
        # the question
        await start(); await mag('[0,0,0,1]'); h0=await js("S.mag.length"); await pg.click('#b-enemy'); x=await js("[TWQ.on,document.querySelectorAll('#twq [data-i]').length,S.mag.length,$('hand').inert,document.querySelector('#twq .hd b').textContent]"); ck('asks whom, nothing fired yet',x[0] and x[1]==2 and x[2]==h0 and x[3],x)
        await pg.wait_for_timeout(260); await pg.click('#twq .no'); x=await js("[TWQ.on,S.mag.length,$('hand').inert,S.turn]"); ck('✕ steps back, still your turn',x==[False,h0,False,1],x)
        await pg.keyboard.press('e'); await pg.keyboard.press('Escape'); x=await js("[TWQ.on,document.querySelector('#ov-menu').classList.contains('show')]"); ck('Esc closes only the question',x==[False,False],x)
        # keys
        await start(); await mag('[1,1,1,1]',1); await pg.keyboard.press('e'); await pg.wait_for_timeout(260); await pg.keyboard.press('r'); await wait(); a=await st(); ck('E, then R = the right one',a['tw']['hp'][1]==5 and a['tw']['hp'][0]==6,a)
        # laugh +1
        x=await js("(()=>{S.turn=2;S.tw.act=0;S.armor[1]=0;S.saw=0;const a=dmgCalc(2,'enemy').net;S.tw.act=1;const b=dmgCalc(2,'enemy').net;S.turn=1;return [a,b]})()"); ck('laughing hits you for +1',x[0]==x[1]+1,x)
        # fall, count, rise
        await start(tw="{hp:[1,6],max:[6,6],mask:[0,1],act:1,fresh:true,aim:0,cd:0,revs:0,falls:0,hitI:0}"); await mag('[0,0,0,0,0,0,0,1]'); await ev("void (S.boss.phase2=true)"); await shoot(0); await wait(); a=await st(); ck('one falls: the other freezes for a turn, count still 2',a['tw']['hp'][0]==0 and a['tw']['falls']==1 and a['tw']['cd']==2 and 'log_stagger_skip' in a['log'] and a['tw']['act']==1,a)
        ck('one down: the button names the other, no question asked',await ev("!$('b-enemy').disabled&&$('t-enemy').textContent===t('tw_shoot',{who:twName(1)})"))
        await ev("void (S.cuffed=2,S.tw.hp[1]=6,S.hp[2]=6)"); await mag('[0,0,0,0,0,0,1]'); await shoot(1); await wait(); a=await st(); ck('cuffs hold the count',a['tw']['cd']==2,a)
        await mag('[0,0,0,0,0,0,1]'); await shoot(1); await wait(); a=await st(); ck('count 1',a['tw']['cd']==1,a)
        await mag('[0,0,0,0,0,0,1]'); await shoot(1); await wait(); a=await st(); ck('picked up with half HP',a['tw']['hp'][0] in (3,4) and a['tw']['revs']==1,a)
        # win only when both are down; achievement
        await start("S.boss.phase2=true","{hp:[0,1],max:[6,6],mask:[0,1],act:1,fresh:true,aim:1,cd:3,revs:0,falls:1,hitI:0}"); await mag('[0,0,1]'); await shoot(1); await pg.wait_for_timeout(500); x=await js("[S.over||S.phase!=='play',!!(stats.ach&&stats.ach[48])||JSON.stringify(localStorage).includes('48')]"); ck('both down: won',bool(x[0]),x)
        # enrage swaps, loads swap
        await start("S.boss.phase2=false","{hp:[4,3],max:[6,6],mask:[0,1],act:1,fresh:true,aim:0,cd:0,revs:0,falls:0,hitI:0}"); await mag('[1,1,1,1]',1); await shoot(0); await wait(); await pg.wait_for_timeout(900); a=await st(); ck('half HP: they swap masks',a['tw']['mask']==[1,0],a)
        # armor and total stay in step
        x=await js("(()=>{S.turn=1;S.tw.hp=[4,5];S.tw.aim=0;S.hp[2]=9;S.armor[2]=1;const d=hurt(2,3);const r=[d,S.tw.hp.slice(),S.hp[2]];S.hp[2]-=2;twSync();r.push(S.tw.hp.slice(),S.hp[2]);return r})()"); ck('armor first; a loss from outside is shared out',x[1]==[2,5] and x[2]==7 and sum(x[3])==x[4]==5,x)
        x=await js("(()=>{S.tw.hp=[1,5];S.tw.cd=0;S.hp[2]=6;S.tw.aim=0;hurt(2,4);return [S.tw.hp,S.hp[2]]})()"); ck('overkill does not spill over',x==[[0,5],5],x)
        # loot
        x=await js("[lootOf('twins').length,eligible().filter(i=>REL[i].loot).length]"); ck('loot: 4 of its own',x==[4,0],x)
        await start("S.rel={twobarrel:1}"); await mag('[0,0,0,1]'); await shoot(0); await pg.wait_for_timeout(60); a=await st(); ck('double barrel: the other one takes 1',a['tw']['hp'][0]==5 and a['tw']['falls']==0 and (a['tw']['hp'][1]==5 or 'log_tw_heal' in a['log']),a)
        await start("S.rel={echocan:1},S.items[1].beer=2,S.mag=[0,1,0,1,0,1,0]"); x=await js("(()=>{const R=Math.random;Math.random=()=>0.1;useItem('beer',1);const a=S.items[1].beer;useItem('beer',1);Math.random=R;return [a,S.items[1].beer]})()"); ck('echo can: the first one of a load can come back (v86)',x==[2,1],x)
        await start("S.rel={snare:1},S.items[1].mirror=1,S.items[2].smoke=1,S.hp[1]=5"); x=await js("(()=>{const r=useItem('mirror',1);const u=useItem('smoke',1);return [r,S.snareOn,u,S.hp,S.items]})()"); ck('snare: stolen and used',x[1] is True,x)
        await start("S.rel={cat9:1},S.hp[1]=1,S.boss.phase2=true"); await mag('[0,0,1]'); await pg.click('#b-self'); await wait(); x=await js("[S.hp[1],S.cat9,S.over]"); ck('nine lives: the last shell turns blank',x[0]==1 and x[1]>0 and not x[2],x)
        # other demons untouched
        await ev("void (hideAll(),newRun('pve','luck',null,'none'),__game.forceBoss('butcher'))"); await pg.wait_for_timeout(1200); x=await js("[S.tw,document.querySelector('#twp').className,TWQ.on,document.body.classList.contains('twd'),SC.twBars||null]"); ck('gone with another demon',x==[None,'',False,False,None],x)
        ck('no errors',not errs,errs[:3]); await b.close(); print('FAILED' if bad else 'ALL OK',bad); sys.exit(1 if bad else 0)
asyncio.run(main())

"""v83: with the Twins, the gun points at the one you picked (never at the last one, never at one who is down), and when the masks change places nothing else does. python3 twaim83.py [URL] [shots_dir]"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 and '://' in sys.argv[1] else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); OUT=sys.argv[2] if len(sys.argv)>2 else ''
bad=0
def ck(n,ok,x=''):
    global bad; bad+=not ok; print(('ok  ' if ok else 'FAIL'),n,'' if ok else x)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.add_init_script("localStorage.br_pro='true';localStorage.br_lang='\"zh\"';window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(300)
        ev=lambda s: pg.evaluate("s=>__game._ev(s)",s)
        async def start(tw,rage='false'):
            await ev("void (hideAll(),runCfg={kind:'camp'},newRun('pve','demo',null,'none'),S.sys={fate:true,gun:true,curse:true,qte:false,soul:true},__game.forceBoss('twins'))")
            for _ in range(80):
                await pg.wait_for_timeout(80)
                if await ev("!!(S&&S.tw&&S.loadNo&&canAct()&&!document.querySelector('#ovf,#qte'))"): break
            await ev(f"void (S.tgDone=true,S.event='normal',S.duelEv='normal',S.boss.phase2={rage},S.rel={{}},S.hp[1]=S.maxHp[1]=20,S.tw={tw},S.maxHp[2]=S.tw.max[0]+S.tw.max[1],S.hp[2]=S.tw.hp[0]+S.tw.hp[1],S.armor[2]=0,S.jam={{1:0,2:0}},S.cuffed=0,S.mag=[0,1,1,1],S.know={{1:[0,0,0,0],2:[0,0,0,0]}},S.gold=[0,0,0,0],S.mods=[0,0,0,0],render())"); await pg.wait_for_timeout(500)
        # where the gun is told to go, against where each head is
        await ev("void (()=>{const f=moveGun;moveGun=function(p){if(S&&S.turn===1&&p&&p.rot[0]===0)window.__gp.push([p.rot[1],...[SC.boss.head,SC.boss.two.head].map(h=>aimRot(p.pos,[h.pos[0],h.pos[1]+.2,h.pos[2]-1.45])[1])]);return f.apply(this,arguments)}})()")
        async def shot(i,name):   # who the gun is raised at: the head whose direction it takes
            await pg.evaluate("()=>{window.__gp=[]}"); await pg.click('#b-enemy')
            if await ev("TWQ.on"): await pg.wait_for_timeout(260); await pg.click(f'#twq [data-i="{i}"]')
            await pg.wait_for_timeout(60); g=await pg.evaluate("()=>window.__gp"); return -1 if not g else 0 if abs(g[0][0]-g[0][1])<abs(g[0][0]-g[0][2]) else 1
        T=lambda hp,mask='[0,1]',aim=0,cd=0:f"{{hp:{hp},max:[6,6],mask:{mask},act:1,fresh:true,aim:{aim},cd:{cd},revs:0,falls:0,hitI:{aim}}}"
        for n,tw,i,rage in (('left, last time right',T('[6,6]',aim=1),0,'false'),('right, last time left',T('[6,6]',aim=0),1,'false'),('right, masks swapped',T('[4,4]','[1,0]',0),1,'true'),('left, masks swapped',T('[4,4]','[1,0]',1),0,'true'),
                            ('left is down, she was the last target',T('[0,4]','[1,0]',0,2),1,'true'),('right is down, she was the last target',T('[4,0]','[1,0]',1,2),0,'true')):
            await start(tw,rage); r=await shot(i,n.split(',')[0].replace(' ','_')+'_'+str(i)+('s' if rage=='true' else '')); ck('gun at the right one: '+n,r==i,r)
        # the swap: hearts and colours stay
        await start(T('[5,2]'),'true'); q="JSON.stringify([[...document.querySelectorAll('#twp .tc')].map(e=>[e.classList.contains('w'),e.querySelectorAll('.pp .o').length,e.querySelector('.th span').textContent]),SC.twBars&&SC.twBars.map(x=>x.col)])"
        a=json.loads(await ev(q)); await ev("void (twSwap(),render())"); await pg.wait_for_timeout(350)
        if OUT: await pg.screenshot(path=f'{OUT}/swap_mid.png')
        sw=await ev("document.querySelectorAll('#twp svg.sw').length"); c=json.loads(await ev(q)); ck('swap: only the names move',[x[:2] for x in a[0]]==[x[:2] for x in c[0]] and [x[2] for x in a[0]]==[x[2] for x in c[0]][::-1] and a[1]==c[1],(a,c)); ck('swap: the masks are seen sliding across',sw==2,sw)
        await pg.wait_for_timeout(900)
        if OUT: await pg.screenshot(path=f'{OUT}/swap_end.png')
        await pg.click('#b-enemy'); await pg.wait_for_timeout(300); x=json.loads(await ev("JSON.stringify([...document.querySelectorAll('#twq [data-i]')].map(e=>[e.classList.contains('w'),e.querySelector('b').textContent.trim()]))")); ck('the question: same sides, same colours',[y[0] for y in x]==[False,True] and '5/6' in x[0][1] and '2/6' in x[1][1],x)
        if OUT: await pg.screenshot(path=f'{OUT}/ask.png')
        ck('no page errors',not errs,errs[:3]); await b.close(); print('ALL OK' if not bad else f'FAILED {bad}')
asyncio.run(main())

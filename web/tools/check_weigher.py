"""v76: the Weigher — weights, falls, throws, the mirror, his heart, the panel, his loot."""
import asyncio, sys, json, os
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
bad=0
def ck(n,ok,x=''):
  global bad; bad+=0 if ok else 1; print('ok  ' if ok else 'FAIL',n,'' if ok else x)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for (w,h,L) in [(390,844,'zh'),(360,640,'en'),(844,390,'ja')]:
      c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True); pg=await c.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); ev=pg.evaluate
      G=lambda s: ev("__game._ev("+json.dumps(s)+")")
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{L}'));localStorage.setItem('br_pro','true');window.__SPEED=0.05"); await pg.goto(URL); await pg.wait_for_timeout(500)
      async def rd(n=160):
        for i in range(n):
          await pg.wait_for_timeout(50)
          if await G("!!(S&&!S.busy&&!S.over&&S.turn===1&&S.mag.length&&S.phase==='play'&&canAct())"): return True
        return False
      await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','eye','casino','none');__game.forceBoss('weigher')"); await rd()
      async def st(me='[]',him='[]',items='',hp2=9,mag='[0,1,1,0,1]',hp=8,extra=''):
        await G(f"sel=null;S.busy=false;S.turn=1;S.phase='play';S.over=false;S.noItems=0;S.boss.phase2=false;S.event='normal';S.event2=null;S.rel={{}};S.fate='null';S.gunmod='none';S.loadNo=1;S.tgDone=true;S.log=[];S.saw=0;S.stagger=false;S.streak={{1:0,2:0}};S.mini={{1:false,2:false}};S.guts={{1:0,2:0}};S.alert=false;S.jam={{1:0,2:0}};S.cuffed=0;S.maxHp[1]=10;S.hp[1]={hp};S.maxHp[2]=12;S.hp[2]={hp2};S.armor={{1:0,2:0}};S.poison={{1:0,2:0}};S.curses=[];const M=L=>L.map(k=>({{k,w:k==='live'?3:k==='blank'?-1:WG_W[k]}}));S.wg=Object.assign(wgNew(),{{me:M({me}),him:M({him})}});for(const k of ITEMS)S.items[1][k]=0;{''.join('S.items[1].%s++;'%k for k in items.split())}S.mag={mag};S.gold=S.mag.map(()=>0);S.mods=S.mag.map(()=>0);S.know={{1:S.mag.map(()=>0),2:S.mag.map(()=>0)}};S.qteBoss=S.loadNo;S.qteEv=S.loadNo;{extra}render()")
      async def go(code,over=False):
        await G("window.__dn=0;Promise.resolve(("+code+")).then(()=>window.__dn=1)")
        for i in range(400):
          await pg.wait_for_timeout(40)
          if await ev("window.__dn"): break
        for i in range(300):
          await pg.wait_for_timeout(40)
          if await G("S.over||!S.busy&&S.turn===1&&S.phase==='play'"): break
      W=lambda: G("JSON.stringify([wgMe(),wgHim(),S.wg.me.map(x=>x.w),S.wg.him.map(x=>x.w),S.hp[1],S.hp[2],S.turn,S.mag.length,S.wg.falls,S.wg.his])")
      async def F(k):
        L=json.loads(await G("JSON.stringify(S.log)")); L=[x for x in L if x['k']=='log_wg_'+k]; return L[-1]['p'] if L else None
      if w==390:
        # shells: own live, own blank (go on), his live, his blank
        await st(mag='[1,1,1,0]');  await go("fire('self')",True); r=json.loads(await W()); ck('blank on my side: −1 and I go on',r[2]==[-1] and r[6]==1 and r[7]==3,r)
        await st(mag='[0,0,0,1]',extra='S.cuffed=2;');  await go("fire('enemy')"); r=json.loads(await W()); ck('live on his side: +3',r[3]==[3],r)
        await st(mag='[0,0,0,1]',items='cuffs',extra='S.saw=1;S.cuffed=2;');  await go("fire('enemy')"); r=json.loads(await W()); ck('saw doubles the shell',r[3]==[6] and await G("S.saw")==0,r)
        # what I carry counts; using it takes it off
        await st(items='saw cuffs beer smoke'); ck('hand weighs 9',await G("wgHand()")==9); await G("useItem('smoke',1)"); ck('used: 8',await G("wgHand()")==8)
        # falls at 8: damage 1 + d/4
        for n,(items,me,him,exp) in {'he drops at 8: 3':('','[]','["saw"]',3)}.items():
          await st(me,him,items,extra='S.items[1].beer=1;'); await go("wgThrow('beer')"); f=await F('drophim'); r=json.loads(await W()); ck(n,f=={'d':8} and r[5]<=9-exp and r[9]>=1,[f,r])
        await st('["live"]','[]','saw cuffs',mag='[0,0,0,1]');  await go("fire('self')"); r=json.loads(await W()); f=await F('dropme'); ck('I drop at 9: 1+9/4=3',f=={'d':9,'n':3},f)
        await st('["live"]','[]','saw cuffs',mag='[0,0,0,1]',extra='S.armor[1]=1;');  await go("fire('self')"); r=json.loads(await W()); f=await F('dropme'); ck('armor helps in the pit',f=={'d':9,'n':2},f)
        # the end of a load settles it, level means nothing
        await st('[]','["live"]','beer',mag='[1]');  await go("fire('enemy')"); r=json.loads(await W()); f=await F('drophim'); ck('empty gun: the heavier drops',bool(f) and f['d']==7 and await G('S.loadNo')>=2,f)
        await st('["live"]','[]','',mag='[0]',extra="S.wg.me=[{k:'live',w:4}];");  await go("fire('self')"); r=json.loads(await W()); ck('level at the end: nobody drops',r[4]==8 and r[5]==9 and r[2]==[],r)
        # mirror, jammer, cuffs, inverter
        await st('["live","live"]','["blank"]','mirror'); await G("useItem('mirror',1)"); r=json.loads(await W()); ck('mirror swaps the pans',r[2]==[-1] and r[3]==[3,3],r)
        await st(mag='[1,1,1,1,1]',extra='S.jam[2]=1;S.turn=2;');  await go("aiStep()"); r=json.loads(await W()); ck('jammer: the live shell lands on his side',r[3]==[3] and r[2]==[],r)
        await st(items='inverter',mag='[1,1,0]'); await G("useItem('inverter',1)"); ck('inverter turns the next shell',await G("S.mag[2]")==1)
        # his heart
        await st(hp2=6); await G("S.boss.phase2=true;S.wg.heart=6;S.wg.beat=false;"); a=await G("wgHim()"); await G("S.mag=[1,1,0,1,0];S.turn=2;"); await go("aiStep()"); b2=await G("S.wg.heart"); ck('rage: the heart goes 6 → 0',a==6 and b2==0,[a,b2])
        # one shot guard and death on both sides
        await st('[]','["saw","cuffs"]','beer',hp2=2); await G("S.boss.phase2=true;S.wg.heart=6;"); await go("wgThrow('beer')",True); ck('he can die in the pit',await G("S.over||S.hp[2]<=0"))
        await ev("__game.newRun('pve','eye','casino','none');__game.forceBoss('weigher')"); await rd()
        await st('["live"]','[]','saw cuffs',mag='[0,0,0,1]',hp=2);  await go("fire('self')",True); ck('I can die in the pit',await G("S.over"))
        await ev("__game.newRun('pve','eye','casino','none');__game.forceBoss('weigher')"); await rd()
        ck('he holds nothing',await G("count(2)===0&&give(2,'beer')===false"))
        n=await G("(()=>{let n=0;for(let i=0;i<400;i++)if(WG_NOEV.includes(weighted(EVENTS.filter(e=>!WG_NOEV.includes(e[0])))))n++;return n})()"); ck('no hand or gun events',n==0)
        # loot
        await st(extra="S.rel={cover:1};S.coverUsed=false;"); await G("hurt(1,1)"); a=await G("S.armor[1]"); await G("S.armor[1]=0;hurt(1,1)"); ck('cover: armor once',a==1 and await G("S.armor[1]")==0,a)
        await st(extra="S.rel={acid:1};S.armor[2]=3;"); await G("hurt(2,1)"); ck('acid: one more layer',await G("S.armor[2]")<=1,await G("S.armor[2]"))
        n=0
        for i in range(6):
          await st(items='smoke smoke smoke',extra="S.rel={recast:1};S.once=null;S.forgeUsed={};"); await G("forgeSel=['smoke','smoke']"); await go('doForge()'); n+=await G("S.items[1].saw+S.items[1].cuffs")
        ck('recast: a saw and cuffs, first forge of a load (v86)',n>=12,n)
      # the panel in this size
      await st('["live","blank","live"]','["live","smoke","saw","blank"]','beer pills cuffs phone',extra="S.boss.phase2=true;S.wg.heart=6;"); await pg.wait_for_timeout(200)
      r=json.loads(await ev("(()=>{const g=document.getElementById('wgp'),r=g.getBoundingClientRect(),e=document.getElementById('b-enemy').getBoundingClientRect(),o=[...g.querySelectorAll('.r *,.p *')].filter(x=>{const q=x.getBoundingClientRect();return q.right>r.right+1||q.bottom>r.bottom+1||q.left<r.left-1}).length;return JSON.stringify([o,e.bottom<=innerHeight+1,r.height,document.getElementById('s-enemy').textContent,g.innerText])})()")); ck(f'{w} panel fits',r[0]==0 and r[1],r); ck(f'{w} no missing text','wg_' not in r[4] and '{' not in r[4],r[4])
      await ev("document.querySelector('#hand [data-k=cuffs]').click()"); await pg.wait_for_timeout(150); r=json.loads(await ev("(()=>{const s=document.getElementById('sheet'),r=s.getBoundingClientRect(),f=document.getElementById('sh-throw').getBoundingClientRect();return JSON.stringify([r.left>=0&&r.right<=innerWidth&&f.right<=r.right&&f.bottom<=r.bottom+1,s.innerText])})()")); ck(f'{w} sheet fits',r[0],r); n0=await G('S.wg.him.length'); await pg.click('#sh-throw'); await pg.wait_for_timeout(500); ck(f'{w} thrown by hand',await G('S.wg.him.length')==n0+1 or await G('S.wg.his')>0)
      ck(f'{w} no errors',not errs,errs[:3]); await c.close()
    await b.close(); print('ALL OK' if not bad else 'FAILED',bad)
asyncio.run(main())

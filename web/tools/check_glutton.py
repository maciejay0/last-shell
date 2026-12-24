"""v75: the Glutton — recipes, cravings, bites, rage, the panel, his loot."""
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
      await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','luck','casino','none');__game.forceBoss('glutton')"); await rd()
      async def st(sto='[]',items='',hp2=9,want="['hot']",mag='[0,1,1,0,1]',hp=8,extra=''):
        await G(f"sel=null;S.busy=false;S.turn=1;S.phase='play';S.over=false;S.noItems=0;S.boss.phase2=false;S.event='normal';S.event2=null;S.rel={{}};S.fate='null';S.gunmod='none';S.loadNo=1;S.tgDone=true;S.maxHp[1]=10;S.hp[1]={hp};S.maxHp[2]=12;S.hp[2]={hp2};S.armor={{1:0,2:0}};S.poison={{1:0,2:0}};S.curses=[];S.gl=Object.assign(glNew(),{{want:{want},sto:{sto}.map(k=>({{k}}))}});for(const k of ITEMS)S.items[1][k]=0;{''.join('S.items[1].%s++;'%k for k in items.split())}S.mag={mag};S.gold=S.mag.map(()=>0);S.mods=S.mag.map(()=>0);S.know={{1:S.mag.map(()=>0),2:S.mag.map(()=>0)}};S.qteBoss=S.loadNo;S.qteEv=S.loadNo;{extra}render()")
      if w==390:
        T=[("live",1,[]),("live live",2,[]),("live live live",4,['triple']),("live smoke",2,['thunder']),("live saw smoke",4,['thunder','open']),("live live saw",4,['open']),("live magnifier",2,['glass']),("blank live inverter",2,['turned']),("smoke beer",2,['flame']),("live smoke beer",6,['flame','thunder']),("saw cuffs",2,['nails']),("pills",1,[]),("smoke",1,[]),("beer pills",0,['stale']),("phone jammer",1,['short']),("cuffs",0,['choke']),("blank blank blank",0,['popcorn']),("mirror live smoke",2,['thunder','return']),("blank",0,[])]
        for s,n,names in T:
          await st(json.dumps(s.split())); r=json.loads(await G("JSON.stringify([(glCalc(glDish(S.gl.sto))||{net:0}).net,glDish(S.gl.sto).names,S.mag.length])")); ck('dish '+s,r==[n,names,5],r)
          await G("void glPunch()"); await pg.wait_for_timeout(120); await rd(); r=await G("12-3-S.hp[2]"); ck('  dealt '+s,r==(n if s!='beer pills' else 1),r) # stale beer: one tick on his turn
        await st('["live","smoke"]',hp2=12); await G("S.maxHp[2]=2;S.hp[2]=2;void glPunch()"); await pg.wait_for_timeout(150); await rd(); ck('one-shot guard holds',await G("S.hp[2]")>=1)
        await st('["mirror","smoke","live"]'); await G("void glPunch()"); await rd(); ck('mirror gives the smoke back',await G("S.items[1].smoke>=1&&S.items[1].mirror===0"))
        await st('["beer"]',extra="S.armor[2]=2;"); await G("void glPunch()"); await rd(); ck('beer washes off armor',await G("S.armor[2]")==1)
        await st('["phone"]'); await G("void glPunch()"); await pg.wait_for_timeout(120); await rd(); ck('phone shows two',await G("S.know[1].filter(Boolean).length")==2)
        # cravings
        await st('["blank"]',want="['hot']"); await G("void glPunch()"); await rd(); ck('wrong taste: 2 HP',await G("S.hp[1]")==6,await G("S.hp[1]"))
        await st('["blank"]',want="['light']"); await G("void glPunch()"); await rd(); ck('right taste: no bite',await G("S.hp[1]")==8)
        await st('["live"]',want="['hot','bitter']"); await G("void glPunch()"); await rd(); ck('two cravings, one fed: bite',await G("S.hp[1]")==6)
        await st('["jammer"]',want="['hot']"); await G("void glPunch()"); await rd(); ck('jammer: no bite',await G("S.hp[1]")==8)
        await st('["live"]',want="['light']",extra="S.armor[1]=1;"); await G("void glPunch()"); await rd(); ck('armor takes part of it',await G("S.hp[1]===7&&S.armor[1]===0"))
        await st('["live"]',want="['light']",hp=2); await G("void glPunch()"); await pg.wait_for_timeout(1500); ck('a bite can end it',await G("S.over"))
        await ev("__game.newRun('pve','luck','casino','none');__game.forceBoss('glutton')"); await rd()
        # rage: four places, he grabs an item, bite 3
        await st('["live"]','beer beer',want="['light']",hp2=6); await G("S.boss.phase2=true;void glPunch()"); await pg.wait_for_timeout(150); await rd(); r=json.loads(await G("JSON.stringify([S.hp[1],S.gl.sto.map(x=>x.k),S.items[1].beer,S.gl.want.length,glCap()])")); ck('rage: bite 3, one beer grabbed into the next dish',r[0]==5 and r[1][-1:]==['beer'] and r[2]==1 and r[3]==2 and r[4]==4,r)
        # feeding shells: live shows, blank gives the turn on, the last one reloads with the dish kept
        await st(mag='[0,1]'); await pg.click('#b-self'); await pg.wait_for_timeout(500); ck('live in, still your turn',await G("S.gl.sto.map(x=>x.k).join()==='live'&&S.turn===1&&S.mag.length===1"))
        await rd(); await pg.click('#b-self'); await pg.wait_for_timeout(700); await rd(400); ck('reload keeps the dish',await G("S.loadNo===2&&S.gl.sto.map(x=>x.k).join()==='live,blank'"),await G("JSON.stringify([S.loadNo,S.gl.sto])"))
        # events and hands
        n=await G("(()=>{let n=0;for(let i=0;i<400;i++)if(GL_NOEV.includes(weighted(EVENTS.filter(e=>!GL_NOEV.includes(e[0])))))n++;return n})()"); ck('no hand or gun events',n==0)
        ck('he holds nothing',await G("count(2)===0&&give(2,'beer')===false"))
        await st(items='saw jammer'); ck('saw and jammer cannot be used the normal way',await G("useItem('saw',1).st==='invalid'&&S.items[1].saw===1"))
        # loot
        await st(items='smoke beer pills',hp=10,extra="S.rel={alcohol:1,spray:1};S.oncePL={};"); await G("S.maxHp[1]=10;useItem('beer',1)"); ck('alcohol: armor at full HP',await G("S.armor[1]")==1)
        await G("S.armor[1]=0;S.hp[1]=6;useItem('smoke',1);S.__a=S.hp[1];hurt(1,2)"); ck('spray: one less',await G("S.__a-S.hp[1]")==1,await G("S.hp[1]"))
      # the panel in this size
      await st('["live","smoke","saw"]','beer pills cuffs phone',want="['hot','hard']",extra="S.boss.phase2=true;"); await pg.wait_for_timeout(200)
      r=json.loads(await ev("(()=>{const g=document.getElementById('glp'),r=g.getBoundingClientRect(),e=document.getElementById('b-enemy').getBoundingClientRect(),o=[...g.querySelectorAll('.ph *,.bl *')].filter(x=>{const q=x.getBoundingClientRect();return q.right>r.right+1||q.bottom>r.bottom+1||q.left<r.left-1}).length;return JSON.stringify([o,e.bottom<=innerHeight+1,r.height,document.getElementById('s-enemy').textContent,g.innerText])})()")); ck(f'{w} panel fits',r[0]==0 and r[1],r); ck(f'{w} no missing text','gl_' not in r[4] and 'gld_' not in r[4] and '{' not in r[4],r[4])
      await ev("document.querySelector('#hand [data-k=cuffs]').click()"); await pg.wait_for_timeout(150); r=json.loads(await ev("(()=>{const s=document.getElementById('sheet'),r=s.getBoundingClientRect(),f=document.getElementById('sh-throw').getBoundingClientRect();return JSON.stringify([r.left>=0&&r.right<=innerWidth&&f.right<=r.right&&f.bottom<=r.bottom+1,s.innerText])})()")); ck(f'{w} sheet fits',r[0],r); n0=await G("S.gl.sto.length"); await pg.click('#sh-throw'); await pg.wait_for_timeout(500); ck(f'{w} fed by hand',await G("S.gl.sto.length")==n0+1)
      await rd(); await pg.click('#gl-q'); await pg.wait_for_timeout(200); r=await ev("document.getElementById('ov-hub').innerText"); ck(f'{w} recipe book',r.count('+')>=8 and 'gld' not in r and 'gl_' not in r,r[:200]); await pg.click('#hub-back'); await pg.wait_for_timeout(150); ck(f'{w} back to the table',await G("canAct()"))
      ck(f'{w} no errors',not errs,errs[:3]); await c.close()
    await b.close(); print('ALL OK' if not bad else 'FAILED',bad)
asyncio.run(main())

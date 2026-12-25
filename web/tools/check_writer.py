"""v77: the Last-Page Writer — his scripts, swaps, items as pens, the show against its forecast, rage, the panel, his loot, new names, mini-games in the codex."""
import asyncio, sys, json, os
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
bad=0
def ck(n,ok,x=''):
  global bad; bad+=0 if ok else 1; print('ok  ' if ok else 'FAIL',n,'' if ok else x,flush=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for (w,h,L) in [(390,844,'zh'),(360,640,'en'),(844,390,'ja')]:
      c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True); pg=await c.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); ev=pg.evaluate
      G=lambda s: ev("__game._ev("+json.dumps(s)+")")
      async def J(s): return json.loads(await G("JSON.stringify("+s+")"))
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{L}'));localStorage.setItem('br_pro','true');window.__SPEED=0.05"); await pg.goto(URL); await pg.wait_for_timeout(500)
      async def rd(n=400):
        for i in range(n):
          await pg.wait_for_timeout(40)
          if await G("!!(S&&!S.busy&&!S.over&&S.turn===1&&S.mag.length&&S.phase==='play'&&canAct())"): return True
        return False
      async def new(): await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','eye','casino','none');__game.forceBoss('writer')"); await rd()
      await new()
      async def st(acts,mag,items='',hp=8,hp2=9,rage=0,know=None,extra=''):
        await rd(40)  # let the act before this one finish writing the next script
        # mag is written front first: mag[0] goes with panel 1
        m=list(reversed(mag)); k=list(reversed(know)) if know else [1 if x else 2 for x in m]
        A=','.join('{k:"%s"%s}'%(a.split(':')[0],''.join(',%s:1'%f for f in a.split(':')[1:])) for a in acts.split())
        await G(f"sel=null;WRP=null;WRPICK=null;S.log=[];S.busy=false;S.turn=1;S.phase='play';S.over=false;S.noItems=0;S.boss.phase2={str(bool(rage)).lower()};S.event='normal';S.event2=null;S.rel={{}};S.fate='null';S.gunmod='none';S.stage=3;S.loadNo=1;S.tgDone=true;S.saw=0;S.jam={{1:0,2:0}};S.cuffed=0;S.stagger=false;S.streak={{1:0,2:0}};S.mini={{1:false,2:false}};S.maxHp[1]=10;S.hp[1]={hp};S.maxHp[2]=12;S.hp[2]={hp2};S.armor={{1:0,2:0}};S.poison={{1:0,2:0}};S.curses=[];S.sc=Object.assign(wrNew(),{{acts:[{A}],sw:2,no:1}});for(const k of ITEMS)S.items[1][k]=0;{''.join('S.items[1].%s++;'%k for k in items.split())}S.mag={m};S.gold=S.mag.map(()=>0);S.mods=S.mag.map(()=>0);S.know={{1:{k},2:S.mag.map(()=>0)}};S.qteBoss=S.loadNo;S.qteEv=S.loadNo;{extra}render()")
      acts=lambda: G("S.sc.acts.map(a=>a.k+(a.m?'?':'')+(a.cut?'x':'')+(a.x2?'2':'')+(a.red?'!':'')).join(' ')")
      async def show():
        await G("window.__dn=0;const f=proceed;void 0"); await G("void wrPlay()")
        for i in range(1600):
          await pg.wait_for_timeout(30)
          if await G("S.over||S.sc.at<0"): break
      use=lambda k,j=-1: G(f"window.__u=0;Promise.resolve(((WRTG={j}),doItem('{k}',1))).then(r=>window.__u=r)")
      async def item(k,j=-1):
        await use(k,j)
        for i in range(200):
          await pg.wait_for_timeout(25)
          if await ev("window.__u"): return await ev("window.__u")
      if w==390:
        r=await J("[4,5,6,7,8].map(n=>{S.mag=Array(n).fill(1);const o=[];for(const q of [false,true]){S.boss.phase2=q;o.push(wrLen())}return o})"); ck('script length never leaves one shell over',r==[[4,4],[3,5],[4,4],[4,5],[4,5]],r)
        r=await J("(()=>{const bad=[];for(let i=0;i<400;i++){const n=2+rnd(7);S.diff=pick(['easy','normal','hard']);S.stage=1+rnd(4);S.boss.phase2=Math.random()<.5;S.mag=Array.from({length:n},()=>rnd(2));S.gold=S.mag.map(()=>0);S.mods=S.mag.map(()=>0);S.know={1:S.mag.map(()=>0),2:S.mag.map(()=>0)};wrWrite();const A=S.sc.acts,m=A.filter(a=>a.m).length,y=A.filter(a=>a.k==='yh'),u=A.filter((a,j)=>!wrKnow(j)).length;if(A.length!==wrLen()||(n>=2&&!y.length)||m!==(A.length<3?0:A.length>=({easy:9,normal:5,hard:4})[S.diff]?2:1)||(y.length===1&&y[0].m)||u>3)bad.push([n,A,u])}S.diff='normal';return bad.slice(0,2)})()"); ck('400 scripts: you always get a visible shot at him, one or two panels covered, at most three shells hidden',r==[],r)
        # swaps
        await st('hy yh hd hs',[1,0,1,0]); await pg.click('#wrp .ar[data-s="0"]'); await pg.wait_for_timeout(120); ck('swap moves the scenes, not the shells',await acts()=='yh hy hd hs' and await J("S.mag.slice().reverse()")==[1,0,1,0],await acts())
        await pg.click('#wrp .ar[data-s="2"]'); await pg.wait_for_timeout(120); ck('two swaps, then none',await J("[S.sc.sw,document.querySelectorAll('#wrp .ar').length]")==[0,0]); await pg.click('#b-self'); await pg.click('#b-self'); await pg.wait_for_timeout(80); ck('undo gives both back',await acts()=='hy yh hd hs' and await G("S.sc.sw")==2,await acts()); ck('undo ends there',await ev("document.getElementById('b-self').disabled"))
        # pens
        for k,j,exp in [('mirror',0,'yh yy? hd hs'),('cuffs',2,'hy yy? hdx hs'),('saw',0,'hy2 yy? hd hs')]:
          await st('hy yy:m hd hs',[1,0,1,0],k); r=await item(k,j); ck(f'{k} on panel {j+1}',await acts()==exp and r=='ok' and await G(f"S.items[1].{k}")==0,[r,await acts()])
        await st('hy yy:m hd hs',[1,0,1,0],'inverter'); await item('inverter',0); ck('inverter turns that shell',await J("S.mag.slice().reverse()")==[0,0,1,0] and await G("wrKnow(0)")==2)
        await st('hy yy:m hd hs',[1,0,1,0],'mirror cuffs'); a=await item('mirror',1); b_=await item('cuffs',1); ck('a covered panel cannot be edited',a=='invalid' and b_=='invalid' and await G("S.items[1].mirror+S.items[1].cuffs")==2,[a,b_])
        await st('yh yy hd hs',[1,0,1,0],'cuffs'); ck('cuffs only on his scenes',await item('cuffs',0)=='invalid')
        await st('hy yy:m hd hs',[1,0,1,0],'magnifier phone',know=[1,0,0,2]); await item('magnifier'); ck('magnifier uncovers scene and shell',await acts()=='hy yy hd hs' and await G("wrKnow(1)")==2 and await G("wrKnow(2)")==0); await item('phone'); ck('phone shows every shell',await G("wrKnow(2)")==1); await G("S.items[1].phone=1"); ck('phone is no use when all is known',await item('phone')=='invalid')
        await st('hy yh hd',[1,0,1,0],'beer',know=[1,2,1,0]); await item('beer'); ck('beer: shells move up, the new one unknown',await acts()=='hy yh hd' and await J("[0,1,2].map(j=>wrKnow(j))")==[2,1,0])
        await st('hy yh hd',[1,0,1],'beer'); await item('beer'); ck('beer with nothing behind: the last scene falls out',await acts()=='hy yh',await acts())
        # what each scene does
        for a,s,exp in [('yh',1,[8,8,0]),('yh',0,[8,9,0]),('hy',1,[7,9,0]),('hy',0,[8,9,0]),('yy',1,[7,9,0]),('yy',0,[8,9,1]),('hh',1,[8,8,0]),('hd',1,[8,10,0]),('yd',0,[9,9,0]),('ys',1,[8,9,1]),('yh:x2',1,[8,7,0]),('hy:x2',1,[6,9,0]),('hd:x2',0,[8,11,0]),('yy:x2',0,[8,9,2]),('hy:cut',1,[8,9,0]),('hh:x2',1,[8,7,0])]:
          await st(a+' hs:cut',[s,0,0,0]); await show(); r=await J("[S.hp[1],S.hp[2],count(1)]"); ck(f'scene {a} {"live" if s else "blank"}',r==exp,r)
        await st('hs hs:cut',[1,0,0,0],'beer saw'); await show(); ck('he takes one item',await G("count(1)")==1)
        # forecast = result, 14 random scripts he wrote himself
        off=[]
        for i in range(14):
          n=4+i%5; await st('yh',[0]); await G(f"S.boss.phase2={str(i%3==0).lower()};S.mag=Array.from({{length:{n}}},()=>rnd(2));S.gold=S.mag.map(()=>0);S.mods=S.mag.map(()=>0);S.know={{1:S.mag.map(()=>0),2:S.mag.map(()=>0)}};wrWrite();S.sc.acts.forEach((a,j)=>{{a.m=0;S.know[1][wrIx(j)]=S.mag[wrIx(j)]?1:2}});render()")
          f=await J("(()=>{const R=S.sc.acts.map((a,j)=>wrSay(a,j));return [R.reduce((s,r)=>s+r[2],0),R.reduce((s,r)=>s+r[3],0),S.sc.acts.map(a=>a.k),S.mag.slice().reverse()]})()"); a0=await J("[S.hp[1],S.hp[2]]"); await show(); a1=await J("[S.hp[1],S.hp[2]]"); await rd()
          if [a1[0]-a0[0],a1[1]-a0[1]]!=f[:2]: off.append([f,a0,a1])
        ck('the forecast is what happens',not off,off[:2])
        # next act
        await st('hy hs:cut',[0,0,1,0,1,1]); await show(); await rd(); r=await J("[S.sc.no,S.sc.acts.length,S.mag.length,S.turn]"); ck('he writes the next act for the shells left',r==[2,4,4,1],r)
        await st('hy hs:cut',[0,0]); await show(); await pg.wait_for_timeout(300); await rd(); r=await J("[S.loadNo,S.sc.acts.length>0]"); ck('empty gun: new load, new script',r==[2,True],r)
        # rage
        n=0
        for i in range(8):
          await st('hs yh hd:m yy',[1,1,0,0],'beer',rage=1); await G("void wrSwap(0)"); await pg.wait_for_timeout(200); await rd(); n+= '!' in await acts(); a=await acts(); await G("void wrSwap(1)"); await pg.wait_for_timeout(200); await rd(); ck_=(await acts()).count('!')<=1
          if not ck_: break
        ck('rage: he answers the first edit, once',n>=6 and ck_,[n,await acts()])
        await st('hs yh hd:m yy',[1,1,0,0],'jammer',rage=1); await item('jammer'); await G("void wrSwap(0)"); await pg.wait_for_timeout(300); ck('jammer: he cannot answer','!' not in await acts() and await G("S.sc.jam")==1)
        # endings
        await st('yh:x2 hy',[1,1,0],hp2=2); await show(); await pg.wait_for_timeout(1200); ck('he can die on stage',await G("S.over||S.hp[2]<=0")); await new()
        await st('hy:x2 yh',[1,1,0],hp=2); await show(); await pg.wait_for_timeout(1200); ck('so can you',await G("S.over||S.hp[1]<=0")); await new()
        ck('he holds nothing',await G("count(2)===0&&give(2,'beer')===false"))
        # reload in the middle of an edit
        await st('hy yh:m hd hs',[1,0,1,0]); await G("S.sc.sw=1;save()"); r=await J("(store.get(SAVE_KEY)||{}).sc||{}"); ck('the script is in the save',[a['k'] for a in r.get('acts',[])]==['hy','yh','hd','hs'] and r.get('sw')==1,r)
        # loot
        await st('yh',[1,0,1],know=[0,0,0],extra="S.rel={earshot:1};S.oncePL={};"); await G("awaitAction()"); ck('keen ear',await G("S.know[1][S.mag.length-1]")==1)
        await st('yh hy',[1,0,1,1],'inverter',know=[1,2,0,0],extra="S.rel={reveng:1};"); await item('inverter',0); ck('reverse engineering: 2 shells (v86)',await G("S.know[1].filter(x=>!x).length")==0)
        await st('yy yh',[0,1,0,0],extra="S.rel={nagant:1};"); await show(); ck('russian revolver: +2 (v86)',await G("S.hp[2]")==6,await G("S.hp[2]"))
        # names
        r=await J("BOSS_IDS.map(b=>TEXT.zh['b_'+b])"); ck('fifteen names of four characters',len(r)==15 and all(len(x)==4 for x in r),r)
        # mini-games in the codex
        await G("exitGame&&exitGame()"); await pg.wait_for_timeout(300); await G("showCollect()"); await pg.wait_for_timeout(150); ck('no separate practice button left',not await ev("!!document.getElementById('m-arcade')")); await G("tabSel.codex='mg';showCodex()"); await pg.wait_for_timeout(150); r=await J("[MG_IDS.length,document.querySelectorAll('#ov-codex [data-mg]').length]"); ck('every mini-game is in the codex',r[0]==r[1],r)
        t_=await ev("document.getElementById('ov-codex').innerText"); ck('names on the cards','b_' not in t_ and '绝笔作家' in t_)
        await G("void playArcade('plot')"); await pg.wait_for_timeout(400); await G("window.__mg.G.end?0:0;window.__mg.g.end('good')"); await pg.wait_for_timeout(1900); ck('after a game you are back on that tab',await ev("document.getElementById('ov-codex').classList.contains('show')&&!!document.querySelector('#ov-codex [data-tab=mg].on')")); await G("hide('ov-codex');hide('ov-hub')"); await new()
      # the panel in this size
      await st('hs hd:m yy:x2:red yh hh:cut',[1,0,1,0,1,1,0],'beer cuffs saw mirror',rage=1,know=[1,0,1,2,0,0,0]); await pg.wait_for_timeout(200)
      r=json.loads(await ev("(()=>{const g=document.getElementById('wrp'),r=g.getBoundingClientRect(),e=document.getElementById('b-enemy').getBoundingClientRect(),o=[...g.querySelectorAll('.cp,.rs,.hd>*')].filter(x=>{const q=x.getBoundingClientRect();return q.right>r.right+1||q.left<r.left-1||x.scrollWidth>x.clientWidth+1}).map(x=>x.textContent);return JSON.stringify([o,e.bottom<=innerHeight+6,r.height,g.innerText])})()")); ck(f'{w} five panels fit',r[0]==[] and r[1],r); ck(f'{w} no missing text','wr_' not in r[3] and '{' not in r[3],r[3])
      await ev("document.querySelector('#hand [data-k=cuffs]').click()"); await pg.wait_for_timeout(150); t_=await ev("document.getElementById('sheet').innerText"); ck(f'{w} item text',('wr_' not in t_) and len(t_)>10,t_); await pg.click('#sh-use'); await pg.wait_for_timeout(100); ck(f'{w} two of his panels can be cut',await ev("document.querySelectorAll('#wrp .can').length")==1,await ev("document.querySelectorAll('#wrp .can').length")); await pg.click('#wr-x'); await pg.wait_for_timeout(80); ck(f'{w} cancel',await ev("document.querySelectorAll('#wrp .can').length")==0)
      await ev("document.querySelector('#hand [data-k=cuffs]').click()"); await pg.wait_for_timeout(100); await pg.click('#sh-use'); await pg.wait_for_timeout(100); await pg.tap('#wrp .can'); await pg.wait_for_timeout(700); ck(f'{w} cut by hand','hsx' in await acts(),await acts())
      ck(f'{w} no errors',not errs,errs[:3]); await c.close()
    await b.close(); print('ALL OK' if not bad else 'FAILED',bad)
asyncio.run(main())

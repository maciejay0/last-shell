"""v78 balance rules: the numbers changed in this version really are what the text says"""
import asyncio, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x)
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');localStorage.setItem('br_diff',JSON.stringify('normal'));window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(500)
    ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
    async def run(tal,boss,fate='none'):
      await pg.evaluate("([t,f,b])=>{__game.setCfg({kind:'camp'});__game.newRun('pve',t,f,'none');__game.forceBoss(b)}",[tal,fate,boss]); await pg.wait_for_timeout(250); await ev("S.tgDone=true;gen++;const o=$('ovf');if(o)o.remove();S.busy=true")
    await run('pack','doctor'); ok('pack: +1 on odd and on even loads', await ev("(()=>{const o=S.loadNo;S.loadNo=1;const a=dealParts(1).reduce((x,p)=>x+p[2],0);S.loadNo=2;const b=dealParts(1).reduce((x,p)=>x+p[2],0);S.loadNo=o;return a===3&&b===2})()"))
    for n,want in ((1,1),(2,0)):
      await run('demo','butcher'); r=await ev(f"(()=>{{let c=0;for(let i=0;i<12;i++){{S.loadNo={n-1};S.busy=false;S.rel={{}};S.event='normal';S.hp={{1:9,2:5}};startLoad();gen++;c+=S.log.slice(0,40).some(l=>JSON.stringify(l).includes('t_demo'))?1:0;S.log=[]}}return c}})()"); ok(f'demo: load {n} plants {"a" if want else "no"} shell', (r==12) if want else r==0, r)
    # gambler
    await run('eye','gambler'); r=await ev("(()=>{const h=S.hp[1];S.mag=[1,0,1];S.items[1].beer=1;S.bet={pick:'blank',n:4};S.armor[1]=0;shellOut(1);const a=h-S.hp[1];S.hp[1]=1;S.bet={pick:'blank',n:4};shellOut(1);const b=S.hp[1];const c0=S.hp[1];S.bet={pick:'live',n:4};shellOut(1);return [a,b,S.hp[1]===c0]})()"); ok('gambler: a lost bet costs 1 HP, never the last', r==[1,1,True], r)
    # tactician
    await run('eye','tactician'); r=await ev("(()=>{const out=[];for(const n of [1,2]){S.loadNo=n;S.once=null;ITEMS.forEach(k=>S.items[2][k]=0);S.plan='saw';out.push(demonPlan(2))}return out})()"); ok('tactician: sleeve only on even loads', r==[None,'saw'], r)
    r=await ev("(()=>{S.armor[2]=0;S.boss.id='digger';enrage(()=>{});return S.armor[2]})()"); ok('digger: enrage +1 armor', r==1, r)
    hp={}
    for d in ('easy','normal','hard'):
      for i in ('gambler','collector','priest','mimic','dealer','butcher'):
        hp[(d,i)]=await ev(f"(()=>{{const a=S.diff,b=S.boss.id,c=S.stage,e=S.boss.elite,f=S.fate;S.diff='{d}';S.boss.id='{i}';S.boss.elite=null;S.stage={5 if i in('mimic','dealer') else 2};S.fate='none';const h=bossHp();S.diff=a;S.boss.id=b;S.stage=c;S.boss.elite=e;S.fate=f;return h}})()")
    print(hp); EX={'gambler':(0,1,2),'collector':(1,2,2),'priest':(2,1,0)}; ok('HP: the offsets of v78 and v84, mimic above dealer', all(hp[(d,i)]==hp[(d,'butcher')]+EX[i][k] for k,d in enumerate(('easy','normal','hard')) for i in EX) and hp[('normal','mimic')]>hp[('normal','dealer')])
    # two talents to choose from
    r=await ev("(()=>{const c={};for(let i=0;i<400;i++){const o=talentOffer();if(o.length!==2)return 'len '+o.length;o.forEach(x=>c[x]=(c[x]||0)+1)}return Object.keys(c).length})()"); ok('talent offer: always 2, all five come up', r==5, r)
    print('errors',errs[:3]); await b.close(); print('BAD' if bad or errs else 'ALL OK',bad)
asyncio.run(main())

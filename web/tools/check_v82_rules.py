"""v82 balance rules: the relics, gun parts, memory and fate changed in this version really do what the text says"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x)
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');localStorage.setItem('br_diff',JSON.stringify('normal'));window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(300)
    ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
    async def run(boss,fate='none',gun='none'):
      await pg.evaluate("([f,b,g])=>{__game.setCfg({kind:'camp'});__game.newRun('pve','demo',f,g);__game.forceBoss(b)}",[fate,boss,gun]); await pg.wait_for_timeout(250)
      await ev("S.tgDone=true;gen++;S.busy=false;S.over=false;1")
    LOAD="S.busy=false;S.rel=RELS;S.event=S.duelEv='normal';S.hp={1:9,2:9};S.armor={1:0,2:0};S.items={1:Object.fromEntries(ITEMS.map(k=>[k,0])),2:Object.fromEntries(ITEMS.map(k=>[k,0]))};S.loadNo=N-1;startLoad();gen++;"
    load=lambda n,rels='{}':LOAD.replace('RELS',rels).replace('N-1',str(n-1))
    await run('butcher',gun='bigmag'); r=await ev("(()=>{const o=[];for(let i=0;i<20;i++){"+load(2)+"o.push(S.mag.some((v,j)=>!v&&S.know[1][j]===2))}return o.every(x=>x)})()"); ok('bigmag: one blank is known every load',r)
    await run('butcher'); r=await ev("(()=>{const o=[];for(let i=0;i<20;i++){"+load(2)+"o.push(S.mag.some((v,j)=>!v&&S.know[1][j]===2))}return o.filter(x=>x).length})()"); ok('  and not without it',r==0,r)
    r=await ev("(()=>{let a=0,b=0;for(let i=0;i<10;i++){"+load(1,'{flip:1}')+"a+=S.items[1].inverter>0;"+load(2,'{}')+"}return a})()"); ok('flip: an inverter on load 1',r==10,r)
    r=await ev("(()=>{const o=[];S.boss.learned='saw';for(const n of [1,2,3,4]){S.loadNo=n;S.armor[2]=0;bossLoadPerks();o.push(S.armor[2])}S.boss.learned=null;return o})()"); ok('saw memory: armor on loads 1 and 2 only',r==[1,1,0,0],r)
    r=await ev("(()=>{S.rel={press:1};S.turn=1;S.mag=[0,1];S.mods=[0,0];S.gold=[0,0];S.event='normal';S.hp[2]=9;S.saw=0;const o=[];for(const [n,h,a] of [[1,0,2],[2,0,2],[2,1,2],[4,0,0]]){S.loadNo=n;S.loadHit=h;S.armor[2]=a;const c=dmgCalc(1,'enemy');o.push(c.steps.filter(s=>s[0]==='+press').length+':'+c.absorbed)}S.rel={};return o})()"); ok('press: from load 2, first hit +1',[x[0] for x in r]==['0','1','0','1'] and [x[2:] for x in r][1:3]==['0','0'],r)
    r=await ev("(()=>{S.rel={adren:1};S.adrenUsed=false;S.maxHp[1]=5;S.hp[1]=4;S.armor[1]=0;const n=count(1);hurt(1,2);adrenCheck();const o=[S.hp[1],count(1)-n];S.rel={};return o})()"); ok('adrenaline: item and 1 HP',r[0]==3 and r[1]>=0,r)
    await run('crawler',fate='chaos'); r=await ev("(()=>{const o={};for(let i=0;i<150;i++){S.stage=4;S.busy=false;S.over=false;S.loadNo=0;S.duelEv=null;S.hp={1:9,2:9};startLoad();gen++;o[S.event]=(o[S.event]||0)+1}return o})()"); ok('crawler: never the bomb','bomb' not in r and len(r)>3,r)
    await run('glutton',fate='russian'); r=await ev("(()=>{let n=0,h=0;S.gl=S.gl||glNew();for(let i=0;i<200;i++){S.mag=[0,0,0];glWant();n+=S.gl.want.includes('hot');S.mag=[0,1,0];glWant();h+=S.gl.want.includes('hot')}return [n,h]})()"); ok('russian × glutton: no craving for a shell that is not there',r[0]==0 and r[1]>0,r)
    await run('weigher',fate='russian'); r=await ev("[wgShell(1,0,false).w,wgShell(0,0,false).w]"); ok('russian × weigher: the live shell weighs 6',r==[6,-1],r)
    await run('butcher',gun='lucky'); r=await ev("(async()=>{const o=[];for(const ln of [2,2,3]){S.loadNo=ln;S.turn=1;S.busy=false;S.over=false;S.phase='play';S.mag=[0,0,1];S.mods=[0,0,0];S.gold=[0,0,0];S.know={1:[0,0,0],2:[0,0,0]};S.event='normal';S.hp={1:6,2:9};S.armor={1:0,2:0};S.saw=0;const n=S.hp[1];await fire('self');o.push([n-S.hp[1],S.turn])}return o})()"); ok('lucky: no damage and the turn stays, once each load',r[0]==[0,1] and r[1][0]>0 and r[1][1]!=1 and r[2]==[0,1],r)
    await run('pale',fate='russian'); r=await ev("(()=>{const o=[];for(let i=0;i<20;i++){"+load(2)+"o.push(S.mag.filter(x=>x).length)}return [...new Set(o)]})()"); ok('russian × pale: two live shells',r==[2],r)
    await run('weigher'); r=await ev("[wgShell(1,0,false).w,t('nt_weigher2',{l:wgLive()})]"); ok('  3 in any other fate',r[0]==3 and '+3' in r[1],r)
    for d in ('crawler','glutton','weigher','writer','butcher'):
      await run(d); r=await ev('evPairs().length+":"+evPairs().flat().filter(x=>evBan().includes(x)).length'); ok(f'double events: {d} has pairs left, none banned',int(r.split(':')[0])>0 and r.endswith(':0'),r)
    print('errors',errs[:3]); await b.close(); print('BAD' if bad or errs else 'ALL OK',bad)
asyncio.run(main())

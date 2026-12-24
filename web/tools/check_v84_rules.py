"""v84 balance rules: the reworked relics, demon HP, challenges and the capped lucky charm really do what the text says"""
import os, asyncio, sys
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
    async def run(boss,fate='none',gun='none',diff='normal',rules='{}'):
      await pg.evaluate("([f,b,g,d,r])=>{__game._ev(`runCfg={kind:'camp',diff:'${d}',rules:${r}}`);__game.newRun('pve','demo',f,g);__game.forceBoss(b)}",[fate,boss,gun,diff,rules]); await pg.wait_for_timeout(200)
      await ev("S.tgDone=true;gen++;S.busy=false;S.over=false;1")
    L="S.busy=false;S.rel=RELS;S.kit84=false;S.event=S.duelEv='normal';S.hp={1:9,2:9};S.armor={1:0,2:0};S.guts={1:0,2:0};S.items={1:emptyInv(),2:emptyInv()};S.loadNo=N;startLoad();gen++;"
    ld=lambda n,rels:L.replace('RELS',rels).replace('S.loadNo=N',f'S.loadNo={n-1}')
    PL="S.turn=1;S.busy=false;S.over=false;S.phase='play';S.mag=[1,0,1];S.mods=[0,0,0];S.gold=[0,0,0];S.know={1:[0,0,0],2:[0,0,0]};S.event='normal';S.hp={1:9,2:9};S.maxHp={1:9,2:9};S.armor={1:0,2:0};S.saw=0;"
    await run('butcher')
    for rel,it,n in (('scope','magnifier',1),('ashtray','smoke',1),('chainsaw','saw',1),('coldshot','cuffs',1),('gunsmith','beer',2)):
      r=await ev("(()=>{let a=99,c=0;for(let i=0;i<12;i++){"+ld(1,'{'+rel+':1}')+"a=Math.min(a,S.items[1].IT)}for(let i=0;i<40;i++){".replace('IT',it)+ld(2,'{'+rel+':1}')+"c+=S.items[1].IT>=N?1:0}return [a,c]})()".replace('IT',it).replace('>=N','>='+str(n))); ok(f'{rel}: {n} {it} on load 1, not on load 2',r[0]>=n and r[1]<40,r)
    r=await ev("(()=>{"+ld(1,'{nerve:1}')+"const a=S.guts[1];"+ld(1,'{}')+"return [a,S.guts[1]]})()"); ok('nerve: starts with 2 courage',r[0]>=2 and r[1]==0,r)
    r=await ev("(()=>{"+PL+"S.rel={ember:1};S.ember84=false;S.items={1:emptyInv(),2:emptyInv()};S.saw=1;hurt(2,2);const a=S.items[1].saw;S.saw=1;hurt(2,2);const c=S.items[1].saw;S.ember84=false;S.saw=0;hurt(2,1);return [a,c,S.items[1].saw]})()"); ok('ember: the first saw hit gives a saw back, only once',r==[1,1,1],r)
    r=await ev("(()=>{"+PL+"S.rel={acid:1};S.acid84=false;hurt(2,1);const a=9-S.hp[2];hurt(2,1);return [a,9-S.hp[2]]})()"); ok('acid: first wound +1',r==[2,3],r)
    r=await ev("(async()=>{"+PL+"S.rel={phoenix:1};S.phxUsed=false;S.hp[1]=1;S.maxHp[1]=9;S.usedPhoenix=false;S.phoenix=false;await fire('self');gen++;return [S.hp[1],S.maxHp[1]]})()"); ok('phoenix: back at half HP',r==[5,9],r)
    await run('butcher',gun='lucky'); r=await ev("(async()=>{const o=[];for(const ln of [2,3,4,5]){"+PL+"S.loadNo=ln;S.tgDone=true;document.querySelectorAll('.ov.show').forEach(x=>x.classList.remove('show'));const cn=$('cine');if(cn)cn.classList.remove('show');render();const s=$('s-self').textContent;const h=S.hp[1];await fire('self');gen++;o.push([h-S.hp[1],/🍀/.test(s)])}return o})()"); ok('lucky charm: 3 loads a duel, and the button says so',[x[0]==0 for x in r]==[True]*3+[False] and [x[1] for x in r]==[True]*3+[False],r)
    want={'easy':[4,6,7,9,12],'normal':[4,6,7,8,13],'hard':[4,6,7,8,12]}
    for d in want:
      await run('butcher',diff=d); r=await ev("[DIFF.%s.boss.join(),DIFF.%s.php,[1,2,3,4,5].map(s=>{S.stage=s;S.boss.id='butcher';return bossHp()}).join()]"%(d,d)); print('   ',d,r)
      for l in ('zh','en','ja'):
        s=await pg.evaluate("([l,d])=>TEXTOF(l,d)" if False else "([l,d])=>__game._ev(`(()=>{const o=lang;lang='${l}';menuDiff='${d}';const D=DIFF['${d}'];const x=t('diffd_${d}',{p:D.php,a:D.boss[0],b:D.boss[4]});lang=o;return [x,D.php,D.boss[0],D.boss[4]]})()`)",[l,d]); ok(f'  {d} text {l}',all(str(k) in s[0] for k in s[1:]) and '{' not in s[0],s[0])
    r=await ev("(()=>{const o={};for(const d of ['easy','normal','hard'])for(const id of BOSS_IDS){S.diff=d;S.rules={};let m=99;for(let s=1;s<=5;s++){S.stage=s;S.boss.id=id;m=Math.min(m,bossHp())}o[d+id]=m}return Object.entries(o).filter(x=>!(x[1]>=3)||x[1]%1)})()"); ok('every demon has at least 3 HP on every stage',r==[],r)
    await run('butcher',rules="{ban:['saw','magnifier']}"); r=await ev("(()=>{S.rel={};let L=[];for(let i=0;i<5;i++)L=L.concat(eligible());return ['scope','detective','chainsaw','ember','sharp','slaughter'].filter(x=>L.includes(x))})()"); ok('banned item: its relics are not offered',r==[],r)
    r=await ev("(()=>{"+ld(1,'{scope:1,chainsaw:1}')+"return [S.items[1].saw,S.items[1].magnifier]})()"); ok('banned item: no kit either',r==[0,0],r)
    r=await ev("CHALLENGES.map(c=>[c.id,JSON.stringify(c.rules)])"); d=dict(r); ok('challenge rules','"maxHp":5' in d['glass3'] and '"bossHp":2' in d['double'],d)
    await run('collector'); r=await ev("(()=>{S.rel={};S.fate='bloodmoon';return [fateHp('bloodmoon'),t('fd_bloodmoon')]})()"); ok('blood moon: +1 max HP, and the text says so',r[0]==1 and '+1' in r[1],r)
    await run('dealer',fate='russian'); r=await ev("(()=>{const o=evPairs().flat().includes('misfire');S.fate='glass';return [o,evPairs().flat().includes('misfire')]})()"); ok('russian: no jam that throws the only live shell away',r==[False,True],r)
    await run('butcher'); r=await ev("(()=>{const o=[];S.loadNo=1;S.solo84=0;S.acted84={2:1};for(let i=0;i<3;i++){S.turn=2;S.busy=false;S.acted84={2:1};startLoad();gen++;o.push([S.turn,S.log.some(l=>l.k==='log_solo')])}S.acted84={1:1,2:1};S.turn=2;startLoad();gen++;o.push([S.turn,S.solo84]);return o})()"); ok('two whole loads by one side: the other one starts the next',r[0]==[2,False] and r[1]==[1,True] and r[2][0]==2 and r[3]==[2,0],r)
    r=await ev("(()=>{const o=[];S.solo84=0;for(let i=0;i<4;i++){S.turn=1;S.busy=false;S.acted84={1:1};startLoad();gen++;o.push(S.turn)}return o})()"); ok('  a player who keeps the turn by good play is left alone',r==[1]*4,r)
    await run('writer'); r=await ev("(()=>{const o=[];for(let i=0;i<4;i++){S.loadNo=2+i;S.turn=1;S.busy=false;S.acted84={1:1};startLoad();gen++;o.push(S.turn)}return o})()"); ok('  not with the demons that take no turns',r==[1]*4,r)
    print('errors',errs[:3]); await b.close(); print('BAD' if bad or errs else 'ALL OK',bad)
asyncio.run(main())

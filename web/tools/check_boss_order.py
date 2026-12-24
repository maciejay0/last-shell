"""v79: every stage draws from all 14 demons, none twice; nothing is held back for newcomers"""
import asyncio, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x)
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if 'v79' in m.text else None)
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(500)
    for d in ('easy','normal'):
      r=await pg.evaluate("""d=>__game._ev(`(()=>{const c=[{},{},{},{},{}];let dup=0,len=0;runCfg={kind:'camp',diff:'${d}',sys:sysCfg()};menuDiff='${d}';for(let i=0;i<700;i++){newRun('pve','eye',null,'none');gen++;const o=S.order;if(o.length!==5)len++;if(new Set(o).size!==o.length)dup++;o.forEach((b,j)=>c[j][b]=(c[j][b]||0)+1)}return [c,dup,len,S.diff]})()`)""",d)
      c,dup,ln,df=r; ok(f'{d}: five demons, none twice',dup==0 and ln==0,(dup,ln,df)); ok(f'{d}: all 14 on every stage',all(len(x)==14 for x in c),[len(x) for x in c]); ok(f'{d}: about even',all(20<=v<=85 for x in c for v in x.values()),[ (min(x.values()),max(x.values())) for x in c])
    # every demon starts, alive, at stage 1 and at stage 5
    for st in (1,5):
      for i in 'butcher gambler doctor tactician digger collector dealer mimic priest crawler twins glutton weigher writer'.split():
        r=await pg.evaluate("([i,st])=>{__game.newRun('pve','eye','casino','none');__game._ev('S.stage='+st);__game.forceBoss(i);return __game._ev('[S.boss.id,S.maxHp[2],S.stage]')}",[i,st]); await pg.wait_for_timeout(60)
        if r[0]!=i or r[2]!=st: ok(f'{i} at {st}',False,r)
        else: print('   ',i,'stage',st,'HP',r[1])
    # beating a non-dealer at stage 5 ends the run
    await pg.evaluate("__game.newRun('pve','eye','casino','none');__game._ev('S.stage=5');__game.forceBoss('digger');"); await pg.wait_for_timeout(200); await pg.evaluate("__game._ev('S.tgDone=true;S.curses=[];S.hp[2]=0;endDuel()')"); await pg.wait_for_timeout(500)
    for _ in range(20):
      await pg.mouse.click(195,420); await pg.wait_for_timeout(300)
      if await pg.evaluate("!!document.querySelector('#ov-end.show')"): break
    ok('stage 5 won against the Digger: run cleared',await pg.evaluate("document.querySelector('#ov-end.show')?.innerText.length>0"),(await pg.evaluate("document.querySelector('#ov-end').innerText"))[:60].replace('\n',' | '))
    print('errors',errs[:3]); await b.close(); print('BAD' if bad or errs else 'ALL OK',bad)
asyncio.run(main())

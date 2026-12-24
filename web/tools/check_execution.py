"""v78 execution manga: plays once and only once however the duel ends; skippable; the save, the end screen and the next demon are right afterwards"""
import asyncio, sys, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); IDS='butcher gambler doctor tactician digger collector dealer mimic pale priest crawler twins glutton weigher writer'.split()
bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x); 
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    async def start(i,speed=1):
      pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if 'exec' in m.text else None)
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__SPEED={speed}"); await pg.goto(URL); await pg.wait_for_timeout(300)
      await pg.evaluate("__game._ev(`(()=>{window.__n=[];const e=exCine;exCine=function(w){window.__n.push(w);return e(w)}})()`)")
      await pg.evaluate("__game.setCfg({kind:'camp'});__game.newRun('pve','eye','casino','none');__game.forceBoss('%s')"%i); await pg.wait_for_timeout(1200); await pg.evaluate("__game._ev('S.tgDone=true;abortCine()')"); await pg.wait_for_timeout(500); await pg.evaluate("__game._ev('abortCine()')"); await pg.wait_for_timeout(300)
      return pg,errs
    rd=lambda pg: pg.evaluate("[...document.querySelectorAll('.ov.show')].map(e=>e.id).join(',')")
    async def until(pg,js,ms=20000):
      for _ in range(ms//100):
        if await pg.evaluate(js): return True
        await pg.wait_for_timeout(100)
      return False
    async def one(i):
      # a demon dies without a shot (poison and so on → endDuel straight)
      pg,errs=await start(i); await pg.evaluate("__game._ev('S.hp[2]=0;endDuel()')"); a=await until(pg,"!!document.querySelector('#cine.ex')"); full=await until(pg,"[...document.querySelectorAll('.ov.show')].length>0",24000)
      s=await pg.evaluate("[window.__n,__game._ev('[S.over,S.busy,S.stage]'),document.querySelector('#cine').className]"); ok(f'{i}: demon dies → page → reward', a and full and s[0]==['boss'] and s[2]=='', f'{await rd(pg)} {s} {errs[:1]}'); await pg.close()
      # you die, tap to skip
      pg,errs=await start(i); await pg.evaluate("__game._ev('S.hp[1]=0;endDuel()')"); await until(pg,"!!document.querySelector('#cine.ex')"); await pg.wait_for_timeout(500); await pg.mouse.click(195,400); f=await until(pg,"[...document.querySelectorAll('.ov.show')].length>0",4000); n=await pg.evaluate("window.__n"); ok(f'{i}: you die → tap skips → end screen', f and n==['you'], f'{await rd(pg)} {n} {errs[:1]}'); await pg.close()
    for k in range(0,15,2): await asyncio.gather(*[one(i) for i in IDS[k:k+2]])
    # by a shot, from both sides
    pg,errs=await start('doctor'); await pg.evaluate("__game._ev('S.mag=[1,0,1];S.mods=[0,0,0];S.gold=[0,0,0];S.know={1:[1,1,1],2:[0,0,0]};S.turn=1;S.busy=false;S.hp[2]=1;S.armor[2]=0;S.deal=false;render();fire(\"enemy\")')"); f=await until(pg,"[...document.querySelectorAll('.ov.show')].length>0",24000); n=await pg.evaluate("window.__n"); ok('shot kills the demon → once', f and n==['boss'], f'{n} {errs[:1]}')
    await pg.close()
    pg,errs=await start('doctor'); await pg.evaluate("__game._ev('S.mag=[1,0,1];S.mods=[0,0,0];S.gold=[0,0,0];S.know={1:[1,1,1],2:[0,0,0]};S.turn=1;S.busy=false;S.hp[1]=1;S.armor[1]=0;S.rel={};S.deal=false;render();fire(\"self\")')"); f=await until(pg,"[...document.querySelectorAll('.ov.show')].length>0",24000); n=await pg.evaluate("window.__n"); ok('shot kills you → once', f and n==['you'], f'{n} {errs[:1]}')
    # the same demon again: the figure is back at the table
    await pg.evaluate("__game.newRun('pve','eye','casino','none');__game.forceBoss('doctor')"); await pg.wait_for_timeout(900); ok('next duel: demon visible', await pg.evaluate("__game._ev('SC.boss.root.vis!==false&&!SC.dying&&!S.exDone')")); 
    # leaving in the middle
    await pg.evaluate("__game._ev('abortCine();S.tgDone=true')"); await pg.wait_for_timeout(500); await pg.evaluate("__game._ev('abortCine();S.hp[2]=0;endDuel()')"); await pg.wait_for_timeout(900); await pg.evaluate("__game.newRun('pve','eye','casino','none');__game.forceBoss('digger')"); await pg.wait_for_timeout(1500); s=await pg.evaluate("__game._ev('[S.over,S.boss.id,S.stage,$(`cine`).classList.contains(`ex`)]')"); ok('restart in the middle: clean', s[1]=='digger' and not s[0] and not s[3], str(s)+str(errs[:1])); await pg.close()
    # speed 0 / bots: no page at all
    pg,errs=await start('doctor',0); await pg.evaluate("__game._ev('S.hp[2]=0;endDuel()')"); await pg.wait_for_timeout(600); ok('fast mode: no page', await pg.evaluate("window.__n.length===0&&!!document.querySelector('.ov.show')")); await pg.close()
    await b.close(); print('BAD' if bad else 'ALL OK',bad)
asyncio.run(main())

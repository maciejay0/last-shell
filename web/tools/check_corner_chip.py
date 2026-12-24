"""v80: the chip in the duel's top-left corner: fate, or gun mod + curses, or nothing at all"""
import asyncio, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x)
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for L in ('zh','en','ja'):
      pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{L}'));localStorage.setItem('br_pro','true');window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(500)
      ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
      async def run(fate,gun,cur,dem='doctor'):
        await ev("runCfg={kind:'camp',sys:sysCfg()}"); await pg.evaluate("([f,g,d])=>{__game.newRun('pve','eye',f,g);__game.forceBoss(d)}",[fate,gun,dem]); await pg.wait_for_timeout(500); await ev(f"S.curses={cur};S.tgDone=true;abortCine();gen++;hideAll();S.busy=false;render()"); await pg.wait_for_timeout(150)
        return await ev("[!!S.sys,$('fatep').style.display!=='none',$('fatep').textContent]")
      r=await run(None,'none','[]'); ok(L+' no fate, factory gun, no curse: chip gone',r[0] and not r[1],r); await pg.screenshot(path=f'/tmp/chip_{L}_a.png')
      r=await run(None,'scope','["cblood"]'); ok(L+' no fate, with mod and curse: names them',r[1] and '🔭' in r[2] and '🩸' in r[2],r)
      await pg.evaluate("document.querySelector('#fatep').click()"); await pg.wait_for_timeout(400); await pg.screenshot(path=f'/tmp/chip_{L}_b.png'); ok(L+' tapping it explains them',await ev("sel==='fate'&&$('sheet').innerText.length>20"),(await ev("$('sheet').innerText"))[:120].replace('\n',' | '))
      r=await run('casino','none','[]'); ok(L+' with a fate: as before',r[1] and '🌃' in r[2],r); ok(L+' no errors',not errs,errs[:2]); await pg.close()
    await b.close(); print('BAD' if bad else 'ALL OK',bad)
asyncio.run(main())

"""v56: every QTE mini-game box fits on screen (portrait and landscape phones)."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for W,H in ((390,844),(360,640),(844,390),(667,375)):
      pg=await b.new_page(viewport={'width':W,'height':H}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
      await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('en'));localStorage.setItem('br_pro','true');window.__QWAIT=true")
      await pg.goto(URL); await pg.wait_for_timeout(1200)
      ids=await pg.evaluate("__game._ev('MG_IDS')")
      bad=[]
      for g in ids:
        await pg.evaluate("document.getElementById('qte')&&document.getElementById('qte').remove()")
        await pg.evaluate(f"void __game.arcade('{g}')"); await pg.wait_for_timeout(500)
        r=await pg.evaluate("(()=>{const q=document.querySelector('.qbox').getBoundingClientRect();const st=document.querySelector('.qstart').getBoundingClientRect();return [Math.round(q.top),Math.round(q.bottom),Math.round(q.right),Math.round(st.bottom)]})()")
        if r[0]<0 or r[1]>H or r[2]>W: bad.append((g,r))
      print(W,H,len(ids),'games, overflow:',bad,errs)
      await pg.close()
    await b.close()
asyncio.run(main())

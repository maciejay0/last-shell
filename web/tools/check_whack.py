"""v59: whack-a-rat with a reaction-delay bot (450–750 ms after a rat pops up)."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, sys
from playwright.async_api import async_playwright
BOT="""(delay)=>new Promise(res=>{const m=window.__mg,g=m.g,G=__game._ev('MG.whack');const f=()=>{if(g.ended)return res([g.res,g.hit,g.need,Math.round(g.T)]);
 for(const r of g.rats){if(!r.st&&!r.bomb&&g.e>=r.t0+delay&&!r.tried){r.tried=1;G.hitHole(g,r.h)}}requestAnimationFrame(f)};requestAnimationFrame(f)})"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for name,url in (('now',URL),):
      pg=await b.new_page(); await pg.goto(url); await pg.wait_for_timeout(1000)
      for delay in (450,550,650,750):
        rs=[]
        for _ in range(6):
          await pg.evaluate("document.getElementById('qte')&&document.getElementById('qte').remove()")
          await pg.evaluate("void __game.arcade('whack')"); await pg.wait_for_timeout(250)
          r=await pg.evaluate(BOT,delay); rs.append(r[0]); await pg.wait_for_timeout(300)
        print(name,'react',delay,'ms ->',{k:rs.count(k) for k in set(rs)},'game length',r[3],'ms')
      await pg.close()
    await b.close()
asyncio.run(main())

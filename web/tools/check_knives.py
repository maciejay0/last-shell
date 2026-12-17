"""v56: knives mini-game buttons — pressing ▲/▼ 60–300 ms ahead is perfect; far too early, late, or the wrong button fails."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, sys
from playwright.async_api import async_playwright

BOT="""(lead)=>new Promise(res=>{const m=window.__mg,g=m.g,done=new Set();
 const btn=a=>document.querySelector('.qbtn2[data-act="'+a+'"]');
 const f=()=>{if(g.ended){return res({res:g.res,hits:g.hits})}
  for(const [i,n] of g.kn.entries()){const at=n.t0+g.fly;if(!done.has(i)&&g.e>=at-lead){done.add(i);const b=btn(n.hi?'duck':'jump');
   b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));setTimeout(()=>b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true})),n.hi?lead+200:80)}}
  requestAnimationFrame(f)};requestAnimationFrame(f)})"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true')")
    await pg.goto(URL); await pg.wait_for_timeout(1500)
    for lead in (60,300,800,-160):
      rs=[]
      for _ in range(3):
        await pg.evaluate("document.getElementById('qte')&&document.getElementById('qte').remove()")
        await pg.evaluate("void __game.arcade('knives')"); await pg.wait_for_timeout(300)
        if lead==250 and not rs: await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/kn56.png')
        r=await pg.evaluate(BOT,lead); rs.append(r['res']); await pg.wait_for_timeout(1200)
      print('lead',lead,'ms ->',rs)
    rs=[]
    for _ in range(3):
        await pg.evaluate("document.getElementById('qte')&&document.getElementById('qte').remove()")
        await pg.evaluate("void __game.arcade('knives')"); await pg.wait_for_timeout(300)
        r=await pg.evaluate(BOT.replace("n.hi?'duck':'jump'","n.hi?'jump':'duck'"),150); rs.append((r['res'],r['hits'])); await pg.wait_for_timeout(1200)
    print('wrong button ->',rs)
    print('errors',errs); await b.close()
asyncio.run(main())

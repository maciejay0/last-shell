"""v55: cards in the column overlays (reward, talent, fate, gun, route, shop) keep their content inside the card at 6 screen sizes."""
import os
import asyncio, sys
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
SIZES=[(360,640),(320,568),(390,844),(844,390),(667,375),(1280,760)]
SCREENS=[('reward',"hideAll();S.phase='reward';S.after='stage';S.picks=1;S.lastGain=null;S.dieLine='';S.rewards=['crown','nitro','golden'];showReward()",'#ov-reward'),
 ('talent',"hideAll();showTalents()",'#ov-talent'),('fate',"hideAll();showFates('eye')",'#ov-fate'),('gun',"hideAll();showGunMods(()=>{})",'#ov-gun'),
 ('route',"hideAll();S.routeOpts=null;showRoute()",'#ov-route'),('shop',"hideAll();S.enc='merchant';S.altar=null;S.phase='enc';showEncounter()",'.ov.show')]
CHECK="""(sel)=>{const ov=document.querySelector(sel)||[...document.querySelectorAll('.ov.show')].pop();if(!ov)return 'no overlay';const res=[];
 ov.querySelectorAll('button.card').forEach(cd=>{const R=cd.getBoundingClientRect();cd.querySelectorAll('*').forEach(ch=>{const r=ch.getBoundingClientRect();if(!r.width||!r.height)return;
 if(r.top<R.top-2||r.bottom>R.bottom+2||r.left<R.left-2||r.right>R.right+2)res.push((ch.className||ch.tagName)+'')})});
 const hx=ov.scrollWidth>ov.clientWidth+2?'HSCROLL':'';return {cards:ov.querySelectorAll('button.card').length,over:[...new Set(res)].slice(0,4),hx}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for lang in (sys.argv[1:] or ['zh']):
      for (W,H) in SIZES:
        pg=await b.new_page(viewport={'width':W,'height':H})
        await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{lang}'));localStorage.setItem('br_pro','true')")
        await pg.goto(URL); await pg.wait_for_timeout(1000)
        await pg.evaluate("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",null,\"none\")')"); await pg.wait_for_timeout(700)
        line=[]
        for name,js,sel in SCREENS:
          try:
            await pg.evaluate(f"void __game._ev({js!r})"); await pg.wait_for_timeout(900)
            r=await pg.evaluate(CHECK,sel)
            if name=='reward': await pg.screenshot(path=f'/tmp/cd_{lang}_{W}x{H}.png')
          except Exception as e: r='ERR '+str(e)[:60]
          line.append(f"{name}:{r}")
        print(lang,W,H,' | '.join(line))
        await pg.close()
    await b.close()
asyncio.run(main())

"""v55: QTE mini-games hold on their ready screen until the player taps 「开始」, taps the game, or presses Space."""
import os
import asyncio, sys
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
LANG=sys.argv[1] if len(sys.argv)>1 else 'zh'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{LANG}'));localStorage.setItem('br_pro','true');window.__QWAIT=true")
    await pg.goto(URL); await pg.wait_for_timeout(1500)
    ev=pg.evaluate
    st=lambda: ev("(()=>{const m=window.__mg;if(!m)return null;return {id:m.id,wait:m.g.wait,e:Math.round(m.g.e),ended:m.g.ended,res:m.g.res||null,q:!!document.getElementById('qte'),btn:!!document.querySelector('.qstart')}})()")
    # 1. practice: waits, then starts on the button
    await ev("void __game.arcade('catch')"); await pg.wait_for_timeout(4000)
    print('practice after 4s', await st()); await pg.screenshot(path=f'/tmp/qw_{LANG}_wait.png')
    await pg.click('.qstart'); await pg.wait_for_timeout(1500); print('after start click', await st()); await pg.screenshot(path=f'/tmp/qw_{LANG}_run.png')
    await pg.wait_for_timeout(9000); print('later', await st())
    # 2. keyboard start
    await ev("document.getElementById('qte')&&document.getElementById('qte').remove()")
    await ev("void __game.arcade('whack')"); await pg.wait_for_timeout(2500); print('whack waiting', await st())
    await pg.keyboard.press('Space'); await pg.wait_for_timeout(1200); print('after Space', await st())
    await pg.wait_for_timeout(9000)
    # 3. boss attack in a duel: tap on the canvas starts it
    await ev("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));document.getElementById('qte')&&document.getElementById('qte').remove()")
    await ev("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",null,\"none\")')"); await pg.wait_for_timeout(1200)
    for _ in range(14): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
    await ev("__game._ev(\"S.turn=2;void runQte({side:'boss',id:'knife',boss:S.boss.id},()=>{S.turn=1;awaitAction()})\")")
    await pg.wait_for_timeout(6000); print('boss qte after 6s', await st()); await pg.screenshot(path=f'/tmp/qw_{LANG}_boss.png')
    await ev("document.querySelector('canvas.qcv').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:5,clientY:5}))"); await pg.wait_for_timeout(1200); print('after canvas tap', await st())
    await pg.wait_for_timeout(10000); print('boss later', await st())
    print('errors',errs); await b.close()
asyncio.run(main())

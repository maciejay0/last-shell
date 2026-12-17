"""v61: the fate page = 2 random fates + 「无」; picking 「无」 starts with no fate; the seer refate can switch to 「无」."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true')")
    await pg.goto(URL); await pg.wait_for_timeout(1200)
    ev=pg.evaluate
    for k in range(3):
      await ev("__game._ev(\"runCfg={kind:'camp',sys:sysCfg()};hideAll();showFates('eye')\")"); await pg.wait_for_timeout(500)
      print('cards:', await ev("[...document.querySelectorAll('#ov-fate .card')].map(c=>c.querySelector('.ci').textContent+c.querySelector('b').textContent).join(' | ')"))
    await pg.screenshot(path='/tmp/fate61.png')
    await ev("document.querySelector('#ov-fate .card.fnone').click()"); await pg.wait_for_timeout(700)
    gun=await ev("!!document.querySelector('#ov-gun.show')")
    print('after 无: gun page', gun)
    if gun: await ev("document.querySelector('#ov-gun .card').click()"); await pg.wait_for_timeout(1500)
    print('run fate:', await ev("__game._ev('JSON.stringify([S.fate, S.maxHp[1], document.getElementById(\"fatep\").textContent])')"))
    # seer refate from bloodmoon
    await ev("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",\"bloodmoon\",\"none\")')"); await pg.wait_for_timeout(1200)
    print('before:', await ev("__game._ev('JSON.stringify([S.fate,S.maxHp[1],S.hp[1]])')"))
    await ev("__game._ev(\"abortCine&&abortCine();S.chips=9;S.phase='enc';S.enc='seer';hideAll();showEncounter()\")"); await pg.wait_for_timeout(600)
    await ev("(()=>{const b=[...document.querySelectorAll('.ov.show button')].find(x=>/重新|命运|refate/.test(x.textContent)&&!/离开/.test(x.textContent));b&&b.click()})()"); await pg.wait_for_timeout(600)
    print('refate cards:', await ev("[...document.querySelectorAll('#ov-fate .card')].map(c=>c.querySelector('.ci').textContent+c.querySelector('b').textContent).join(' | ')"))
    await ev("document.querySelector('#ov-fate .card.fnone').click()"); await pg.wait_for_timeout(800)
    print('after refate:', await ev("__game._ev('JSON.stringify([S.fate,S.maxHp[1],S.hp[1]])')"), await ev("(document.querySelector('.ov.show')||{}).textContent||''"))
    print('errors', errs); await b.close()
asyncio.run(main())

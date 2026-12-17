"""v63: the talent page offers 3 of 5; recently picked talents come up less often."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, json, collections
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__TAL3=true")
    await pg.goto(URL); await pg.wait_for_timeout(1200)
    ev=pg.evaluate
    offer=lambda: ev("[...document.querySelectorAll('#ov-talent [data-t]')].map(b=>b.dataset.t)")
    await ev("__game._ev(\"runCfg={kind:'camp',sys:sysCfg()};hideAll();showTalents()\")"); await pg.wait_for_timeout(1500)
    o1=await offer(); print('offer', o1); await pg.screenshot(path='/tmp/tal63.png')
    # same setup: back and forth keeps the offer
    await ev("__game._ev(\"hideAll();showTalents()\")"); await pg.wait_for_timeout(300); print('again (same setup)', await offer())
    # frequency with history: picked 'eye' 4 times recently
    await ev("localStorage.setItem('br_tal',JSON.stringify(['eye','eye','eye','eye']))")
    c=collections.Counter()
    for _ in range(300):
      await ev("__game._ev('TAL_OFFER=null;hideAll();showTalents()')"); c.update(await offer())
    print('300 offers after picking eye 4×:', dict(c))
    await ev("localStorage.setItem('br_tal','[]')"); c=collections.Counter()
    for _ in range(300):
      await ev("__game._ev('TAL_OFFER=null;hideAll();showTalents()')"); c.update(await offer())
    print('300 offers, no history:', dict(c))
    # pick one -> recorded, run starts
    await ev("__game._ev('TAL_OFFER=null;hideAll();showTalents()')"); o=await offer()
    await ev(f"document.querySelector('#ov-talent [data-t=\"{o[1]}\"]').click()"); await pg.wait_for_timeout(600)
    print('picked', o[1], 'br_tal', await ev("localStorage.getItem('br_tal')"), 'next page:', await ev("[...document.querySelectorAll('.ov.show')].map(e=>e.id).join(',')"))
    print('errors', errs); await b.close()
asyncio.run(main())

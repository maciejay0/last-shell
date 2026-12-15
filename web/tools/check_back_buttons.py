# usage: check_back_buttons.py — opens every screen that has a back button and prints where the button is (it should always be the same spot), then follows it
import asyncio, json
from playwright.async_api import async_playwright
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'))")
    await pg.goto(URL); await pg.wait_for_timeout(1500)
    ev=lambda s: pg.evaluate(s)
    async def state(tag):
        r=await ev("""(()=>{const ov=[...document.querySelectorAll('.ov.show')].pop();if(!ov)return null;const bs=[...ov.querySelectorAll('.uback')];
          const b=bs[0];const r=b&&b.getBoundingClientRect();return {ov:ov.id,n:bs.length,text:b&&b.textContent,x:r&&Math.round(r.x),y:r&&Math.round(r.y),first:ov.firstElementChild===b}})()""")
        print(tag, json.dumps(r,ensure_ascii=False)); return r
    async def back(): await ev("[...document.querySelectorAll('.ov.show')].pop().querySelector('.uback').click()"); await pg.wait_for_timeout(500)
    async def shot(n): await pg.screenshot(path=f'bk_{n}.png')
    # setup flow
    await ev("__game._ev('store.set(\"br_sys\",SYS_ALL)')")
    await ev("__game._ev('runCfg={kind:\"camp\",sys:sysCfg()};showSetup(\"camp\",()=>showTalents())')"); await pg.wait_for_timeout(500)
    await state('setup'); await shot('setup')
    await ev("document.getElementById('su-go').click()"); await pg.wait_for_timeout(600); await state('talent'); await shot('talent')
    await back(); await state('talent->back')
    await ev("document.getElementById('su-go').click()"); await pg.wait_for_timeout(600)
    await ev("document.querySelector('#ov-talent [data-t]').click()"); await pg.wait_for_timeout(600); await state('fate'); await shot('fate')
    await back(); await state('fate->back')
    await ev("document.querySelector('#ov-talent [data-t]').click()"); await pg.wait_for_timeout(600)
    await ev("document.querySelector('#ov-fate [data-f]').click()"); await pg.wait_for_timeout(600); await state('gun'); await shot('gun')
    await back(); await state('gun->back')
    await ev("__game._ev('hideAll();renderMenu()')"); await pg.wait_for_timeout(400)
    # daily + challenges
    await ev("__game._ev('showDaily()')"); await pg.wait_for_timeout(400); await state('daily'); await back(); await state('daily->back')
    await ev("__game._ev('showChallenges()')"); await pg.wait_for_timeout(400); await state('chal'); await back(); await state('chal->back')
    # collection
    await ev("__game._ev('showCollect()')"); await pg.wait_for_timeout(400); await state('collect'); await shot('collect')
    for f,n in [('showCodex()','codex'),('showAch()','ach'),('showCos()','cos'),('showStats()','stats'),('showArcade()','arcade')]:
        await ev(f"__game._ev('{f}')"); await pg.wait_for_timeout(500); await state(n)
        await ev("(()=>{const ov=[...document.querySelectorAll('.ov.show')].pop();ov.scrollTop=1200})()"); await pg.wait_for_timeout(300)
        await state(n+' scrolled'); await shot(n)
        await back(); await state(n+'->back')
    await ev("__game._ev('hideAll();showSettings()')"); await pg.wait_for_timeout(400); await state('settings')
    for i in range(7):
        await ev("document.getElementById('verline').click()"); await pg.wait_for_timeout(120)
    await pg.wait_for_timeout(400); await ev("document.getElementById('ov-hub').scrollTop=99999"); await pg.wait_for_timeout(300); await shot('settings_dev')
    await ev("document.getElementById('dev-unlock').click()"); await pg.wait_for_timeout(400)
    print('unlocked', await ev("__game._ev('[seen.rel.length, ach.length, !!store.get(\"br_dev_backup\",null)]')"))
    await ev("document.getElementById('dev-unlock').click()"); await pg.wait_for_timeout(400)
    print('restored', await ev("__game._ev('[seen.rel.length, ach.length, !!store.get(\"br_dev_backup\",null)]')"))
    # in run: build, rules from build, Esc
    await ev("__game._ev('hideAll()');__game.newRun('pve','eye','chaos','none')"); await pg.wait_for_timeout(500)
    for _ in range(8): await pg.keyboard.press('Space'); await pg.wait_for_timeout(200)
    await pg.wait_for_timeout(800)
    await ev("__game._ev('showBuild()')"); await pg.wait_for_timeout(400); await state('build'); await shot('build')
    await ev("document.getElementById('bd-rules').click()"); await pg.wait_for_timeout(400); await state('rules')
    await ev("document.getElementById('ov-rules').scrollTop=2000"); await pg.wait_for_timeout(300); await shot('rules')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); await state('rules->Esc')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); await state('build->Esc')
    print('errs',errs); await b.close()
asyncio.run(main())

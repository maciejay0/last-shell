"""v54 prologue: plays to the end on its own, the skip button ends it at once, tapping pages through,
a second campaign start does not play it again, and Settings can replay it (Esc closes)."""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = "file://" + os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "index.html"))
LANG = sys.argv[1] if len(sys.argv) > 1 else 'zh'
RUN = "void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",null,\"none\")')"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        pg = await b.new_page(viewport={'width': 390, 'height': 844}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{LANG}'));window.__PRO=true")
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        ev = pg.evaluate
        on = lambda: ev("!!document.getElementById('prologue')")
        state = lambda: ev("__game._ev('JSON.stringify({phase:S&&S.phase,pro:store.get(\"br_pro\",false)})')")
        # 1. plays to the end by itself
        await ev(RUN); t = 0
        while await on() and t < 40: await pg.wait_for_timeout(1000); t += 1
        await pg.wait_for_timeout(1500)
        print('auto: ended after', t, 's', await state())
        # 2. a second campaign start does not play it
        await ev(RUN); await pg.wait_for_timeout(800); print('second start plays it:', await on())
        # 3. skip button
        await ev("__game._ev('store.set(\"br_pro\",false)')"); await ev(RUN); await pg.wait_for_timeout(1500)
        await pg.click('#prologue .pskip'); await pg.wait_for_timeout(1500)
        print('skip button: gone', not await on(), await state())
        # 4. tapping through
        await ev("__game._ev('store.set(\"br_pro\",false)')"); await ev(RUN); n = 0
        while await on() and n < 40: await pg.mouse.click(200, 600); await pg.wait_for_timeout(250); n += 1
        await pg.wait_for_timeout(800); print('tap-through: clicks', n, await state())
        # 5. replay from Settings, Esc closes and Settings stays
        await ev("void __game._ev('hideAll();showSettings()')"); await pg.wait_for_timeout(500)
        await ev("document.getElementById('s-pro').click()"); await pg.wait_for_timeout(1200); r = await on()
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(900)
        print('settings replay:', r, '-> after Esc gone', not await on(), 'settings shown', await ev("document.getElementById('ov-hub').classList.contains('show')"))
        print('errors', errs)
        await b.close()

asyncio.run(main())

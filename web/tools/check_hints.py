"""v57: frozen-turn hint (hand bar, item button, toast), enrage line on the boss card + shoot-button warning, alert note on the cuffs."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__QTE=1")
    await pg.goto(URL); await pg.wait_for_timeout(1200)
    ev=pg.evaluate
    await ev("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",null,\"none\")')"); await pg.wait_for_timeout(600)
    await ev("__game.forceBoss('collector')")
    for _ in range(80):
      if await ev("__game._ev(\"S&&S.phase==='play'&&S.turn===1&&!S.busy&&!document.querySelector('.ov.show,#cine.show,#qte,#ov-tg.show')\")"): break
      await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
      await ev("(()=>{const b=document.querySelector('#ov-tg.show button');if(b)b.click()})()")
    # boss card + rage warn
    await ev("__game._ev(\"S.items[1].cuffs=2;S.items[1].smoke=1;S.saw=1;S.cuffed=0;S.hp[2]=Math.floor(S.maxHp[2]*0.5)+2;S.armor[2]=0;render()\")")
    print('rageh:', await ev("document.getElementById('rageh').textContent"), '| btn warn:', await ev("(document.querySelector('#b-enemy .ragew')||{}).textContent"))
    await pg.screenshot(path='/tmp/v57_rage.png')
    # frozen: simulate the player's turn starting frozen
    await ev("__game._ev(\"S.saw=0;S.freeze=1;S.busy=false;beginTurn(1)\")"); await pg.wait_for_timeout(700)
    await ev("__game._ev(\"tapItem('smoke')\")"); await pg.wait_for_timeout(400)
    print('frozen hand:', await ev("document.getElementById('hand').classList.contains('frozen')"), '| sheet btn:', await ev("(document.getElementById('sh-use')||{}).textContent"), '| status:', await ev("[...document.querySelectorAll('#status .st')].map(s=>s.textContent+(getComputedStyle(s).display==='none'?'(hidden)':''))"))
    await pg.screenshot(path='/tmp/v57_frozen.png')
    # alert on cuffs
    await ev("__game._ev(\"S.noItems=0;S.alert=1;sel=null;render();tapItem('cuffs')\")"); await pg.wait_for_timeout(400)
    print('cuffs sheet:', await ev("document.getElementById('sheet').textContent"))
    print('errors',errs); await b.close()
asyncio.run(main())

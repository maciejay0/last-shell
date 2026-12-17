"""v60: Blind Fire — load shows only the total, unseen live +1 to the demon, unseen blank on yourself +1 item."""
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
    await ev("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"luck\",\"blind\",\"none\")')")
    shot=False
    for _ in range(60):
      await pg.wait_for_timeout(250)
      if not shot and await ev("!!document.querySelector('#layer .lsh')"):
        await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/blind_load.png'); shot=True
        print('load:', await ev("document.querySelector('#layer .lsub').textContent"), await ev("[...document.querySelectorAll('#layer .lsh')].map(e=>e.textContent).join('')"))
      if await ev("__game._ev(\"S&&S.phase==='play'&&S.turn===1&&!S.busy&&!document.querySelector('.ov.show,#cine.show,#qte,#ov-tg.show,#layer .lsh')\")"): break
      await ev("(()=>{const b=document.querySelector('#ov-tg.show button');if(b)b.click()})()")
      if shot: await pg.keyboard.press('Escape')
    print('fate', await ev("__game._ev('S.fate')"), 'log', await ev("__game._ev(\"S.log.map(l=>l.k).filter(k=>k.startsWith('log_load')).join(',')\")"), 'ammo line:', await ev("document.getElementById('ammo').textContent"))
    # preview unknown vs known
    r=await ev("""__game._ev(`(()=>{const i=S.mag.length-1;S.mag[i]=1;S.know[1][i]=0;render();const a=document.getElementById('s-enemy').textContent+' | '+dmgFormula(dmgCalc(1,'enemy'));S.know[1][i]=1;render();const b2=document.getElementById('s-enemy').textContent+' | '+dmgFormula(dmgCalc(1,'enemy'));return a+'  ##  '+b2})()`)""")
    print('preview unseen/seen:', r)
    # unseen live at demon: damage
    h=await ev("__game._ev(\"(()=>{const i=S.mag.length-1;S.mag[i]=1;S.know[1][i]=0;S.mods[i]=null;S.armor[2]=0;S.hp[2]=Math.max(S.hp[2],5);return S.hp[2]})()\")")
    await ev("__game._ev(\"void fire('enemy')\")"); await pg.wait_for_timeout(2500)
    print('unseen live hit: boss hp', h, '->', await ev("__game._ev('S.hp[2]')"))
    async def myturn():
      for _ in range(80):
        if await ev("__game._ev(\"S.phase==='play'&&S.turn===1&&!S.busy&&!document.querySelector('.ov.show,#cine.show,#qte,#layer .lsh,#ov-tg.show')\")"): return True
        await ev("(()=>{const b=document.querySelector('#ov-tg.show button,#ovf button');if(b)b.click()})()")
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
      return False
    print('my turn?', await myturn())
    # unseen blank at self: +1 item
    n0=await ev("__game._ev(\"(()=>{S.mag.push(0);S.mods.push(null);S.gold.push(0);S.know[1].push(0);S.know[2].push(0);return Object.values(S.items[1]).reduce((a,b)=>a+b,0)})()\")")
    await ev("__game._ev(\"void fire('self')\")"); await pg.wait_for_timeout(2000)
    n1=await ev("__game._ev(\"Object.values(S.items[1]).reduce((a,b)=>a+b,0)+(S.ovf||[]).length\")")
    print('unseen blank self: items', n0, '->', n1, await ev("__game._ev(\"S.log.slice(0,3).map(l=>l.k).join(',')\")"))
    # seen blank at self: no item
    print('my turn?', await myturn())
    n0=await ev("__game._ev(\"(()=>{S.mag.push(0);S.mods.push(null);S.gold.push(0);S.know[1].push(2);S.know[2].push(0);return Object.values(S.items[1]).reduce((a,b)=>a+b,0)+(S.ovf||[]).length})()\")")
    await ev("__game._ev(\"void fire('self')\")"); await pg.wait_for_timeout(2000)
    print('seen blank self log:', await ev("__game._ev(\"S.log.slice(0,3).map(l=>l.k).join(',')\")"))
    print('errors',errs); await b.close()
asyncio.run(main())

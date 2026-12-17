"""v58: lucky coin — first 2 live self-shots per duel do nothing (no damage, no special-shell effect); preview and status show uses left."""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__QTE=1")
    await pg.goto(URL); await pg.wait_for_timeout(1200)
    ev=pg.evaluate
    async def idle():
      for _ in range(80):
        if await ev("__game._ev(\"S&&S.phase==='play'&&S.turn===1&&!S.busy&&!document.querySelector('.ov.show,#cine.show,#qte,#ov-tg.show')\")"): return True
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
        await ev("(()=>{const b=document.querySelector('#ov-tg.show button');if(b)b.click()})()")
      return False
    for case in ['plain','deal','saw','poison']:
      await ev("void __game._ev('runCfg={kind:\"camp\"};hideAll();newRun(\"pve\",\"eye\",null,\"none\")')"); await pg.wait_for_timeout(600)
      await ev("__game.applyRelic('coin')"); await idle()
      out=[]
      for k in range(3):
        await idle()
        setup={'plain':'','deal':'S.deal=true;','saw':'S.saw=1;','poison':'S.mods[S.mag.length-1]=\"poison\";'}[case]
        r=await ev(f"__game._ev(`(()=>{{S.mag[S.mag.length-1]=1;S.mods=S.mods||[];S.mods[S.mag.length-1]=null;{setup}S.mag.push(1);S.mods.push(null);S.mag[S.mag.length-1]=1;{setup}S.armor[1]=0;render();const h=S.hp[1];return JSON.stringify({{h,coin:S.coinUsed,rel:!!S.rel.coin,pv:document.getElementById('s-self').textContent,st:[...document.querySelectorAll('#status .st')].slice(0,2).map(e=>e.textContent).join('|')}})}})()`)")
        r=json.loads(r)
        await ev("__game._ev(\"void fire('self')\")"); await pg.wait_for_timeout(2600)
        a=json.loads(await ev("__game._ev(\"JSON.stringify({h:S.hp[1],coin:S.coinUsed,poison:S.poison&&S.poison[1],log:S.log.slice(0,4).map(l=>l.k).join(' ')})\")"))
        out.append(f"shot{k+1}: hp {r['h']}->{a['h']} [btn: {r['pv']} / {r['st']}] coinUsed {a['coin']} poison {a['poison']} [{a['log']}]")
      print(case, 'relic', r['rel']); [print('  ',o) for o in out]
    print(errs); await b.close()
asyncio.run(main())

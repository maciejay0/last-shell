"""the prologue speaks the recorded lines (zh/en/ja), and each beat waits for its clip. pro88.py [URL base]"""
import asyncio,sys
from playwright.async_api import async_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/index.html'
async def main():
    bad=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
        for L in ('zh','en','ja'):
            pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            await pg.add_init_script(f"localStorage.br_lang='\"{L}\"';window.__PRO=true"); await pg.goto(U); await pg.wait_for_timeout(500); await pg.mouse.click(200,600)
            r=await pg.evaluate("""()=>__game._ev(`(async()=>{const o=[],op=voPlay,bl=[];voPlay=(id,x)=>{const t0=performance.now(),r=op(id,x);o.push([id,x,r,Math.round(VO.until-t0)]);return r};const _b=_voiceBlip48;audioInit();
              const cuts=[];let prev=0;const iv=setInterval(()=>{const u=VO.until,n=performance.now();if(prev>n+120&&u===0)cuts.push(Math.round(prev-n));prev=u},30);
              const t0=performance.now();await prologue();clearInterval(iv);return {o,cuts,secs:Math.round((performance.now()-t0)/100)/10}})()`)""")
            ok=len(r['o'])==3 and all(x[2] for x in r['o']) and not r['cuts'] and not errs; bad+=not ok; print(L,'OK' if ok else 'BAD',r,errs)
        # a tap goes on at once and silences the clip
        pg=await b.new_page(viewport={'width':390,'height':844}); await pg.add_init_script("localStorage.br_lang='\"zh\"';window.__PRO=true"); await pg.goto(U); await pg.wait_for_timeout(500)
        r=await pg.evaluate("""()=>__game._ev(`(async()=>{audioInit();const p=prologue();const W=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<600&&VO.until<performance.now();i++)await W(50);const a=VO.until>performance.now();document.querySelector('#prologue .pskip').click();await W(100);const z=VO.until;await p;return [a,z,!!VO.src]})()`)""")
        ok=r==[True,0,False]; bad+=not ok; print('skip','OK' if ok else 'BAD',r); await b.close()
    print('ALL OK' if not bad else f'FAILED {bad}')
asyncio.run(main())

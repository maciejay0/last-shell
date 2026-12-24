"""a run begun in the previous version goes on in the new one. check_old_save.py OLD.html NEW.html"""
import asyncio,sys,random,json
from playwright.async_api import async_playwright
OLD,NEW=['file://'+x for x in sys.argv[1:3]]
async def main():
    bad=0;n=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox","--allow-file-access-from-files"]); 
        for boss in ['butcher','gambler','doctor','tactician','digger','collector','priest','crawler','twins','glutton','weigher','writer','dealer','mimic']:
            for stage in (1,3):
                ctx=await b.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
                await pg.add_init_script("localStorage.br_pro='true';localStorage.br_lang='\"zh\"';window.__SPEED=0;window.__NOEX=true"); await pg.goto(OLD); await pg.wait_for_timeout(200)
                await pg.evaluate("([b,st])=>__game._ev(`(()=>{hideAll();runCfg={kind:'camp'};const R=shuffle(Object.keys(REL)).slice(0,6);newRun('pve','demo','blind','lucky');S.stage=${st};S.order=Array.from({length:6},(_,i)=>S.order[i]||'dealer');S.order[${st-1}]='${b}';R.forEach(r=>applyRelic(r));gen++;abortCine();hideAll();startDuel()})()`)",[boss,stage])
                for _ in range(60):
                    await pg.wait_for_timeout(40)
                    if await pg.evaluate("__game._ev(\"!!(S&&S.loadNo)&&canAct()\")"): break
                    await pg.evaluate("document.querySelectorAll('#ovf button,.ov.show button').forEach((x,i)=>i||x.click())")
                a=await pg.evaluate("__game._ev('JSON.stringify([S.boss.id,S.stage,S.hp,S.maxHp,S.mag,S.rel])')"); await pg.goto(NEW); await pg.wait_for_timeout(250)
                has=await pg.evaluate("!!document.querySelector('#m-cont')"); 
                if has: await pg.evaluate("document.querySelector('#m-cont').click()"); await pg.wait_for_timeout(300)
                z=await pg.evaluate("__game._ev('S&&JSON.stringify([S.boss.id,S.stage,S.hp,S.maxHp,S.mag,S.rel])')")
                await pg.evaluate("__game._ev('window.__BOT=true;1')"); n+=1; good=has and a==z and not errs
                for _ in range(25):
                    await pg.evaluate("(()=>{const e=[...document.querySelectorAll('.ov.show button,#ovf button,#b-self,#b-enemy,#hand .it')].filter(x=>!x.disabled&&x.offsetParent);const x=e[Math.floor(Math.random()*e.length)];if(x)x.click()})()"); await pg.wait_for_timeout(30)
                if errs: good=False
                if not good: bad+=1; print('BAD',boss,stage,has,a,z,errs[:2])
                await ctx.close()
        await b.close()
    print(n,'saves','ALL OK' if not bad else f'BAD {bad}')
asyncio.run(main())

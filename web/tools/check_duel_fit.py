"""nothing on the duel screen may be cut off: every demon × language × screen, first turn and with full hands. check_duel_fit.py [URL]"""
import os, asyncio,sys,collections
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
SZ=[(320,568),(360,640),(390,844),(667,375),(844,390),(932,430),(820,1180),(1280,720)]
async def main():
    bad=collections.OrderedDict(); n=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for L in('zh','en','ja'):
            pg=await b.new_page(viewport={'width':390,'height':844}); await pg.add_init_script(f"localStorage.br_pro='true';localStorage.br_lang='\"{L}\"';window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(300)
            for B in await pg.evaluate("__game._ev('BOSS_IDS.slice()')"):
                await pg.evaluate("b=>__game._ev(`void (hideAll(),runCfg={kind:'camp'},newRun('pve','demo','bloodmoon','longbarrel'),S.sys={fate:true,gun:true,curse:true,qte:false,soul:true},S.tgDone=true,__game.forceBoss('${b}'),S.tgDone=true)`)",B)
                for _ in range(60):
                    await pg.wait_for_timeout(50)
                    if await pg.evaluate("__game._ev(\"!!(S&&S.loadNo)&&!document.querySelector('.ov.show,#qte,#ovf,#cine.show')&&canAct()\")"): break
                    await pg.evaluate("document.querySelectorAll('#ovf button,.ov.show button').forEach((x,i)=>i||x.click())")
                for full in (0,1):
                  if full: await pg.evaluate("__game._ev(`void (ITEMS.slice(0,8).forEach(k=>{S.items[1][k]=2;S.items[2][k]=1}),hide('ov-tg'),render())`)")
                  for w,h in SZ:
                    await pg.set_viewport_size({'width':w,'height':h}); await pg.wait_for_timeout(60); n+=1
                    r=await pg.evaluate("""()=>{const o=[];for(const s of ['#b-self','#b-enemy','#boss','#hand','#controls','#twp','#psm','#crp','#wgp','#glp','#scp']){const e=document.querySelector(s);if(!e||!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom>innerHeight+1)o.push(s+' below +'+Math.round(r.bottom-innerHeight));if(r.right>innerWidth+1)o.push(s+' right +'+Math.round(r.right-innerWidth));
                      if(['#b-self','#b-enemy'].includes(s)){for(const k of e.children){const q=k.getBoundingClientRect();if(q.height&&(q.bottom>r.bottom+1.5||q.top<r.top-1.5))o.push(s+' '+(k.id||k.className||k.tagName)+' cut '+Math.round(Math.max(q.bottom-r.bottom,r.top-q.top)))}}}return o}""")
                    for x in r: bad.setdefault((f'{w}x{h}',x.split(' +')[0].split(' cut')[0]),[]).append(f"{L}/{B}{"*" if full else ""}{x[-4:]}")
            await pg.close()
        await b.close()
    print(n,'screens'); [print(k,len(v),v[:6]) for k,v in bad.items()]; print('ALL OK' if not bad else f'BAD {len(bad)}')
asyncio.run(main())

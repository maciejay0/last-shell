"""Bot runs; damage of every demon live shot on you (raw, before armor). Usage: check_boss_damage.py SECONDS DIFF"""
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
import asyncio, sys, json, collections
from playwright.async_api import async_playwright

SECS=int(sys.argv[1]); DIFF=sys.argv[2]
HOOK="""__game._ev(`(()=>{window.__HD=[];const _d=dmgCalc;dmgCalc=function(pid,tg,real){const r=_d.apply(this,arguments);try{if(real&&isAI(pid)&&tg==='enemy')window.__HD.push([S.boss.id,S.stage,r.dmg,S.boss.phase2?1:0,r.steps.map(s=>s[0]).join(',')])}catch(e){}return r};})()`)"""
async def run(b, i):
    pg=await b.new_page()
    await pg.add_init_script(f"window.__SPEED=0;window.__BOT=true;window.__LOOP=true;window.__KIND='camp';localStorage.setItem('br_diff',JSON.stringify('{DIFF}'))")
    await pg.goto(URL); await pg.evaluate(HOOK)
    await pg.evaluate("window.__game.setCfg({kind:'camp'});window.__game.newRun('pve','eye','chaos','none')")
    await pg.wait_for_timeout(SECS*1000)
    return await pg.evaluate("[window.__HD, (window.__results||[]).length]")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        outs=await asyncio.gather(*[run(b,i) for i in range(4)])
        await b.close()
    hd=[h for o in outs for h in o[0]]; runs=sum(o[1] for o in outs)
    json.dump(hd,open(f'/tmp/bdmg_{DIFF}.json','w'))
    by=collections.defaultdict(list)
    for bid,st,d,p2,steps in hd: by[bid].append(d)
    print(DIFF,'runs',runs,'boss live hits on you',len(hd))
    for bid,ds in sorted(by.items(),key=lambda x:-sum(x[1])/len(x[1])):
        c=collections.Counter(ds); print(f"{bid:10} n={len(ds):4} avg={sum(ds)/len(ds):.2f} max={max(ds)} >=4:{sum(1 for d in ds if d>=4)/len(ds):.0%} dist={dict(sorted(c.items()))}")
asyncio.run(main())

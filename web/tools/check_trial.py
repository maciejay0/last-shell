"""v69 check: trying single demons from the codex leaves progress alone. python3 trial69.py [URL]"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
bad=0
def ck(n,ok,x=''):
    global bad
    if not ok: bad+=1
    print(('ok  ' if ok else 'FAIL'),n,'' if ok else x)
KEYS=['br_save_v23','br_hist_v29','br_stats_v23','br_seen_v23','br_ach_v18','br_new_priest','br_new_crawler','br_new_twins','br_tal']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for lang,w,h in (('zh',390,844),('en',360,640),('ja',844,390),('zh',1280,760)):
            pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.add_init_script("if(!localStorage.br_pro){localStorage.br_pro='true';localStorage.br_lang='\"%s\"';localStorage.br_stats_v23=JSON.stringify({duels:9,runs:4,kills:5,clears:0,best:2,bk:{butcher:2},use:{}});localStorage.br_seen_v23=JSON.stringify({items:['beer'],rel:[],boss:['butcher'],ev:[],fate:[]})}"%lang)
            await pg.goto(URL); await pg.wait_for_timeout(300)
            ev=lambda s: pg.evaluate("s=>__game._ev(s)",s)
            async def js(s): return json.loads(await ev("JSON.stringify("+s+")"))
            snap=lambda: pg.evaluate("k=>JSON.stringify(k.map(x=>localStorage[x]||null))",KEYS)
            # a real campaign save that must survive
            await ev("void (runCfg={kind:'camp'},newRun('pve','eye',null,'none'))")
            for _ in range(60):
                await pg.wait_for_timeout(100)
                if await ev("!!(S&&S.loadNo&&!document.querySelector('#ovf,#qte'))"): break
            await ev("void exitGame()"); await pg.wait_for_timeout(200); s0=await snap(); ck(f'{lang} {w}: there is a campaign save',json.loads(s0)[0])
            mem0=await js("[stats,seen,ach]")
            await ev("void (tabSel.codex='boss',showCollect(),showCodex())"); await pg.wait_for_timeout(200); await pg.screenshot(path=f'/tmp/t69_{lang}{w}_cx.png')
            rows=await js("[...document.querySelectorAll('#ov-codex .trplay')].map(x=>x.dataset.b)"); allb=await js("BOSS_IDS"); ck('every demon but the hidden one can be tried',sorted(rows)==sorted(x for x in allb if x!='pale') and (lambda fr: set(rows[:len(fr)])==fr)({'priest','crawler','twins','glutton','weigher','writer'}-set(await js("seen.boss"))),rows)
            for boss in (['twins','crawler','dealer'] if w==390 else ['priest']):
                await pg.evaluate("b=>document.querySelector(`.trplay[data-b=\"${b}\"]`).click()",boss); await pg.wait_for_timeout(200)
                await pg.evaluate("document.querySelector('[data-k=stage][data-v=\"4\"]').click()")
                await pg.evaluate("document.querySelector('[data-k=diff][data-v=hard]').click();document.querySelector('[data-k=talent][data-v=luck]').click()")
                await pg.screenshot(path=f'/tmp/t69_{lang}{w}_set.png',full_page=False)
                ov=await pg.evaluate("(()=>{const o=document.getElementById('ov-mode');return [o.scrollWidth-o.clientWidth,[...o.querySelectorAll('button,p,.hint')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)]})()"); ck('setup page fits',ov[0]<=0 and not ov[1],ov)
                await pg.evaluate("document.getElementById('tr-go').click()")
                for _ in range(80):
                    await pg.wait_for_timeout(100); await pg.evaluate("(document.querySelector('#ov-tg.show button.go')||{click(){}}).click()")
                    if await ev("!!(S&&S.loadNo&&S.boss)"): break
                st=4
                x=await js("[S.boss.id,S.stage,S.diff,S.talent,Object.values(S.rel).reduce((a,b)=>a+b,0),S.kind,S.fate]"); ck(f'{boss}: right demon, stage, kit',x[:4]==[boss,st,'hard','luck'] and x[4]==st-1 and x[5]=='trial' and x[6] is None,x)
                rel=await js("S.rel")
                await ev("void (unlock(6),save(),saveStats(),S.hp[2]=0,endDuel())"); await pg.wait_for_timeout(500)
                await pg.screenshot(path=f'/tmp/t69_{lang}{w}_end.png'); ck('progress untouched in storage',await snap()==s0)
                await pg.wait_for_function("document.querySelector('#ov-end.show #e-again')",timeout=30000); await pg.evaluate("document.getElementById('e-again').click()"); await pg.wait_for_timeout(900); x=await js("[S.rel,S.boss.id,S.stage]"); ck('same kit again',x==[rel,boss,st],[x,rel])
                await ev("void (S.hp[1]=0,endDuel())"); await pg.wait_for_function("document.querySelector('#ov-end.show')",timeout=30000); await pg.wait_for_timeout(300); rec=await pg.evaluate("k=>localStorage['br_trial:'+k]",f'{boss}|{st}|hard'); ck('own record 1–1',rec=='[1,1]',rec)
                await pg.evaluate("document.getElementById('e-menu').click()"); await pg.wait_for_timeout(300)
                ck('back in the codex, all as before',await js("[stats,seen,ach]")==mem0 and await snap()==s0 and await pg.evaluate("document.getElementById('ov-codex').classList.contains('show')") and await ev("!S&&!TRIAL&&runCfg.kind==='camp'"))
            # leaving in the middle
            await pg.evaluate("document.querySelector('.trplay').click();document.getElementById('tr-go').click()"); await pg.wait_for_timeout(1500); await ev("void exitGame()"); await pg.wait_for_timeout(200)
            ck('left midway: campaign save still there',await snap()==s0 and await js("[stats,seen,ach]")==mem0 and await pg.evaluate("!!document.getElementById('m-cont')"))
            await pg.evaluate("document.getElementById('m-cont').click()"); await pg.wait_for_timeout(500); ck('Continue brings the campaign back',await ev("S&&S.kind==='camp'"))
            ck('no errors',not errs,errs[:3]); await pg.close()
        await b.close(); print('FAILED' if bad else 'ALL OK',bad); sys.exit(1 if bad else 0)
asyncio.run(main())

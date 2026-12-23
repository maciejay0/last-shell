"""v65: at every encounter each option gives something different or has its own cost."""
import asyncio, sys, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); OUT=os.environ.get('OUT','/tmp')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); bad=[]; errs=[]
    def ok(c,m):
      print(('ok   ' if c else 'FAIL ')+m)
      if not c: bad.append(m)
    for lang in ('zh','en','ja'):
      pg=await b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{lang}'));localStorage.setItem('br_pro','true')"); await pg.goto(URL); await pg.wait_for_timeout(900)
      ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
      await ev("runCfg={kind:'camp'},hideAll(),void newRun('pve','luck',null,'none')"); await pg.wait_for_timeout(300)
      await ev("gen++,skipCine(),document.querySelectorAll('#doorcine,#manga,#rcine').forEach(e=>e.remove()),$('cine').classList.remove('show'),0")
      setup="(()=>{gen++;hideAll();S.stage=2;S.phase='enc';S.enc='%s';S.hp[1]=%d;S.maxHp[1]=10;S.chips=%d;S.box=0;S.smithArmor=0;S.pact=0;S.curses=[];S.altar=null;S.rel={leech:1,bag:1};showEncounter()})()"
      snap="(()=>({hp:S.hp[1],max:S.maxHp[1],chips:S.chips,box:S.box,smith:S.smithArmor,rel:Object.values(S.rel).reduce((a,b)=>a+b,0),pick:$('ov-reward').classList.contains('show')?S.rewards.map(x=>REL[x].r):0,txt:$('ov-enc').innerText.slice(0,200)}))()"
      async def act(e,o,hp=5,ch=6):
        await ev(setup%(e,hp,ch)); await ev(f"void resolveEnc('{o}')"); return await ev(snap)
      if lang=='zh':
        r=await act('clinic','heal'); ok(r['hp']==10 and r['chips']==6 and r['pick']==0,'clinic heal: full HP only')
        r=await act('clinic','implant'); ok(r['hp']==5 and len(r['pick'])==3 and set(r['pick'])<={2,4},f'clinic implant: no heal, 3 rare relics {r["pick"]}')
        r=await act('clinic','blood'); ok(r['hp']==3 and r['chips']==11,'clinic blood: -2 HP, +5 chips')
        r=await act('armory','haul'); ok(r['box']==2 and r['hp']==5,'armory haul'); r=await act('armory','search'); ok(r['hp']==3 and r['rel']==3,'armory search: -2 HP, +1 relic'); r=await act('armory','strip'); ok(r['chips']==9,'armory strip: +3 chips')
        r=await act('smith','armor'); ok(r['chips']==3 and r['smith']==1,'smith armor costs 3')
        r=await act('ghost','swaprel'); ok(r['max']==9 and r['rel']==3,f"ghost swap: max HP {r['max']}, relics {r['rel']}"); x={(await act('ghost','allin'))['chips'] for _ in range(14)}; ok(x=={0,18},f'ghost all-in {x}')
        await ev(setup%('clinic',2,0)); ok(await ev("$('ov-enc').querySelector('[data-o=blood]').disabled"),'selling blood is off at 2 HP')
        await ev("S.box=2,S.enc=null,S.phase='play',S.tgDone=true,0"); a=await ev("(()=>{S.armor[1]=0;S.loadNo=0;S.over=false;S.tgDone=true;startLoad();return [S.armor[1],S.box]})()"); ok(a==[1,0],f'haul pays out on the next load {a}')
      for e in ('clinic','armory','smith','ghost'):
        await ev(setup%(e,5,6)); await pg.wait_for_timeout(2200)
        o=await pg.evaluate("(()=>{const v=document.getElementById('ov-enc');return [v.scrollWidth>v.clientWidth+1,[...v.querySelectorAll('.card')].some(c=>c.scrollHeight>c.clientHeight+2)]})()"); ok(o==[False,False],f'{lang} {e}: layout {o}')
        await pg.screenshot(path=f'{OUT}/enc_{e}_{lang}.png')
      await pg.close()
    ok(not errs,'no page errors '+str(errs[:2])); await b.close(); print('FAILED' if bad else 'ALL OK'); sys.exit(1 if bad else 0)
asyncio.run(main())

# usage: check_table_games.py [game,game,...] [stage] [shots] — plays each table game in headless Chrome by clicking at random and prints the state before and after
import asyncio, sys, json
from playwright.async_api import async_playwright
import os
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
SIG={'duel':'butcher','sicbo':'gambler','cups':'doctor','rps':'tactician','straws':'digger','hilo':'collector','bj':'dealer','hands':'mimic','lowcard':'pale','bigsmall':'butcher','coin':'collector','oddeven':'digger'}
games=sys.argv[1].split(',') if len(sys.argv)>1 else list(SIG)
stage=int(sys.argv[2]) if len(sys.argv)>2 else 3
shots=len(sys.argv)>3
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'))")
    await pg.goto(URL); await pg.wait_for_timeout(1200)
    for g in games:
      boss=SIG[g]
      await pg.evaluate(f"window.__TG='{g}';__game.newRun('pve','eye','chaos','none');__game._ev(\"S.stage={stage};S.rel.mark=1\");__game.forceBoss('{boss}')")
      for _ in range(8):
        await pg.keyboard.press('Space'); await pg.wait_for_timeout(250)
      await pg.wait_for_timeout(1500)
      await pg.evaluate("__game._ev(\"S.items[1].beer=2;S.items[1].saw=1;S.chips=5;S.mag=[];S.know={1:[],2:[]};S.loadNo=1;S.tgDone=false;S.over=false;startLoad()\")")
      await pg.wait_for_timeout(700)
      if shots: await pg.screenshot(path=f'/tmp/tg_{g}_a.png')
      before=await pg.evaluate("__game._ev('JSON.stringify({hp:S.hp,max:S.maxHp,chips:S.chips,items:Object.values(S.items[1]).reduce((a,b)=>a+b,0),rel:Object.keys(S.rel),cur:S.curses.slice(),poi:S.poison[1]})')")
      await pg.click('#tg-btns button.go'); await pg.wait_for_timeout(600)
      done=False; mid=False
      for k in range(60):
        st=await pg.evaluate("""(()=>{const a=document.querySelector('#tg-area .tg-res');if(a)return 'res';
          const c=[...document.querySelectorAll('#tg-area .tg-cup, #tg-area .tg-straw:not(.taken), #tg-area .tg-card.pick, #tg-btns button:not([disabled])')];
          const cups=[...document.querySelectorAll('#tg-area .tg-cup')]; const can=cups.length&&cups[0].onclick;
          if(cups.length){ if(can){cups[Math.floor(Math.random()*3)].click();return 'click'} return 'wait'}
          const str=[...document.querySelectorAll('#tg-area .tg-straw:not(.taken)')].filter(e=>e.onclick); if(str.length){str[0].click();return 'click'}
          const cd=[...document.querySelectorAll('#tg-area .tg-card.pick')].filter(e=>e.onclick); if(cd.length){cd[0].click();return 'click'}
          const bt=[...document.querySelectorAll('#tg-btns button:not([disabled])')]; if(bt.length){bt[Math.floor(Math.random()*bt.length)].click();return 'btn'}
          return 'wait'})()""")
        if shots and k==3 and not mid: mid=True; await pg.screenshot(path=f'/tmp/tg_{g}_b.png')
        if st=='res': done=True; break
        await pg.wait_for_timeout(450)
      res=await pg.evaluate("(document.querySelector('#tg-area .tg-res')||{}).textContent+' | '+document.querySelector('#tg-msg').textContent")
      if shots: await pg.screenshot(path=f'/tmp/tg_{g}_c.png')
      await pg.click('#tg-btns button'); await pg.wait_for_timeout(1500)
      after=await pg.evaluate("__game._ev('JSON.stringify({hp:S.hp,max:S.maxHp,chips:S.chips,items:Object.values(S.items[1]).reduce((a,b)=>a+b,0),rel:Object.keys(S.rel),cur:S.curses.slice(),poi:S.poison[1],mag:S.mag.length,load:S.loadNo,ov:document.querySelector(\"#ov-tg\").classList.contains(\"show\")})')")
      print(g, 'done' if done else 'STUCK', res); print('  before',before); print('  after ',after)
    print('errs',errs); await b.close()
asyncio.run(main())

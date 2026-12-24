"""v81: the note beside the special demons — when it is open, folding, the live line, and that it is gone where it does not belong"""
import asyncio, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x)
    if not c: bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.text.startswith('note') else None)
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true');window.__SPEED=0;window.__NOEX=true"); await pg.goto(URL); await pg.wait_for_timeout(500)
    ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
    async def meet(i):
      await ev("runCfg={kind:'camp',sys:sysCfg()}"); await pg.evaluate("d=>{__game.newRun('pve','pack',null,'none');__game._ev('S.tgDone=true');__game.forceBoss(d);__game._ev('S.tgDone=true')}",i); await pg.wait_for_timeout(350); await ev("(()=>{abortCine();if(!S.mag.length){S.tgDone=true;S.busy=false;startLoad()}})()"); await pg.wait_for_timeout(500); await ev("S.busy=false;S.turn=1;S.phase='play';hideAll();render()"); await pg.wait_for_timeout(100)
    cl=lambda: pg.evaluate("document.querySelector('#bnote').className.replace(' wide','').replace(' in','').trim()")
    end=lambda: ev("S.over=false;S.hp[2]=0;endDuel()")
    for i in 'priest crawler twins glutton weigher writer'.split():
      await meet(i); a=await cl(); tx=await pg.evaluate("document.querySelector('#bnote').innerText"); ok(f'{i}: open at the first meeting, three lines and a live one',a=='on' and tx.count('\n')>=6 and '现在' in tx and 'undefined' not in tx and '{' not in tx,tx.split('现在')[-1])
      await end(); await pg.wait_for_timeout(150); ok(f'{i}: gone when the duel is over',await cl()=='')
    await meet('writer'); ok('second meeting: still open',await cl()=='on'); await end(); await pg.wait_for_timeout(100)
    await meet('writer'); ok('third meeting: a tab',await cl()=='on min'); await pg.click('#bnote .tab'); ok('the tab opens it',await cl()=='on')
    await pg.evaluate("document.querySelector('#bnote .cl').click()"); ok('✕ folds it',await cl()=='on min')
    await meet('glutton'); ok('another demon keeps its own count',await cl()=='on'); await pg.evaluate("document.querySelector('#bnote .cl').click()"); await end(); await pg.wait_for_timeout(100); await meet('glutton'); ok('folded once: folded next time',await cl()=='on min',[await cl(),await ev('[noteSeen("glutton"),NOTE.open,NOTE.id,S.phase,S.over,S.loadNo,loadShow64]')])
    await meet('butcher'); ok('an ordinary demon has none',await cl()=='' and not await pg.evaluate("document.body.classList.contains('bnopen')"))
    # the writer's live line follows the script
    await meet('writer'); r=await ev("(()=>{NOTE.open=true;S.sc.acts=[{k:'hy'},{k:'yh'},{k:'hd'}];S.sc.at=-1;S.mag=[0,0,1];S.know[1]=[0,2,1];S.mods=[0,0,0];S.gold=[0,0,0];render();const a=NOTE_NOW.writer()[0];S.sc.acts=[{k:'yh'},{k:'hy'},{k:'hd'}];return [a,NOTE_NOW.writer()[0]]})()"); ok('writer: says whom the live shell is aimed at','打的是你' in r[0] and '打的是他' in r[1],r)
    ok('no errors',not errs,errs[:3]); await b.close(); print('BAD' if bad else 'ALL OK',bad)
asyncio.run(main())

"""v74: throwing items at the Crawler (weight = steps back), its claw at one step, the decoy, the panel."""
import asyncio, sys, json, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); ok=True
def ck(n,c,x=''):
  global ok; ok=ok and bool(c); print('ok  ' if c else 'BAD ',n,x)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    for (w,h,L) in [(390,844,'zh'),(360,640,'en'),(844,390,'ja')]:
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,has_touch=True,is_mobile=True); pg=await c.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); ev=pg.evaluate
      G=lambda s: ev("__game._ev("+json.dumps(s)+")")
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{L}'));localStorage.setItem('br_pro','true');window.__SPEED=0.05"); await pg.goto(URL); await pg.wait_for_timeout(500)
      await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','luck','casino','none');__game.forceBoss('crawler')")
      async def rd():
        for i in range(160):
          await pg.wait_for_timeout(50)
          if await G("!!(S&&!S.busy&&S.turn===1&&S.mag.length&&S.phase==='play'&&canAct())"): return True
      await rd()
      SET="S.busy=false;S.turn=1;S.phase='play';S.noItems=0;for(const k of ITEMS)S.items[1][k]=0;S.items[1].%s=2;S.cr.d=%d;S.cr.lane='floor';S.cr.skin=null;S.cr.plan='%s';S.cr.hit=false;S.hp[1]=8;S.armor[1]=0;S.mag=[true,false,true,false];S.know={1:[0,0,0,0],2:[0,0,0,0]};S.mods=[];render()"
      for k,wt in [('smoke',1),('beer',2),('saw',3),('cuffs',3),('phone',1)]:
        await G(SET%(k,2,'dash')); await ev(f"document.querySelector('#hand [data-k={k}]').click()"); await pg.wait_for_timeout(250)
        txt=await ev("(document.getElementById('sh-throw')||{}).innerText")
        if k=='saw': 
          await pg.screenshot(path=f'/tmp/cr74_{w}.png')
          fit=await ev("(()=>{const r=document.getElementById('sheet').getBoundingClientRect(),b=document.getElementById('sh-throw').getBoundingClientRect();return [r.left>=0&&r.right<=innerWidth&&r.top>=0,Math.round(b.width),Math.round(b.height),document.getElementById('sheet').scrollWidth<=document.getElementById('sheet').clientWidth+1]})()"); ck(f'{w} sheet fits',fit[0] and fit[3],fit)
        await pg.click('#sh-throw'); await pg.wait_for_timeout(900)
        s=json.loads(await G("JSON.stringify([S.cr.d,S.cr.hit,S.items[1].%s,S.busy,S.turn])"%k)); ck(f'{w} throw {k}',s==[2+wt,wt==3,1,False,1],[s,txt])
      await G(SET%('mirror',2,'crawl')); await ev("document.querySelector('#hand [data-k=mirror]').click()"); await pg.wait_for_timeout(150); ck('mirror has no throw',await ev("!document.getElementById('sh-throw')"))
      await G("sel=null;render()"); await G(SET%('beer',6,'crawl')); await ev("document.querySelector('#hand [data-k=beer]').click()"); await pg.wait_for_timeout(150); ck('far: disabled',await ev("document.getElementById('sh-throw').disabled"),await ev("document.getElementById('sh-throw').innerText"))
      # reach: ends its turn one step away → -1 HP; armor takes it; at 1 HP it kills
      n=await G("sel=null;S.cr.plan='crawl';crSteps()")
      for ar,hp,want in [(0,8,[7,0]),(1,8,[8,0])]:
        await G(SET%('beer',1+n,'crawl')); await G(f"S.armor[1]={ar};S.hp[1]={hp};S.turn=2;void crawlTurn()"); await pg.wait_for_timeout(200); await rd(); r=json.loads(await G("JSON.stringify([S.hp[1],S.armor[1],S.cr.d])")); ck(f'claw armor {ar}',r==want+[1],r)
      await G(SET%('beer',2+n,'crawl')); await G("S.turn=2;void crawlTurn()"); await pg.wait_for_timeout(200); await rd(); ck('two steps away: no claw',await G("S.hp[1]===8&&S.cr.d===2"))
      await G(SET%('beer',1+n,'crawl')); await G("render()"); ck('panel warns',await ev("!!document.querySelector('#crp .ph em')"),await ev("document.querySelector('#crp .ph').innerText")); await pg.screenshot(path=f'/tmp/cr74p_{w}.png')
      # decoy: either the skin tears or it goes back
      r=json.loads(await G("(()=>{return JSON.stringify([1])})()")); sk=0; bk=0
      for i in range(12):
        await G(SET%('beer',2,'crawl')); await G("S.cr.skin={lane:'ceil',d:2};S.boss.phase2=true;void crThrow('beer')"); await pg.wait_for_timeout(700); q=json.loads(await G("JSON.stringify([!!S.cr.skin,S.cr.d])")); sk+=q==[False,2]; bk+=q==[True,4]
      ck('decoy either/or',sk+bk==12,[sk,bk])
      # frozen
      await G(SET%('beer',2,'crawl')); await G("S.boss.phase2=false;S.noItems=1;render()"); await ev("document.querySelector('#hand [data-k=beer]').click()"); await pg.wait_for_timeout(100); ck('frozen: no throw',await ev("!document.getElementById('sh-throw')||document.getElementById('sh-throw').disabled"))
      await G("sel=null;S.noItems=0;render()")
      await G(SET%('beer',1+n,'crawl')); await G("S.hp[1]=1;S.turn=2;void crawlTurn()"); await pg.wait_for_timeout(1500); ck('claw at 1 HP ends the duel',await G("S.over"))
      ck('no errors',not errs,errs); await c.close()
    print('ALL OK' if ok else 'FAILED'); await b.close()
asyncio.run(main())

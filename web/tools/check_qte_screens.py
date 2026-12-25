import os, asyncio, sys
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
SZ=[tuple(map(int,x.split("x"))) for x in sys.argv[1:]] or [(390,844),(360,640),(844,390),(960,540),(1024,600),(1280,640),(1280,720),(1024,768)]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); bad=0; tot=0
    for (w,h) in SZ:
      for LANG in ['zh','en','ja']:
        c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,has_touch=True,is_mobile=True); pg=await c.new_page()
        await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{LANG}'));localStorage.setItem('br_pro','true');window.__QWAIT=true;window.__SPEED=0.05")
        await pg.goto(URL); await pg.wait_for_timeout(600); ev=pg.evaluate
        await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','eye','casino','none')"); await pg.wait_for_timeout(2500); await ev("__game._ev('abortCine()')")
        await ev("__game._ev('S.chips=6;S.armor[1]=0;S.items[1].beer=2;S.items[2].beer=2;S.hp[1]=1;S.armor[2]=1')")
        for id in ['shellcatch','rat','crate','chandelier','bet','whisper','knife','dice','needle','check','shovel','snatch','cards','reflect','gaze','sermon','tangle','grab','dice+','cards+','bet+','snatch+','tangle+']:
          await ev("""__game._ev("(()=>{const o=document.getElementById('qte');if(o)o.remove();gen++;const UPV=%s,id='%s',ev=QTE_EV[id],bo=Object.keys(BOSS_QTE).find(b=>BOSS_QTE[b].id===id),d=ev||BOSS_QTE[bo],q={side:ev?'ev':'boss',id,boss:bo};void qte(d.kind,{icon:d.icon,title:(ev?'':t('b_'+bo)+' · ')+t('qt_'+id),desc:t('qd_'+id),boss:!ev,bossv:!ev,n:d.n,id,no:true,up:UPV,stakes:qxStakes(id,UPV)})})()")""" % ("true" if id[-1]=="+" else "false", id.rstrip("+")))
          await pg.wait_for_timeout(260)
          m=await ev("(()=>{const b=document.querySelector('.qbox').getBoundingClientRect(),s=document.querySelector('.qst'),n=document.querySelector('.qno'),cv=document.querySelector('.qcv')||document.querySelector('.qw'),r=e=>{const x=e.getBoundingClientRect();return [Math.round(x.top),Math.round(x.bottom),Math.round(x.width)]};const sm=document.querySelector('.qhd small');return {top:Math.round(b.top),bot:Math.round(b.bottom),st:r(s),no:n&&r(n),cv:r(cv),cut:sm.scrollHeight>sm.clientHeight+2,over:s.scrollWidth>s.clientWidth+1}})()")
          tot+=1
          if m['top']<0 or m['bot']>h or m['cut'] or m['over'] or (m['no'] and m['no'][1]>h): bad+=1; print(w,h,LANG,id,m)
          if (LANG,id) in (('zh','bet+'),('en','cards+'),('ja','cards')): await pg.screenshot(path=f'/tmp/qf_{w}_{LANG}_{id}.png')
        await c.close()
    print('bad',bad,'of',tot); await b.close()
asyncio.run(main())

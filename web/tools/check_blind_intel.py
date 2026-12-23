"""v64.1: Blind Fire gives no free look and never meets the intel school."""
import asyncio, sys, os
from playwright.async_api import async_playwright
URL="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); bad=[]
    pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('br_lang',JSON.stringify('zh'));localStorage.setItem('br_pro','true')"); await pg.goto(URL); await pg.wait_for_timeout(900)
    ev=lambda c: pg.evaluate("c=>__game._ev(c)",c)
    def ok(c,m):
      print(('ok   ' if c else 'FAIL ')+m); 
      if not c: bad.append(m)
    cnt="(()=>{let n=0;for(let i=0;i<150;i++){showFates('%s');if($('ov-fate').querySelector('[data-f=blind]'))n++}hideAll();return n})()"
    await ev("runCfg={kind:'camp'},0"); e=await ev(cnt%'eye'); l=await ev(cnt%'luck'); ok(e==0 and l>10,f'fate page offers Blind Fire: Eagle Eye {e}/150, Luck {l}/150')
    g=await ev("(()=>{const f=x=>{pendingFate=x;let n=0;for(let i=0;i<150;i++){showGunMods(()=>{});if($('ov-gun').querySelector('[data-g=scope]'))n++}hideAll();return n};return [f('blind'),f('glass')]})()"); ok(g[0]==0 and g[1]>10,f'scope mod offered: blind {g[0]}, other {g[1]}')
    await ev("void newRun('pve','luck','blind','none')"); await pg.wait_for_timeout(300)
    r=await ev("(()=>{gen++;const s={};for(let i=0;i<300;i++)rollRelics(3).concat(rollRelics(1,{legend:true})).forEach(x=>s[x]=1);const f=Object.keys(s).filter(x=>relTags(x).includes('intel'));S.fate='glass';const s2={};for(let i=0;i<300;i++)rollRelics(3).forEach(x=>s2[x]=1);S.fate='blind';return [f,Object.keys(s).length,Object.keys(s2).filter(x=>relTags(x).includes('intel')).length,soulList().map(x=>x[0])]})()")
    ok(set(r[0])<={'gunsmith'} and r[2]>5 and 'insight' not in r[3],f'blind run relics: intel {r[0]}, pool {r[1]}; other fate sees {r[2]} intel relics; soul {r[3]}')
    k=await ev("(()=>{const o=[];for(const t of ['luck','pack']){for(let i=0;i<20;i++){S.talent=t;S.rel={};S.curses=[];S.boss.id='collector';S.boss.elite=null;S.tgDone=true;S.over=false;S.duelEv='normal';S.loadNo=1;startLoad();o.push(S.know[1].filter(x=>x).length)}}return Math.max(...o)})()"); ok(k==0,f'shells seen for free in a blind load: {k}')
    m=await ev("(()=>{S.rel={mark:1};S.fate='glass';const c=()=>{let n=0;for(let i=0;i<150;i++){showFates(S.talent,()=>{});if($('ov-fate').querySelector('[data-f=blind]'))n++}hideAll();return n};const a=c();S.rel={};return [a,c()]})()"); ok(m[0]==0 and m[1]>10,f'seer re-roll offers blind: with an intel relic {m[0]}, without {m[1]}')
    ok(not errs,'no page errors '+str(errs[:2])); await b.close(); print('FAILED' if bad else 'ALL OK'); sys.exit(1 if bad else 0)
asyncio.run(main())

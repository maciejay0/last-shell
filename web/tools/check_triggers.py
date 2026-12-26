"""v64: every trigger writes a chip on the table, and item draws are halved."""
import asyncio, sys, os
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
OUT=os.environ.get('OUT','/tmp')
bad=[]
def ok(c,m):
    print(('ok   ' if c else 'FAIL ')+m)
    if not c: bad.append(m)
SETUP="""runCfg={kind:"camp"};hideAll();newRun("pve","%s","%s","%s")"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    async def page(W=390,H=844,lang='zh'):
      pg=await b.new_page(viewport={'width':W,'height':H}); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)))
      await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{lang}'));localStorage.setItem('br_pro','true')")
      await pg.goto(URL); await pg.wait_for_timeout(900); return pg
    ev=lambda pg,c: pg.evaluate("c=>__game._ev(c)",c)
    # ---- the deal
    pg=await page()
    await ev(pg,"void ("+(SETUP%('eye','none','none')).replace(';',',').replace('runCfg=','runCfg=')+")"); await pg.wait_for_timeout(300)
    r=await ev(pg,"""(()=>{const out={};const sum=p=>Math.max(0,dealParts(p).reduce((a,x)=>a+x[2],0));
      for(const d of ['easy','normal','hard']){S.diff=d;S.talent='eye';S.fate=null;S.gunmod='none';S.curses=[];S.rel={};S.boss.id='doctor';S.boss.elite=null;S.stage=1;S.rules={};out[d]=[1,2,3].map(n=>{S.loadNo=n;return [sum(1),sum(2)]})}
      S.diff='normal';S.talent='pack';S.fate='chaos';S.rel={bag:2};out.full=[1,2].map(n=>{S.loadNo=n;return sum(1)});
      S.talent='eye';S.fate=null;S.rel={};S.gunmod='longbarrel';S.curses=['ctime'];S.hexOn=true;out.low=[1,2].map(n=>{S.loadNo=n;return sum(1)});return out})()""")
    ok(r['easy']==[[2,1],[1,1],[1,1]],'easy deal '+str(r['easy'])); ok(r['normal']==[[2,1],[1,1],[1,1]],'normal deal '+str(r['normal'])); ok(r['full']==[5,3],'stacked bonuses '+str(r['full'])); ok(r['low']==[0,0],'stacked maluses '+str(r['low']))
    await pg.close()
    # ---- chips appear for a loaded build
    for (W,H,lang) in [(390,844,'zh'),(360,640,'zh'),(844,390,'zh'),(1280,760,'zh'),(1180,820,'zh'),(390,844,'en'),(360,640,'ja')]:
      pg=await page(W,H,lang)
      await ev(pg,"window.__QTE=0,runCfg={kind:'camp'},hideAll(),void newRun('pve','martyr','chaos','bigmag')"); await pg.wait_for_timeout(300)
      await ev(pg,"""S.tgDone=true,S.over=false,S.curses=['cblood','ctime','csoul'],S.rel={thirdeye:1,prophet:1,slaughter:1,overkill:1,leech:1,thorns:1,hollow:1,gunsmith:1},gen++,skipCine(),void 0""")
      await ev(pg,"hideAll(),$('cine').classList.remove('show'),document.querySelectorAll('#doorcine,#manga,#rcine').forEach(e=>e.remove()),S.loadNo=0,S.boss.id='doctor',setBoss('doctor'),S.busy=false,S.items={1:emptyInv(),2:emptyInv()},void startLoad()")
      first=await ev(pg,"$('trigs').children.length")
      
      for _ in range(60):
        await pg.wait_for_timeout(250)
        if await ev(pg,"$('trigs').children.length"): break
      await pg.wait_for_timeout(1300)
      n=await ev(pg,"$('trigs').children.length"); log=await ev(pg,"S.trigs.map(e=>e.s+' | '+e.x)")
      box=await pg.evaluate("""()=>{const T=document.querySelector('#table').getBoundingClientRect(),q=s=>{const e=document.querySelector(s);if(!e||!e.offsetParent)return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null};const g=q('#trigs'),h=['#turn','.mag','#evt','#fatep','#status'].map(s=>[s,q(s)]);
        const hit=h.filter(([s,r])=>r&&g&&r.left<g.right-1&&r.right>g.left+1&&r.top<g.bottom-1&&r.bottom>g.top+1).map(x=>x[0]);return {hit,out:g?g.bottom>T.bottom:null,h:g&&Math.round(g.height),T:Math.round(T.height)}}""")
      await pg.screenshot(path=f'{OUT}/tr_{W}x{H}_{lang}.png')
      if W==390 and lang=='zh': print('\n'.join('     '+x for x in log))
      ok(first==0,f'{W}x{H} {lang}: held back while the load plays'); ok(n>=1,f'{W}x{H} {lang}: chips on the table {n}'); ok(not box['hit'] and not box['out'],f'{W}x{H} {lang}: layout {box}')
      ok(len(log)>=8 and not any('undefined' in x or 'tx_' in x or 'tk_' in x or '{' in x for x in log),f'{W}x{H} {lang}: texts filled ({len(log)})')
      # a boosted shot
      await ev(pg,"TRQ=[],$('trigs').innerHTML='',S.busy=false,S.turn=1,S.phase='play',S.deal=false,S.mag[S.mag.length-1]=1,S.boss.phase2=true,S.maxHp[2]=S.hp[2]=20,S.hp[1]=5,void fire('enemy')"); await pg.wait_for_timeout(3600)
      log=await ev(pg,"S.trigs.slice(-8).map(e=>e.s+' | '+e.x)")
      if W==390: print('     shot:',log)
      ok(any('=' in x for x in log),f'{W}x{H} {lang}: damage formula shown')
      await pg.screenshot(path=f'{OUT}/trs_{W}x{H}_{lang}.png')
      await ev(pg,"void showBuild()"); await pg.wait_for_timeout(300); await pg.evaluate("document.querySelector('.trlog').scrollIntoView()"); 
      ok(await ev(pg,"$('ov-build').querySelectorAll('.trlog p').length")>=8,f'{W}x{H} {lang}: history on the build page')
      if W==390: await pg.screenshot(path=f'{OUT}/trb_{lang}.png')
      ok(not pg.errs,f'{W}x{H} {lang}: no page errors {pg.errs[:2]}'); await pg.close()
    # ---- no source lacks a name in any language, and every key in the map has a text
    pg=await page()
    miss=await ev(pg,"""(()=>{const m=[];for(const L of ['zh','en','ja']){for(const k in TRIG_LOG)if(!TEXT[L][k])m.push(L+':'+k);for(const k in TK_COL)if(!TEXT[L]['tk_'+k])m.push(L+':tk_'+k);for(const k in TEXT.zh)if(/^tx_/.test(k)&&!TEXT[L][k])m.push(L+':'+k)}return m})()""")
    ok(not miss,'all trigger texts exist in three languages '+str(miss[:12]))
    await b.close()
  print('FAILED '+str(len(bad)) if bad else 'ALL OK'); sys.exit(1 if bad else 0)
asyncio.run(main())

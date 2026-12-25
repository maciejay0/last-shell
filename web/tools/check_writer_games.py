"""v85: the two games of the Last-Page Writer. The plot: scene 1 is given, only the next scene is accepted, the last one places itself.
Guess the script: every prop is coloured by itself, green ones stay, grey ones leave the tray, three tries. mg85.py [URL]"""
import os, asyncio,sys,random
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html")); bad=[]
def ok(n,c,x=''):
    print('ok ' if c else 'BAD',n,x); c or bad.append(n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(viewport={'width':390,'height':844}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("localStorage.br_pro='true';localStorage.br_lang='\"zh\"';window.__SPEED=0.2"); await pg.goto(URL); await pg.wait_for_timeout(400)
    ev=lambda s,*a: pg.evaluate("s=>__game._ev(s)",s)
    r=await ev("""(()=>{const out=[];for(let q=0;q<400;q++){const G=MG.plot,g={e:1000,t0:0,end(r){this.ended=r;this.endE=this.e}};G.init(g);const wrong=q%4;let w=0,st=0,left=[];
      while(!g.ended&&st++<60){if(g.nxt){g.e=g.nxt;G.step(g);continue}const need=g.at,i=g.o.indexOf(need),j=g.o.findIndex(k=>k>need);if(w<wrong&&j>=0){const b0=g.bad;G.tap(g,j);w++;if(g.bad!==b0+1)out.push('wrong tap not counted');continue}G.tap(g,i)}
      const want=wrong===0?'perfect':wrong<3?'good':'fail';if(g.ended!==want)out.push(wrong+' wrong: '+g.ended)}return [...new Set(out)]})()"""); ok('plot: 0 wrong perfect, 1-2 good, 3 fail',r==[],r)
    r=await ev("(()=>{const G=MG.plot,g={e:0,end(r){this.ended=r}};G.init(g);const hits=new Set();for(let x=0;x<300;x+=2)for(let y=0;y<200;y+=4){g.o=[1,2,3];g.at=1;g.nxt=0;g.bad=0;g.ended=0;g.fly=null;const b=g.bad;G.down(g,x,y);if(g.at>1||g.bad>b)hits.add(y<104?'top':'card')}return [...hits]})()"); ok('plot: only the loose pictures react',r==['card'],r)
    wins=0; seen=set()
    for k in range(40):
      await ev("void(hideAll(),tgPractice('script'))"); await pg.wait_for_function("window.__scr&&document.querySelector('.tg-sc .p')"); tries=0
      sec=await pg.evaluate("__scr.sec"); 
      while await pg.evaluate("!!document.querySelector('.tg-sc .p')"):
        for i in range(3):
          if (await pg.evaluate("__scr.cur()"))[i]: continue
          en=await pg.evaluate("[...document.querySelectorAll('.tg-sc .p button:not(:disabled)')].map(b=>b.dataset.x)"); x=random.choice(en); await pg.evaluate("x=>[...document.querySelectorAll('.tg-sc .p button')].find(b=>b.dataset.x===x).click()",x)
          if not await pg.evaluate("!!document.querySelector('.tg-sc .p')"): break
        tries+=1
        cls=await pg.evaluate("[...document.querySelectorAll('.tg-sc .r')].filter(r=>!r.querySelector('.e,button')).map(r=>[...r.children].map(i=>[i.textContent,i.className]))")
        for g in cls:
          for i,(x,c) in enumerate(g):
            want='y' if x==sec[i] else 'm' if x in sec else 'n'; seen.add(want)
            if c!=want: ok('colour',False,(x,c,want))
        if await pg.evaluate("!!document.querySelector('.tg-sc .p')"):
          cur=await pg.evaluate("__scr.cur()"); last=[x for x,_ in cls[-1]]
          if any((cur[i]==sec[i])!=(last[i]==sec[i]) for i in range(3)): ok('green stays',False,(cur,last,sec))
          dis=await pg.evaluate("[...document.querySelectorAll('.tg-sc .p button.n')].map(b=>b.dataset.x)")
          if any(x in sec for x in dis) or any(x not in sec and x not in dis for g in cls for x,_ in g): ok('grey leaves',False,(dis,sec))
      if tries>3: ok('three tries',False,tries)
      wins+=last_ok if (last_ok:=await pg.evaluate("__scr.sec.every((x,i)=>{const r=[...document.querySelectorAll('.tg-sc .r')].pop();return r.children[i].textContent===x})")) else 0
    ok('script: 40 games, colours, green stays, grey leaves, at most 3 tries',True,f'random player won {wins}/40, seen {sorted(seen)}')
    r=[]
    for k in range(60):
      await ev("void(hideAll(),tgPractice('script'))"); await pg.wait_for_function("document.querySelector('.tg-sc .p')"); r.append(await pg.evaluate("__scr.sec.map(x=>[...document.querySelectorAll('.tg-sc .p button')].findIndex(b=>b.dataset.x===x)).join('')"))
    ok('the answer is not given away by the order of the tray',len(set(r))>20 and r.count('012')<8,(len(set(r)),r.count('012')))
    # taking a prop back
    await ev("void(hideAll(),tgPractice('script'))"); await pg.wait_for_function("document.querySelector('.tg-sc .p')"); await pg.click('.tg-sc .p button:nth-child(1)'); a=await pg.evaluate("__scr.cur()"); await pg.click('.tg-sc .r.on [data-c="0"]'); c=await pg.evaluate("__scr.cur()"); ok('tap a filled box: the prop comes back',a[0] and not c[0],(a,c))
    print('errors',errs[:3]); await b.close(); print('ALL OK' if not bad and not errs else f'BAD {bad}')
asyncio.run(main())

"""every full-screen page × language × screen: nothing wider than the screen, no text cut inside a button or card, the last button can be reached. check_pages_fit.py [URL]"""
import os, asyncio,sys,collections
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
SZ=[(320,568),(360,640),(390,844),(667,375),(844,390),(820,1180),(1280,720)]
RUN="hideAll();runCfg={kind:'camp'};newRun('pve','demo','casino','lucky');S.tgDone=true;abortCine();gen++;S.busy=false;hideAll();"
P={'menu':'hideAll();renderMenu()','talents':'hideAll();showTalents()','fates':"hideAll();showFates('demo',()=>{})",'gunmods':'hideAll();showGunMods(()=>{})','setup':"hideAll();showSetup('camp',()=>{})",'chal':'hideAll();showChallenges()','daily':'hideAll();showDaily()',
 'arcade':'hideAll();showArcade()','ach':'hideAll();showAch()','codex':'hideAll();showCodex()','collect':'hideAll();showCollect()','cos':'hideAll();showCos()','rules':'hideAll();showRules()','settings':'hideAll();showSettings()','stats':'hideAll();showStats()','trial':"hideAll();showTrial('writer')",
 'build':RUN+"Object.keys(REL).slice(0,14).forEach(r=>S.rel[r]=1);Object.keys(CURSES).slice(0,3).forEach(c=>addCurse(c));showBuild()",'reward':RUN+"S.phase='reward';S.after='stage';S.rewards=rollRelics(3);showReward()",'route':RUN+"S.phase='route';showRoute()",'melt':RUN+"Object.keys(REL).slice(0,9).forEach(r=>S.rel[r]=1);showMelt()"}
JS=r"""()=>{const o=[],W=innerWidth,H=innerHeight,ov=[...document.querySelectorAll('.ov.show')].pop();if(!ov)return ['no page'];
const sc=ov.scrollWidth>ov.clientWidth+1;if(sc)o.push('page wider +'+(ov.scrollWidth-ov.clientWidth));
for(const e of ov.querySelectorAll('button,.card,.row2,h1,h2,p,.chip')){if(!e.offsetParent)continue;const cs=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width||cs.opacity==='0')continue;const nm=(e.id||e.className||e.tagName).toString().split(' ').slice(0,2).join('.');
 let hs=false;for(let p=e.parentElement;p&&p!==ov;p=p.parentElement){const c=getComputedStyle(p);if(/(auto|scroll|hidden)/.test(c.overflowX))hs=true}
 if(!hs&&(r.right>W+1.5||r.left<-1.5))o.push(nm+' off side');
 if(e.matches('button,.card,.row2')&&cs.overflow!=='auto'){for(const k of e.querySelectorAll('*')){if(k.childElementCount||!k.textContent.trim())continue;const kc=getComputedStyle(k);if(kc.position==='absolute'||kc.display==='none')continue;const g=document.createRange();g.selectNodeContents(k);const q=g.getBoundingClientRect();if(!q.height)continue;if(q.bottom>r.bottom+2||q.top<r.top-2||q.right>r.right+2||q.left<r.left-2){let ell=false;for(let p=k;p&&p!==e.parentElement;p=p.parentElement)if(getComputedStyle(p).textOverflow==='ellipsis'||getComputedStyle(p).overflow!=='visible')ell=true;if(!ell)o.push(nm+' text out: '+k.textContent.trim().slice(0,24))}}}}
const bs=[...ov.querySelectorAll('button')].filter(e=>e.offsetParent);if(bs.length){const l=bs[bs.length-1];l.scrollIntoView({block:'nearest'});const r=l.getBoundingClientRect();if(r.bottom>H+2||r.top<-2)o.push('last button out of reach '+(l.id||l.className))}
return [...new Set(o)].slice(0,4)}"""
async def main():
    bad=collections.OrderedDict();n=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        async def lang(L):
            nonlocal n
            pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); await pg.add_init_script(f"localStorage.br_pro='true';localStorage.br_lang='\"{L}\"';window.__SPEED=0;window.__NOEX=true;window.__SHOP=1"); await pg.goto(URL); await pg.wait_for_timeout(400)
            enc=await pg.evaluate("__game._ev('Object.keys(ENC)')"); PP=dict(P); [PP.__setitem__('enc:'+e,RUN+f"S.chips=99;S.phase='enc';S.altar=null;S.enc='{e}';showEncounter()") for e in enc]
            ids=await pg.evaluate("__game._ev('Object.keys(REL)')"); [PP.__setitem__('rel:'+'+'.join(ids[i:i+3]),RUN+f"S.after='stage';S.phase='reward';S.rewards={ids[i:i+3]};showReward()") for i in range(0,len(ids),3)]
            for k,c in PP.items():
                if len(sys.argv)>2 and not k.startswith(sys.argv[2]): continue
                for w,h in ([(320,568),(667,375)] if k.startswith('rel:') else SZ):
                    await pg.set_viewport_size({'width':w,'height':h})
                    try: await pg.evaluate("c=>__game._ev(`void(()=>{${c}})()`)",c)
                    except Exception as e: bad.setdefault((k,'JS '+str(e)[:160]),[]).append(L); break
                    await pg.wait_for_timeout(1300 if k=='route' else 420); n+=1
                    for x in await pg.evaluate(JS): bad.setdefault((k,x),[]).append(f"{L}/{w}x{h}")
            for e in set(errs): bad.setdefault(('error',e),[]).append(L)
            await pg.close()
        await lang('zh'); await lang('en'); await lang('ja'); await b.close()
    print(n,'pages'); [print(k,len(v),v[:7]) for k,v in bad.items()]; print('ALL OK' if not bad else f'BAD {len(bad)}')
asyncio.run(main())

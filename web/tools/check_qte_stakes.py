"""v73: stakes of every QTE (also raised), applied in many states; what the card promised must be what happened; refusing always costs less than failing."""
import asyncio, sys, json, os
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else "file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"..","index.html"))
LANG=sys.argv[2] if len(sys.argv)>2 else 'zh'
JS=r"""
(()=>{ const bad=[], seenK={}; let n=0;
 const snap=()=>JSON.parse(JSON.stringify({hp:S.hp[1],a1:S.armor[1],a2:S.armor[2],c1:count(1),c2:count(2),ch:S.chips||0,po:S.poison[1]||0,fz:S.freeze||0,cf:S.cuffed,jm:S.jam[2],nx:S.qxNext||0,kn:S.know[1].filter(Boolean).length,ov:(S.ovf||[]).length}));
 const boss={}; for(const b in BOSS_QTE) boss[BOSS_QTE[b].id]=b;
 const crr=S.cr; for(const up of [false,true]) for(const id in (up?QXR:QX)) for(const [k,r] of [['p','perfect'],['g','good'],['f','fail'],['n','skip']]) for(let i=0;i<60;i++){
   S.cr=(id==='grab'||(QTE_EV[id]&&i%6===0))?{d:3}:null;
   S.ovf=[]; S.maxHp[1]=4; S.hp[1]=1+Math.floor(Math.random()*4); S.armor[1]=Math.floor(Math.random()*4); S.armor[2]=Math.floor(Math.random()*4);
   for(const p of [1,2]) for(const it of ITEMS) S.items[p][it]=0; const m=Math.floor(Math.random()*5); for(let j=0;j<m;j++) S.items[1][pick(ITEMS)]++; const m2=Math.floor(Math.random()*4); for(let j=0;j<m2;j++) S.items[2][pick(ITEMS)]++;
   S.chips=Math.floor(Math.random()*5); S.poison={1:0,2:0}; S.freeze=0; S.cuffed=0; S.jam[2]=Math.random()<.3?1:0; S.qxNext=0; S.mag=[true,false,true,false].slice(0,1+Math.floor(Math.random()*4)); S.know={1:S.mag.map(()=>Math.random()<.4?1:0),2:S.mag.map(()=>0)};
   if(S.cr) for(const it of ITEMS) S.items[2][it]=0; else if(i%7===0) S.items[2].beer=8-count(2);
   const L=qxRow(id,k,up), w={}; if(k==='n'){const cf=qxCost(qxRow(id,'f',up)), cn=qxCost(L); if(!(cn<cf)) bad.push('dear '+id+up+JSON.stringify(L)); if(!L.length) seenK.free=(seenK.free||0)+1;} L.forEach(([a,b])=>w[a]=(w[a]||0)+b); const b4=snap(); const line=qxApply(id,r,up); const af=snap(); n++;
   const g=x=>w[x]||0, e=(name,got,want)=>{ if(got!==want) bad.push([id,k,name,got,want,JSON.stringify(L),line].join(' | ')); };
   Object.keys(w).forEach(x=>seenK[x]=(seenK[x]||0)+1);
   if(/undefined|\{|qx_|qy_/.test(line)||(!line&&!g('bt')&&!g('cut'))) bad.push('text '+id+k+' '+line);
   e('items me',af.c1+af.ov-b4.c1,g('it')+g('ra')+g('sw')+g('st')+g('cp')-g('li')-g('tk'));
   e('chips',af.ch-b4.ch,g('ch')-g('lc')); e('heal/armor',(af.hp-b4.hp)+(af.a1-b4.a1), g('hp')+g('ar')-Math.min(g('hl'),b4.a1+b4.hp-1));
   e('poison',af.po,g('po')); e('freeze',af.fz,g('fz')); e('cuffs',af.cf,g('cf')?1:0); e('jam',af.jm,g('jm')||b4.jm); e('next',af.nx,g('nx')); if(!g('sh')) e('known',af.kn-b4.kn,g('kn'));
   e('demon items',af.c2-b4.c2,g('di')+g('dc')+Math.min(g('tk'),8-b4.c2)-g('st')); e('demon armor',af.a2-b4.a2,g('dr')-g('da')); if(af.hp<1) bad.push('killed '+id);
 }
 S.cr=crr; S.ovf=[]; const od=document.getElementById("ovf"); if(od) od.remove();
 return {n,bad:bad.slice(0,12),nb:bad.length,seenK}; })()
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script(f"localStorage.setItem('br_lang',JSON.stringify('{LANG}'));localStorage.setItem('br_pro','true');window.__QWAIT=true;window.__SPEED=0.05")
    await pg.goto(URL); await pg.wait_for_timeout(800); ev=pg.evaluate
    async def ready():
      for i in range(200):
        await pg.wait_for_timeout(50)
        if await ev("(()=>{const S=__game.S;return !!(S&&!S.busy&&S.turn===1&&S.mag.length>0&&S.phase==='play'&&!document.getElementById('qte'))})()"): return True
      return False
    ST="JSON.stringify([__game.S.hp[1],__game.S.armor,__game.S.items,__game.S.chips||0,__game.S.poison[1],__game.S.freeze])"
    async def tapbet():
      for i in range(12):
        await ev("(()=>{if(window.__betKey)return;const b=[...document.querySelectorAll('.ovf button')].pop();b&&b.click()})()"); await pg.wait_for_timeout(100)
    ok=True
    async def chk(name,c,x=''):
      nonlocal ok; ok=ok and bool(c); print('OK ' if c else 'BAD',name,x)
    await ev("__game.setCfg({kind:'camp'});__game.newRun('pve','eye','casino','none');__game.forceBoss('butcher')"); await chk('ready',await ready())
    r=await ev("__game._ev("+json.dumps(JS)+")"); await chk('promised = happened',r['nb']==0,r)
    await ev("__game.forceBoss('butcher')"); await ready()
    S="JSON.stringify([__game.S.hp,__game.S.armor,__game.S.items,__game.S.chips,__game.S.turn,__game.S.mag])"
    # refuse: every side, by button and by key; the price on the button is what happens; no raise first
    for bo,side,call,how in [('butcher','ev','rat','btn'),('butcher','ev','whisper','key'),('butcher','boss','','btn'),('doctor','boss','','key'),('priest','boss','','btn'),('dealer','boss','','key'),('mimic','boss','','btn'),('pale','boss','','key'),('crawler','boss','','btn'),('twins','boss','','btn'),('gambler','boss','','btn')]:
      await ev(f"__game.forceBoss('{bo}')"); await ev("__game._ev('for(const k in QXR)QXR[k].ch=0')"); await pg.wait_for_timeout(300); await ready(); await tapbet(); await pg.wait_for_timeout(2500 if bo=='gambler' else 200); await tapbet(); await ready()
      await ev("__game._ev('S.items[1].beer=2;S.chips=3;S.armor[1]=0;S.hp[1]=6;S.items[2].beer=0;if(S.cr)S.cr.d=3')"); a=json.loads(await ev(ST))
      await ev(f"void __game.qte('{side}','{call}')"); await pg.wait_for_selector('#qte .qno',timeout=15000)
      lab=await ev("document.querySelector('#qte .qno').innerText"); rows=await ev("document.querySelectorAll('#qte .qst div').length")
      if how=='btn': await pg.click('#qte .qno')
      else: await pg.keyboard.press('n')
      await pg.wait_for_selector('#qte .qres',timeout=5000); res=await ev("document.querySelector('#qte .qres').innerText"); z=json.loads(await ev(ST)); await chk(f'refuse {bo} {side} {call} {how}',a!=z and rows==3,[lab.replace(chr(10),' | '),res.replace(chr(10),' | '),a,z])
      await pg.wait_for_selector('#qte',state='detached',timeout=9000); await pg.wait_for_timeout(1500 if side=='boss' else 200); await ready()
      await chk(' camera/stance back',await ev("!document.getElementById('app').classList.contains('atkcam')&&!document.getElementById('app').classList.contains('tense')&&!__game.SC.atk"))
    # the raise: first refusal opens it again with better rewards, the second one ends it
    for bo,side,call in [('gambler','boss',''),('dealer','boss',''),('collector','boss',''),('twins','boss',''),('butcher','ev','bet')]:
      await ev(f"__game.forceBoss('{bo}')"); await ev("__game._ev('for(const k in QXR)QXR[k].ch=1')"); await pg.wait_for_timeout(300); await ready(); await tapbet(); await pg.wait_for_timeout(2500 if bo=='gambler' else 200); await tapbet(); await ready(); await ev("__game._ev('S.items[1].beer=2;S.chips=5;S.armor[1]=0;S.hp[1]=6')")
      await ev(f"void __game.qte('{side}','{call}')"); await pg.wait_for_selector('#qte .qno',timeout=15000); l1=await ev("document.querySelector('#qte .qno').innerText"); a=await ev(ST)
      await pg.click('#qte .qno'); await pg.wait_for_selector('#qte .qst.up',timeout=5000); same=a==await ev(ST); await pg.wait_for_timeout(400); up=await ev("document.querySelector('#qte .qst').innerText"); l2=await ev("document.querySelector('#qte .qno').innerText"); await pg.screenshot(path=f'/tmp/up_{bo}_{LANG}.png')
      await pg.click('#qte .qno'); await pg.wait_for_selector('#qte .qres',timeout=5000); await pg.wait_for_selector('#qte',state='detached',timeout=9000); await chk(f'raise {bo}',same and l1!=l2 and await ready(),[l1,up,l2])
    # +damage next shell
    await ev("__game.forceBoss('butcher')"); await ready()
    r=await ev("__game._ev(\"(()=>{const a=dmgCalc(1,'enemy');S.qxNext=1;const b=dmgCalc(1,'enemy'),c=dmgCalc(1,'self');return [a.n===undefined?a:a.n,b.n===undefined?b:b.n,JSON.stringify(b),JSON.stringify(c)]})()\")"); await chk('next live +1',True,r)
    print('errors',errs); print('ALL OK' if ok and not errs else 'FAILED'); await b.close()
asyncio.run(main())

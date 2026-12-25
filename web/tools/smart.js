/* v86 a player who knows what his relics do (simulators only): forges junk, fills combos, smokes for armor, cuffs before a likely shot, and weighs self / demon by what each is worth right now. The odds and the rules are the game's. */
const K86=window.__K86||{k:2.2,item:0.7,safe:1.4};
const once86=k=>!(S.once&&S.once.n===(S.totLoads||0)&&S.once[k]);
const TV86=()=>{const hp=S.hp[1],mx=S.maxHp[1],ar=S.armor[1]<3,op=count(2);return {smoke:hp<mx?1.6+(R('chain')?0.8:0):(R('ashtray')&&ar)||(R('alcohol')&&ar)?1.4:0.9,pills:hp<=mx-2?1.1+(R('pharma')?0.4:0):0.5,magnifier:1.5,phone:0.9+(R('oracle')?0.6:0)+(R('redial')?0.4:0),beer:0.9,saw:S.gunmod==='trigger'?0.1:1.8+(R('sharp')?0.8:0),cuffs:2,inverter:1.3,jammer:0.6+(R('signal')?0.8:0)+(R('jamsteal')?0.5:0),mirror:0.9+(R('funhouse')?0.8:0)}};
const thr86=()=>{
  const on=S.deal||S.sharedDeal,mini=!!(S.mini&&S.mini[1]),e=dmgCalc(1,'enemy').net,s0=dmgCalc(1,'self').net,I=K86.item;let g=0,De=Math.min(e,S.hp[2])+(R('twobarrel')&&!S.loadHit?1:0)+(R('leech')&&!S.leechUsed&&S.hp[1]<S.maxHp[1]?1:0),Ds=s0;
  if(on){g+=I*(R('jackpot')?2:1)+(R('jackpot')&&S.hp[1]<S.maxHp[1]?1.4:0);if(S.fate==='casino')g+=I;if(set2('luck')&&S.hp[1]<S.maxHp[1])g+=0.7}else if(mini){g+=I;if(R('nerve'))g+=I+1+(S.hp[1]<S.maxHp[1]?0.8:0)}
  if(R('mass')&&nCurse()&&once86('mass'))g+=I+(S.hp[1]<S.maxHp[1]?0.8:0);if(on&&R('horn'))g+=2;
  if(S.talent==='luck'&&once86('luck'))g+=I;if(R('streak')&&once86('streak'))g+=I;if(R('gshield')&&S.armor[1]<3&&once86('gshield'))g+=0.9;if(set4('luck'))g+=Math.min(2,S.hp[2]);
  if(R('lastbet')&&count(1)<=4)g+=I;if(R('sleight')&&(count(2)>=1||once86('sleight0')))g+=I*1.2;if(R('nagant'))g+=0.9;if(ev('echo')&&once86('echo1'))g+=I;
  if(R('coin')&&(S.coinUsed|0)<2)Ds=-1.7;else if(R('cat9')&&S.cat9!==S.totLoads)Ds=-1;else if(S.gunmod==='lucky'&&S.luckyUsed!==S.loadNo&&(S.luckyN||0)<LUCKY_N)Ds=-1;else if(S.talent==='luck'&&!S.luckSave)Ds=Math.max(0,Ds-1);
  if(Ds>=S.hp[1])Ds=8;const keep=ev('blood')||dRule('noselfkeep')?0:K86.k;
  return Math.min(0.92,Math.max(0.12,(keep+g)/(De+K86.safe*Ds+keep+g)));
};
{const f=aiParams;aiParams=function(pid){return pid===1?{mistake:0.03,smart:true,thr:thr86()}:f.apply(this,arguments)};}
const FO86=[];
{const f=aiStep;aiStep=async function(){
  if(!S||S.over||S.busy||S.turn!==1||!S.mag.length||S.phase!=='play'||glOn()||wgOn()||wrOn())return f.apply(this,arguments);
  if(ev('misfire')&&S.jamFirst)return f.apply(this,arguments);
  const inv=S.items[1],has=k=>inv[k]>0,p=liveProb(1),unk=p>0&&p<1,used=S.itemsTurn||0,room=capOf(1)-count(1);let k=null;
  if(S.noItems!==1&&S.aiUses<9){
    if(forgeLeft()>0&&canAct()){
      const V=TV86(),L=[];for(const i of ITEMS)for(let n=0;n<inv[i];n++)L.push(i);L.sort((a,b)=>V[a]-V[b]);
      if(L.length>1){const bon=(R('recycler')&&S.hp[1]<S.maxHp[1]?1.2:0)+(R('recast')&&once86('recast')?2.4:R('slag')?V[L[1]]:0)+(room<=1?0.5:0);
        if(V[L[0]]+V[L[1]]<1.2+bon){window.__FN=(window.__FN||0)+1;forgeSel=[L[0],L[1]];S.aiUses++;const g0=gen;await doForge();if(g0!==gen||!S||S.over)return;return later(aiStep,1)}}
    }
    const full=S.hp[1]>=S.maxHp[1];
    if(has('smoke')&&full&&S.armor[1]<3&&(R('ashtray')||(R('alcohol')&&once86('alcohol'))))k='smoke';
    else if(has('mirror')&&R('funhouse')&&count(2)===0&&!dm('crawler'))k='mirror';
    else if(has('mirror')&&R('snare')&&count(2)>0&&room>0)k='mirror';
    else if(has('jammer')&&!S.jam[2]&&count(2)>=1&&(R('signal')||R('jamsteal')||(R('reveng')&&unk)))k='jammer';
    else if(has('inverter')&&R('flip')&&p<0.35)k='inverter';
    else if(p>=thr86()&&p>=0.5&&!(unk&&has('magnifier'))){
      if(has('cuffs')&&S.cuffed===0&&!S.cuffLock[1]&&S.mag.length>=2&&!S.alert&&!dm('crawler'))k='cuffs';
      else if((R('barrage')&&used===1)||(R('combo')&&!S.comboArmed&&(S.comboN||0)===1))k=['phone','jammer','smoke','mirror','magnifier','pills'].find(x=>has(x)&&(x!=='jammer'||!S.jam[2])&&(x!=='mirror'||(count(2)>0&&!dm('crawler')))&&(x!=='phone'||S.mag.length>1)&&(x!=='pills'||S.hp[1]>2))||null;
    }
  }
  if(k){S.aiUses++;const r=await doItem(k,1);if(r==='gone')return;if(r==='ok')return later(aiStep,1)}
  const d=S.deal,sd=S.sharedDeal,t0=thr86();const ap=aiParams;aiParams=pid=>pid===1?{mistake:0.03,smart:true,thr:t0}:ap(pid);S.deal=false;S.sharedDeal=false;let r;try{r=f.apply(this,arguments)}finally{S.deal=d;S.sharedDeal=sd;aiParams=ap}return r;
};}

/* he also uses the front-half count of the Intel set */
{const f=startLoad;startLoad=function(){const r=f.apply(this,arguments);if(S&&S.hint&&S.loadNo)S.hint.tot=S.mag.length;return r};}
{const f=liveProb;liveProb=function(pid){const p=f(pid);if(pid!==1||p<=0||p>=1||!S.hint||!S.hint.tot)return p;const lo=S.hint.tot-S.hint.n,top=S.mag.length-1;if(top<lo)return p;let l=S.hint.l-S.tray.filter(x=>x==='L').length,u=0;for(let j=top;j>=lo;j--){const k=S.know[1][j];if(k===1)l--;else if(!k)u++}return u>0&&l>=0&&l<=u?l/u:p};}

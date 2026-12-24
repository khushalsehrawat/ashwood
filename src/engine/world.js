/* ---------- engine/world.js : game state, level flow, the per-tick simulation ----------
   states: boot → intro (prologue) → title ⇄ select / stats / help / wardrobe → play ⇄ paused / tip → clear → … → ending / soon */
let state='boot',T=0,L=null,LI=0,cpI=0,fade=1,card=0,deaths=0,clearT=0,slowmo=0,saveT=0;

function buildSolids(){
  const a=L.sol;a.length=0;
  for(const s of L.statics)a.push(s);
  eachObj('solid',(T,o)=>{const r=T.solid(o,L);if(r)a.push(r);});
}
function resetObjects(cx){eachObj('reset',(T,o)=>T.reset(o,L,cx));}

function respawn(){
  const c=L.cps[cpI];
  Object.assign(P,{x:c.x,y:c.y-P.h,vx:0,vy:0,dead:false,on:false,face:1,gnd:null,rope:null,zip:null,launch:false,inv:0,guard:DIFF.guard,fear:0,joy:0,sq:0,pull:null,jb:0,act:0,calm:true});
  Object.assign(LN,{held:true,fly:0,hook:null,on:null,tgt:null});drop.on=false;
  FL.list.length=0;FL.n=Math.max(FL.n,DIFF.flares);
  L.objs.shot.length=0;resetObjects(c.x);scarfReset();camSnap();
  L.sig={};L.sigN={};
  computeLights();buildSolids();
}
function loadLevel(i){
  LI=i;L=buildLevel(i<0?PROLOGUE:LEVELS[i],i);cpI=0;parts=[];
  P.auto=null;P.kneel=0;P.noLantern=false;FL.n=DIFF.flares;FL.list.length=0;
  respawn();fade=1;card=i>=0?3.6:0;
}
function startLevel(i){
  loadLevel(i);state='play';deaths=0;UI.scr='';TIP=null;
  Save.d.cur=i;Save.write();Music.set(CHAPTERS[L.ch].mood);Track.level('level_start');
}
function leaveLevel(){if(state==='paused')Track.level('level_quit',{spot:Track.spot(),falls:deaths});}
function toTitle(){leaveLevel();loadLevel(0);state='title';UI.scr='';TIP=null;Music.set('title');}
function openSelect(){leaveLevel();state='select';UI.scr='select';UI.page=Math.floor(CHAPTER_OF(Save.d.cur)/4);UI.focus=0;}
function openStats(){state='stats';UI.scr='';}
function openWardrobe(){state='wardrobe';UI.scr='';}
function openHelp(){state='help';UI.scr='';}
function openSoon(){state='soon';UI.scr='';P.auto=null;Music.set('title');}
function pauseGame(){if(state==='play'&&!P.dead){state='paused';UI.scr='';for(const k in K)K[k]=0;gestClear();Save.write();}}
function resumeGame(){if(state==='paused')state='play';}

// one-time teaching cards: they pause the game until dismissed
let TIP=null;
function maybeTip(k){
  if(state!=='play'||P.dead)return false;
  if(!Save.tip(k))return false;
  TIP={k,t:0};state='tip';UI.scr='';for(const q in K)K[q]=0;gestClear();sfx('tip');return true;
}
function closeTip(){if(state==='tip'&&TIP&&TIP.t>.45){TIP=null;state='play';sfx('uiOk');}}

// the flame gutters but holds: one blow forgiven (easy and medium)
function hurt(){
  P.guard--;P.inv=1.5;P.fear=1;P.vy=-400;P.vx=-P.face*200;P.launch=true;P.on=false;P.zip=null;addShake(9);slowmo=.16;
  sfx('hurt',P.x);haptic(60);flash(P.x+10,P.y+16,170,.9,.35,'flare');sparks(P.x+10,P.y+18,22,260);
}
function die(){
  if(P.dead||state!=='play')return;
  P.dead=true;P.dT=0;P.rope=null;addShake(12);deaths++;Save.d.deaths++;slowmo=.45;sfx('die',P.x);Track.level('level_fall',{spot:Track.spot(),falls:deaths});haptic([40,40,90]);P.zip=null;
  if(LN.held&&!P.noLantern){const hp=handPos();Object.assign(drop,{x:hp.x,y:hp.y,vx:P.vx*.4+rand(-60,60),vy:-260,on:true});}else drop.on=false;
  for(let i=0;i<34;i++)addPart({x:P.x+Math.random()*P.w,y:P.y+Math.random()*P.h,vx:rand(-210,210)+P.vx*.3,vy:-Math.random()*520-60,s:rand(2,7),r:Math.random()*6,vr:rand(-7,7),life:rand(1.6,2.6),max:2.4,c:'#050505',g:1,k:'bit'});
  if(LN.held)sparks(P.x+10,P.y+20,14,200);
}

// stars: one for reaching the light, one for all three embers, one for falling at most once
function completeLevel(){
  sfx('chime');
  haptic([20,30,20]);Music.fill&&Music.fill();
  const stars=1+(Save.count(LI)>=3?1:0)+(deaths<=1?1:0),prev=Save.bestOf(LI);
  L.stars=stars;L.newBest=!!prev&&L.time<prev.t-.05;L.prevStars=prev?(prev.s||1):0;
  Save.best(LI,deaths,L.time,stars);Save.stat('levels');Ads.levelDone();
  Track.level('level_complete',{falls:deaths,seconds:Math.round(L.time),stars});
  Save.d.unlocked=Math.max(Save.d.unlocked,Math.min(LI+1,LEVELS.length-1));
  if(L.def.ending){Track.ev('game_complete',{difficulty:DIFF.key,falls:Save.d.deaths,minutes:Math.round(Save.d.stats.time/60)});Save.d.cur=Math.min(LI+1,LEVELS.length-1);Save.write();Ending.start();return;}
  if(LI===LEVELS.length-1)Save.d.soon=1;else Save.d.cur=LI+1;
  Save.write();
  state='clear';clearT=0;P.auto=1;P.autoSpd=120;UI.scr='';
}

// a resting place is truly restful: foes hold still until the player makes the first move
const FOES=new Set(['crawl','shade','bat','spider','warden','roller','raider','shot']);
function calmTick(){
  if(state==='play'&&!(K.left||K.right||K.jump||K.act||GK.left||GK.right||GK.jump||GK.act||P.jb>0||P.act>0||!LN.held||FL.list.length))return;
  if(state!=='paused'&&state!=='tip'){P.calm=false;if(state==='play')P.inv=Math.max(P.inv,.8);}
}
function simulate(dt){
  if(!L)return;
  L.t+=dt;L.ht+=dt*DIFF.haz;card=Math.max(0,card-dt*(L.boss&&L.boss.st!=='wait'?6:1)); // the level title hurries off when a boss wakes
  if(state==='play'&&!P.dead){L.time+=dt;Save.d.stats.time+=dt;saveT+=dt;if(saveT>12){saveT=0;Save.write();}}
  shadeNear=0;
  computeLights();
  buildSolids();
  if(P.calm)calmTick();
  for(const n of TORDER){const Ty=Types[n];if(Ty.update&&!(P.calm&&FOES.has(n)))for(const o of L.objs[n])Ty.update(o,dt,L);}
  buildSolids();
  playerUpdate(dt);
  lanternUpdate(dt);
  flareUpdate(dt);

  if(state==='play'&&!P.dead){
    if(P.y>1000)die();
    eachObj('hazard',(Ty,o)=>{if(P.dead||(P.inv>0&&!Ty.lethal)||!Ty.hazard(o,L))return;if(P.guard>0&&!Ty.lethal)hurt();else die();});
    for(let i=cpI+1;i<L.cps.length;i++){const c=L.cps[i];
      if(P.x>c.x&&P.on&&Math.abs(P.y+P.h-c.y)<4){cpI=i;P.guard=DIFF.guard;P.joy=1;sfx('rest',c.x);sparks(c.x-10,c.y-30,18,150);flash(c.x-10,c.y-34,170,.8,.5,'warm');if(!LN.held&&!LN.tgt)lanternRecall();
        if(L.foes&&FL.n<DIFF.flares){FL.n=DIFF.flares;FL.flash=1;}}}
    if(L.i===0&&L.time>.7&&!Save.d.tips.controls)maybeTip('controls');
    if(!P.dead&&P.x>L.exit.x)completeLevel();
  }
  // the score turns grave while the Warden is close
  if(state==='play'||state==='tip'){
    const near=L.objs.warden.some(w=>w.on&&w.fade>.25&&P.x-w.x<1250)||L.objs.roller.some(r=>r.st===1);
    const bs=L.boss&&(L.boss.st==='intro'||L.boss.st==='fight');
    Music.set(bs?'boss':near?'villain':CHAPTERS[L.ch].mood);
  }
  L.sig=L.sigN;L.sigN={};
  if(L.objs.shot.length>50)L.objs.shot=L.objs.shot.filter(s=>!s.gone);
  CHAIN.t=Math.max(0,CHAIN.t-dt);CHAIN.show=Math.max(0,CHAIN.show-dt);
  Sky.tick(dt);updateParts(dt);updateAsh(dt);camUpdate(dt);
  if(!P.dead&&state!=='intro'&&state!=='ending')fade=Math.max(0,fade-dt*1.8);
}

function tick(dt){
  T+=dt;audioTick(dt);UI.t+=dt;gestTick();
  if(state==='tip'){TIP.t+=dt;return;}
  if(state==='boot'||state==='paused')return;
  if(state==='intro')Prologue.update(dt);
  if(state==='ending')Ending.update(dt);
  if(state==='clear')clearT+=dt;
  simulate(dt);
}

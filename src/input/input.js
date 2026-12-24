/* ---------- input/input.js : keyboard, touch buttons, invisible swipe controls, taps on menus, Android back ----------
   Swipe controls (always on in play, the only controls when "controls: swipe only"):
     left half   slide and hold ← / → to walk (the origin follows your thumb)
     right half  swipe up = jump (hold for height) · swipe down = flare · tap = lantern
                 press and hold still = H (pull crates, throw levers) · slide sideways also walks */
const KEYMAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',
  KeyH:'act',KeyE:'act',ArrowDown:'act',KeyS:'act',KeyF:'lamp',KeyC:'lamp',KeyQ:'lamp',ShiftLeft:'lamp',ShiftRight:'lamp',KeyG:'flare',KeyX:'flare'};
const MENU=()=>state==='title'||state==='select'||state==='paused'||state==='stats'||state==='help'||state==='wardrobe'||state==='soon'||(state==='clear'&&clearT>1.4);

function press(k){
  if(k==='lamp'){if(state==='play'&&!P.dead&&!P.noLantern){if(LN.held)lanternPlace();else lanternTake();}return;}
  if(k==='flare'){if(state==='play')throwFlare();return;}
  K[k]=1;if(k==='jump')P.jb=PHYS.buffer;if(k==='act')P.act=.15;
}
function bootGo(){audioWake();if(!Save.d.seenIntro)Prologue.start();else toTitle();}
function goBack(){
  if(Ads.busy)return;
  if(state==='select'||state==='stats'||state==='help'||state==='wardrobe'||state==='soon')toTitle();
  else if(state==='paused')resumeGame();
  else if(state==='clear'&&clearT>1.4)openSelect();
}

addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  audioWake();
  if(e.code==='KeyM'){const on=!(Save.d.sfx||Save.d.music);setSfx(on);setMusic(on);return;}
  if(state==='boot'){bootGo();return;}
  if(state==='intro'){Prologue.skip();return;}
  if(state==='ending'){if(Ending.done)openSoon();return;}
  if(state==='tip'){if(!e.repeat)closeTip();return;}
  if(MENU()){
    UI.mouse=false;
    const nav={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[e.code];
    if(nav){uiNav(nav[0],nav[1]);return;}
    if(e.code==='Enter'||e.code==='Space'||e.code==='KeyE'){if(!e.repeat)uiActivate(UI.focus);return;}
    if(e.code==='Escape'||e.code==='Backspace'||e.code==='KeyP'){goBack();return;}
    return;
  }
  if(state!=='play')return;
  if(e.code==='KeyP'||e.code==='Escape'){pauseGame();return;}
  if(e.code==='KeyR'){if(!P.dead)die();return;}
  if(e.repeat)return;const k=KEYMAP[e.code];if(k)press(k);
});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k&&k!=='lamp'&&k!=='flare')K[k]=0;});
addEventListener('blur',()=>{for(const k in K)K[k]=0;gestClear();});

cv.addEventListener('pointerdown',e=>{
  audioWake();cv.focus();
  if(state==='boot'){bootGo();return;}
  if(state==='intro'){Prologue.skip();return;}
  if(state==='ending'){if(Ending.done)openSoon();return;}
  if(state==='tip'){closeTip();return;}
  if(MENU()){const p=toCanvas(e),i=uiHit(p.x,p.y);if(i>=0)uiActivate(i);}
});
cv.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!MENU())return;
  const p=toCanvas(e),i=uiHit(p.x,p.y);if(i>=0&&i!==UI.focus){UI.focus=i;sfx('ui');}
});

// on-screen buttons
document.querySelectorAll('#touch button[data-k]').forEach(b=>{
  const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audioWake();b.classList.add('down');if(state==='play')press(k);});
  const up=e=>{e.preventDefault();b.classList.remove('down');if(k!=='lamp'&&k!=='flare')K[k]=0;};
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);
});
document.getElementById('pb').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pauseGame();});

// invisible swipe panel
const GEST=new Map(),pad=document.getElementById('pad');
function gestRecalc(){
  let l=0,r=0,j=0,a=0;
  for(const g of GEST.values()){if(g.dir<0)l=1;if(g.dir>0)r=1;if(g.jumped)j=1;if(g.act)a=1;}
  GK.left=l;GK.right=r;GK.jump=j;GK.act=a;
}
function gestClear(){GEST.clear();GK.left=GK.right=GK.jump=GK.act=0;}
function gestTick(){ // press-and-hold on the right half becomes H
  if(!GEST.size||state!=='play')return;
  const now=performance.now();
  for(const g of GEST.values())if(g.side==='R'&&!g.moved&&!g.act&&now-g.t0>300){g.act=true;P.act=.15;gestRecalc();}
}
if(pad){
  pad.addEventListener('pointerdown',e=>{
    e.preventDefault();audioWake();if(state!=='play')return;
    try{pad.setPointerCapture(e.pointerId);}catch(_){}
    GEST.set(e.pointerId,{side:e.clientX<innerWidth/2?'L':'R',x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t0:performance.now(),dir:0,jumped:false,flared:false,moved:false,act:false});
  });
  pad.addEventListener('pointermove',e=>{
    const g=GEST.get(e.pointerId);if(!g||state!=='play')return;
    g.x=e.clientX;g.y=e.clientY;
    const u=Math.max(1,Math.min(innerWidth,innerHeight)/400),dx=(g.x-g.x0)/u,dy=(g.y-g.y0)/u;
    if(Math.hypot(dx,dy)>12)g.moved=true;
    const walkOk=g.side==='L'||g.dir!==0||Math.abs(dx)>Math.abs(dy)*1.2;
    if(walkOk){if(Math.abs(dx)>14)g.dir=Math.sign(dx);else if(Math.abs(dx)<6)g.dir=0;
      if(Math.abs(dx)>56)g.x0=g.x-Math.sign(dx)*56*u;}
    if(g.side==='R'){
      if(!g.jumped&&-dy>22&&-dy>Math.abs(dx)*.6){g.jumped=true;P.jb=PHYS.buffer;}
      if(!g.flared&&dy>28&&dy>Math.abs(dx)){g.flared=true;throwFlare();}
    }
    gestRecalc();
  });
  const end=e=>{
    const g=GEST.get(e.pointerId);if(!g)return;
    if(g.side==='R'&&!g.moved&&!g.act&&performance.now()-g.t0<300&&state==='play')press('lamp');
    GEST.delete(e.pointerId);gestRecalc();
  };
  pad.addEventListener('pointerup',end);pad.addEventListener('pointercancel',end);
}

document.addEventListener('visibilitychange',()=>{
  if(document.hidden){pauseGame();Save.write();if(AU.ctx)AU.ctx.suspend();}
  else if(AU.ctx)AU.ctx.resume();
});
const capApp=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
if(capApp)capApp.addListener('backButton',()=>{
  if(state==='play')pauseGame();
  else if(state==='tip')closeTip();
  else if(state==='paused'||state==='select'||state==='clear'||state==='stats'||state==='help'||state==='wardrobe'||state==='soon')goBack();
  else if(state==='intro')Prologue.skip();
  else if(state==='ending'){if(Ending.done)openSoon();}
  else if(state==='title'||state==='boot')capApp.exitApp();
});

/* ---------- input/input.js : keyboard, touch buttons, taps on menus, Android back ---------- */
const KEYMAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',
  KeyE:'act',ArrowDown:'act',KeyS:'act',KeyF:'lamp',KeyC:'lamp',KeyQ:'lamp',ShiftLeft:'lamp',ShiftRight:'lamp'};
const MENU=()=>state==='title'||state==='select'||state==='paused'||(state==='clear'&&clearT>1.4);

function press(k){
  if(k==='lamp'){if(state==='play'&&!P.dead&&!P.noLantern){if(LN.held)lanternPlace();else lanternTake();}return;}
  K[k]=1;if(k==='jump')P.jb=PHYS.buffer;if(k==='act')P.act=.15;
}
function bootGo(){audioWake();if(!Save.d.seenIntro)Prologue.start();else toTitle();}
function goBack(){
  if(state==='select')toTitle();
  else if(state==='paused')resumeGame();
  else if(state==='clear'&&clearT>1.4)openSelect();
}

addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  audioWake();
  if(e.code==='KeyM'){const on=!(Save.d.sfx||Save.d.music);setSfx(on);setMusic(on);return;}
  if(state==='boot'){bootGo();return;}
  if(state==='intro'){Prologue.skip();return;}
  if(state==='ending'){if(Ending.done)toTitle();return;}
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
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k&&k!=='lamp')K[k]=0;});
addEventListener('blur',()=>{for(const k in K)K[k]=0;});

cv.addEventListener('pointerdown',e=>{
  audioWake();cv.focus();
  if(state==='boot'){bootGo();return;}
  if(state==='intro'){Prologue.skip();return;}
  if(state==='ending'){if(Ending.done)toTitle();return;}
  if(MENU()){const p=toCanvas(e),i=uiHit(p.x,p.y);if(i>=0)uiActivate(i);}
});
cv.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!MENU())return;
  const p=toCanvas(e),i=uiHit(p.x,p.y);if(i>=0&&i!==UI.focus){UI.focus=i;sfx('ui');}
});

// on-screen buttons
document.querySelectorAll('#touch button[data-k]').forEach(b=>{
  const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();audioWake();b.classList.add('down');if(state==='play')press(k);});
  const up=e=>{e.preventDefault();b.classList.remove('down');if(k!=='lamp')K[k]=0;};
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);
});
document.getElementById('pb').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pauseGame();});

document.addEventListener('visibilitychange',()=>{
  if(document.hidden){pauseGame();if(AU.ctx)AU.ctx.suspend();}
  else if(AU.ctx)AU.ctx.resume();
});
const capApp=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
if(capApp)capApp.addListener('backButton',()=>{
  if(state==='play')pauseGame();
  else if(state==='paused'||state==='select'||state==='clear')goBack();
  else if(state==='intro')Prologue.skip();
  else if(state==='ending'){if(Ending.done)toTitle();}
  else if(state==='title'||state==='boot')capApp.exitApp();
});

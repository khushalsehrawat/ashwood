/* ---------- main.js : start-up and the fixed-step loop ---------- */
Save.load();
Save.d.unlocked=Math.min(Save.d.unlocked,LEVELS.length-1);
Save.d.cur=Math.min(Save.d.cur,LEVELS.length-1);
loadLevel(0);
state='boot';

let last=performance.now(),acc=0;
function frame(now){
  let dt=Math.min(.05,(now-last)/1000);last=now;
  if(slowmo>0){slowmo-=dt;dt*=.4;}       // a breath of slow motion when you fall
  acc+=dt;let n=0;
  while(acc>=STEP&&n<14){tick(STEP);acc-=STEP;n++;}
  if(n>=14)acc=0;
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// test hook (harmless in the app): lets automated checks drive the game
window.__ashwood={get state(){return state;},get L(){return L;},P,LN,K,startLevel,tick,render,Save,LEVELS,press,die,lanternPlace,lanternTake,simulate,get cpI(){return cpI;}};

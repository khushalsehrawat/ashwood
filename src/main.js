/* ---------- main.js : start-up and the fixed-step loop ---------- */
Save.resolve(); // stored level ids → positions in the current level list, day streak
loadLevel(0);
state='boot';
Track.start();Ads.start();

let last=performance.now(),acc=0,perfT=0,perfN=0,perfL=0;
function frame(now){
  let dt=Math.min(.05,(now-last)/1000);last=now;
  perfWatch(now);
  if(slowmo>0){slowmo-=dt;dt*=.4;}       // a breath of slow motion when you fall
  acc+=dt;let n=0;
  while(acc>=STEP&&n<14){tick(STEP);acc-=STEP;n++;}
  if(n>=14)acc=0;
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// keep the frame rate smooth: if frames run long for a second and a half, draw at a lower resolution
function perfWatch(now){
  const dt=(now-perfL)/1000;perfL=now;
  if(state!=='play'||dt>.4){perfT=-1;perfN=0;return;} // a second to settle after a menu or a pause
  perfT+=dt;if(perfT<=0)return;perfN++;
  if(perfT>1.5){const avg=perfT/perfN;perfT=perfN=0;if(avg>1/53&&perfDrop<DROPS.length-1){perfDrop++;perfT=-.5;fit();}}
}
// test hook (harmless in the app): lets automated checks drive the game
window.__ashwood={get state(){return state;},get L(){return L;},P,LN,K,GK,FL,DIFFS,setDiff,startLevel,tick,render,drop,DIFFS_:DIFFS,toTitle,openSelect,openWardrobe,openStats,openHelp,UI,Music,AU,MOODS,Types,CHAIN,cam,parts:()=>parts,respawn,completeLevel,pend:()=>({state,TIP}),setState(v){state=v;},setCp(i){cpI=i;},get deaths(){return deaths;},Save,LEVELS,Track,Ads,ADS,pauseGame,press,die,lanternPlace,lanternTake,throwFlare,simulate,get cpI(){return cpI;},get DIFF(){return DIFF;}};

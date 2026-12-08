/* ---------- render/effects.js : sky, darkness, colour grade, glow, film ---------- */
function drawLayer(Ly,cx,cy){const ox=-(((cx*Ly.p)%LW)+LW)%LW,oy=(500-Ly.hy)-(cy-54)*Ly.p;ctx.drawImage(Ly.c,ox,oy,LW,1100);ctx.drawImage(Ly.c,ox+LW,oy,LW,1100);}
function fogBand(y,h,a){const lg=ctx.createLinearGradient(0,y-h,0,y+h);lg.addColorStop(0,'rgba(222,222,214,0)');lg.addColorStop(.5,`rgba(222,222,214,${a})`);lg.addColorStop(1,'rgba(222,222,214,0)');ctx.fillStyle=lg;ctx.fillRect(0,y-h,W,h*2);}
function puffs(list,cx,cy){const S=W+800;for(const f of list){const x=((f.x+T*f.v-cx*f.p)%S+S)%S-400,y=f.y-(cy-54)*f.p*.5;ctx.globalAlpha=f.a;ctx.drawImage(blob,x,y,512*f.s,256*f.s*.6);}ctx.globalAlpha=1;}
function rays(cx){ctx.save();for(let i=0;i<4;i++){const x0=((i*360+300-cx*.06)%1700+1700)%1700-200,w=40+i*22,a=.05+.025*Math.sin(T*.4+i*2);
  const lg=ctx.createLinearGradient(0,0,0,H);lg.addColorStop(0,`rgba(255,255,248,${a})`);lg.addColorStop(1,'rgba(255,255,248,0)');ctx.fillStyle=lg;
  ctx.beginPath();ctx.moveTo(x0,-20);ctx.lineTo(x0+w,-20);ctx.lineTo(x0-420+w*3,H);ctx.lineTo(x0-420,H);ctx.fill();}ctx.restore();}

function drawBackdrop(cx,cy){
  ctx.drawImage(sky,0,0);rays(cx);
  drawLayer(layers[0],cx,cy);fogBand(500-(cy-54)*layers[0].p,150,.45);
  drawLayer(layers[1],cx,cy);fogBand(510-(cy-54)*layers[1].p,130,.35);
  puffs(backPuffs,cx,cy);
  drawLayer(layers[2],cx,cy);fogBand(530-(cy-54)*layers[2].p,110,.2);
  const sh=L.i<0?.06:CHAPTERS[L.ch].shade+(L.i%6)*.012;
  if(sh>0){ctx.fillStyle=`rgba(16,16,18,${sh})`;ctx.fillRect(0,0,W,H);}
}

const DK=mk(W,H),dkx=DK.getContext('2d');
onResize.push(()=>{DK.width=cv.width;DK.height=cv.height;});
function exitLight(){const e=L.exit,near=.5+.5*clamp(1-(e.x-P.x)/900,0,1);
  return e.kind==='tree'?{x:e.x+300,y:e.y-420,r:300+near*300,a:near}:{x:e.x+276,y:e.y-120,r:200+near*420,a:near};}
function drawDarkness(cx,cy){
  const a=L.dark*(state==='ending'?1-Ending.bloom:1);if(a<=.01)return;
  dkx.setTransform(S,0,0,S,0,0);dkx.globalCompositeOperation='source-over';dkx.globalAlpha=1;dkx.clearRect(0,0,W,H);
  dkx.fillStyle=`rgba(3,4,9,${a})`;dkx.fillRect(0,0,W,H);
  dkx.globalCompositeOperation='destination-out';
  const hole=(x,y,r,k)=>{if(k<=.01)return;dkx.globalAlpha=clamp(k,0,1);dkx.drawImage(SPR.hole,x-cx-r,y-cy-r,r*2,r*2);};
  for(const l of L.lights)hole(l.x,l.y,l.r*1.5,l.a??1);
  for(const l of L.glows)hole(l.x,l.y,l.r*1.6,(l.a??1)*.8);
  const ex=exitLight();hole(ex.x,ex.y,ex.r*.9,ex.a);
  dkx.globalAlpha=1;ctx.drawImage(DK,0,0,W,H);
}
function drawGrade(){
  let col,a;
  if(L.i<0){col='#6b5a46';a=.2;}
  else if(state==='title'&&Save.d.done){col='#b9945c';a=.2;}
  else{col=CHAPTERS[L.ch].grade;a=CHAPTERS[L.ch].ga;}
  ctx.globalCompositeOperation='color';ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(state==='ending')Ending.grade();
}
function drawGlows(cx,cy){
  ctx.globalCompositeOperation='screen';
  for(const l of L.lights){
    if(l.lantern){glowAt(SPR.warm,l.x-cx,l.y-cy,l.r*1.7,l.a*.55);glowAt(SPR.gold,l.x-cx,l.y-cy,l.r*.55,l.a*.7);}
    else if(l.col==='flare'){glowAt(SPR.flare,l.x-cx,l.y-cy,l.r*1.5,l.a*.6);glowAt(SPR.gold,l.x-cx,l.y-cy,l.r*.4,l.a*.8);}
    else glowAt(SPR[l.col]||SPR.warm,l.x-cx,l.y-cy,l.r*1.15,(l.a??1)*.6);
  }
  for(const l of L.glows)glowAt(SPR[l.col]||SPR.warm,l.x-cx,l.y-cy,l.r*1.3,(l.a??1)*.6);
  const ex=exitLight();glowAt(SPR.pale,ex.x-cx,ex.y-cy,ex.r,ex.a*(L.exit.kind==='tree'?1.2:1.1));
  drawFireflies();
  ctx.globalCompositeOperation='source-over';
  // the hot core of the flame
  const lp=L.lights.find(l=>l.lantern);
  if(lp){ctx.fillStyle=`rgba(255,236,196,${lp.a})`;ctx.beginPath();ctx.arc(lp.x-cx,lp.y-cy,2.3,0,TAU);ctx.fill();}
  else if(P.dead&&drop.on){const k=Math.max(0,1-P.dT/1.1);ctx.fillStyle=`rgba(255,220,170,${k})`;ctx.beginPath();ctx.arc(drop.x-cx,drop.y-cy,2,0,TAU);ctx.fill();}
}
function drawFilm(){
  ctx.fillStyle=`rgba(255,255,255,${Math.random()*.03})`;ctx.fillRect(0,0,W,H);
  if(Math.random()<.025){ctx.fillStyle=Math.random()<.5?'rgba(255,255,255,.18)':'rgba(0,0,0,.25)';ctx.fillRect(Math.random()*W,0,Math.max(1,1.4/S),H);}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.045;ctx.fillStyle=grains[(T*24|0)%4];ctx.translate(-Math.random()*256,-Math.random()*256);ctx.fillRect(0,0,cv.width+256,cv.height+256);ctx.restore();
  ctx.drawImage(vig,0,0);
}
let bars=0;
function drawBars(target){bars=lerp(bars,target,.06);if(bars<.5)return;ctx.fillStyle='#000';ctx.fillRect(0,0,W,bars);ctx.fillRect(0,H-bars,W,bars);}

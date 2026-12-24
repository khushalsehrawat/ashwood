/* ---------- render/effects.js : sky, darkness, colour grade, glow, film ---------- */
function drawLayer(Ly,cx,cy){const ox=-(((cx*Ly.p)%LW)+LW)%LW,oy=(500-Ly.hy)-(cy-54)*Ly.p;ctx.drawImage(Ly.c,ox,oy,LW,1100);ctx.drawImage(Ly.c,ox+LW,oy,LW,1100);}
function fogBand(y,h,a){const lg=ctx.createLinearGradient(0,y-h,0,y+h);lg.addColorStop(0,'rgba(186,196,194,0)');lg.addColorStop(.5,`rgba(186,196,194,${a})`);lg.addColorStop(1,'rgba(186,196,194,0)');ctx.fillStyle=lg;ctx.fillRect(0,y-h,W,h*2);}
function puffs(list,cx,cy){const S=W+800;for(const f of list){const x=((f.x+T*f.v-cx*f.p)%S+S)%S-400,y=f.y-(cy-54)*f.p*.5;ctx.globalAlpha=f.a;ctx.drawImage(blob,x,y,512*f.s,256*f.s*.6);}ctx.globalAlpha=1;}
// shafts of moonlight between the trunks
const shaft=(()=>{const c=mk(64,256),g=c.getContext('2d'),a=g.createLinearGradient(0,0,64,0);a.addColorStop(0,'rgba(226,236,236,0)');a.addColorStop(.5,'rgba(226,236,236,1)');a.addColorStop(1,'rgba(226,236,236,0)');g.fillStyle=a;g.fillRect(0,0,64,256);
  g.globalCompositeOperation='destination-in';const b=g.createLinearGradient(0,0,0,256);b.addColorStop(0,'rgba(0,0,0,.9)');b.addColorStop(.5,'rgba(0,0,0,.45)');b.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=b;g.fillRect(0,0,64,256);return c;})();
function rays(cx){
  ctx.globalCompositeOperation='screen';
  for(let i=0;i<6;i++){const a=.62+i*.2-((cx*.00006)%.2),k=.10+.055*Math.sin(T*.35+i*2.1);ctx.save();ctx.translate(MOON.x,MOON.y);ctx.rotate(a);ctx.globalAlpha=k;ctx.drawImage(shaft,-34-i*5,40,68+i*10,820);ctx.restore();}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function drawBackdrop(cx,cy){
  ctx.drawImage(sky,0,0);
  drawLayer(layers[0],cx,cy);fogBand(500-(cy-54)*layers[0].p,130,.3);
  drawLayer(layers[1],cx,cy);fogBand(520-(cy-54)*layers[1].p,110,.22);
  rays(cx);puffs(backPuffs,cx,cy);
  drawLayer(layers[2],cx,cy);fogBand(560-(cy-54)*layers[2].p,90,.14);
  const sh=L.i<0?.06:CHAPTERS[L.ch].shade+(L.i%6)*.01;
  ctx.fillStyle=`rgba(12,13,18,${sh})`;ctx.fillRect(0,0,W,H);
  Sky.back();
}
/* Weather. Rain in the drowned hollow, a dry thunderstorm over the iron chapter. */
const Sky={next:6,bolt:0,path:[],drops:Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,z:rand(.5,1.4)})),
  tick(dt){
    const k=L&&L.i>=0&&CHAPTERS[L.ch].sky;this.bolt=Math.max(0,this.bolt-dt*2.2);if(!k)return;
    for(const d of this.drops){d.y+=dt*900*d.z;d.x-=dt*150*d.z+(cam.x-cam.lx)*d.z*.7;if(d.y>H){d.y=-30;d.x=Math.random()*(W+150);}if(d.x<-20)d.x+=W+40;if(d.x>W+170)d.x-=W+180;}
    if(k==='storm'){this.next-=dt;if(this.next<0){this.next=rand(7,15);this.bolt=1;this.path=[];let x=rand(200,W-200),y=-10;while(y<380){this.path.push([x,y]);x+=rand(-46,46);y+=rand(18,44);}sfx('thunder',null,rand(.5,1));}}
  },
  back(){ // behind the trees of the path
    if(this.bolt<=0)return;const b=this.bolt>.6||this.bolt<.42?this.bolt:.2;ctx.fillStyle=`rgba(210,222,255,${.34*b})`;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=`rgba(240,245,255,${b})`;ctx.lineWidth=2.6;ctx.lineJoin='bevel';ctx.beginPath();this.path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();},
  front(){
    const k=L.i>=0&&CHAPTERS[L.ch].sky;if(!k)return;ctx.strokeStyle=`rgba(190,206,214,${k==='rain'?.2:.12})`;ctx.lineWidth=1;ctx.beginPath();
    for(const d of this.drops){ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+4*d.z,d.y-24*d.z);}ctx.stroke();}
};

const DK=mk(W/2,H/2),dkx=DK.getContext('2d'); // half size: darkness has no hard edges
function exitLight(){const e=L.exit,near=.5+.5*clamp(1-(e.x-P.x)/900,0,1);
  return e.kind==='tree'?{x:e.x+300,y:e.y-420,r:300+near*300,a:near}:{x:e.x+276,y:e.y-120,r:200+near*420,a:near};}
function drawDarkness(cx,cy){
  const a=L.dark*(state==='ending'?1-Ending.bloom:1)*(1-Sky.bolt*.35);if(a<=.01)return;
  dkx.setTransform(.5,0,0,.5,0,0);dkx.globalCompositeOperation='source-over';dkx.globalAlpha=1;dkx.clearRect(0,0,W,H);
  dkx.fillStyle=`rgba(4,6,13,${a})`;dkx.fillRect(0,0,W,H);
  dkx.globalCompositeOperation='destination-out';
  const hole=(x,y,r,k)=>{if(k<=.01)return;dkx.globalAlpha=clamp(k,0,1);dkx.drawImage(SPR.hole,x-cx-r,y-cy-r,r*2,r*2);};
  for(const l of L.lights)hole(l.x,l.y,l.r*1.5,l.a??1);
  for(const l of L.glows)hole(l.x,l.y,l.r*1.6,(l.a??1)*.8);
  const ex=exitLight();hole(ex.x,ex.y,ex.r*.9,ex.a);
  dkx.globalAlpha=1;ctx.drawImage(DK,0,0,W,H);
}
// light falls on the wood itself: an overlay of colour around every flame
// (all lights are gathered on one small canvas first: an overlay costs a copy of the whole screen)
const LT=mk(W/4,H/4),ltx=LT.getContext('2d');
function drawLit(cx,cy){
  ltx.setTransform(1,0,0,1,0,0);ltx.globalCompositeOperation='source-over';ltx.globalAlpha=1;ltx.clearRect(0,0,LT.width,LT.height);ltx.setTransform(.25,0,0,.25,0,0);ltx.globalCompositeOperation='screen';
  const put=(s,x,y,r,a)=>{x-=cx;y-=cy;if(x+r<0||x-r>W||y+r<0||y-r>H||a<.01)return;ltx.globalAlpha=Math.min(1,a);ltx.drawImage(s,x-r,y-r,r*2,r*2);};
  for(const l of L.lights)put(l.lantern?SPR.flame[flameI()]:l.col==='flare'?SPR.flare:SPR[l.col]||SPR.warm,l.x,l.y,l.r*2.3,(l.a??1)*.85);
  for(const l of L.glows)if(l.r>50)put(SPR[l.col]||SPR.warm,l.x,l.y,l.r*2,(l.a??1)*.6);
  const e=exitLight();put(SPR.pale,e.x,e.y,e.r*1.4,e.a*.8);
  ctx.globalCompositeOperation='overlay';ctx.drawImage(LT,0,0,W,H);ctx.globalCompositeOperation='source-over';
}
/* Halation: a wide faint veil of each light over everything in front of it, like glow on old film.
   (Made from sprites. Never copy the game canvas onto itself for this: it stalls phones.) */
function drawBloom(cx,cy){
  if((Save.d.gfx|0)+perfDrop>=2)return;
  ctx.globalCompositeOperation='lighter';
  for(const l of L.lights)glowAt(l.lantern?SPR.flame[flameI()]:l.col==='flare'?SPR.flare:SPR[l.col]||SPR.warm,l.x-cx,l.y-cy,l.r*2.6,(l.a??1)*.2);
  const e=exitLight();glowAt(SPR.warm,e.x-cx,e.y-cy,e.r*1.5,e.a*.22);
  ctx.globalCompositeOperation='source-over';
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
    if(l.lantern){const i=flameI();glowAt(SPR.flame[i],l.x-cx,l.y-cy,l.r*1.8,l.a*.5);glowAt(SPR.heart[i],l.x-cx,l.y-cy,l.r*.6,l.a*.75);}
    else if(l.col==='flare'){glowAt(SPR.flare,l.x-cx,l.y-cy,l.r*1.5,l.a*.6);glowAt(SPR.gold,l.x-cx,l.y-cy,l.r*.4,l.a*.8);}
    else glowAt(SPR[l.col]||SPR.warm,l.x-cx,l.y-cy,l.r*1.15,(l.a??1)*.6);
  }
  for(const l of L.glows)glowAt(SPR[l.col]||SPR.warm,l.x-cx,l.y-cy,l.r*1.3,(l.a??1)*.6);
  const ex=exitLight();glowAt(SPR.pale,ex.x-cx,ex.y-cy,ex.r,ex.a*(L.exit.kind==='tree'?1.2:1.1));
  drawFireflies();
  ctx.globalCompositeOperation='source-over';
  // the hot core of the flame
  const lp=L.lights.find(l=>l.lantern);
  if(lp){const x=lp.x-cx,y=lp.y-cy,f=Math.sin(T*19)*.8;ctx.fillStyle=`rgba(255,244,220,${lp.a})`;ctx.beginPath();ctx.moveTo(x-2.4,y+2);ctx.quadraticCurveTo(x-3,y-1,x+f*.6,y-5.5-f);ctx.quadraticCurveTo(x+3,y-1,x+2.4,y+2);ctx.fill();}
  else if(P.dead&&drop.on){const k=Math.max(0,1-P.dT/1.1);ctx.fillStyle=`rgba(255,220,170,${k})`;ctx.beginPath();ctx.arc(drop.x-cx,drop.y-cy,2,0,TAU);ctx.fill();}
}
function drawFilm(){
  if(Math.random()<.006){ctx.fillStyle=Math.random()<.5?'rgba(255,255,255,.18)':'rgba(0,0,0,.25)';ctx.fillRect(Math.random()*W,0,Math.max(1,1.4/S),H);}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.03;ctx.fillStyle=grains[(T*24|0)%4];ctx.translate(-Math.random()*256,-Math.random()*256);ctx.fillRect(0,0,cv.width+256,cv.height+256);ctx.restore();
  ctx.drawImage(vig,0,0);
}
let bars=0;
function drawBars(target){bars=lerp(bars,target,.06);if(bars<.5)return;ctx.fillStyle='#000';ctx.fillRect(0,0,W,bars);ctx.fillRect(0,H-bars,W,bars);}

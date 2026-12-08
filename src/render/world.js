/* ---------- render/world.js : the playfield in world coordinates ---------- */
function drawLayerObjs(layer,cx,cy){
  for(const n of TORDER){const Ty=Types[n];if(!Ty.draw||(Ty.layer||'main')!==layer)continue;
    for(const o of L.objs[n])Ty.draw(o,L,cx,cy);}
}
function drawLanternBody(x,y){
  ctx.fillStyle=ctx.strokeStyle='#040404';
  ctx.fillRect(x-3.5,y-5.5,7,2);ctx.fillRect(x-3,y+3.5,6,2);ctx.lineWidth=1.3;ctx.strokeRect(x-3,y-3.5,6,7);
}
function drawExit(cx){
  const e=L.exit;
  if(e.kind==='tree'){ctx.drawImage(HEART,e.x+300-500,e.y-1060,1000,1100);return;}
  const ex=e.x+200,ey=e.y;if(ex+200<cx||ex-40>cx+W)return;
  ctx.fillStyle='#0c0c0b';ctx.fillRect(ex,ey-230,22,230);ctx.fillRect(ex+130,ey-230,22,230);ctx.fillRect(ex-14,ey-252,180,26);
}
function drawCairns(){
  ctx.fillStyle=INK;
  for(let i=1;i<L.cps.length;i++){const c=L.cps[i],x=c.x-10,y=c.y;
    ctx.beginPath();ctx.ellipse(x,y-5,13,6,0,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(x+1,y-14,9,5,.1,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(x,y-21,6,4,-.1,0,TAU);ctx.fill();}
}
function drawWorld(cx,cy){
  const vis=(x,w)=>x+w>cx-60&&x<cx+W+60;
  ctx.fillStyle=ctx.strokeStyle='#1d1d1b';
  for(const t of L.trees)if(vis(t.x-200,400))tree(ctx,rng(t.s),t.x,t.b,t.w,-1200,.12,.4);
  ctx.strokeStyle=ctx.fillStyle='#0b0b0a';ctx.lineCap='round';
  for(const v of L.vines){if(!vis(v.x-40,80))continue;const tx=v.x+Math.sin(T*.8+v.ph)*6,ty=cy-60+v.len*.6;
    ctx.lineWidth=v.w;ctx.beginPath();ctx.moveTo(v.x,cy-400);ctx.quadraticCurveTo(v.x,ty-120,tx,ty);ctx.stroke();
    if(v.lv)for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(tx+(j%2?4:-4),ty-j*16,5,2.2,j%2?.6:-.6,0,TAU);ctx.fill();}}
  drawExit(cx);
  drawLayerObjs('back',cx,cy);
  ctx.fillStyle=INK;
  for(const s of L.statics)if(vis(s.x,s.w))ctx.fillRect(s.x,s.y,s.w,s.h);
  ctx.beginPath();for(const b of L.blades){if(b.x<cx-20||b.x>cx+W+20)continue;ctx.moveTo(b.x,b.y+1);ctx.lineTo(b.x+b.l+Math.sin(T*1.6+b.x*.05)*1.2,b.y-b.h);ctx.lineTo(b.x+3,b.y+1);}ctx.fill();
  drawCairns();
  drawLayerObjs('main',cx,cy);
  if(!LN.held&&!P.noLantern&&!(P.dead&&drop.on))drawLanternBody(LN.x,LN.y);
  drawPlayer();
  if(P.dead&&drop.on){ctx.fillStyle='#050505';ctx.fillRect(drop.x-3,drop.y-5,6,9);}
  drawFlares();
  drawLayerObjs('front',cx,cy);
  drawParts(['bit','puff']);
}
// after the darkness and the grade: things that glow, glyphs, hints
// warm (or cold) light catching the top edges of the ground it touches
function drawRim(cx){
  ctx.globalCompositeOperation='lighter';
  for(const l of L.lights){
    const col=l.col==='cold'?'170,200,255':l.col==='flare'?'255,130,80':'255,190,120',r=l.r*1.1;
    for(const s of L.sol){
      if(s.h<8||s.x>cx+W+40||s.x+s.w<cx-40)continue;
      const dy=s.y-l.y;if(dy<-r*.25||dy>r)continue;
      const half=Math.sqrt(r*r-dy*dy),a0=Math.max(s.x,l.x-half),a1=Math.min(s.x+s.w,l.x+half);if(a1<=a0)continue;
      const k=(l.a??1)*clamp(1-Math.abs(dy)/r,0,1)*(l.lantern?.55:.42);
      const g=ctx.createLinearGradient(l.x-half,0,l.x+half,0);
      g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(.5,`rgba(${col},${k})`);g.addColorStop(1,`rgba(${col},0)`);
      ctx.fillStyle=g;ctx.fillRect(a0,s.y,a1-a0,1.8);
      ctx.fillStyle=g;ctx.globalAlpha=.25;ctx.fillRect(a0,s.y+1.8,a1-a0,5);ctx.globalAlpha=1;
    }
  }
  ctx.globalCompositeOperation='source-over';
}
// small prompts for the hold-H actions
const actWord=()=>isTouch&&Save.d.ctrl===1?'press & hold right side':'hold  H';
function drawPrompts(){
  if(state!=='play'||P.dead||!P.on)return;
  const pr=(x,y,t)=>{const a=.65+.25*Math.sin(T*4);ctx.font='italic 15px Georgia,serif';ctx.textAlign='center';
    const w=ctx.measureText(t).width+20;ctx.fillStyle=`rgba(8,8,10,${.5*a})`;ctx.fillRect(x-w/2,y-16,w,22);
    ctx.fillStyle=`rgba(255,226,180,${a})`;ctx.fillText(t,x,y);};
  for(const c of L.objs.crate){
    if(Math.abs(c.y+c.h-(P.y+P.h))>4)continue;
    const side=Math.abs(c.x+c.w-P.x)<6||Math.abs(P.x+P.w-c.x)<6;
    if(side&&!P.pull){pr(c.x+c.w/2,c.y-16,`${actWord()}  to pull`);return;}
  }
  for(const lv of L.objs.lever)if(Math.abs(P.x+P.w/2-lv.x)<46&&Math.abs(P.y+P.h-lv.y)<6){pr(lv.x,lv.y-78,`${isTouch&&Save.d.ctrl===1?'press & hold right side':'press  H'}  to throw`);return;}
  if(LN.held&&!P.noLantern)for(const hk of L.objs.hook){const hp=handPos();if(dist(hp.x,hp.y,hk.x,hk.y)<LIGHT.hook){pr(hk.x,hk.y-70,isTouch?'tap ◉ to hang the lantern':'F  to hang the lantern');return;}}
}
// at the start of each level: which way the light is
function drawStartArrow(){
  if(state!=='play'||L.time>5||P.x>L.start+260||P.dead)return;
  const a=clamp(Math.min(L.time*2,5-L.time),0,1)*.85,x=P.x+P.w/2+70,y=P.y+10;
  for(let i=0;i<3;i++){const k=(.5+.5*Math.sin(T*5-i*.9))*a;ctx.strokeStyle=`rgba(255,214,160,${k})`;ctx.lineWidth=2.4;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x+i*16,y-9);ctx.lineTo(x+i*16+9,y);ctx.lineTo(x+i*16,y+9);ctx.stroke();}
  ctx.font='italic 14px Georgia,serif';ctx.textAlign='left';ctx.fillStyle=`rgba(255,226,190,${a*.8})`;ctx.fillText('to the light',x+56,y+5);
}
function drawEmissive(cx,cy){
  drawRim(cx);
  for(const n of TORDER){const Ty=Types[n];if(!Ty.emit)continue;for(const o of L.objs[n])Ty.emit(o,L,cx,cy);}
  // reach of the lights (so you can plan where light lands)
  if(L.ch>0||L.i<0)for(const l of L.lights){if(!l.ring)continue;
    const warm=l.col==='warm';ctx.strokeStyle=warm?`rgba(255,196,120,${.16*l.ring})`:`rgba(180,205,255,${.14*l.a})`;
    ctx.lineWidth=1;ctx.setLineDash([3,9]);ctx.lineDashOffset=-T*6;ctx.beginPath();ctx.arc(l.x,l.y,l.r,0,TAU);ctx.stroke();}
  ctx.setLineDash([]);
  const light=L.dark>.25;
  ctx.font='italic 17px Georgia,serif';ctx.textAlign='center';
  if(state==='play'||state==='paused')for(const[hx,hy,s]of L.hints){const a=clamp(1-Math.abs(P.x-hx)/520,0,1);if(a<=0)continue;
    ctx.fillStyle=light?`rgba(232,230,218,${.62*a})`:`rgba(18,18,16,${.62*a})`;ctx.fillText(s,hx,hy);}
  emitFlares();
  drawPlayerEyes();
  drawParts(['spark','leaf','mote','drop']);
  drawPrompts();drawStartArrow();
}

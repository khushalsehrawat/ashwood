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
  ctx.fillStyle='#0a0b0c';for(const x of[ex,ex+130]){for(let j=0;j<6;j++)ctx.fillRect(x-(j%2)*3,ey-38*(j+1),22+(j%2)*6,37);ctx.fillRect(x-8,ey-10,38,10);}
  ctx.beginPath();ctx.moveTo(ex-16,ey-226);ctx.quadraticCurveTo(ex+76,ey-318,ex+168,ey-226);ctx.lineTo(ex+140,ey-226);ctx.quadraticCurveTo(ex+76,ey-282,ex+12,ey-226);ctx.fill();
  ctx.strokeStyle='#0a0b0c';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<7;i++){const x=ex-6+i*27,l=20+((i*37)%46);ctx.moveTo(x,ey-240-Math.sin(i/6*PI)*30);ctx.quadraticCurveTo(x+5,ey-226,x+Math.sin(T+i)*3,ey-240-Math.sin(i/6*PI)*30+l);}ctx.stroke();
}
function drawCairns(){
  ctx.fillStyle=INK;
  for(let i=1;i<L.cps.length;i++){const c=L.cps[i],x=c.x-10,y=c.y;
    ctx.beginPath();ctx.ellipse(x,y-5,13,6,0,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(x+1,y-14,9,5,.1,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(x,y-21,6,4,-.1,0,TAU);ctx.fill();}
}
// a tree of the path never changes, so its outline is worked out once and kept
function drawTree(t){
  if(!t.p){let w=1;const ops=t.p=[],g={fillStyle:0,lineCap:0,set lineWidth(v){w=v;},beginPath(){this.q=new Path2D();},fill(){ops.push([this.q,0]);},stroke(){ops.push([this.q,w]);}};
    for(const k of['moveTo','lineTo','quadraticCurveTo','closePath'])g[k]=function(...a){this.q[k](...a);};
    tree(g,rng(t.s),t.x,t.b,t.w,-1200,.12,.4);}
  ctx.lineCap='round';for(const[q,w]of t.p)if(w){ctx.lineWidth=w;ctx.stroke(q);}else ctx.fill(q);
}
function drawWorld(cx,cy){
  const vis=(x,w)=>x+w>cx-60&&x<cx+W+60;
  ctx.fillStyle=ctx.strokeStyle=washed(18,21,24);
  for(const t of L.trees)if(vis(t.x-200,400))drawTree(t);
  ctx.strokeStyle=ctx.fillStyle='#0b0b0a';ctx.lineCap='round';
  for(const v of L.vines){if(!vis(v.x-40,80))continue;const tx=v.x+Math.sin(T*.8+v.ph)*6,ty=cy-60+v.len*.6;
    ctx.lineWidth=v.w;ctx.beginPath();ctx.moveTo(v.x,cy-400);ctx.quadraticCurveTo(v.x,ty-120,tx,ty);ctx.stroke();
    if(v.lv)for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(tx+(j%2?4:-4),ty-j*16,5,2.2,j%2?.6:-.6,0,TAU);ctx.fill();}}
  drawExit(cx);
  drawLayerObjs('back',cx,cy);
  ctx.fillStyle=INK;
  for(const s of L.statics)if(vis(s.x,s.w))ctx.fillRect(s.x,s.y,s.w,s.h);
  ctx.fillStyle=washed(20,23,26);ctx.beginPath(); // stones asleep in the earth
  for(const q of L.strata)if(q.x>cx-50&&q.x<cx+W+50){ctx.moveTo(q.x+q.w/2,q.y);ctx.ellipse(q.x,q.y,q.w/2,q.h/2,q.a,0,TAU);}ctx.fill();
  ctx.fillStyle=INK;
  ctx.beginPath();for(const b of L.blades){if(b.x<cx-20||b.x>cx+W+20)continue;ctx.moveTo(b.x,b.y+1);ctx.lineTo(b.x+b.l+Math.sin(T*1.6+b.x*.05)*1.2+bend(b.x,b.y),b.y-b.h);ctx.lineTo(b.x+3,b.y+1);}ctx.fill();
  drawCairns();
  drawLayerObjs('main',cx,cy);
  if(!LN.held&&!P.noLantern&&!(P.dead&&drop.on))drawLanternBody(LN.x,LN.y);
  drawPlayer();
  if(P.dead&&drop.on){ctx.fillStyle='#050505';ctx.fillRect(drop.x-3,drop.y-5,6,9);}
  drawFlares();
  drawLayerObjs('front',cx,cy);
  drawParts(['bit','puff']);
}
// grass leans away from passing feet
const bend=(x,y)=>{const d=x-(P.x+P.w/2);return Math.abs(d)<34&&Math.abs(y-P.y-P.h)<12?(d<0?-1:1)*(34-Math.abs(d))*.2:0;};
// little mushrooms that wake as you pass
// (pictures on one shared sheet: hundreds of tiny shapes are slow on phones, and canvases smaller
//  than about 128×128 are slower still, because the browser sends them to the graphics chip every time)
const RIMS=[...FLAMES.map(f=>f.col.join()),'170,200,255','255,130,80','255,190,120'],rimRow=new Map(RIMS.map((c,i)=>[c,64+i*8]));
const SHEET=(()=>{const c=mk(256,Math.max(256,64+RIMS.length*8)),g=c.getContext('2d');
  g.fillStyle='rgb(140,226,224)';g.beginPath();g.ellipse(24,24,9.2,7.2,0,PI,0);g.fill(); // a cap, 2x
  g.fillStyle='rgb(120,150,150)';g.fillRect(64,0,16,32);                                 // its stem
  for(const[col,y]of rimRow){const q=g.createLinearGradient(0,0,256,0);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(.5,`rgba(${col},1)`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(0,y,256,8);} // rim light, a row per colour
  return frozen(c);})();
function drawFlora(cx){
  for(const f of L.flora){if(f.x<cx-20||f.x>cx+W+20)continue;
    const nr=Math.abs(P.x+10-f.x)<90&&Math.abs(P.y+P.h-f.y)<120;f.k=lerp(f.k,nr?1:0,.05);
    const k=.3+.14*Math.sin(T*1.6+f.s)+.55*f.k;
    for(let i=0;i<f.n;i++){const x=f.x+(i-(f.n-1)/2)*9,h=f.h*(i===1?1:.68);
      ctx.globalAlpha=Math.min(1,.5*k);ctx.drawImage(SHEET,68,8,8,16,x-.8,f.y-h,1.6,h);
      ctx.globalAlpha=Math.min(1,k);ctx.drawImage(SHEET,14,16,20,9,x-5,f.y-h-4,10,4.5);}
    ctx.globalAlpha=1;}
}
// their faint light, painted with all the other glows
function floraGlows(cx,cy){for(const f of L.flora)if(f.x>cx-60&&f.x<cx+W+60&&(f.k>.05||f.n>2))glowAt(SPR.cold,f.x-cx,f.y-f.h-cy,26+16*f.k,.3*(.3+.14*Math.sin(T*1.6+f.s)+.55*f.k));}
// flames on the cairns you have reached, and light pouring from the door at the end
function drawFlames(cx){
  const fire=(x,y,s,a=1)=>{for(let i=0;i<3;i++){const q=Math.sin(T*(11+i*4)+x+i)*1.6;ctx.fillStyle=['rgba(255,120,50,.65)','rgba(255,190,90,.85)','rgba(255,244,210,.95)'][i];ctx.globalAlpha=a;const w=s*(1-i*.27),h=s*2.3*(1-i*.24)+q;ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.quadraticCurveTo(x-w*.62,y-h*.45,x+q*.5,y-h);ctx.quadraticCurveTo(x+w*.62,y-h*.45,x+w/2,y);ctx.fill();}ctx.globalAlpha=1;};
  for(let i=1;i<=cpI&&i<L.cps.length;i++){const c=L.cps[i];if(c.x>cx-40&&c.x<cx+W+40){fire(c.x-10,c.y-24,10);if(Math.random()<.05)addPart({x:c.x-10,y:c.y-40,vx:rand(-10,10),vy:rand(-60,-30),s:rand(1,2),r:0,vr:0,life:rand(.5,1),max:1,g:0,k:'spark'});}}
  const e=L.exit;if(e.kind!=='tree'&&e.x+500>cx&&e.x<cx+W){const x=e.x+222,n=.55+.45*clamp(1-(e.x-P.x)/900,0,1);
    ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,e.y-250,0,e.y);g.addColorStop(0,`rgba(255,240,208,${.28*n})`);g.addColorStop(1,`rgba(255,226,170,${.62*n})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,e.y);ctx.lineTo(x,e.y-226);ctx.quadraticCurveTo(x+54,e.y-268,x+108,e.y-226);ctx.lineTo(x+108,e.y);ctx.fill();
    const h=ctx.createLinearGradient(x,0,x-300,0);h.addColorStop(0,`rgba(255,232,186,${.34*n})`);h.addColorStop(1,'rgba(255,232,186,0)');ctx.fillStyle=h;ctx.beginPath();ctx.moveTo(x,e.y-200);ctx.lineTo(x,e.y);ctx.lineTo(x-300,e.y);ctx.fill();ctx.globalCompositeOperation='source-over';
    if(Math.random()<.3)addPart({x:x+rand(0,108),y:e.y-rand(0,40),vx:rand(-50,10),vy:rand(-40,-10),s:rand(1,2),r:0,vr:0,life:rand(1,2.4),max:2.4,g:0,k:'mote'});}
}
// after the darkness and the grade: things that glow, glyphs, hints
// warm (or cold) light catching the top edges of the ground it touches
function drawRim(cx){
  ctx.globalCompositeOperation='lighter';
  for(const l of L.lights){
    const col=l.lantern?FLAMES[flameI()].col.join():l.col==='cold'?'170,200,255':l.col==='flare'?'255,130,80':'255,190,120',r=l.r*1.1,rim=rimRow.get(col);
    for(const s of L.sol){
      if(s.h<8||s.x>cx+W+40||s.x+s.w<cx-40)continue;
      const dy=s.y-l.y;if(dy<-r*.25||dy>r)continue;
      const half=Math.sqrt(r*r-dy*dy),a0=Math.max(s.x,l.x-half),a1=Math.min(s.x+s.w,l.x+half);if(a1<=a0)continue;
      const k=(l.a??1)*clamp(1-Math.abs(dy)/r,0,1)*(l.lantern?.55:.42);
      const u=128/half,sx=(a0-l.x+half)*u,sw=(a1-a0)*u;if(sw<.01)continue;
      ctx.globalAlpha=Math.min(1,k);ctx.drawImage(SHEET,sx,rim+3,sw,2,a0,s.y,a1-a0,1.8);
      ctx.globalAlpha=Math.min(1,k)*.25;ctx.drawImage(SHEET,sx,rim+3,sw,2,a0,s.y+1.8,a1-a0,5);
    }
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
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
  drawRim(cx);drawFlora(cx);drawFlames(cx);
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
  if(CHAIN.show>0&&CHAIN.n>2&&state==='play'){const a=clamp(CHAIN.show*2,0,1),x=P.x+P.w/2,y=P.y-34-(1.2-CHAIN.show)*14,s=1+.35*clamp((CHAIN.show-1)*5,0,1);
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.textAlign='center';ctx.font=`italic ${16+Math.min(12,CHAIN.n*.4)}px Georgia,serif`;ctx.fillStyle=`rgba(255,222,150,${a})`;ctx.fillText('×'+CHAIN.n,0,0);ctx.restore();}
}

/* ---------- objects/raider.js : b.raider(x, x0, x1, {every}) — a hooded thief in a black boat ----------
   Keeps its distance on the water between x0 and x1 and lobs burning pots at you. Watch the arc:
   each pot marks where it will land. A flare that comes down near the boat burns it to the waterline. */
defineObject('raider',{
  make:(x,x0,x1,o={})=>({hx:x,x0,x1,x,y:575,v:0,cd:1.2,every:o.every||2.5,st:0,t:0,arm:0,face:-1}),
  init(r,L){const w=waterAt(L,r.hx);r.y=w?w.y:575;},
  reset(r){r.x=r.hx;r.v=0;r.cd=1.2;r.st=0;r.t=0;r.arm=0;},
  update(r,dt,L){
    r.t+=dt;if(r.st===2)return;
    if(r.st===1){r.y+=26*dt;if(Math.random()<dt*50)addPart({x:r.x+rand(-60,60),y:r.y-10,vx:rand(-30,30),vy:rand(-160,-40),s:rand(1.4,3),r:0,vr:0,life:rand(.4,1),max:1,g:0,k:'spark'});if(r.t>3)r.st=2;return;}
    const fl=flareNear(r.x,r.y-40,150);
    if(fl){r.st=1;r.t=0;sfx('burn',r.x);sfx('shriek',r.x);flash(r.x,r.y-30,260,1,.8,'flare');sparks(r.x,r.y-30,40,360);addShake(5);Save.stat('repel');spill(r.x,r.y-50,8);return;}
    const px=P.x+P.w/2,d=px-r.x,ad=Math.abs(d);r.face=Math.sign(d)||r.face;
    let tv=0;if(ad<900){if(ad<250)tv=-r.face*170;else if(ad>400)tv=r.face*80;}
    r.v=lerp(r.v,tv,Math.min(1,dt*1.6));r.x=clamp(r.x+r.v*dt,r.x0,r.x1);
    r.arm=Math.max(0,r.arm-dt*2);
    if(state==='play'&&!P.dead&&ad<680){r.cd-=dt*DIFF.foe;if(r.cd<.35&&r.arm<=0&&r.cd>0)r.arm=1;
      if(r.cd<=0){r.cd=r.every;const T0=1.25,dk=P.gnd&&P.gnd.mv?P.gnd.vx/dt:0,tx=px+dk*T0,ty=P.on?P.y+P.h-6:560;lob(r.x+r.face*14,r.y-72,tx,ty,T0,'pot');sfx('throw',r.x);}}
  },
  draw(r,L){
    if(r.st===2)return;const y=r.y-14+Math.sin(L.t*2+r.hx)*2,tl=r.st===1?r.t*.22:Math.sin(L.t*1.6)*.02;
    ctx.save();ctx.translate(r.x,y);ctx.rotate(tl);ctx.scale(r.face,1);ctx.fillStyle=ctx.strokeStyle='#050505';ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-74,-8);ctx.quadraticCurveTo(-60,26,-30,28);ctx.lineTo(34,28);ctx.quadraticCurveTo(66,24,80,-26);ctx.quadraticCurveTo(66,0,46,0);ctx.lineTo(-58,0);ctx.closePath();ctx.fill();
    ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(78,-24);ctx.quadraticCurveTo(92,-44,78,-52);ctx.stroke();               // a hooked prow
    ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(-30,-104);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-30,-100);ctx.quadraticCurveTo(-64+Math.sin(L.t*2)*4,-70,-70,-30);ctx.lineTo(-30,-24);ctx.fill(); // torn sail
    ctx.beginPath();ctx.moveTo(-6,0);ctx.quadraticCurveTo(-4,-44,8,-50);ctx.quadraticCurveTo(26,-40,26,0);ctx.fill();ctx.beginPath();ctx.ellipse(11,-54,11,12,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(2,-60);ctx.lineTo(-10,-70);ctx.lineTo(10,-66);ctx.fill();
    const a=r.arm>0?-1.9:-.5;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(14,-38);ctx.lineTo(14+Math.cos(a)*24,-38+Math.sin(a)*24);ctx.stroke();ctx.restore();
  },
  light:r=>r.st===2?null:r.st===1?{x:r.x,y:r.y-30,r:190*clamp(1.4-r.t/3,0,1),col:'flare',a:.9,mech:false}:{x:r.x+r.face*(r.arm>0?8:34),y:r.y-(r.arm>0?80:66),r:70,col:'flare',a:.75+.2*Math.sin(L.t*17),mech:false},
  emit(r){
    if(r.st)return;const y=r.y-68+Math.sin(L.t*2+r.hx)*2;ctx.fillStyle='rgba(255,120,80,.95)';for(const e of[8,15]){ctx.beginPath();ctx.ellipse(r.x+r.face*e,y,1.8,1.3,0,0,TAU);ctx.fill();}
  }
});
// a little shower of glimmers that fly to you
function spill(x,y,n){for(let i=0;i<n;i++)L.objs.glim.push(Types.glim.make(x+rand(-14,14),y,{vx:rand(-260,260),vy:rand(-520,-160),fly:true}));}

/* ---------- things in flight ----------
   kinds: pot (fire, marks its landing) · stone (drops from above after a warning) · wave (runs along the ground)
          web, globe (thrown) · wisp (homes in slowly, dies in light) · thorn (straight)                         */
function shoot(kind,x,y,vx,vy,o={}){const s=Object.assign({kind,x,y,vx,vy,r:11,g:0,t:0,life:6,wait:0,tx:null,ty:0,gone:false,a:0},o);L.objs.shot.push(s);return s;}
function lob(x,y,tx,ty,T0,kind){const g=900;return shoot(kind,x,y,(tx-x)/T0,(ty-y-.5*g*T0*T0)/T0,{g,tx,ty,life:T0+2,T0,r:10});}
function dropStone(x,floor,wait=.8){return shoot('stone',x,floor-640,0,0,{g:G*.8,wait,W0:wait,r:20,ty:floor,tx:x,shape:poly((x*7)|0,9,22)});}
function burst(s){
  s.gone=true;
  if(s.kind==='pot'){sfx('burn',s.x);flash(s.x,s.y,190,1,.5,'flare');sparks(s.x,s.y,30,330);dust(s.x,s.y+6,5);if(near(s.x,400))addShake(4);}
  else if(s.kind==='stone'){strike(s.x,s.y+12,.9,.8);debris({x:s.x-16,y:s.y-10,w:32,h:20},9);}
  else if(s.kind==='globe')splash(s.x,s.y+4,.5);
  else if(s.kind==='web'||s.kind==='wisp')for(let i=0;i<6;i++)addPart({x:s.x,y:s.y,vx:rand(-60,60),vy:rand(-60,40),s:rand(3,6),r:0,vr:0,life:.5,max:.5,g:0,k:'puff'});
}
defineObject('shot',{
  update(s,dt,L){
    if(s.gone)return;
    if(s.wait>0){s.wait-=dt;if(Math.random()<dt*26)addPart({x:s.x+rand(-14,14),y:s.ty-560,vx:0,vy:260,s:1.8,r:0,vr:0,life:1.4,max:1.4,c:'#26241f',g:.05,k:'bit'});return;}
    s.t+=dt;s.a+=dt*7;
    if(s.kind==='wisp'){const dx=P.x+P.w/2-s.x,dy=P.y+P.h/2-s.y,d=Math.hypot(dx,dy)||1;s.vx=lerp(s.vx,dx/d*95*DIFF.foe,dt*1.6);s.vy=lerp(s.vy,dy/d*95*DIFF.foe,dt*1.6);
      for(const l of L.lights)if(!l.lantern&&(l.x-s.x)**2+(l.y-s.y)**2<l.r*l.r){burst(s);return;}}
    s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(s.kind==='pot'&&Math.random()<dt*40)addPart({x:s.x,y:s.y,vx:rand(-20,20),vy:rand(-40,10),s:rand(1.2,2.4),r:0,vr:0,life:.45,max:.45,g:0,k:'spark'});
    if(s.kind==='wave'){if(Math.random()<dt*50)addPart({x:s.x,y:s.y+8,vx:-s.vx*.2+rand(-30,30),vy:rand(-190,-60),s:rand(1.3,2.6),r:0,vr:0,life:.4,max:.4,g:.4,k:'spark'});
      if(s.x<s.x0||s.x>s.x1)s.gone=true;}
    else if(s.kind!=='wisp'){for(const q of L.sol)if(s.x>q.x&&s.x<q.x+q.w&&s.y+s.r*.6>q.y&&s.y<q.y+q.h&&s.vy>=0){s.y=q.y-6;burst(s);return;}
      const w=waterAt(L,s.x);if(w&&s.y>w.y){s.gone=true;splash(s.x,w.y,.6);}}
    if(s.t>s.life||s.y>1100)s.gone=true;
  },
  hazard:s=>!s.gone&&s.wait<=0&&(s.kind==='wave'?ov(P,{x:s.x-11,y:s.y-15,w:22,h:30}):circRect(s.x,s.y,s.r*.85,P)),
  light:s=>s.gone||s.wait>0?null:s.kind==='pot'?{x:s.x,y:s.y,r:110,col:'flare',a:.9,mech:false}:s.kind==='wave'?{x:s.x,y:s.y,r:80,col:'gold',a:.7,mech:false}:s.kind==='wisp'?{x:s.x,y:s.y,r:44,col:'cold',a:.6,mech:false}:null,
  draw(s){
    if(s.gone||s.wait>0)return;ctx.fillStyle='#070707';
    if(s.kind==='stone')drawStone(s.shape,s.x,s.y,s.a*.4);
    else if(s.kind==='pot'){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.beginPath();ctx.ellipse(0,2,8,8,0,0,TAU);ctx.fill();ctx.fillRect(-4,-9,8,5);ctx.restore();}
    else if(s.kind==='web'){ctx.strokeStyle='rgba(205,210,215,.75)';ctx.lineWidth=1.2;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.beginPath();for(let i=0;i<4;i++){const a=i*PI/4;ctx.moveTo(-Math.cos(a)*11,-Math.sin(a)*11);ctx.lineTo(Math.cos(a)*11,Math.sin(a)*11);}ctx.arc(0,0,6,0,TAU);ctx.stroke();ctx.restore();}
    else if(s.kind==='wisp'){ctx.beginPath();ctx.arc(s.x,s.y,10+Math.sin(s.a)*2,0,TAU);ctx.fill();}
    else if(s.kind==='thorn'){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(Math.atan2(s.vy,s.vx));ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(-12,-5);ctx.lineTo(-7,0);ctx.lineTo(-12,5);ctx.fill();ctx.restore();}
  },
  emit(s,L){
    if(s.gone)return;
    if(s.wait>0){const k=1-s.wait/s.W0;ctx.strokeStyle=`rgba(255,120,80,${.3+.6*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(s.x,s.ty-2,8+20*k,3+3*k,0,0,TAU);ctx.stroke();return;}
    if(s.kind==='pot'){ctx.fillStyle='rgba(255,220,150,.95)';ctx.beginPath();ctx.arc(s.x,s.y-6,3.4,0,TAU);ctx.fill();
      if(s.tx!=null){const k=clamp(s.t/s.T0,0,1);ctx.strokeStyle=`rgba(255,110,70,${.25+.6*k})`;ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(s.tx,s.ty+4,26-12*k,6-2*k,0,0,TAU);ctx.stroke();}}
    else if(s.kind==='wave'){ctx.fillStyle='rgba(255,226,170,.9)';const d=Math.sign(s.vx);ctx.beginPath();ctx.moveTo(s.x-d*18,s.y+15);ctx.quadraticCurveTo(s.x-d*4,s.y+8,s.x+d*3,s.y-15);ctx.quadraticCurveTo(s.x+d*12,s.y,s.x+d*9,s.y+15);ctx.fill();}
    else if(s.kind==='globe'){ctx.fillStyle='rgba(150,215,220,.75)';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fill();ctx.fillStyle='rgba(235,250,250,.8)';ctx.beginPath();ctx.arc(s.x-3,s.y-3,2.4,0,TAU);ctx.fill();}
    else if(s.kind==='wisp'){ctx.fillStyle='rgba(225,232,255,.95)';for(const e of[-3.4,3.4]){ctx.beginPath();ctx.ellipse(s.x+e,s.y-1,1.8,1.3,0,0,TAU);ctx.fill();}}
    else if(s.kind==='thorn'){ctx.fillStyle='rgba(255,110,80,.8)';ctx.fillRect(s.x-2,s.y-1,4,2);}
  }
});

/* ---------- engine/particles.js : debris, dust, sparks, leaves, falling ash ----------
   kinds: 'bit' (spinning debris that bounces), 'puff' (soft dust), 'spark' (additive ember), 'mote' (floating dust in light), 'drop' (water),
          'leaf' (coloured, drawn after the grade so it keeps its colour)                       */
let parts=[];
function addPart(p){if(parts.length<900)parts.push(p);}
function dust(x,y,n){for(let i=0;i<n;i++)addPart({x:x+rand(-8,8),y:y-2,vx:rand(-90,90),vy:rand(-60,-8),s:rand(4,9),r:0,vr:0,life:rand(.35,.75),max:.75,g:-.02,k:'puff'});}
function debris(o,n=18,c='#0b0b0a'){for(let i=0;i<n;i++)addPart({x:o.x+Math.random()*o.w,y:o.y+o.h*Math.random(),vx:rand(-190,190),vy:-Math.random()*380,s:rand(3,10),r:Math.random()*6,vr:rand(-6,6),life:rand(1.2,2.2),max:2,c,g:1,k:'bit'});}
function sparks(x,y,n,spd=160){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=Math.random()*spd;addPart({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-spd*.4,s:rand(1.2,2.8),r:0,vr:0,life:rand(.5,1.3),max:1.3,g:.06,k:'spark'});}}
function updateParts(dt){
  for(const q of parts){
    q.vy+=G*q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;q.life-=dt;
    if(q.k==='puff'){q.vx*=1-dt*3;q.s+=dt*14;}
    if(q.k==='mote'){q.vx+=Math.sin(T*1.3+q.s*9)*6*dt;}
    if(q.k==='leaf'){q.vx+=Math.sin(T*2+q.r)*30*dt;q.r+=dt*2;}
    if(q.k==='bit')for(const s of L.statics)if(q.x>s.x&&q.x<s.x+s.w&&q.y>s.y&&q.y<s.y+s.h){q.y=s.y;q.vy*=-.25;q.vx*=.6;q.vr*=.5;break;}
  }
  parts=parts.filter(q=>q.life>0);
}
// world-space; pass 'bit'/'puff' before darkness, 'spark'/'leaf' after
function drawParts(kinds){
  for(const q of parts){
    if(!kinds.includes(q.k))continue;
    const a=clamp(q.life/(q.max*.5),0,1);
    if(q.k==='bit'){ctx.globalAlpha=a;ctx.fillStyle=q.c;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r);ctx.fillRect(-q.s/2,-q.s/2,q.s,q.s);ctx.restore();}
    else if(q.k==='puff'){ctx.globalAlpha=a*.35;ctx.fillStyle='#3a3a36';ctx.beginPath();ctx.arc(q.x,q.y,q.s,0,TAU);ctx.fill();}
    else if(q.k==='spark'){ctx.globalAlpha=a;ctx.fillStyle=`rgb(255,${190+(q.s*20|0)},120)`;ctx.fillRect(q.x-q.s/2,q.y-q.s/2,q.s,q.s);}
    else if(q.k==='mote'){const k=Math.sin(PI*clamp(q.life/q.max,0,1));ctx.globalAlpha=k*.55;ctx.fillStyle='rgb(255,222,170)';ctx.beginPath();ctx.arc(q.x,q.y,q.s,0,TAU);ctx.fill();}
    else if(q.k==='drop'){ctx.globalAlpha=a*.8;ctx.fillStyle='rgb(196,210,220)';ctx.fillRect(q.x-q.s/2,q.y-q.s,q.s,q.s*2);}
    else if(q.k==='leaf'){ctx.globalAlpha=a;ctx.fillStyle=q.c;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r);ctx.beginPath();ctx.ellipse(0,0,q.s,q.s*.45,0,0,TAU);ctx.fill();ctx.restore();}
  }
  ctx.globalAlpha=1;
}

// screen-space falling ash, with parallax against camera movement
const ASH=Array.from({length:80},()=>({x:Math.random()*W,y:Math.random()*H,z:rand(.3,1.3),s:rand(.8,2.4),ph:Math.random()*6,f:Math.random()<.18}));
function updateAsh(dt){
  const dx=cam.x-cam.lx;
  for(const a of ASH){
    a.y+=(10+a.z*20)*dt;a.x+=(Math.sin(T*.5+a.ph)*14-5)*a.z*dt-dx*a.z*.7;
    if(a.y>H+10){a.y=-10;a.x=Math.random()*W;}
    if(a.x<-20)a.x+=W+40;else if(a.x>W+20)a.x-=W+40;
  }
}
function drawAsh(){
  const dark=L?L.dark:0;
  for(const a of ASH){
    if(a.f&&dark>.3)continue; // fireflies are drawn in the glow pass in dark places
    ctx.fillStyle=`rgba(${dark>.3?'190,190,185':'30,30,28'},${.32*a.z})`;
    ctx.fillRect(a.x,a.y,a.s,a.s*1.5);
  }
}
function drawFireflies(){
  if(!L||L.dark<=.3)return;
  for(const a of ASH){if(!a.f)continue;const k=.5+.5*Math.sin(T*2.2+a.ph*3);if(k<.2)continue;
    glowAt(SPR.warm,a.x,a.y,10+a.z*8,k*.55);}
}

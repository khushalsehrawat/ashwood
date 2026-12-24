/* ---------- engine/player.js : the wanderer ---------- */
const P={x:60,y:524,w:20,h:36,vx:0,vy:0,on:false,face:1,phase:0,coy:0,jb:0,act:0,push:false,pull:null,dead:false,dT:0,
  step:0,scr:0,scarf:[],gnd:null,sq:0,rope:null,ri:0,ropeCD:0,zip:null,zx:0,zv:0,launch:false,inv:0,guard:0,joy:0,fear:0,kneel:0,noLantern:false,auto:null,autoSpd:120};
const K={left:0,right:0,jump:0,act:0};
const GK={left:0,right:0,jump:0,act:0}; // the same keys, held by touch gestures
const held=k=>K[k]||GK[k];
const drop={x:0,y:0,vx:0,vy:0,on:false};

// where the lantern hangs from the hand (shared by physics and drawing)
function handPos(){
  const d=P.face,cx=P.x+P.w/2;
  if(P.rope||P.zip)return{x:cx+d*9,y:P.y+30,hx:cx+d*6,hy:P.y+22};
  const run=P.on?clamp(Math.abs(P.vx)/200,0,1):0,t0=P.y+(P.on?Math.abs(Math.sin(P.phase))*run*1.5:0)+P.kneel*9;
  const hx=cx+d*12,hy=t0+21,swg=clamp(-P.vx*.0025,-.5,.5)+Math.sin(T*3)*.05;
  return{x:hx+Math.sin(swg)*9,y:hy+Math.cos(swg)*9+5.5,hx,hy};
}
function scarfReset(){P.scarf=[];for(let i=0;i<7;i++){const x=P.x+P.w/2-P.face*i*5,y=P.y+13;P.scarf.push({x,y,px:x,py:y});}}
function scarfUpdate(dt){
  const a=P.scarf;a[0].x=a[0].px=P.x+P.w/2-P.face*3;a[0].y=a[0].py=P.y+13+P.kneel*9;
  for(let i=1;i<a.length;i++){const q=a[i],vx=(q.x-q.px)*.9,vy=(q.y-q.py)*.9;q.px=q.x;q.py=q.y;
    q.x+=vx+(Math.sin(T*1.3)*120-60+Math.sin(T*9+i)*220)*dt*dt;q.y+=vy+(300+Math.cos(T*7+i)*150)*dt*dt;}
  for(let k=0;k<3;k++)for(let i=1;i<a.length;i++){const p0=a[i-1],q=a[i],dx=q.x-p0.x,dy=q.y-p0.y,d=Math.hypot(dx,dy)||1,df=(d-5)/d;
    if(i===1){q.x-=dx*df;q.y-=dy*df;}else{q.x-=dx*df*.5;q.y-=dy*df*.5;p0.x+=dx*df*.5;p0.y+=dy*df*.5;}}
}
function moveCrateX(c,dx){c.x+=dx;for(const s of L.sol){if(s===c||!ov(c,s))continue;c.x=dx>0?s.x-c.w:s.x+s.w;}}

function playerUpdate(dt){
  if(P.dead)return deadUpdate(dt);
  const ctl=state==='play';
  const ix=P.auto!==null?P.auto:(ctl?(held('right')?1:0)-(held('left')?1:0):0);
  P.jb-=dt;P.coy-=dt;P.act-=dt;P.ropeCD-=dt;
  P.inv=Math.max(0,P.inv-dt);P.joy=Math.max(0,P.joy-dt);P.fear=Math.max(0,P.fear-dt*1.5);
  if(P.rope)return ropeHang(dt,ix,ctl);
  if(P.zip)return zipRide(dt,ctl);
  if(P.gnd&&P.gnd.mv){P.x+=P.gnd.vx;P.y+=P.gnd.vy;}

  // hold H beside a crate to drag it
  P.pull=null;
  if(ctl&&held('act')&&P.on)for(const c of L.objs.crate){
    if(Math.abs(c.y+c.h-(P.y+P.h))>4)continue;
    if(Math.abs(c.x+c.w-P.x)<5){P.pull=c;P.face=-1;break;}
    if(Math.abs(P.x+P.w-c.x)<5){P.pull=c;P.face=1;break;}
  }
  const max=P.auto!==null?P.autoSpd:P.pull?PHYS.pull:P.push?PHYS.push:PHYS.run;
  P.vx=lerp(P.vx,ix*max,Math.min(1,dt*(P.on?PHYS.accG:PHYS.accA)));
  if(ix&&!P.pull)P.face=ix;
  if(P.on)P.coy=DIFF.coy;
  if(ctl&&P.jb>0&&P.coy>0){P.vy=-PHYS.jump;P.jb=0;P.coy=0;P.on=false;P.sq=-.22;sfx('jump',P.x);Save.stat('jumps');dust(P.x+P.w/2,P.y+P.h,3);}
  if(P.vy>=0)P.launch=false;
  if(!held('jump')&&!P.launch&&P.vy<-PHYS.cut)P.vy=lerp(P.vy,-PHYS.cut,Math.min(1,dt*20));
  P.vy=Math.min(PHYS.fall,P.vy+G*dt);

  const sl=L.sol,px=P.x;P.x+=P.vx*dt;P.push=false;
  for(const s of sl){
    if(!ov(P,s))continue;
    if(ov({x:px,y:P.y,w:P.w,h:P.h},s))continue;
    if(s.crate&&P.on&&P.vx!==0){moveCrateX(s,P.vx>0?(P.x+P.w)-s.x:P.x-(s.x+s.w));P.push=true;if(!ov(P,s))continue;}
    P.x=P.vx>0?s.x-P.w:s.x+s.w;if(!s.crate)P.vx=0;
  }
  if(P.pull&&P.vx*P.face<-1){ // walking away from the crate: it follows
    const c=P.pull,want=P.face>0?P.x+P.w:P.x-c.w;moveCrateX(c,want-c.x);
    if(Math.abs(c.x-want)>.5)P.x=P.face>0?c.x-P.w:c.x+c.w;
  }
  if(P.push||(P.pull&&Math.abs(P.vx)>10)){P.scr-=dt;if(P.scr<=0){sfx('scrape',P.x);P.scr=.16;}}

  const py=P.y,vy0=P.vy;P.y+=P.vy*dt;const wasOn=P.on;P.on=false;P.gnd=null;
  for(const s of sl){
    if(!ov(P,s))continue;
    if(P.vy<0&&py>=s.y+s.h-12){P.y=s.y+s.h;P.vy=0;}
    else{P.y=s.y-P.h;P.vy=0;P.on=true;P.gnd=s;}
  }
  if(P.gnd&&P.gnd.cb&&P.gnd.st===0&&ctl){P.gnd.st=1;P.gnd.t=0;sfx('crack',P.x);}
  if(P.on&&!wasOn&&vy0>300){sfx('land',P.x,clamp(vy0/1200,.3,1));P.sq=clamp(vy0/2800,.06,.28);dust(P.x+P.w/2,P.y+P.h,Math.round(vy0/150));}
  if(P.on&&Math.abs(P.vx)>40){P.step+=Math.abs(P.vx)*dt;if(P.step>36){P.step=0;const g=P.gnd;sfx(g&&(g.mv||g.crate||g.cb)?'stepWood':'step',P.x,.55+Math.min(.45,Math.abs(P.vx)/500));}}
  P.phase+=Math.abs(P.vx)*dt*.09;
  P.sq=lerp(P.sq,0,Math.min(1,dt*10));

  // catch a rope while airborne
  if(!P.on&&P.ropeCD<=0&&ctl){
    const cx=P.x+P.w/2,cy=P.y+12;
    for(const r of L.objs.rope)if(!r.cut&&!P.rope)for(let i=2;i<=r.n;i++){const n=r.pts[i];
      if((n.x-cx)**2+(n.y-cy)**2<DIFF.grab*DIFF.grab){P.rope=r;P.ri=i;n.px=n.x-P.vx*dt;n.py=n.y-P.vy*dt*.5;sfx('rope',n.x);Save.stat('ropes');break;}}
  }
  scarfUpdate(dt);
}

function ropeHang(dt,ix,ctl){
  const r=P.rope,n=r.pts[P.ri];
  if(ix){n.x+=ix*1150*dt*dt;P.face=ix;}
  P.x=n.x-P.w/2;P.y=n.y-6;P.vx=(n.x-n.px)/dt;P.vy=(n.y-n.py)/dt;P.on=false;P.gnd=null;
  if(ctl&&P.jb>0){P.jb=0;P.rope=null;P.ropeCD=.3;P.vx*=DIFF.fling;P.vy=Math.min(P.vy,0)-430;P.sq=-.2;sfx('jump',P.x);}
  else if(ctl&&P.act>0){P.act=0;P.rope=null;P.ropeCD=.45;}
  P.phase+=dt*3;
  scarfUpdate(dt);
}

// riding a wire: gravity does the work, sparks fly from the hook
function zipRide(dt,ctl){
  const z=P.zip,ln=Math.hypot(z.x1-z.x0,z.y1-z.y0),cs=(z.x1-z.x0)/ln,sn=(z.y1-z.y0)/ln;
  P.zv=Math.min(z.spd,P.zv+900*dt);P.zx+=P.zv*cs*dt;P.face=1;P.on=false;P.gnd=null;
  P.x=P.zx-P.w/2;P.y=zipY(z,P.zx)+3;P.vx=P.zv*cs;P.vy=P.zv*sn;P.phase+=dt*4;
  if(Math.random()<dt*70)addPart({x:P.zx,y:P.y-3,vx:rand(-190,-30),vy:rand(-70,60),s:rand(1.2,2.4),r:0,vr:0,life:rand(.2,.55),max:.55,g:.4,k:'spark'});
  z.snd-=dt;if(z.snd<=0){z.snd=.09;sfx('zip',P.x,P.zv/z.spd);}
  const off=(vy)=>{P.zip=null;P.ropeCD=.35;P.vy=vy;};
  if(ctl&&P.jb>0){P.jb=0;off(-520);P.sq=-.2;sfx('jump',P.x);}
  else if(ctl&&P.act>0){P.act=0;off(0);}
  else if(P.zx>=z.x1-16)off(-150);
  else if(L.sol.some(s=>!s.gh&&ov(P,s)))off(0);
  scarfUpdate(dt);
}

function deadUpdate(dt){
  P.dT+=dt;
  if(drop.on){drop.vy+=G*dt;drop.x+=drop.vx*dt;drop.y+=drop.vy*dt;
    for(const s of L.statics)if(drop.x>s.x&&drop.x<s.x+s.w&&drop.y>s.y&&drop.y<s.y+s.h){drop.y=s.y-1;if(drop.vy>200)sfx('clink',drop.x,.6);drop.vy*=-.3;drop.vx*=.5;}}
  fade=clamp((P.dT-.8)/.6,0,1);
  if(P.dT>1.5)respawn();
}

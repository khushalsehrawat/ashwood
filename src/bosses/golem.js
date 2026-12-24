/* ---------- bosses/golem.js : IV the Stone Choir ----------
   A buried giant with two fists. It pounds where you stand, once with each hand, then claps them
   together along the ground. Leap the clap: stone meets stone, and the shock lays its head in the dust. */
BOSSES.golem={
  name:'the stone choir',hint:'dodge the fists  ·  leap over the clap  ·  its head will fall',
  init(o,L){o.sh=[poly(801,13,46),poly(802,13,46)];o.hs=poly(803,15,70);},
  start(o){const m=(o.x0+o.x1)/2;o.x=m;o.cy=o.y-300;o.hands=[{x:m-250,y:o.y-190},{x:m+250,y:o.y-190}];o.n=0;setMode(o,'hover');},
  run(o,dt,f){
    const m=(o.x0+o.x1)/2,px=clamp(P.x+P.w/2,o.x0+60,o.x1-60),h=o.hands,cur=h[o.n%2],oth=h[1-o.n%2],to=(q,x,y,k)=>{q.x=lerp(q.x,x,Math.min(1,dt*k));q.y=lerp(q.y,y,Math.min(1,dt*k));};
    if(o.m!=='dazed'){o.cy=lerp(o.cy,o.y-300+Math.sin(o.t*1.6)*8,Math.min(1,dt*3));o.x=lerp(o.x,m+(px-m)*.12,Math.min(1,dt*2));}
    if(o.m==='hover'){to(cur,px,o.y-215,5.5*f);to(oth,m+(1-o.n%2?1:-1)*330,o.y-170,3);if(o.mt>1/f){setMode(o,'aim');sfx('warn',cur.x);}}
    else if(o.m==='aim'){cur.y-=40*dt;if(o.mt>.32){setMode(o,'slam');}}
    else if(o.m==='slam'){cur.y+=(500+o.mt*3800)*dt;if(cur.y>=o.y-42){cur.y=o.y-42;strike(cur.x,o.y,1.8);addShake(11);haptic(40);if(o.ph>0)waves(o,cur.x,250);setMode(o,'rest');}}
    else if(o.m==='rest'){if(o.mt>.6/f){o.n++;setMode(o,o.n%2===0?'part':'hover');}}
    else if(o.m==='part'){to(h[0],o.x0+66,o.y-42,5);to(h[1],o.x1-66,o.y-42,5);if(o.mt>.95&&!o.w){o.w=1;sfx('warn',m);}if(o.mt>1.35){o.w=0;setMode(o,'clap');sfx('rumble',m);}}
    else if(o.m==='clap'){const v=Math.min(1,o.mt*2.4)*(330+30*o.ph)*Math.sqrt(f);h[0].x+=v*dt;h[1].x-=v*dt;for(const q of h)if(Math.random()<dt*50)addPart({x:q.x,y:o.y-3,vx:rand(-120,120),vy:rand(-160,-20),s:rand(1.2,2.6),r:0,vr:0,life:.5,max:.5,g:.5,k:'spark'});
      if(h[1].x-h[0].x<92){strike(m,o.y-44,3.4);addShake(16);haptic(80);setMode(o,'dazed');for(let i=0;i<o.ph;i++)dropStone(rand(o.x0+60,o.x1-60),o.y,1.1+i*.3);}}
    else if(o.m==='dazed'){o.x=lerp(o.x,m,Math.min(1,dt*5));o.cy=lerp(o.cy,o.y-46,Math.min(1,dt*7));to(h[0],m-190,o.y-40,3);to(h[1],m+190,o.y-40,3);if(o.mt>3/Math.sqrt(f)){setMode(o,'hover');}}
  },
  core:o=>o.m==='dazed'&&o.mt>.35?{x:o.x-62,y:o.y-100,w:124,h:96}:null,
  hazard:o=>{const h=o.hands;if(o.m==='slam')return circRect(h[o.n%2].x,h[o.n%2].y,42,P);if(o.m==='clap')return h.some(q=>ov(P,{x:q.x-38,y:q.y-26,w:76,h:68}));return false;},
  struck(o){setMode(o,'hover');o.mt=-.6;},
  draw(o,L,cx,cy){
    ctx.fillStyle='#070707'; // shoulders sunk in the hill
    if(o.st!=='dead'){ctx.globalAlpha*=.92;ctx.beginPath();ctx.moveTo(o.x-250,o.y+4);ctx.quadraticCurveTo(o.x-210,o.y-170,o.x-70,o.y-215);ctx.lineTo(o.x+70,o.y-215);ctx.quadraticCurveTo(o.x+210,o.y-170,o.x+250,o.y+4);ctx.fillStyle='rgba(16,17,20,.88)';ctx.fill();ctx.globalAlpha=1;}
    const k=o.st==='dead'?clamp(2.2-o.t,0,1):1;ctx.globalAlpha=k;
    ctx.strokeStyle='rgba(20,21,24,.9)';ctx.lineWidth=20;ctx.lineCap='round';ctx.beginPath();for(const[i,s]of[[0,-1],[1,1]]){const q=o.hands[i];ctx.moveTo(o.x+s*150,o.y-150);ctx.quadraticCurveTo(o.x+s*250,o.y-250,q.x,q.y);}ctx.stroke();
    drawStone(o.hs,o.x,o.cy,0,.95);ctx.fillStyle='#070707';ctx.beginPath();for(let i=0;i<5;i++){const x=o.x-44+i*22;ctx.moveTo(x-9,o.cy-50);ctx.lineTo(x+(i-2)*4,o.cy-92+Math.abs(i-2)*9);ctx.lineTo(x+9,o.cy-50);}ctx.fill();
    ctx.strokeStyle='rgba(200,205,210,.16)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(o.x-26,o.cy+30);ctx.lineTo(o.x-12,o.cy+36);ctx.lineTo(o.x+12,o.cy+36);ctx.lineTo(o.x+26,o.cy+30);ctx.stroke();
    o.hands.forEach((q,i)=>{drawStone(o.sh[i],q.x,q.y,0);ctx.fillStyle='#050505';for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(q.x-27+j*18,q.y+30,10,13,0,0,TAU);ctx.fill();}});
  },
  emit(o,L){const dz=o.m==='dazed';bossEyes(o.x,o.cy-6,23,dz?6:7,dz?.35:1,dz?'255,206,120':'255,110,60');
    if(o.m==='aim'||o.m==='hover'&&o.mt>.5){const q=o.hands[o.n%2];ctx.strokeStyle=`rgba(255,110,70,${.35+.3*Math.sin(L.t*22)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q.x,o.y-2,48,6,0,0,TAU);ctx.stroke();}
    ctx.strokeStyle=`rgba(255,140,80,${.3+.2*Math.sin(L.t*3)})`;ctx.lineWidth=2;for(const q of o.hands){ctx.beginPath();ctx.moveTo(q.x-14,q.y-18);ctx.lineTo(q.x-2,q.y-4);ctx.lineTo(q.x+12,q.y-14);ctx.stroke();}}
};

/* ---------- bosses/king.js : V the Hollow King ----------
   The largest of the shades. He swallows small flames. Three old lamps still hang here, each fed by a
   plate: let him come close beneath a lamp, then step on its plate. Burned, he falls. Strike then.    */
BOSSES.king={
  name:'the hollow king',hint:'lure him under a lamp  ·  step on its plate  ·  the old light burns him',
  init(o){const w=o.x1-o.x0;o.lamps=[.2,.5,.8].map(u=>({x:o.x0+w*u,y:o.y-190,k:0,cd:0,on:0,was:false}));},
  start(o){o.x=o.x1-140;o.cy=o.y-200;o.vx=o.vy=0;o.tr=[];o.sp=2.5;for(const l of o.lamps){l.k=0;l.cd=0;l.on=0;l.was=false;}setMode(o,'hunt');},
  run(o,dt,f){
    const px=P.x+P.w/2,py=P.y+P.h/2;
    for(const l of o.lamps){
      const st=P.on&&Math.abs(px-l.x)<44;l.cd=Math.max(0,l.cd-dt);
      if(st&&!l.was&&l.cd<=0){l.on=1.7;l.cd=3;sfx('lampOn',l.x);sfx('plate',l.x);flash(l.x,l.y,320,1,.4,'cold');}
      l.was=st;l.on=Math.max(0,l.on-dt);l.k=lerp(l.k,l.on>0?1:0,Math.min(1,dt*12));
      if(l.on>0&&o.m==='hunt'&&dist(o.x,o.cy,l.x,o.y-90)<185){setMode(o,'burn');sfx('shriek',o.x);sfx('burn',o.x);sparks(o.x,o.cy,46,420);addShake(9);haptic(50);}
    }
    if(o.m==='hunt'){
      const dx=px-o.x,dy=py-24-o.cy,d=Math.hypot(dx,dy)||1,v=(92+14*o.ph)*f;o.vx=lerp(o.vx,dx/d*v,Math.min(1,dt*2));o.vy=lerp(o.vy,dy/d*v,Math.min(1,dt*2));
      o.x=clamp(o.x+o.vx*dt,o.x0+40,o.x1-40);o.cy+=o.vy*dt;o.sp-=dt*f;
      if(o.sp<=0&&o.ph>0){o.sp=4.2;for(let i=0;i<Math.min(3,o.ph);i++)shoot('wisp',o.x+rand(-20,20),o.cy-30,rand(-160,160),rand(-200,-80),{life:5,r:10});sfx('bat',o.x);}
      shadeNear=Math.max(shadeNear,clamp(1-d/500,0,1));
    }else if(o.m==='burn'){o.cy=lerp(o.cy,o.y-46,Math.min(1,dt*5));if(Math.random()<dt*40)addPart({x:o.x+rand(-40,40),y:o.cy+rand(-30,30),vx:rand(-20,20),vy:rand(-120,-40),s:rand(1.4,3),r:0,vr:0,life:.8,max:.8,g:0,k:'spark'});
      if(o.mt>2.9/Math.sqrt(f)){setMode(o,'flee');}}
    else if(o.m==='flee'){const tx=px<(o.x0+o.x1)/2?o.x1-100:o.x0+100;o.x=lerp(o.x,tx,Math.min(1,dt*2.4));o.cy=lerp(o.cy,o.y-290,Math.min(1,dt*2.4));if(o.mt>1.5)setMode(o,'hunt');}
    o.tr.unshift({x:o.x,y:o.cy});if(o.tr.length>36)o.tr.pop();
  },
  core:o=>o.m==='burn'&&o.mt>.3?{x:o.x-50,y:o.y-84,w:100,h:80}:null,
  hazard:o=>o.m==='hunt'&&circRect(o.x,o.cy,34,P),
  struck(o){setMode(o,'flee');},
  light:o=>{const l=o.lamps.reduce((a,b)=>b.k>a.k?b:a);return l.k>.03?{x:l.x,y:l.y+60,r:240,col:'cold',a:l.k}:null;},
  draw(o,L,cx,cy){
    for(const l of o.lamps){ctx.fillStyle=ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(l.x,cy-40);ctx.lineTo(l.x,l.y-24);ctx.stroke();ctx.beginPath();ctx.moveTo(l.x-17,l.y-14);ctx.lineTo(l.x+17,l.y-14);ctx.lineTo(l.x+7,l.y-27);ctx.lineTo(l.x-7,l.y-27);ctx.fill();ctx.fillRect(l.x-14,l.y+13,28,5);ctx.beginPath();for(const d of[-13,0,13]){ctx.moveTo(l.x+d,l.y-14);ctx.lineTo(l.x+d*.85,l.y+13);}ctx.stroke();
      ctx.fillRect(l.x-44,o.y-(l.was?3:8),88,8);}
    const t=L.t,b=o.m==='burn'?.8:1;ctx.fillStyle='rgba(2,2,5,.34)';for(let i=o.tr.length-1;i>0;i-=3){const q=o.tr[i],k=1-i/o.tr.length;ctx.beginPath();ctx.arc(q.x+Math.sin(t*3+i)*5,q.y+i*1.3,10+k*34,0,TAU);ctx.fill();}
    ctx.fillStyle='rgba(2,2,5,.95)';ctx.beginPath();for(let i=0;i<=26;i++){const a=i/26*TAU,w=(46+Math.sin(a*4+t*4)*5+(a>.6&&a<2.55?26+16*Math.sin(t*5+a*9):0))*b,x=o.x+Math.cos(a)*w,y=o.cy+Math.sin(a)*w*1.12;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.fill();
    ctx.beginPath();for(let i=0;i<5;i++){const x=o.x-34+i*17;ctx.moveTo(x-9,o.cy-34);ctx.lineTo(x+(i-2)*5,o.cy-(i%2?66:84));ctx.lineTo(x+9,o.cy-34);}ctx.fill(); // his crown
    ctx.strokeStyle='rgba(2,2,5,.9)';ctx.lineWidth=7;ctx.lineCap='round';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(o.x+s*36,o.cy);const hx=o.x+s*78+Math.sin(t*2+s)*8,hy=o.cy+26+Math.cos(t*2.4)*8;ctx.quadraticCurveTo(o.x+s*72,o.cy-16,hx,hy);for(let j=-1;j<2;j++){ctx.moveTo(hx,hy);ctx.lineTo(hx+s*(8+j*4),hy+18-Math.abs(j)*5);}ctx.stroke();}
  },
  emit(o,L){
    for(const l of o.lamps){const k=l.k,r=l.cd<=0;ctx.fillStyle=`rgba(${lerp(80,230,k)|0},${lerp(95,240,k)|0},255,${(r?.45:.18)+.5*k})`;ctx.beginPath();ctx.ellipse(l.x,l.y,6,10+Math.sin(L.t*9)*1.2,0,0,TAU);ctx.fill();
      ctx.strokeStyle=r?`rgba(180,205,255,${.4+.2*Math.sin(L.t*4)})`:'rgba(180,205,255,.12)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(l.x-40,o.y-9);ctx.lineTo(l.x+40,o.y-9);ctx.stroke();
      if(k>.03){const g=ctx.createLinearGradient(0,l.y,0,o.y);g.addColorStop(0,`rgba(190,214,255,${.42*k})`);g.addColorStop(1,'rgba(190,214,255,.04)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(l.x-14,l.y+10);ctx.lineTo(l.x+14,l.y+10);ctx.lineTo(l.x+170,o.y);ctx.lineTo(l.x-170,o.y);ctx.fill();ctx.globalCompositeOperation='source-over';}}
    bossEyes(o.x+clamp((P.x-o.x)*.03,-7,7),o.cy-6,14,6,o.m==='burn'?.3:.8,o.m==='burn'?'255,206,120':'214,226,255');}
};

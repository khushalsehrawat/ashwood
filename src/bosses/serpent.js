/* ---------- bosses/serpent.js : VI the Drowned Serpent ----------
   The lake is hers. She leaps over the rock from side to side, spits, then strikes: her head comes down
   where you stood and her fangs hold fast in the stone.                                             */
BOSSES.serpent={
  name:'the drowned serpent',hint:'when she rears, wait — then step away  ·  her fangs will stick',
  start(o){const i=o.isle||[(o.x0+o.x1)/2-260,(o.x0+o.x1)/2+260];o.i0=i[0];o.i1=i[1];o.wy=o.y+15;o.side=1;o.x=o.i1+90;o.cy=o.y+160;o.n=0;o.body=[];setMode(o,'under');},
  run(o,dt,f){
    const L1=o.i0-86,R1=o.i1+86,px=P.x+P.w/2,sx=o.side>0?R1:L1;
    if(o.m==='under'){o.cy=o.y+190;o.x=sx;
      if(Math.random()<dt*46)addPart({x:sx+rand(-34,34),y:o.wy-2,vx:rand(-20,20),vy:rand(-120,-30),s:rand(1.4,3),r:0,vr:0,life:.5,max:.5,g:.3,k:'drop'});
      if(o.mt>.95/f){const k=o.n%3;o.n++;setMode(o,k===0?'leap':k===1?'rear':'rear');o.act=k===1?'spit':'bite';splash(sx,o.wy,1.6);sfx('bossRoar',sx,.35);}}
    else if(o.m==='leap'){const u=o.mt*.74*f;o.x=lerp(sx,o.side>0?L1:R1,u);o.cy=o.wy+60-Math.sin(clamp(u,0,1)*PI)*270;
      if(u>=1){splash(o.x,o.wy,1.8);addShake(6);o.side*=-1;setMode(o,'dive');}}
    else if(o.m==='dive'){o.cy+=460*dt;if(o.mt>.5)setMode(o,'under');}
    else if(o.m==='rear'){o.x=lerp(o.x,sx-o.side*18+Math.sin(o.mt*3)*8,Math.min(1,dt*5));o.cy=lerp(o.cy,o.y-215,Math.min(1,dt*4.5));
      if(o.act==='spit'){const n=2+Math.min(2,o.ph);if(o.mt>.8+(o.sn||0)*.34&&(o.sn||0)<n){o.sn=(o.sn||0)+1;lob(o.x-o.side*24,o.cy+6,clamp(px+P.vx*.4*(o.sn%2),o.i0+20,o.i1-20),o.y-4,1.05,'globe');sfx('throw',o.x);}if(o.mt>1.9+n*.2){o.sn=0;o.act='bite';o.mt=.55;}}
      else if(o.mt>1.15/Math.sqrt(f)){setMode(o,'strike');o.sx=o.x;o.sy=o.cy;o.tx=clamp(px,o.i0+34,o.i1-34);sfx('warn',o.x);}}
    else if(o.m==='strike'){const w=.34,u=clamp((o.mt-w)/.2,0,1);if(o.mt<w){o.cy=o.sy-o.mt*50;o.x=o.sx+o.side*o.mt*60;}else{o.x=lerp(o.sx,o.tx,u);o.cy=lerp(o.sy-17,o.y-26,u*u);}
      if(u>=1){setMode(o,'stuck');strike(o.x,o.y-4,2);addShake(11);haptic(45);if(o.ph>1)waves(o,o.x,250);}}
    else if(o.m==='stuck'){if(o.mt>2.4/Math.sqrt(f)){setMode(o,'pull');}}
    else if(o.m==='pull'){o.x=lerp(o.x,sx,Math.min(1,dt*5));o.cy+=(o.mt<.35?-260:560)*dt;if(o.mt>.95){splash(sx,o.wy,1.2);if(o.n%2)o.side*=-1;setMode(o,'under');}}
    o.body.unshift({x:o.x,y:o.cy});if(o.body.length>130)o.body.pop();
  },
  core:o=>o.m==='stuck'&&o.mt>.1?{x:o.x-46,y:o.y-66,w:92,h:62}:null,
  hazard(o){
    if(o.m==='leap'){for(let i=0;i<o.body.length;i+=9)if(circRect(o.body[i].x,o.body[i].y,24,P))return true;return false;}
    return o.m==='strike'&&o.mt>.3&&circRect(o.x,o.cy,26,P);
  },
  struck(o){setMode(o,'pull');},
  draw(o,L){
    ctx.fillStyle=ctx.strokeStyle='#060808';ctx.lineCap=ctx.lineJoin='round';
    const pts=[];
    if(o.m==='leap'||o.m==='dive'){for(let i=0;i<o.body.length;i+=6)pts.push(o.body[i]);}
    else{const sx=o.side>0?o.i1+86:o.i0-86,bx=sx+o.side*14;for(let i=0;i<=14;i++){const u=i/14,a=1-u;pts.push({x:a*a*o.x+2*a*u*(sx+o.side*56)+u*u*bx+Math.sin(L.t*3+i*.6)*5*u,y:a*a*o.cy+2*a*u*(Math.min(o.cy,o.y-120)-40)+u*u*(o.y+170)});}}
    if(pts.length>1){pts.forEach((p,i)=>{const r=26*(1-i/pts.length*.45);ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fill();if(i%2===0&&i<pts.length-1){const q=pts[i+1],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,s=o.side*(o.m==='leap'?1:1),nx=-dy/d*s,ny=dx/d*s,m=ny>0&&o.m==='leap'?-1:1;ctx.beginPath();ctx.moveTo(p.x-dx/d*9,p.y-dy/d*9);ctx.lineTo(p.x+nx*m*(r+17),p.y+ny*m*(r+17));ctx.lineTo(p.x+dx/d*9,p.y+dy/d*9);ctx.fill();}});
      ctx.lineWidth=44;ctx.beginPath();pts.slice(0,-1).forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();}
    const q=pts[2]||o,ang=o.m==='stuck'||o.st==='dead'?PI/2:Math.atan2(o.cy-q.y,o.x-q.x);
    ctx.save();ctx.translate(o.x,o.cy);const look=o.m==='rear'||o.m==='strike'?(P.x>o.x?.35:PI-.35):ang;ctx.rotate(look);if(Math.cos(look)<0)ctx.scale(1,-1);
    const jaw=o.m==='rear'||o.m==='strike'?.32:.06;
    ctx.beginPath();ctx.moveTo(-34,-24);ctx.quadraticCurveTo(14,-40,58,-8);ctx.lineTo(54,0);ctx.lineTo(-30,8);ctx.fill();ctx.save();ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-34,22);ctx.quadraticCurveTo(12,24,48,6);ctx.lineTo(-20,-2);ctx.fill();ctx.restore();
    ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(-34+i*12,-24-i*2);ctx.lineTo(-58+i*10,-52+i*5);ctx.lineTo(-22+i*12,-28);}ctx.fill();
    ctx.fillStyle='rgba(230,236,232,.8)';ctx.beginPath();for(const x of[30,42]){ctx.moveTo(x-4,0);ctx.lineTo(x,13);ctx.lineTo(x+4,-1);}ctx.fill();ctx.restore();
  },
  emit(o,L){
    if(o.m==='under'){ctx.globalCompositeOperation='lighter';glowAt(SPR.cold,o.x,o.wy,80,.4+.3*Math.sin(L.t*14));ctx.globalCompositeOperation='source-over';return;}
    ctx.fillStyle='rgba(120,220,210,.6)';if(o.m==='leap')for(let i=8;i<o.body.length;i+=12){ctx.beginPath();ctx.arc(o.body[i].x,o.body[i].y+6,2.6,0,TAU);ctx.fill();}
    const x=o.x+(o.m==='stuck'?0:P.x>o.x?8:-8),y=o.cy-(o.m==='stuck'?6:12);bossEyes(x,y,6,3.6,o.m==='stuck'?.35:1,o.m==='stuck'?'255,206,120':'150,255,225');
    if(o.m==='strike'&&o.mt<.36){ctx.strokeStyle=`rgba(255,110,80,${.5+.5*Math.sin(L.t*40)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(o.tx,o.y-2,36,6,0,0,TAU);ctx.stroke();}}
};

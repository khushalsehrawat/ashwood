/* ---------- objects/rope.js : verlet rope you can catch mid-air ----------
   b.rope(anchorX, anchorY, length, segments=14, {bell, hold, fray, dx, per})
     bell/hold  a bell hangs above: holding the rope powers this channel, and for `hold` seconds after
     fray       the rope tears after this many seconds of your weight
     dx/per     the anchor travels dx px and back every per seconds
   Jump into it to grab · ◀ ▶ to pump the swing · jump to let go (keeps your momentum) · ✋ to drop. */
function ropeStraight(r){r.pts=[];for(let i=0;i<=r.n;i++)r.pts.push({x:r.ax,y:r.ay+i*r.seg,px:r.ax,py:r.ay+i*r.seg});}
defineObject('rope',{
  make:(x,y,len,n=14,o={})=>({ax:x,ay:y,bx:x,len,n,seg:len/n,pts:[],cr:0,bell:o.bell??null,hold:o.hold||4,sig:0,sw:0,rung:false,fray:o.fray||0,wear:0,cut:false,ct:0,dx:o.dx||0,per:o.per||4,ph:o.ph||0}),
  init(r){ropeStraight(r);},
  reset(r){if(P.rope!==r)ropeStraight(r);r.wear=0;r.cut=false;r.sig=0;r.rung=false;},
  update(r,dt,L){
    if(r.dx)r.ax=r.bx+r.dx*(.5-.5*Math.cos((L.ht/r.per+r.ph)*TAU));
    const pts=r.pts,att=P.rope===r?P.ri:-1;
    if(r.bell!=null){
      if(att>=0){if(!r.rung){r.rung=true;r.sw=1;sfx('gong',r.ax);flash(r.ax,r.ay-20,150,.8,.6);}r.sig=r.hold;}else{r.sig=Math.max(0,r.sig-dt);r.rung=false;}
      r.sw*=Math.exp(-dt*.9);
      if(r.sig>0){emitSig(L,r.bell);const s0=Math.ceil(r.sig*2);if(att<0&&s0!==r.tk){r.tk=s0;sfx('tick',r.ax,r.sig<1.5?1:.5);}}
    }
    if(r.fray&&!r.cut&&att>=0){
      r.wear+=dt;if(Math.random()<dt*8*(r.wear/r.fray))addPart({x:r.ax+rand(-4,4),y:r.ay+rand(6,30),vx:rand(-40,40),vy:rand(-20,40),s:rand(1.5,3),r:0,vr:rand(-6,6),life:.8,max:.8,c:'#1b1b19',g:.3,k:'bit'});
      if(r.wear>=r.fray){r.cut=true;r.ct=0;P.rope=null;P.ropeCD=.3;sfx('snap',r.ax);addShake(4);P.fear=1;}
    }
    if(r.cut){r.ct+=dt;if(r.ct>4){r.cut=false;r.wear=0;ropeStraight(r);}else{for(const p of pts){p.y+=(300+500*r.ct)*dt*r.ct*2;p.py=p.y;p.px=p.x;}return;}}
    if(att<0&&Math.abs(r.ax-P.x)>1000)return; // far ropes sleep
    for(let i=1;i<=r.n;i++){const p=pts[i],vx=(p.x-p.px)*.998,vy=(p.y-p.py)*.998;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+G*dt*dt*(i===att?1:.8);}
    if(att<0)pts[r.n].x+=Math.sin(L.t*.8+r.ax)*30*dt*dt;
    for(let k=0;k<16;k++){
      pts[0].x=r.ax;pts[0].y=r.ay;
      for(let i=1;i<=r.n;i++){
        const a=pts[i-1],b=pts[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)||1,df=(d-r.seg)/d;
        const wa=i-1===0?0:(i-1===att?.12:1),wb=i===att?.12:1,ws=wa+wb;
        a.x+=dx*df*wa/ws;a.y+=dy*df*wa/ws;b.x-=dx*df*wb/ws;b.y-=dy*df*wb/ws;
      }
    }
    pts[0].x=r.ax;pts[0].y=r.ay;
    if(att>=0){r.cr-=dt;const v=Math.abs(pts[att].x-pts[att].px)/dt;if(r.cr<=0&&v<40){r.cr=.6;sfx('rope',r.ax,.5);}}
  },
  draw(r,L,cx,cy){
    ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';
    if(r.cut&&r.ct>1.2)return;
    const sag=r.bell!=null&&P.rope===r?6:0;
    if(r.dx){ // a trolley on a long rail
      const a=Math.min(r.bx,r.bx+r.dx)-60,b=Math.max(r.bx,r.bx+r.dx)+60;ctx.fillRect(a,r.ay-16,b-a,6);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a+8,r.ay-16);ctx.lineTo(a+8,cy-40);ctx.moveTo(b-8,r.ay-16);ctx.lineTo(b-8,cy-40);ctx.stroke();
      ctx.fillRect(r.ax-14,r.ay-12,28,10);ctx.beginPath();ctx.arc(r.ax-8,r.ay-18,5,0,TAU);ctx.arc(r.ax+8,r.ay-18,5,0,TAU);ctx.fill();
    }else if(r.bell!=null){ // a bell in a small wooden frame
      ctx.fillRect(r.ax-52,r.ay-76,104,9);ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(r.ax-44,r.ay-70);ctx.lineTo(r.ax-44,cy-40);ctx.moveTo(r.ax+44,r.ay-70);ctx.lineTo(r.ax+44,cy-40);ctx.stroke();
      ctx.save();ctx.translate(r.ax,r.ay-66+sag);ctx.rotate(Math.sin(L.t*9)*r.sw*.4);ctx.beginPath();ctx.moveTo(-6,0);ctx.quadraticCurveTo(-18,8,-19,34);ctx.lineTo(-27,48);ctx.lineTo(27,48);ctx.lineTo(19,34);ctx.quadraticCurveTo(18,8,6,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,52,6,0,TAU);ctx.fill();ctx.restore();
    }else{
    // the branch it hangs from
    ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(r.ax-160,r.ay-40);ctx.quadraticCurveTo(r.ax-40,r.ay-2,r.ax+120,r.ay-26);ctx.stroke();
    ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(r.ax+60,r.ay-18);ctx.quadraticCurveTo(r.ax+120,r.ay-50,r.ax+180,r.ay-46);ctx.stroke();}
    ctx.lineWidth=r.fray?3.2*(1-.55*clamp(r.wear/r.fray,0,1)):3.2;ctx.beginPath();ctx.moveTo(r.pts[0].x,r.pts[0].y);
    for(let i=1;i<r.pts.length;i++){const a=r.pts[i-1],b=r.pts[i];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}
    const e=r.pts[r.n];ctx.lineTo(e.x,e.y);ctx.stroke();
    ctx.beginPath();ctx.ellipse(e.x,e.y+3,3.5,5,0,0,TAU);ctx.fill();
  },
  emit(r,L){
    if(r.bell!=null){drawChGlyph(L,r.bell,r.ax,r.ay-96,5);
      if(r.sig>0){ctx.strokeStyle='rgba(255,200,130,.85)';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(r.ax,r.ay-96,13,-PI/2,-PI/2+TAU*r.sig/r.hold);ctx.stroke();}}
    if(r.fray&&!r.cut){const w=r.wear/r.fray;ctx.fillStyle=`rgba(255,${190-120*w|0},${130-90*w|0},${.35+.5*w})`;for(let i=0;i<4;i++)ctx.fillRect(r.ax+Math.sin(i*2.1)*4-1,r.ay+10+i*7,1.5,5+3*w);}
    // a cue at the top of the forward swing: the moment to let go
    if(P.rope!==r||P.dead||state!=='play')return;
    const n=r.pts[P.ri],off=n.x-r.ax;if(!(off>85&&P.vx>10))return;
    const x=P.x+P.w/2,p=.6+.4*Math.sin(L.t*16);
    ctx.strokeStyle=`rgba(255,214,150,${.7*p})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,P.y+16,24+4*p,0,TAU);ctx.stroke();
    ctx.font='italic 16px Georgia,serif';ctx.textAlign='center';ctx.fillStyle=`rgba(255,226,180,${.95*p})`;ctx.fillText('jump!',x,P.y-22);
  }
});

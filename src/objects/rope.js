/* ---------- objects/rope.js : verlet rope you can catch mid-air ----------
   b.rope(anchorX, anchorY, length, segments=14)
   Jump into it to grab · ◀ ▶ to pump the swing · jump to let go (keeps your momentum) · ✋ to drop. */
function ropeStraight(r){r.pts=[];for(let i=0;i<=r.n;i++)r.pts.push({x:r.ax,y:r.ay+i*r.seg,px:r.ax,py:r.ay+i*r.seg});}
defineObject('rope',{
  make:(x,y,len,n=14)=>({ax:x,ay:y,len,n,seg:len/n,pts:[],cr:0}),
  init(r){ropeStraight(r);},
  reset(r){if(P.rope!==r)ropeStraight(r);},
  update(r,dt,L){
    const pts=r.pts,att=P.rope===r?P.ri:-1;
    for(let i=1;i<=r.n;i++){const p=pts[i],vx=(p.x-p.px)*.998,vy=(p.y-p.py)*.998;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+G*dt*dt*(i===att?1:.8);}
    if(att<0)pts[r.n].x+=Math.sin(L.t*.8+r.ax)*30*dt*dt;
    for(let k=0;k<16;k++){
      pts[0].x=r.ax;pts[0].y=r.ay;
      for(let i=1;i<=r.n;i++){
        const a=pts[i-1],b=pts[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,df=(d-r.seg)/d;
        const wa=i-1===0?0:(i-1===att?.12:1),wb=i===att?.12:1,ws=wa+wb;
        a.x+=dx*df*wa/ws;a.y+=dy*df*wa/ws;b.x-=dx*df*wb/ws;b.y-=dy*df*wb/ws;
      }
    }
    pts[0].x=r.ax;pts[0].y=r.ay;
    if(att>=0){r.cr-=dt;const v=Math.abs(pts[att].x-pts[att].px)/dt;if(r.cr<=0&&v<40){r.cr=.6;sfx('rope',r.ax,.5);}}
  },
  draw(r,L,cx,cy){
    ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';
    // the branch it hangs from
    ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(r.ax-160,r.ay-40);ctx.quadraticCurveTo(r.ax-40,r.ay-2,r.ax+120,r.ay-26);ctx.stroke();
    ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(r.ax+60,r.ay-18);ctx.quadraticCurveTo(r.ax+120,r.ay-50,r.ax+180,r.ay-46);ctx.stroke();
    ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(r.pts[0].x,r.pts[0].y);
    for(let i=1;i<r.pts.length;i++){const a=r.pts[i-1],b=r.pts[i];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}
    const e=r.pts[r.n];ctx.lineTo(e.x,e.y);ctx.stroke();
    ctx.beginPath();ctx.ellipse(e.x,e.y+3,3.5,5,0,0,TAU);ctx.fill();
  },
  emit(r,L){ // a cue at the top of the forward swing: the moment to let go
    if(P.rope!==r||P.dead||state!=='play')return;
    const n=r.pts[P.ri],off=n.x-r.ax;if(!(off>85&&P.vx>10))return;
    const x=P.x+P.w/2,p=.6+.4*Math.sin(L.t*16);
    ctx.strokeStyle=`rgba(255,214,150,${.7*p})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,P.y+16,24+4*p,0,TAU);ctx.stroke();
    ctx.font='italic 16px Georgia,serif';ctx.textAlign='center';ctx.fillStyle=`rgba(255,226,180,${.95*p})`;ctx.fillText('jump!',x,P.y-22);
  }
});

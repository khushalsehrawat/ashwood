/* ---------- objects/bat.js : b.bat(x, y) — it hangs still until you pass, squeaks, then swoops through where you stood ----------
   A burning flare drives it off for a while.                                                      */
defineObject('bat',{
  make:(x,y)=>({hx:x,hy:y,x,y,st:0,t:0,cd:0,sx:0,sy:0,tx:0,ty:0,f:0}),
  reset(b){b.x=b.hx;b.y=b.hy;b.st=0;b.t=0;b.cd=0;},
  update(b,dt,L){
    b.f+=dt*(b.st?22:3);b.cd-=dt;
    if(b.st!==3&&flareNear(b.x,b.y,LIGHT.flare*.8)){b.st=3;b.t=0;b.sx=b.x;b.sy=b.y;sfx('shriek',b.x,.6);Save.stat('repel');}
    const px=P.x+P.w/2,py=P.y+P.h/2;
    if(b.st===0){ // hanging
      b.y=b.hy+Math.sin(L.t*2+b.hx)*4;
      if(state==='play'&&!P.dead&&b.cd<=0&&Math.abs(px-b.x)<310&&py>b.y-20&&py<b.y+430){b.st=1;b.t=0;sfx('bat',b.x);}
    }else if(b.st===1){ // eyes open: about to dive
      b.t+=dt*DIFF.foe;b.x+=Math.sin(b.t*70)*.5;
      if(b.t>.55){b.st=2;b.t=0;b.sx=b.x;b.sy=b.y;b.ty=Math.min(py,b.y+420);b.tx=px+clamp(P.vx*.35,-70,70);sfx('whoosh',b.x);}
    }else if(b.st===2){ // a clean U through the target and up the other side
      b.t+=dt*.85*Math.sqrt(DIFF.foe);const u=Math.min(1,b.t),ex=b.tx+(b.tx-b.sx);
      b.x=lerp(b.sx,ex,u);b.y=b.sy+(b.ty-b.sy)*Math.sin(u*PI);
      if(u>=1){b.st=4;b.t=0;b.sx=b.x;b.sy=b.y;}
    }else if(b.st===4){b.t+=dt*.8;const u=ease(Math.min(1,b.t));b.x=lerp(b.sx,b.hx,u);b.y=lerp(b.sy,b.hy,u)-Math.sin(u*PI)*40;if(u>=1){b.st=0;b.cd=.8/DIFF.foe;}}
    else{b.t+=dt;b.y=b.sy-b.t*240;if(b.t>5){b.st=0;b.x=b.hx;b.y=b.hy;b.cd=1;}}
  },
  hazard:b=>b.st===2&&circRect(b.x,b.y,13,P),
  draw(b){
    const x=b.x,y=b.y;ctx.fillStyle='#050506';
    if(b.st<2){ctx.beginPath();ctx.moveTo(x-9,y-14);ctx.quadraticCurveTo(x-13,y+6,x,y+18);ctx.quadraticCurveTo(x+13,y+6,x+9,y-14);ctx.closePath();ctx.fill();ctx.fillRect(x-16,y-18,32,4);return;}
    const w=Math.sin(b.f)*16;ctx.beginPath();ctx.ellipse(x,y,7,9,0,0,TAU);ctx.fill();
    ctx.beginPath();for(const s of[-1,1]){ctx.moveTo(x,y-5);ctx.quadraticCurveTo(x+s*18,y-16-w,x+s*38,y-w);ctx.quadraticCurveTo(x+s*29,y+2-w*.4,x+s*25,y+7-w*.4);ctx.quadraticCurveTo(x+s*17,y+2,x+s*13,y+8);ctx.lineTo(x,y+6);ctx.moveTo(x+s*2,y-7);ctx.lineTo(x+s*6,y-16);ctx.lineTo(x+s*7,y-5);}ctx.fill();
  },
  emit(b){
    if(b.st===3&&b.t>.4)return;const a=b.st===0?.25:1,y=b.st<2?b.y+9:b.y-3;
    if(b.st===1||b.st===2){ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,b.x,y,22,.6);ctx.globalCompositeOperation='source-over';}
    ctx.fillStyle=b.st===0?`rgba(236,230,214,${a})`:'rgba(255,96,70,1)';for(const s of[-3,3]){ctx.beginPath();ctx.ellipse(b.x+s,y,1.6,b.st===0?.6:1.7,0,0,TAU);ctx.fill();}
  }
});
/* b.spider(x, yTop, yBottom, period, phase) — goes up and down its thread, day and night. */
const spiderY=s=>lerp(s.y0,s.y1,.5-.5*Math.cos((L.ht/s.per+s.ph)*TAU));
defineObject('spider',{
  make:(x,y0,y1,per=2.6,ph=0)=>({x,y0,y1,per,ph}),
  hazard:s=>circRect(s.x,spiderY(s),14,P),
  draw(s,L,cx,cy){drawSpider(s.x,spiderY(s),1,L.t*6+s.ph,cy-40);},
  emit(s){const y=spiderY(s);ctx.fillStyle='rgba(255,110,80,.95)';for(const[a,b]of[[-4,7],[4,7],[-1.6,10],[1.6,10]]){ctx.beginPath();ctx.arc(s.x+a,y+b,1.3,0,TAU);ctx.fill();}}
});
function drawSpider(x,y,k,t,top){
  ctx.strokeStyle=ctx.fillStyle='#050506';ctx.lineCap='round';
  if(top!=null){ctx.lineWidth=1.1*Math.sqrt(k);ctx.strokeStyle='rgba(190,195,200,.35)';ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,y-10*k);ctx.stroke();ctx.strokeStyle='#050506';}
  ctx.lineWidth=2*k;ctx.beginPath();for(const s of[-1,1])for(let i=0;i<4;i++){const w=Math.sin(t+i*1.4)*3*k,a=-.9+i*.55;ctx.moveTo(x,y);const kx=x+s*Math.cos(a)*19*k,ky=y+Math.sin(a)*15*k-9*k+w;ctx.lineTo(kx,ky);ctx.lineTo(kx+s*8*k,ky+17*k);}ctx.stroke();
  ctx.beginPath();ctx.ellipse(x,y-4*k,11*k,13*k,0,0,TAU);ctx.ellipse(x,y+9*k,7*k,6*k,0,0,TAU);ctx.fill();
}

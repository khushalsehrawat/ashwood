/* ---------- objects/roller.js : b.roller(triggerX, stopX, {spd, r}) — the hill comes after you ----------
   Pass triggerX and a boulder the size of a house drops behind you and rolls east, grinding
   sparks out of the road. It breaks apart at stopX. Keep running.                             */
defineObject('roller',{
  make:(trig,stop,o={})=>({trig,stop,arm:trig,x:-9999,y:0,r:o.r||70,spd:o.spd||208,st:0,rot:0,vy:0,snd:0}),
  init(r,L,k){r.shape=poly(710+k+L.i,17,r.r);},
  reset(r,L,cx){r.st=0;r.x=-9999;r.arm=Math.max(r.trig,cx+120);},
  update(r,dt,L){
    if(r.st===0){if(state==='play'&&!P.dead&&P.x>r.arm&&P.x<r.stop-300){r.st=1;r.x=P.x-620;r.y=P.y-620;r.vy=0;r.air=true;sfx('rumble',r.x);sfx('warn',P.x);P.fear=1;addShake(5);}return;}
    if(r.st!==1)return;
    const gap=P.x-r.x;let v=(gap>640?330:gap>420?242:r.spd)*DIFF.warden;if(P.dead)v=120;
    r.x+=v*dt;r.rot+=v*dt/r.r;
    const s=Math.min(L.surf(r.x),L.surf(r.x+r.r*.5)),fl=(s>720?Math.min(L.surf(r.x-90),L.surf(r.x+130)):s)-r.r;
    r.vy+=G*dt;r.y+=r.vy*dt;
    if(r.y>fl&&fl<2000){if(r.vy>260){strike(r.x,fl+r.r,1.4);dust(r.x,fl+r.r,10);}r.y=fl;r.vy=r.vy>400?-r.vy*.22:0;}
    r.snd-=dt;if(r.snd<=0){r.snd=.11;const k=clamp(1-Math.abs(gap)/900,0,1);if(k>0){sfx('thump',r.x,.3+.4*k);addShake(3.5*k);}}
    if(Math.random()<dt*60)addPart({x:r.x+rand(-10,16),y:r.y+r.r-2,vx:rand(-260,-40),vy:rand(-190,-10),s:rand(1.4,2.8),r:0,vr:0,life:rand(.2,.6),max:.6,g:.5,k:'spark'});
    if(Math.random()<dt*24)dust(r.x-20,r.y+r.r,1);
    if(r.x>=r.stop){r.st=2;strike(r.x,r.y+20,3);sfx('bossDie',r.x,.5);addShake(14);debris({x:r.x-60,y:r.y-60,w:120,h:110},46);dust(r.x,r.y+r.r,20);}
  },
  hazard:r=>r.st===1&&circRect(r.x,r.y,r.r*.9,P),
  draw(r){if(r.st!==1)return;drawStone(r.shape,r.x,r.y,r.rot);
    ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.rot);ctx.strokeStyle='rgba(200,205,210,.10)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r.r*.62,.3,2.2);ctx.moveTo(r.r*.3,-r.r*.6);ctx.lineTo(r.r*.1,-r.r*.1);ctx.lineTo(r.r*.5,r.r*.2);ctx.stroke();ctx.restore();},
  light:r=>r.st===1?{x:r.x,y:r.y+r.r,r:110,col:'flare',a:.5+.2*Math.random(),mech:false}:null
});

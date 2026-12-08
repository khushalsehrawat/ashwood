/* ---------- objects/rock.js : b.rock(x, triggerX) — a boulder drops when you pass triggerX ---------- */
defineObject('rock',{
  make:(x,trig)=>({hx:x,trig,w:44,h:44,st:0,vy:0}),
  init(r,L,k){r.hy=L.surf(r.hx)-572;r.x=r.hx;r.y=r.hy;r.shape=poly(40+k+L.i*9,9,24);},
  reset(r,L,cx){if(r.hx>=cx){r.x=r.hx;r.y=r.hy;r.vy=0;r.st=0;}},
  update(r,dt,L){
    if(r.st===0&&!P.dead&&state==='play'){
      if(P.x>r.trig){r.st=1;r.vy=0;sfx('rumble',r.x);}
      else if(P.x>r.trig-180&&Math.random()<dt*14)addPart({x:r.x+Math.random()*r.w,y:cam.y-10,vx:rand(-10,10),vy:40,s:1.6,r:0,vr:0,life:2.5,max:2.5,c:'rgba(25,25,23,.8)',g:.06,k:'bit'});
    }
    if(r.st===1){r.vy+=G*dt;r.y+=r.vy*dt;
      for(const s of L.sol)if(ov(r,s)){r.st=2;r.y=s.y-r.h;debris(r,18);if(near(r.x,600))addShake(8);sfx('thump',r.x);dust(r.x+22,r.y+44,8);break;}}
  },
  hazard:r=>r.st===1&&ov(P,r),
  draw(r){if(r.st!==1)return;ctx.fillStyle='#080808';ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.rotate(r.y*.01);ctx.beginPath();r.shape.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();ctx.restore();}
});

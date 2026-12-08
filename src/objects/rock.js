/* ---------- objects/rock.js : b.rock(x, triggerX) — a boulder drops when you pass triggerX ----------
   Gravel trickles down first as a warning. When it hits stone (or a boat) it bursts in a shower
   of sparks with a low, heavy crack; over water it drops with a splash.                          */
defineObject('rock',{
  make:(x,trig)=>({hx:x,trig,w:44,h:44,st:0,vy:0}),
  init(r,L,k){let s=L.surf(r.hx+22);if(s>9000){const w=waterAt(L,r.hx+22);s=w?w.y-15:560;}
    r.hy=s-572;r.x=r.hx;r.y=r.hy;r.shape=poly(40+k+L.i*9,9,24);},
  reset(r,L,cx){if(r.hx>=cx){r.x=r.hx;r.y=r.hy;r.vy=0;r.st=0;}},
  update(r,dt,L){
    if(r.st===0&&!P.dead&&state==='play'){
      if(P.x>r.trig){r.st=1;r.vy=0;sfx('rumble',r.x);}
      else if(P.x>r.trig-180&&Math.random()<dt*14)addPart({x:r.x+Math.random()*r.w,y:cam.y-10,vx:rand(-10,10),vy:40,s:1.6,r:0,vr:0,life:2.5,max:2.5,c:'rgba(25,25,23,.8)',g:.06,k:'bit'});
    }
    if(r.st===1){r.vy+=G*dt;r.y+=r.vy*dt;
      const w=waterAt(L,r.x+r.w/2);
      if(w&&r.y+r.h>w.y+6&&!L.sol.some(s=>ov(r,s))){r.st=2;splash(r.x+r.w/2,w.y,1.3);if(near(r.x,600))addShake(4);if(!P.dead)Save.stat('rocks');return;}
      for(const s of L.sol)if(ov(r,s)){
        r.st=2;r.y=s.y-r.h;debris(r,18);dust(r.x+22,r.y+44,8);
        sparks(r.x+r.w/2,r.y+r.h,22,260);sparks(r.x+r.w*.2,r.y+r.h-4,6,140);sparks(r.x+r.w*.8,r.y+r.h-4,6,140);
        if(near(r.x,600))addShake(8);sfx('thump',r.x);sfx('stoneHit',r.x);if(!P.dead)Save.stat('rocks');break;}
      if(r.y>1300)r.st=2;
    }
  },
  hazard:r=>r.st===1&&ov(P,{x:r.x+3,y:r.y+3,w:r.w-6,h:r.h-4}),
  draw(r){if(r.st!==1)return;ctx.fillStyle='#080808';ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.rotate(r.y*.01);ctx.beginPath();r.shape.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();ctx.restore();}
});

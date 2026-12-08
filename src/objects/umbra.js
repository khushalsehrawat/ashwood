/* ---------- objects/umbra.js : shadow plank — solid only in darkness, it melts in any light ----------
   b.umbra(x, y, w) — you must leave the lantern behind to walk on it. */
defineObject('umbra',{
  make:(x,y,w)=>({x,y,w,h:16,on:true,k:1,gh:true}),
  reset(u){u.on=true;u.k=1;},
  update(u,dt,L){
    const lit=rectLit(u);
    if(lit&&u.on){u.on=false;if(near(u.x,650))sfx('umbraOff',u.x);
      for(let i=0;i<6;i++)addPart({x:u.x+Math.random()*u.w,y:u.y+8,vx:rand(-20,20),vy:rand(-50,-15),s:rand(5,10),r:0,vr:0,life:rand(.5,.9),max:.9,g:-.01,k:'puff'});}
    else if(!lit&&!u.on&&!ov(P,u)&&!L.objs.crate.some(c=>ov(c,u))){u.on=true;if(near(u.x,650))sfx('umbraOn',u.x);}
    u.k=lerp(u.k,u.on?1:0,Math.min(1,dt*(u.on?7:14)));
  },
  solid:u=>u.on?u:null,
  draw(u,L){
    const k=u.k;if(k<.02)return;
    ctx.fillStyle=`rgba(1,1,3,${k})`;ctx.fillRect(u.x,u.y+(1-k)*6,u.w,u.h*k);
    ctx.strokeStyle=`rgba(1,1,3,${.85*k})`;ctx.lineWidth=1.6;ctx.beginPath();
    for(let x=u.x+5;x<u.x+u.w-3;x+=9){const len=(8+((x*13)%17))*k,sw=Math.sin(L.t*2.2+x*.07)*4;ctx.moveTo(x,u.y+u.h-1);ctx.quadraticCurveTo(x+sw,u.y+u.h+len*.5,x+sw*.6,u.y+u.h+len);}
    ctx.stroke();
  },
  emit(u,L){ // a faint violet rim so the shadow path can be read in the dark
    const a=.55*u.k+.12;ctx.strokeStyle=`rgba(150,140,200,${a*.55})`;ctx.lineWidth=1;
    if(u.k<.5){ctx.setLineDash([3,7]);ctx.lineDashOffset=L.t*8;}
    ctx.beginPath();ctx.moveTo(u.x,u.y+.5);ctx.lineTo(u.x+u.w,u.y+.5);ctx.stroke();ctx.setLineDash([]);
  }
});

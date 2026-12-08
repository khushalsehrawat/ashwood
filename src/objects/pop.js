/* ---------- objects/pop.js : b.pop(x0, x1, y, period, phase, upFraction) — thorns that burst from the ground ---------- */
defineObject('pop',{
  make:(x0,x1,y,per,ph,up)=>({x0,x1,y,per,ph,up,h:0}),
  update(p,dt,L){
    const u=((L.ht/p.per+p.ph)%1+1)%1,tg=u<p.up?16:u>.88?4:0,h0=p.h;
    p.h=lerp(p.h,tg,Math.min(1,dt*(tg>p.h?30:10)));
    if(h0<8&&p.h>=8&&near(p.x0,700))sfx('thorn',p.x0);
  },
  hazard:p=>p.h>8&&ov(P,{x:p.x0+3,y:p.y-p.h+3,w:p.x1-p.x0-6,h:p.h}),
  draw(p){
    ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(p.x0,p.y,p.x1-p.x0,2);
    if(p.h<.5)return;ctx.fillStyle=INK;
    ctx.beginPath();for(let x=p.x0;x<p.x1;x+=10){ctx.moveTo(x,p.y+1);ctx.lineTo(x+5,p.y-p.h-(x*7%5));ctx.lineTo(x+10,p.y+1);}ctx.fill();
  }
});

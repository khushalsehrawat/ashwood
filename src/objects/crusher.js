/* ---------- objects/crusher.js : b.crush(x, w, floorY, period, phase) — a stone ram that slams down ---------- */
const crushRect=c=>({x:c.x,y:c.b-900,w:c.w,h:900});
defineObject('crush',{
  make:(x,w,y,per,ph)=>({x,w,y,per,ph,b:y-260,pu:0,tr:false}),
  update(c,dt,L){
    const u=((L.ht/c.per+c.ph)%1+1)%1;let k;
    if(u<.45)k=0;else if(u<.53)k=((u-.45)/.08)**2;else if(u<.7)k=1;else k=1-(u-.7)/.3;
    c.b=lerp(c.y-260,c.y,k);c.tr=u>.34&&u<.45;
    if(c.pu<.53&&u>=.53&&near(c.x)){sfx('thump',c.x);if(Math.abs(c.x-P.x)<300){addShake(4);sfx('stoneHit',c.x,.45);}dust(c.x+c.w/2,c.y,3);if(near(c.x,520)){flash(c.x+c.w/2,c.y-6,120,.7,.2);sparks(c.x+3,c.y-3,8,240);sparks(c.x+c.w-3,c.y-3,8,240);}}
    c.pu=u;
  },
  hazard:c=>{const r=crushRect(c);return ov(P,{x:r.x+3,y:r.y,w:r.w-6,h:r.h-2});},
  draw(c){
    const j=c.tr?(Math.random()-.5)*3:0,r=crushRect(c);ctx.fillStyle=INK;
    ctx.fillRect(r.x+j,r.y,r.w,r.h);ctx.beginPath();for(let x=r.x;x<r.x+r.w;x+=10){ctx.moveTo(x+j,c.b);ctx.lineTo(x+5+j,c.b+9);ctx.lineTo(x+10+j,c.b);}ctx.fill();
    ctx.fillStyle='#1a1a18';ctx.fillRect(r.x+6+j,c.b-60,r.w-12,3);ctx.fillRect(r.x+6+j,c.b-130,r.w-12,3);
  }
});

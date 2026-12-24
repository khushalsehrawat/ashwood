/* ---------- objects/crate.js : b.crate(x) — push it by walking, hold ✋ / E to drag it back ---------- */
defineObject('crate',{
  make:(x,y=null)=>({hx:x,hy:y,w:56,h:56,vy:0,crate:true,gnd:null}),
  init(c,L){if(c.hy==null)c.hy=L.surf(c.hx+28)-56;c.x=c.hx;c.y=c.hy;},
  reset(c,L,cx){if(c.hx>=cx||c.y>1100){c.x=c.hx;c.y=c.hy;c.vy=0;c.gnd=null;}},
  update(c,dt,L){
    if(c.y>1400)return;
    if(c.gnd&&c.gnd.mv){c.x+=c.gnd.vx;c.y+=c.gnd.vy;}
    c.vy=Math.min(1400,c.vy+G*dt);c.y+=c.vy*dt;const v0=c.vy;c.gnd=null;
    for(const s of L.sol){if(s===c||!ov(c,s))continue;if(c.vy>=0){c.y=s.y-c.h;c.vy=0;c.gnd=s;}else{c.y=s.y+s.h;c.vy=0;}}
    if(c.gnd&&v0>520){sparks(c.x+c.w/2,c.y+c.h,8,170);sfx('thump',c.x);dust(c.x+28,c.y+56,6);if(near(c.x,400))addShake(3);}
  },
  solid:c=>c,
  draw(c){
    ctx.fillStyle='#070707';ctx.fillRect(c.x,c.y,c.w,c.h);ctx.strokeStyle='#1c1c1a';ctx.lineWidth=2;
    ctx.strokeRect(c.x+4,c.y+4,c.w-8,c.h-8);ctx.beginPath();ctx.moveTo(c.x+5,c.y+c.h-5);ctx.lineTo(c.x+c.w-5,c.y+5);ctx.moveTo(c.x+4,c.y+c.h/2);ctx.lineTo(c.x+c.w-4,c.y+c.h/2);ctx.stroke();
  }
});

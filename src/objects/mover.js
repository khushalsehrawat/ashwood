/* ---------- objects/mover.js : hanging platform that glides back and forth ----------
   b.mover(x, y, width, dx, dy, period, phase=0, channel=null) — with a channel it only moves while powered. */
defineObject('mover',{
  make:(x,y,w,dx,dy,per,ph=0,ch=null)=>({bx:x,by:y,x,y,w,h:18,dx,dy,per,ph,ch,t:0,vx:0,vy:0,mv:true}),
  update(m,dt,L){
    if(powered(L,m.ch))m.t+=dt;
    const k=.5-.5*Math.cos(m.t*TAU/m.per+m.ph*TAU),nx=m.bx+m.dx*k,ny=m.by+m.dy*k;
    m.vx=nx-m.x;m.vy=ny-m.y;m.x=nx;m.y=ny;
  },
  solid:m=>m,
  draw(m,L,cx,cy){
    ctx.fillStyle=ctx.strokeStyle=INK;ctx.fillRect(m.x,m.y,m.w,m.h);ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(m.x+8,m.y);ctx.lineTo(m.x+8,cy-20);ctx.moveTo(m.x+m.w-8,m.y);ctx.lineTo(m.x+m.w-8,cy-20);ctx.stroke();
    ctx.fillStyle='#1a1a18';for(let x=m.x+6;x<m.x+m.w-4;x+=14)ctx.fillRect(x,m.y+3,2,m.h-6);
  },
  emit(m,L){drawChGlyph(L,m.ch,m.x+m.w/2,m.y+30,4);}
});

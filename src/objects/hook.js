/* ---------- objects/hook.js : a trolley on a rail that can carry the lantern, never you ----------
   b.hook(x, y, dx, dy, period, phase=0, channel=null) — (x,y) is where the hung lantern sits.
   Press F / ◉ near the hook while carrying the lantern to hang it there.                        */
defineObject('hook',{
  make:(x,y,dx,dy,per,ph=0,ch=null)=>({bx:x,by:y,x,y,dx,dy,per,ph,ch,t:0}),
  update(h,dt,L){
    if(powered(L,h.ch))h.t+=dt;
    const k=.5-.5*Math.cos(h.t*TAU/h.per+h.ph*TAU);h.x=h.bx+h.dx*k;h.y=h.by+h.dy*k;
  },
  draw(h,L,cx,cy){
    const x0=h.bx-40,y0=h.by-48,x1=h.bx+h.dx+40,y1=h.by+h.dy-48;
    ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0+6,y0);ctx.lineTo(x0+6,cy-40);ctx.moveTo(x1-6,y1);ctx.lineTo(x1-6,cy-40);ctx.stroke();
    ctx.fillRect(h.x-12,h.y-56,24,9);
    ctx.beginPath();ctx.arc(h.x-7,h.y-48,4,0,TAU);ctx.arc(h.x+7,h.y-48,4,0,TAU);ctx.fill();
    ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(h.x,h.y-47);ctx.lineTo(h.x,h.y-15);ctx.arc(h.x-4,h.y-15,4,0,PI);ctx.stroke();
  }
});

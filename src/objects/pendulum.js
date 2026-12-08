/* ---------- objects/pendulum.js : b.pend(pivotX, pivotY, length, amplitude, speed, phase) — swinging boulder ---------- */
const bob=p=>{const a=p.A*Math.sin(L.ht*p.w+p.ph);return{x:p.px+Math.sin(a)*p.L,y:p.py+Math.cos(a)*p.L,a};};
defineObject('pend',{
  make:(px,py,len,A,w,ph)=>({px,py,L:len,A,w,ph,r:34,s0:0}),
  init(p,L,k){p.shape=poly(60+k+L.i*7,10,36);},
  update(p,dt,L){const s=Math.sin(L.ht*p.w+p.ph);if(p.s0>0!==s>0&&near(p.px,700))sfx('whoosh',p.px);p.s0=s;},
  hazard:p=>{const b=bob(p),qx=clamp(b.x,P.x,P.x+P.w),qy=clamp(b.y,P.y,P.y+P.h);return(qx-b.x)**2+(qy-b.y)**2<(p.r*.9)**2;},
  draw(p){
    ctx.fillStyle=ctx.strokeStyle='#080808';
    ctx.fillRect(p.px-150,p.py-14,300,22);ctx.beginPath();ctx.ellipse(p.px-150,p.py-3,9,12,0,0,TAU);ctx.ellipse(p.px+150,p.py-3,9,12,0,0,TAU);ctx.fill();
    const b=bob(p);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(b.x,b.y);ctx.stroke();
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a*1.4);ctx.beginPath();p.shape.forEach(([a,c],i)=>i?ctx.lineTo(a,c):ctx.moveTo(a,c));ctx.closePath();ctx.fill();ctx.restore();
  }
});

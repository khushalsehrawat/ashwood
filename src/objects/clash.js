/* ---------- objects/clash.js : b.clash(x, pivotY, length, amplitude, speed, phase) — two stones that swing together ----------
   They meet in the middle with a crack and a shower of sparks, bounce apart, and meet again.
   Slip under while they are flung wide.                                                          */
const clashBobs=c=>{const a=c.A*Math.abs(Math.sin(L.ht*c.w+c.ph));return[-1,1].map(s=>({x:c.x+s*(c.r+Math.sin(a)*c.L),y:c.y+Math.cos(a)*c.L,s}));};
defineObject('clash',{
  make:(x,y,len=300,A=1,w=1.05,ph=0)=>({x,y,L:len,A,w,ph,r:34,k:null}),
  init(c,L,i){c.sh=[poly(610+i*2+L.i*7,11,36),poly(611+i*2+L.i*7,11,36)];},
  update(c,dt,L){const k=Math.floor((L.ht*c.w+c.ph)/PI);if(c.k!==null&&k!==c.k&&near(c.x,1000)){strike(c.x,c.y+c.L,1.3);haptic(near(c.x,350)?14:0);}c.k=k;},
  hazard:c=>clashBobs(c).some(b=>circRect(b.x,b.y,c.r*.9,P)),
  draw(c,L,cx,cy){
    ctx.fillStyle=ctx.strokeStyle='#080808';ctx.fillRect(c.x-90,c.y-12,180,16);
    ctx.lineWidth=4;ctx.beginPath();for(const s of[-80,80]){ctx.moveTo(c.x+s,c.y-8);ctx.lineTo(c.x+s,cy-40);}ctx.stroke();
    clashBobs(c).forEach((b,i)=>{ctx.lineWidth=3;ctx.setLineDash([7,4]);ctx.beginPath();ctx.moveTo(c.x+b.s*c.r,c.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);
      drawStone(c.sh[i],b.x,b.y,b.s*c.A*Math.abs(Math.sin(L.ht*c.w+c.ph))*1.3);});
  }
});
// a hewn boulder with a few pale scratches, shared by everything that swings, rolls or falls
function drawStone(shape,x,y,rot,k=1){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);ctx.fillStyle='#090909';ctx.beginPath();shape.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(200,205,210,.13)';ctx.lineWidth=1.2/k;ctx.stroke();ctx.beginPath();const q=shape[0][0];ctx.moveTo(-q*.5,-q*.2);ctx.lineTo(-q*.1,q*.1);ctx.lineTo(q*.05,q*.45);ctx.moveTo(q*.2,-q*.5);ctx.lineTo(q*.45,-q*.1);ctx.stroke();ctx.restore();
}

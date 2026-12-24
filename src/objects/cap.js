/* ---------- objects/cap.js : b.cap(x, topY, power=1) — a lantern-cap mushroom; it throws you ~230 px into the air ---------- */
defineObject('cap',{
  make:(x,y,pow=1)=>({x,y,pow,w:78,sq:0,sv:0,lit:0,py:0}),
  init(c,L){const s=L.surf(c.x);c.base=s<9000?Math.max(s,c.y+20):c.y+260;},
  update(c,dt){
    c.sv+=(-c.sq*260-c.sv*9)*dt;c.sq+=c.sv*dt;c.lit=Math.max(0,c.lit-dt*1.4);
    const f=P.y+P.h,cx=P.x+P.w/2;
    if(!P.dead&&!P.rope&&!P.zip&&P.vy>=0&&Math.abs(cx-c.x)<c.w/2+6&&f>=c.y-3&&f<=c.y+Math.max(16,P.vy*dt*2+6)){
      P.vy=-1010*c.pow;P.y=c.y-P.h-2;P.on=false;P.coy=0;P.launch=true;P.sq=-.3;c.sv=7;c.lit=1;P.joy=.8;sfx('bounce',c.x);sparks(c.x,c.y,10,190);flash(c.x,c.y-6,140,.7,.4,'cold');}
  },
  light:c=>({x:c.x,y:c.y-6,r:74+60*c.lit,col:'cold',a:.55+.45*c.lit,mech:false}),
  draw(c){
    const s=c.sq,y=c.y+s*16;ctx.fillStyle=INK;
    ctx.beginPath();ctx.moveTo(c.x-8,y+10);ctx.quadraticCurveTo(c.x-5,(y+c.base)/2,c.x-13,c.base+4);ctx.lineTo(c.x+13,c.base+4);ctx.quadraticCurveTo(c.x+5,(y+c.base)/2,c.x+8,y+10);ctx.fill();
    ctx.beginPath();ctx.ellipse(c.x,y+12,c.w/2*(1+s*.3),16*(1-s*.5),0,PI,0);ctx.quadraticCurveTo(c.x+c.w*.3,y+20,c.x,y+18);ctx.quadraticCurveTo(c.x-c.w*.3,y+20,c.x-c.w/2*(1+s*.3),y+12);ctx.fill();
  },
  emit(c,L){
    const k=.55+.2*Math.sin(L.t*2+c.x)+.4*c.lit,y=c.y+c.sq*16;
    ctx.strokeStyle=`rgba(150,225,235,${k})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(c.x,y+12,c.w/2*(1+c.sq*.3)-1,15*(1-c.sq*.5),0,PI*1.05,PI*1.95);ctx.stroke();
    ctx.fillStyle=`rgba(190,240,245,${k})`;for(const[dx,dy,r]of[[-20,6,2.6],[-6,1,3.4],[12,3,2.4],[24,8,1.8]]){ctx.beginPath();ctx.ellipse(c.x+dx,y+dy,r,r*.7,0,0,TAU);ctx.fill();}
  }
});

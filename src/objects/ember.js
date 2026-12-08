/* ---------- objects/ember.js : b.ember(x, y) — three lost embers hide in every level ---------- */
const emberY=e=>e.y+Math.sin(L.t*2+e.k)*4;
defineObject('ember',{
  make:(x,y)=>({x,y,k:0,got:false,taken:false}),
  init(e,L,k){e.k=k;e.got=L.i>=0&&Save.has(L.i,k);},
  update(e,dt,L){
    if(e.taken||state!=='play'||P.dead)return;
    if(circRect(e.x,emberY(e),16,P)){e.taken=true;L.got++;if(Save.take(L.i,e.k))L.fresh++;e.got=true;sfx('ember',e.x);sparks(e.x,emberY(e),26,220);}
  },
  light:e=>e.taken?null:{x:e.x,y:emberY(e),r:46,col:'warm',a:e.got?.4:.95,mech:false},
  emit(e,L){
    if(e.taken)return;const y=emberY(e),a=e.got?.4:1,s=4+Math.sin(L.t*5+e.k)*.6;
    ctx.save();ctx.translate(e.x,y);ctx.rotate(L.t*.9);
    ctx.fillStyle=`rgba(255,214,150,${a})`;ctx.beginPath();ctx.moveTo(0,-s*1.5);ctx.lineTo(s,0);ctx.lineTo(0,s*1.5);ctx.lineTo(-s,0);ctx.closePath();ctx.fill();
    ctx.restore();
    for(let i=0;i<3;i++){const an=L.t*2.4+i*TAU/3;ctx.fillStyle=`rgba(255,190,110,${a*.8})`;ctx.fillRect(e.x+Math.cos(an)*11-1,y+Math.sin(an)*6-1,2,2);}
  }
});

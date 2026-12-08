/* ---------- objects/lever.js : b.lever(x, groundY, channel) — press ✋ / E beside it to throw it ---------- */
defineObject('lever',{
  make:(x,y,ch)=>({x,y,ch,on:false,a:-.6}),
  reset(lv,L,cx){if(lv.x>=cx)lv.on=false;},
  update(lv,dt,L){
    lv.a=lerp(lv.a,lv.on?.6:-.6,Math.min(1,dt*8));
    if(state==='play'&&!P.dead&&P.act>0&&Math.abs(P.x+P.w/2-lv.x)<46&&Math.abs(P.y+P.h-lv.y)<6){lv.on=!lv.on;P.act=0;sfx('creak',lv.x);}
    if(lv.on)emitSig(L,lv.ch);
  },
  draw(lv){
    ctx.fillStyle=ctx.strokeStyle=INK;ctx.fillRect(lv.x-9,lv.y-12,18,12);ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(lv.x,lv.y-9);ctx.lineTo(lv.x+Math.sin(lv.a)*30,lv.y-9-Math.cos(lv.a)*30);ctx.stroke();
    ctx.beginPath();ctx.arc(lv.x+Math.sin(lv.a)*32,lv.y-9-Math.cos(lv.a)*32,4,0,TAU);ctx.fill();
  },
  emit(lv,L){drawChGlyph(L,lv.ch,lv.x,lv.y-60,5);}
});

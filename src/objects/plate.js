/* ---------- objects/plate.js : pressure plate, powered by weight ----------
   b.plate(x, y, w, channel) — a crate, a fallen stone or the wanderer pressing it powers the channel. */
function plateOn(pl,L){
  for(const c of L.objs.crate){const m=c.x+c.w/2;if(m>pl.x&&m<pl.x+pl.w&&Math.abs(c.y+c.h-pl.y)<3)return true;}
  return !P.dead&&P.x+P.w>pl.x+6&&P.x<pl.x+pl.w-6&&Math.abs(P.y+P.h-pl.y)<3;
}
defineObject('plate',{
  make:(x,y,w,ch)=>({x,y,w,ch,d:0,was:false}),
  update(p,dt,L){const on=plateOn(p,L);p.d=lerp(p.d,on?5:0,Math.min(1,dt*12));if(on&&!p.was)sfx('plate',p.x);p.was=on;if(on)emitSig(L,p.ch);},
  draw(p){ctx.fillStyle=INK;ctx.fillRect(p.x,p.y-8+p.d,p.w,8);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(p.x,p.y-8+p.d,p.w,1);},
  emit(p,L){drawChGlyph(L,p.ch,p.x+p.w/2,p.y-24,5);}
});

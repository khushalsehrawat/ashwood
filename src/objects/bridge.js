/* ---------- objects/bridge.js : drawbridge hinged at its far end ----------
   b.bridge(pivotX, y, length, channel) — spans pivotX-length … pivotX while powered. */
defineObject('bridge',{
  make:(px,y,len,ch)=>({px,y,len,ch,phi:PI/2,rect:{x:px-len,y,w:len,h:16}}),
  update(b,dt,L){
    const down=powered(L,b.ch),p0=b.phi;
    b.phi=down?Math.max(0,b.phi-dt*1.1):Math.min(PI/2,b.phi+dt*1.1);
    if(p0>0&&b.phi===0){sfx('thump',b.px);if(near(b.px,700))addShake(6);}
    if(p0===0&&b.phi>0)sfx('creak',b.px);
  },
  solid:b=>b.phi<=.03?b.rect:null,
  draw(b){
    ctx.fillStyle=ctx.strokeStyle=INK;
    ctx.fillRect(b.px+2,b.y-114,12,114);const tx=b.px-b.len*Math.cos(b.phi),ty=b.y-b.len*Math.sin(b.phi);
    ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.px+8,b.y-112);ctx.lineTo(tx,ty);ctx.stroke();
    ctx.save();ctx.translate(b.px,b.y);ctx.rotate(b.phi);ctx.fillRect(-b.len,0,b.len,16);ctx.fillStyle='#1a1a18';for(let x=-b.len+8;x<0;x+=26)ctx.fillRect(x,2,2,12);ctx.restore();
  },
  emit(b,L){drawChGlyph(L,b.ch,b.px+8,b.y-132,5);}
});

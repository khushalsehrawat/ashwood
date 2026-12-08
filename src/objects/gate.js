/* ---------- objects/gate.js : iron portcullis ----------
   b.gate(x, top, bottom, channel)  channel may be ['a','b'] — then BOTH must be powered. */
const gateRect=g=>({x:g.x,y:g.top+g.off,w:g.w,h:(g.bot-g.top)-g.off});
defineObject('gate',{
  make:(x,top,bot,ch)=>({x,top,bot,w:30,off:0,ch,mv:false}),
  init(g,L){L.statics.push(R(g.x-10,-1600,50,g.top+1600,false));},
  reset(g,L,cx){if(g.x>=cx)g.off=0;},
  update(g,dt,L){
    const h=g.bot-g.top,op=powered(L,g.ch),o0=g.off;
    g.off=op?Math.min(h,g.off+dt*220):Math.max(0,g.off-dt*700);
    const m=g.off!==o0;if(m&&!g.mv&&near(g.x,1000))sfx(op?'gate':'gateShut',g.x);g.mv=m;
  },
  solid:g=>{const r=gateRect(g);return r.h>0?r:null;},
  draw(g){
    const gr=gateRect(g);ctx.fillStyle=INK;
    ctx.fillRect(g.x-14,g.top-10,58,10);
    if(gr.h<=0)return;
    for(let i=0;i<4;i++){const bx=gr.x+1+i*8;ctx.fillRect(bx,gr.y,4,gr.h);ctx.beginPath();ctx.moveTo(bx-1,gr.y);ctx.lineTo(bx+2,gr.y-9);ctx.lineTo(bx+5,gr.y);ctx.fill();}
    for(let y=g.top+g.off+24;y<g.bot;y+=46)ctx.fillRect(gr.x,y,gr.w,4);
  },
  emit(g,L){drawChGlyph(L,g.ch,g.x+15,g.top-30,6);}
});

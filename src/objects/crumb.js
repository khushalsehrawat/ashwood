/* ---------- objects/crumb.js : b.crumb(x, y, w) — stone ledge that gives way a moment after you land ---------- */
defineObject('crumb',{
  make:(x,y,w)=>({x,y,w,h:22,st:0,t:0,fy:0,vy:0,cb:true}),
  reset(c){c.st=0;c.t=0;c.fy=0;c.vy=0;c.sp=0;},
  update(c,dt){
    if(c.st===1){c.t+=dt;if(c.t>.45*DIFF.crumb){c.st=2;c.t=0;c.vy=0;sfx('crumble',c.x);debris(c,7);sparks(c.x+c.w/2,c.y+c.h,4,90);}}
    else if(c.st===2){c.vy+=G*dt;c.fy+=c.vy*dt;c.t+=dt;
      const w=c.fy<900&&!c.sp&&waterAt(L,c.x+c.w/2);if(w&&c.y+c.fy>w.y){c.sp=1;splash(c.x+c.w/2,w.y,.8);}if(c.t>3&&!ov(P,c)){c.st=0;c.fy=0;c.sp=0;}}
  },
  solid:c=>c.st<2?c:null,
  draw(c){
    if(c.st===2&&c.fy>900)return;
    const j=c.st===1?(Math.random()-.5)*3:0,y=c.y+c.fy;
    ctx.save();ctx.translate(c.x+j,y);if(c.st===2)ctx.rotate(c.fy*.0015);ctx.fillStyle=INK;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(c.w,0);ctx.lineTo(c.w-4,c.h*.6);ctx.lineTo(c.w*.7,c.h);ctx.lineTo(c.w*.45,c.h*.7);ctx.lineTo(c.w*.25,c.h+4);ctx.lineTo(4,c.h*.5);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(c.w*.3,1);ctx.lineTo(c.w*.38,c.h*.6);ctx.moveTo(c.w*.66,1);ctx.lineTo(c.w*.6,c.h*.5);ctx.stroke();ctx.restore();
  }
});

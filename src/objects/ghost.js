/* ---------- objects/ghost.js : pale plank — only solid while light touches it ----------
   b.ghost(x, y, w) */
defineObject('ghost',{
  make:(x,y,w)=>({x,y,w,h:14,on:false,k:0,gh:true}),
  reset(g){g.on=false;g.k=0;},
  update(g,dt,L){
    const lit=rectLit(g);
    if(lit&&!g.on&&!ov(P,g)&&!L.objs.crate.some(c=>ov(c,g))){g.on=true;if(near(g.x,650))sfx('plankOn',g.x);}
    else if(!lit&&g.on){g.on=false;if(near(g.x,650))sfx('plankOff',g.x);}
    g.k=lerp(g.k,g.on?1:0,Math.min(1,dt*(g.on?16:9)));
  },
  solid:g=>g.on?g:null,
  emit(g,L){
    const k=g.k;
    if(k<.97){ // the shape it remembers
      ctx.strokeStyle=`rgba(225,225,215,${.3*(1-k)})`;ctx.lineWidth=1.2;ctx.setLineDash([5,6]);ctx.lineDashOffset=-L.t*12;
      ctx.strokeRect(g.x+.5,g.y+.5,g.w-1,g.h-1);ctx.setLineDash([]);
      for(let i=0;i<3;i++){const u=((L.t*.25+i/3+g.x*.001)%1);ctx.fillStyle=`rgba(230,230,220,${.35*(1-k)*Math.sin(u*PI)})`;ctx.fillRect(g.x+u*g.w,g.y-4-u*8,2,2);}
    }
    if(k>.02){
      ctx.fillStyle=`rgba(236,230,212,${.82*k})`;ctx.fillRect(g.x,g.y,g.w,g.h);
      ctx.fillStyle=`rgba(255,250,236,${.9*k})`;ctx.fillRect(g.x,g.y,g.w,2);
      ctx.fillStyle=`rgba(150,145,130,${.5*k})`;for(let x=g.x+10;x<g.x+g.w-4;x+=22)ctx.fillRect(x,g.y+3,1.5,g.h-6);
    }
  }
});

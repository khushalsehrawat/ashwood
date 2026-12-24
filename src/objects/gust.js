/* ---------- objects/gust.js : b.gust(x0, x1, y0, y1, {lift, per, on}) — wind rising out of the ground ----------
   Inside it you float upward (lift px/s). With per it breathes: on for that fraction of the cycle.   */
defineObject('gust',{
  make:(x0,x1,y0,y1,o={})=>({x0,x1,y0,y1,lift:o.lift||340,per:o.per||0,on:o.on||.65,ph:o.ph||0,k:1,was:true}),
  update(g,dt,L){
    let act=true;if(g.per){const u=((L.ht/g.per+g.ph)%1+1)%1;act=u<g.on;}
    if(act&&!g.was&&near(g.x0,900))sfx('gust',(g.x0+g.x1)/2);g.was=act;
    g.k=lerp(g.k,act?1:0,Math.min(1,dt*6));
    if(Math.random()<dt*(g.x1-g.x0)*.11*g.k&&near((g.x0+g.x1)/2,1100))addPart({x:rand(g.x0,g.x1),y:g.y1-rand(0,60),vx:rand(-14,14),vy:-rand(260,460),s:rand(1.4,3),r:Math.random()*6,vr:0,life:(g.y1-g.y0)/420,max:(g.y1-g.y0)/420,g:0,k:Math.random()<.3?'leaf':'mote',c:'#8f8a5e'});
    const cx=P.x+P.w/2;
    if(!P.dead&&!P.rope&&!P.zip&&cx>g.x0&&cx<g.x1&&P.y+P.h>g.y0&&P.y<g.y1&&g.k>.4){
      const near=clamp((P.y+P.h-g.y0)/70,0,1);P.vy=lerp(P.vy,-g.lift*near-(near<1?18:0),Math.min(1,dt*7*g.k));P.launch=true;}
  },
  emit(g,L,cx){
    if(g.x1<cx||g.x0>cx+W||g.k<.03)return;
    ctx.lineCap='round';for(let x=g.x0+14;x<g.x1;x+=26){const u=((L.t*.8+x*.137)%1),y=lerp(g.y1,g.y0,u),len=50+(x*7%40);
      ctx.strokeStyle=`rgba(214,226,232,${.17*g.k*Math.sin(u*PI)})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(L.t*3+x)*7,y-len*.5,x,y-len);ctx.stroke();}
  }
});

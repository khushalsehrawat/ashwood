/* ---------- bosses/widow.js : II the Rope Widow ----------
   She hangs above you on a thread, follows, trembles — and drops. Step aside; for a moment she is
   stuck in the broken ground. Later she spits webs first.                                          */
BOSSES.widow={
  name:'the rope widow',hint:'when she trembles, step aside  ·  then leap onto her back',
  start(o){o.x=(o.x0+o.x1)/2;o.cy=o.y-390;setMode(o,'stalk');},
  run(o,dt,f){
    const px=P.x+P.w/2,top=o.y-390;
    if(o.m==='stalk'){o.cy=lerp(o.cy,top+Math.sin(o.t*3)*10,Math.min(1,dt*4));o.x+=clamp(px-o.x,-280*f*dt,280*f*dt);o.x=clamp(o.x,o.x0+70,o.x1-70);
      if(o.ph>0&&!o.spat&&o.mt>.8){o.spat=1;const n=2+Math.min(2,o.ph);for(let i=0;i<n;i++){const a=PI/2+(i-(n-1)/2)*.42;shoot('web',o.x,o.cy+20,Math.cos(a)*270,Math.sin(a)*270,{r:11});}sfx('throw',o.x);}
      if(o.mt>1.7/f&&Math.abs(px-o.x)<60||o.mt>3.4){setMode(o,'shake');sfx('warn',o.x);}}
    else if(o.m==='shake'){o.x+=Math.sin(o.mt*80)*1.4;if(o.mt>.5/Math.sqrt(f)){setMode(o,'drop');sfx('whoosh',o.x);}}
    else if(o.m==='drop'){o.cy+=(300+o.mt*3600)*dt;if(o.cy>=o.y-34){o.cy=o.y-34;setMode(o,'stuck');strike(o.x,o.y,2);addShake(12);haptic(45);waves(o,o.x,250+20*o.ph);}}
    else if(o.m==='stuck'){if(o.mt>2.3/Math.sqrt(f)){setMode(o,'climb');o.spat=0;}}
    else if(o.m==='climb'){o.cy-=430*dt;if(o.cy<=top){o.cy=top;setMode(o,'stalk');}}
  },
  core:o=>o.m==='stuck'&&o.mt>.1?{x:o.x-46,y:o.y-76,w:92,h:72}:null,
  hazard:o=>(o.m==='drop'||o.m==='shake'||o.m==='stalk')&&circRect(o.x,o.cy,46,P),
  struck(o){setMode(o,'climb');o.spat=0;},
  draw(o,L,cx,cy){
    ctx.strokeStyle='rgba(190,196,202,.22)';ctx.lineWidth=1; // the web she lives in
    const mx=(o.x0+o.x1)/2,my=o.y-520;ctx.beginPath();for(let i=0;i<9;i++){const a=PI*(.06+i*.11);ctx.moveTo(mx,my-60);ctx.lineTo(mx+Math.cos(a)*620,my-60+Math.sin(a)*300);}for(let r=90;r<560;r+=78){for(let i=0;i<9;i++){const a=PI*(.06+i*.11),x=mx+Math.cos(a)*r,y=my-60+Math.sin(a)*r*.48;i?ctx.quadraticCurveTo(mx+Math.cos(a-.17)*r*.9,my-60+Math.sin(a-.17)*r*.43,x,y):ctx.moveTo(x,y);}}ctx.stroke();
    drawSpider(o.x,o.cy,3.1,L.t*(o.m==='stuck'?14:5),cy-40);
    ctx.fillStyle='rgba(210,60,40,.55)';ctx.beginPath();ctx.moveTo(o.x-9,o.cy-26);ctx.lineTo(o.x+9,o.cy-26);ctx.lineTo(o.x-9,o.cy-4);ctx.lineTo(o.x+9,o.cy-4);ctx.fill();
  },
  emit(o,L){const y=o.cy+28;for(const[a,b,s]of[[-13,-2,3.2],[13,-2,3.2],[-5,3,2.6],[5,3,2.6],[-20,-8,1.8],[20,-8,1.8]]){ctx.fillStyle='rgba(255,80,56,.95)';ctx.beginPath();ctx.arc(o.x+a,y+b,s,0,TAU);ctx.fill();}
    ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,o.x,y,46,.5);ctx.globalCompositeOperation='source-over';
    if(o.m==='shake'){ctx.strokeStyle=`rgba(255,110,80,${.5+.5*Math.sin(L.t*30)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(o.x,o.y-2,58,7,0,0,TAU);ctx.stroke();}}
};

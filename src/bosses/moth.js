/* ---------- bosses/moth.js : III the Moth Queen ----------
   High in the dark, out of reach. She cannot resist a flame: set the lantern down and step away. She
   settles over it, wings folded, blind with light. That is the moment.                                */
BOSSES.moth={
  name:'the moth queen',hint:'she loves the flame  ·  set the lantern down (F / ◉) and wait beside it',
  start(o){o.x=(o.x0+o.x1)/2+160;o.cy=o.y-330;o.cd=1.6;setMode(o,'fly');},
  run(o,dt,f){
    const px=P.x+P.w/2,py=P.y+P.h/2,bait=!LN.held&&!LN.fly&&LN.x>o.x0&&LN.x<o.x1;
    o.cd-=dt;
    if(o.m==='fly'){
      const tx=(o.x0+o.x1)/2+Math.sin(o.t*.7*f)*(o.x1-o.x0)*.36,ty=o.y-310+Math.sin(o.t*1.9)*34;o.x=lerp(o.x,tx,Math.min(1,dt*2.4));o.cy=lerp(o.cy,ty,Math.min(1,dt*2.4));
      if(bait&&o.mt>1){setMode(o,'drawn');sfx('flutter',o.x);return;}
      if(o.cd<=0){if(o.ph>0&&!o.last){o.last=1;for(let i=0;i<1+o.ph;i++)shoot('wisp',o.x+rand(-30,30),o.cy,rand(-120,120),rand(-60,40),{life:5.5,r:10});sfx('bat',o.x);o.cd=1.5/f;}
        else{o.last=0;setMode(o,'aim');sfx('warn',o.x);}}
    }else if(o.m==='aim'){o.cy-=26*dt;if(o.mt>.6/Math.sqrt(f)){setMode(o,'swoop');o.sx=o.x;o.sy=o.cy;o.tx=px;o.ty=py-4;sfx('whoosh',o.x);}}
    else if(o.m==='swoop'){const u=Math.min(1,o.mt*.8*f);o.x=lerp(o.sx,clamp(2*o.tx-o.sx,o.x0+50,o.x1-50),u);o.cy=o.sy+(o.ty-o.sy)*Math.sin(u*PI);if(u>=1){setMode(o,'fly');o.cd=1.7/f;}}
    else if(o.m==='drawn'){if(!bait){setMode(o,'fly');return;}o.x=lerp(o.x,LN.x,Math.min(1,dt*2.6*f));o.cy=lerp(o.cy,o.y-44,Math.min(1,dt*2.3*f));
      if(Math.abs(o.x-LN.x)<12&&o.cy>o.y-60){setMode(o,'sit');dust(o.x,o.y,6);}}
    else if(o.m==='sit'){o.cy=o.y-40;if(!bait||o.mt>2.8/Math.sqrt(f)){if(bait)lanternRecall();sfx('flutter',o.x);setMode(o,'fly');o.cd=1.2;}}
    if(Math.random()<dt*16)addPart({x:o.x+rand(-60,60),y:o.cy+rand(-10,30),vx:rand(-12,12),vy:rand(10,40),s:rand(1,2.2),r:0,vr:0,life:1.6,max:1.6,g:0,k:'mote'});
  },
  core:o=>o.m==='sit'?{x:o.x-50,y:o.y-76,w:100,h:72}:null,
  hazard:o=>o.m==='swoop'&&circRect(o.x,o.cy,30,P),
  struck(o){if(!LN.held)lanternRecall();setMode(o,'fly');o.cd=1.8;o.mt=-1.4;},
  draw(o,L){
    const sit=o.m==='sit'||o.st==='dead',fl=sit?.18+Math.sin(L.t*5)*.05:.55+.45*Math.sin(L.t*(o.m==='swoop'?26:13));
    ctx.save();ctx.translate(o.x,o.cy);
    for(const s of[-1,1]){ctx.save();ctx.scale(s*(.35+.65*Math.abs(fl)),1);
      ctx.fillStyle='#0a0908';ctx.beginPath();ctx.moveTo(4,-16);ctx.bezierCurveTo(40,-92,130,-84,128,-34);ctx.bezierCurveTo(128,-4,70,8,44,10);ctx.bezierCurveTo(88,26,78,78,50,82);ctx.bezierCurveTo(24,80,10,34,4,16);ctx.fill();
      ctx.strokeStyle='rgba(214,200,170,.2)';ctx.lineWidth=1.4;ctx.beginPath();for(const[a,b]of[[112,-60],[122,-32],[96,-6],[60,64],[70,36]]){ctx.moveTo(6,-6);ctx.quadraticCurveTo(a*.5,b*.7,a,b);}ctx.stroke();ctx.restore();}
    ctx.fillStyle='#050505';ctx.beginPath();ctx.ellipse(0,6,13,34,0,0,TAU);ctx.ellipse(0,-30,13,12,0,0,TAU);ctx.fill();
    ctx.strokeStyle='#050505';ctx.lineWidth=2.4;ctx.beginPath();for(const s of[-1,1]){ctx.moveTo(s*5,-38);ctx.quadraticCurveTo(s*12,-66,s*32,-72);for(let i=1;i<5;i++){const u=i/5;ctx.moveTo(s*lerp(8,30,u),lerp(-46,-71,u));ctx.lineTo(s*(lerp(8,30,u)+2),lerp(-46,-71,u)-9);}}ctx.stroke();ctx.restore();
  },
  emit(o,L){
    const fl=o.m==='sit'?.18:.55+.45*Math.sin(L.t*(o.m==='swoop'?26:13)),w=.35+.65*Math.abs(fl);
    for(const s of[-1,1]){const x=o.x+s*80*w,y=o.cy-42;ctx.globalCompositeOperation='lighter';glowAt(SPR.warm,x,y,34,.5);ctx.globalCompositeOperation='source-over';
      ctx.fillStyle='rgba(255,196,120,.8)';ctx.beginPath();ctx.ellipse(x,y,11*w,12,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(20,10,8,.9)';ctx.beginPath();ctx.ellipse(x,y,5*w,6,0,0,TAU);ctx.fill();}
    bossEyes(o.x,o.cy-30,6,3.4,o.m==='sit'?.3:1,o.m==='aim'||o.m==='swoop'?'255,70,44':'255,214,150');}
};

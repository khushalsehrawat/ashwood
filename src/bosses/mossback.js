/* ---------- bosses/mossback.js : I the Mossback, VII the Iron Twins ----------
   Mossback: scrapes the ground, charges, cannot stop. Leap over it; it strikes the gate in a storm of
   sparks and rolls on its back. Twins: two of them. Sometimes they charge at once — and meet.          */
const BW=132,BH=62;
function beastDraw(x,y,d,t,flip,run,iron){
  ctx.save();ctx.translate(x,y);if(flip){ctx.translate(0,-46);ctx.rotate(PI+Math.sin(t*9)*.05);ctx.translate(0,8);}ctx.scale(d,1);
  ctx.fillStyle=ctx.strokeStyle='#060606';ctx.lineCap='round';ctx.lineWidth=9;ctx.beginPath();
  for(let i=0;i<4;i++){const a=Math.sin(t*(run?26:3)+i*1.7)*(run||flip?12:2),lx=-44+i*28;ctx.moveTo(lx,-22);ctx.lineTo(lx+a,-2-Math.max(0,a*.4));}ctx.stroke();
  ctx.beginPath();ctx.moveTo(-68,-14);ctx.quadraticCurveTo(-66,-62,-6,-68);ctx.quadraticCurveTo(48,-66,58,-26);ctx.quadraticCurveTo(30,-8,-68,-14);ctx.fill();
  ctx.beginPath();ctx.ellipse(58,-26,20,17,.25,0,TAU);ctx.fill();
  ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(62,-36);ctx.quadraticCurveTo(92,-46,92,-72);ctx.moveTo(70,-26);ctx.quadraticCurveTo(98,-28,106,-46);ctx.stroke(); // antler horns
  ctx.beginPath();for(let i=0;i<8;i++){const u=i/7,bx=lerp(-60,36,u),by=-20-Math.sin(u*2.6+.35)*46,h=iron?20:9+((i*7)%6);ctx.moveTo(bx-7,by+4);ctx.lineTo(bx-(iron?8:3),by-h);ctx.lineTo(bx+7,by+4);}ctx.fill();
  ctx.strokeStyle='rgba(190,200,190,.16)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-8,-22,38,PI*1.1,PI*1.8);ctx.moveTo(-34,-52);ctx.lineTo(-26,-24);ctx.moveTo(8,-62);ctx.lineTo(8,-28);ctx.stroke();
  if(!iron){ctx.strokeStyle='#0a0d08';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<12;i++){const bx=-60+i*9;ctx.moveTo(bx,-24-Math.sin((i/11)*2.6+.3)*42);ctx.lineTo(bx-4+Math.sin(t*2+i)*2,-34-Math.sin((i/11)*2.6+.3)*42);}ctx.stroke();}
  ctx.restore();
}
function beastEmit(x,y,d,t,flip,hot,iron){
  if(flip){ // the soft glowing belly
    ctx.globalCompositeOperation='lighter';glowAt(SPR.gold,x,y-48,70,.7);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=`rgba(255,206,120,${.75+.25*Math.sin(t*13)})`;ctx.beginPath();ctx.ellipse(x,y-52,34,8,0,0,TAU);ctx.fill();return;}
  bossEyes(x+d*62,y-30,5,2.6,1,hot?'255,60,36':'255,190,110');
  ctx.fillStyle=iron?'rgba(255,120,70,.5)':'rgba(150,215,170,.55)';for(let i=0;i<5;i++){const u=i/4;ctx.beginPath();ctx.arc(x+d*lerp(-44,30,u),y-34-Math.sin(u*2.6+.3)*20,2+Math.sin(t*3+i)*.7,0,TAU);ctx.fill();}
}
const beastBox=(x,y)=>({x:x-50,y:y-54,w:100,h:52});
BOSSES.mossback={
  name:'the mossback',hint:'leap over the charge  ·  when it lands on its back, jump on it',
  start(o){o.x=o.x1-110;o.face=-1;setMode(o,'idle');},
  run(o,dt,f){
    const L0=o.x0+78,R0=o.x1-78;
    if(o.m==='idle'){o.face=P.x>o.x?1:-1;if(Math.random()<dt*22)dust(o.x-o.face*40,o.y,1);if(o.mt>.35&&!o.wn){o.wn=1;sfx('warn',o.x);}if(o.mt>1.05/f){o.wn=0;setMode(o,'charge');sfx('rumble',o.x);}}
    else if(o.m==='charge'){
      const v=Math.min(1,o.mt*3)*430*f;o.x+=o.face*v*dt;
      if(Math.random()<dt*60)addPart({x:o.x-o.face*50,y:o.y-3,vx:-o.face*rand(40,200),vy:rand(-160,-20),s:rand(1.2,2.6),r:0,vr:0,life:.5,max:.5,g:.5,k:'spark'});
      if(o.x<=L0||o.x>=R0){o.x=clamp(o.x,L0,R0);setMode(o,'down');strike(o.x+o.face*70,o.y-40,2.4);addShake(12);haptic(50);
        for(let i=0;i<1+o.ph;i++)dropStone(rand(o.x0+60,o.x1-60),o.y,.9+i*.35);}
    }else if(o.m==='down'){if(o.mt>2.6/Math.sqrt(f)){setMode(o,'rise');sfx('scrape',o.x);}}
    else if(o.mt>.6)setMode(o,'idle');
  },
  core:o=>o.m==='down'&&o.mt>.12?{x:o.x-52,y:o.y-58,w:104,h:56}:null,
  hazard:o=>o.m!=='rise'&&ov(P,beastBox(o.x,o.y)),
  struck(o){setMode(o,'rise');o.mt=-.7;},
  draw(o,L){beastDraw(o.x,o.y+(o.m==='idle'&&o.st==='fight'?Math.sin(L.t*40)*1:0),o.face,L.t,o.m==='down'||o.st==='dead',o.m==='charge',false);},
  emit(o,L){beastEmit(o.x,o.y,o.face,L.t,o.m==='down',o.m!=='rise',false);}
};
BOSSES.twins={
  name:'the iron twins',hint:'make them meet',
  start(o){o.a={x:o.x0+190,d:1};o.b={x:o.x1-110,d:-1};o.x=o.b.x;o.n=0;setMode(o,'back');o.mt=-.2;},
  intro(o){o.a.x=lerp(o.a.x,o.x0+84,.02);},
  run(o,dt,f){
    const lo=o.x0+84,hi=o.x1-84,go=(q,tx,v)=>{const d=tx-q.x;q.x+=clamp(d,-v*dt,v*dt);return Math.abs(tx-q.x)<1;},mid=(lo+hi)/2;
    const fire=q=>{if(Math.random()<dt*50)addPart({x:q.x-q.d*50,y:o.y-3,vx:-q.d*rand(40,200),vy:rand(-170,-20),s:rand(1.2,2.6),r:0,vr:0,life:.5,max:.5,g:.5,k:'spark'});};
    if(o.m==='back'){ // each backs away to its own gate, over the wanderer's head if need be
      o.a.d=1;o.b.d=-1;const x=go(o.a,lo,360),y=go(o.b,hi,360);if(x&&y&&o.mt>.3){setMode(o,'aim');sfx('warn',mid);}}
    else if(o.m==='aim'){if(Math.random()<dt*30){dust(o.a.x-40,o.y,1);dust(o.b.x+40,o.y,1);}if(o.mt>.95/f){o.n++;setMode(o,'meet');sfx('rumble',mid);}}
    else if(o.m==='meet'){const v=Math.min(1,o.mt*3)*330*f;o.a.x+=v*dt;o.b.x-=v*dt;fire(o.a);fire(o.b);
      if(o.b.x-o.a.x<138){strike((o.a.x+o.b.x)/2,o.y-44,3.2);addShake(15);haptic(70);waves(o,(o.a.x+o.b.x)/2,240+30*o.ph);setMode(o,'down');for(let i=0;i<o.ph;i++)dropStone(rand(o.x0+60,o.x1-60),o.y,1+i*.4);}}
    else if(o.m==='down'){if(o.mt>2.7/Math.sqrt(f))setMode(o,'back');}
    o.x=(o.a.x+o.b.x)/2;
  },
  core:o=>o.m==='down'&&o.mt>.12?{x:o.a.x-52,y:o.y-58,w:o.b.x-o.a.x+104,h:56}:null,
  hazard:o=>o.m!=='back'&&(ov(P,beastBox(o.a.x,o.y))||ov(P,beastBox(o.b.x,o.y))),
  struck(o){setMode(o,'back');o.mt=-.6;},
  draw(o,L){const dn=o.m==='down'||o.st==='dead',a=o.m==='back'&&o.st==='fight'?.45:1;ctx.globalAlpha*=a;for(const q of[o.a,o.b])beastDraw(q.x,o.y,q.d,L.t+q.d,dn,o.m==='meet',true);},
  emit(o,L){for(const q of[o.a,o.b])beastEmit(q.x,o.y,q.d,L.t+q.d,o.m==='down',o.m!=='back',true);}
};

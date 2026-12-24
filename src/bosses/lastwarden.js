/* ---------- bosses/lastwarden.js : VIII the last Warden ----------
   No more running. He walks, he reaches, he calls the dark. Fire still stuns him: throw a flare and he
   kneels, crown low. The flares come back to you, slowly. Each blow makes the night deeper.          */
BOSSES.warden={
  name:'the last warden',hint:'a flare brings him to his knees (G / ✸)  ·  then leap on the crown',
  init(o,L){o.dark0=L.dark;},
  start(o){o.x=o.x1-150;o.face=-1;o.arm=0;o.cy=o.y-150;o.n=0;o.immune=0;setMode(o,'walk');FL.n=Math.max(FL.n,1);},
  run(o,dt,f){
    const px=P.x+P.w/2,d=px-o.x,ad=Math.abs(d);o.immune=Math.max(0,o.immune-dt);
    L.dark=lerp(L.dark,Math.min(.84,o.dark0+.07*o.ph),dt);
    if(o.m!=='kneel'&&o.m!=='rise'&&o.immune<=0&&flareNear(o.x,o.y-110,LIGHT.flare*.9)){setMode(o,'kneel');o.arm=0;sfx('wardenHit',o.x);sparks(o.x,o.y-180,50,420);flash(o.x,o.y-150,340,1,.6,'flare');addShake(10);Save.stat('repel');return;}
    if(o.m==='walk'){
      o.face=Math.sign(d)||o.face;o.x=clamp(o.x+o.face*(ad>60?96*f:0)*dt,o.x0+90,o.x1-90);o.arm=lerp(o.arm,0,dt*6);
      o.stp=(o.stp||0)-dt;if(o.stp<=0){o.stp=.62;sfx('wardenStep',o.x,.8);addShake(2);}
      if(ad<190&&o.mt>.7){setMode(o,'raise');sfx('warn',o.x);}
      else if(o.mt>2.3/f){o.n++;setMode(o,o.n%2?'call':'dashaim');sfx('warn',o.x);}}
    else if(o.m==='raise'){o.arm=lerp(o.arm,-1,Math.min(1,dt*9));if(o.mt>.62/Math.sqrt(f)){setMode(o,'slam');o.hx=o.x+o.face*128;}}
    else if(o.m==='slam'){o.arm=lerp(o.arm,1,Math.min(1,dt*22));if(o.mt>.13&&!o.s){o.s=1;strike(o.hx,o.y-6,2);addShake(11);haptic(45);waves(o,o.hx,270+25*o.ph);}if(o.mt>.9/f){o.s=0;setMode(o,'walk');}}
    else if(o.m==='call'){o.arm=lerp(o.arm,-1.1,Math.min(1,dt*5));if(o.mt>.7&&!o.s){o.s=1;if(o.ph%2){for(let i=0;i<3+o.ph;i++)dropStone(clamp(px+(i-1)*120+rand(-30,30),o.x0+40,o.x1-40),o.y,.8+i*.28);}else for(let i=0;i<2+Math.min(2,o.ph);i++)shoot('wisp',o.x+rand(-60,60),o.y-230,rand(-180,180),rand(-140,20),{life:5.2,r:10});sfx('roar',o.x,.5);}if(o.mt>1.4){o.s=0;setMode(o,'walk');}}
    else if(o.m==='dashaim'){o.face=Math.sign(d)||o.face;if(o.mt>.7/Math.sqrt(f)){setMode(o,'dash');o.tx=clamp(o.x+o.face*620,o.x0+90,o.x1-90);sfx('whoosh',o.x);}}
    else if(o.m==='dash'){o.x+=clamp(o.tx-o.x,-480*f*dt,480*f*dt);if(Math.random()<dt*60)addPart({x:o.x-o.face*50,y:o.y-rand(0,120),vx:-o.face*60,vy:0,s:rand(8,16),r:0,vr:0,life:.6,max:.6,g:0,k:'puff'});if(Math.abs(o.tx-o.x)<2){setMode(o,'walk');o.mt=.4;}}
    else if(o.m==='kneel'){if(o.mt>3/Math.sqrt(f)){setMode(o,'rise');o.immune=2.2;}}
    else if(o.m==='rise'&&o.mt>.7)setMode(o,'walk');
    o.cy=o.y-(o.m==='kneel'?60:150);
  },
  core:o=>o.m==='kneel'&&o.mt>.3?{x:o.x-46,y:o.y-92,w:92,h:88}:null,
  hazard(o){
    if(o.m==='dash')return ov(P,{x:o.x-34,y:o.y-56,w:68,h:56});           // he comes low: leap him
    if(o.m==='slam'&&o.mt>.08&&o.mt<.3&&ov(P,{x:o.hx-46,y:o.y-120,w:92,h:120}))return true;
    return (o.m==='walk'||o.m==='raise'||o.m==='slam')&&ov(P,{x:o.x-30,y:o.y-190,w:60,h:190});
  },
  struck(o){setMode(o,'rise');o.mt=-.5;o.immune=3;},
  draw(o,L){
    const t=L.t,kn=o.m==='kneel'||o.st==='dead',low=o.m==='dash'?.42:kn?.36:1,h=230*low;
    ctx.save();ctx.translate(o.x,o.y);ctx.scale(o.face,1);ctx.fillStyle=ctx.strokeStyle='#030304';ctx.lineCap='round';
    if(o.m==='dash')ctx.transform(1,0,-.5,1,0,0);
    ctx.beginPath();ctx.moveTo(-26,-h+26);ctx.quadraticCurveTo(-66-(1-low)*30,-h*.5,-86,2);for(let i=0;i<=9;i++)ctx.lineTo(-86+i*18.5,Math.sin(t*4+i*1.3)*6+(i%2?-13:1));ctx.quadraticCurveTo(66+(1-low)*30,-h*.5,30,-h+26);ctx.closePath();ctx.fill();
    const hy=-h+10+(kn?14:0);ctx.beginPath();ctx.ellipse(6,hy,31,36,kn?.5:.1,0,TAU);ctx.fill();
    ctx.lineWidth=6;ctx.beginPath();for(const[s,l]of[[-1,1],[1,1],[-1,.65],[1,.6],[.2,.9]]){const bx=6+s*14,by=hy-26;ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+s*22*l,by-34*l,bx+s*36*l,by-62*l*(kn?.5:1));ctx.moveTo(bx+s*18*l,by-30*l);ctx.lineTo(bx+s*40*l,by-38*l);}ctx.stroke();
    if(!kn&&o.m!=='dash'){const a=lerp(.5,-1.5,clamp(-o.arm,0,1)),b=o.arm>0?lerp(.5,1.05,o.arm):a,hx=26+Math.cos(b)*112,hyy=-168+Math.sin(b)*150;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(18,-176);ctx.quadraticCurveTo(64,-176+Math.sin(b)*40-18,hx,hyy);ctx.stroke();ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(hx,hyy);ctx.lineTo(hx+22+i*3,hyy-14+i*11);}ctx.stroke();
      ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-16,-176);ctx.quadraticCurveTo(-56,-140,-48+Math.sin(t*2)*6,-86);ctx.stroke();}
    ctx.restore();
  },
  emit(o,L){
    const kn=o.m==='kneel',low=o.m==='dash'?.42:kn?.36:1,y=o.y-230*low+8+(kn?14:0),x=o.x+o.face*(o.m==='dash'?58:12);bossEyes(x,y,9,4.2,kn?.3:1,kn?'255,206,120':'255,64,42');
    if(o.m==='raise'){const X=o.x+o.face*128;ctx.strokeStyle=`rgba(255,100,70,${.5+.4*Math.sin(L.t*30)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,o.y-2,52,7,0,0,TAU);ctx.stroke();}
    if(o.m==='dashaim'){ctx.fillStyle=`rgba(255,100,70,${.18+.14*Math.sin(L.t*30)})`;ctx.fillRect(o.face>0?o.x:o.x-620,o.y-3,620,3);}}
};

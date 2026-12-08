/* ---------- objects/shade.js : something in the dark that comes for you when the flame is far ----------
   b.shade(x, y, {spd, range})
   Unlit and awake, it drifts toward you; any light pushes it back and makes it harmless.
   A burning flare close by banishes it: it dissolves and only gathers again after a while. */
defineObject('shade',{
  make:(x,y,o={})=>({hx:x,hy:y,x,y,vx:0,vy:0,spd:o.spd||105,range:o.range||560,awake:0,lit:0,tr:[],ph:Math.random()*6}),
  reset(s){s.x=s.hx;s.y=s.hy;s.vx=s.vy=0;s.awake=0;s.tr.length=0;s.ban=0;s.vis=1;},
  update(s,dt,L){
    if(s.vis==null){s.vis=1;s.ban=0;}
    if(!s.ban&&flareNear(s.x,s.y,LIGHT.flare*.8)){s.ban=6;sfx('shriek',s.x,.7);Save.stat('repel');for(let i=0;i<14;i++)addPart({x:s.x+rand(-12,12),y:s.y+rand(-12,12),vx:rand(-90,90),vy:rand(-90,30),s:rand(5,11),r:0,vr:0,life:rand(.5,1),max:1,g:-.01,k:'puff'});}
    if(s.ban>0){s.ban=Math.max(0,s.ban-dt);s.vis=Math.max(0,s.vis-dt*3);s.awake=0;s.tr.length=0;
      if(s.vis<=0){s.x=s.hx;s.y=s.hy;s.vx=s.vy=0;}if(s.ban<=0)s.vis=.001;return;}
    if(s.vis<1)s.vis=Math.min(1,s.vis+dt*.8);
    const l=isLit(s.x,s.y);s.lit=lerp(s.lit,l?1:0,Math.min(1,dt*10));
    const px=P.x+P.w/2,py=P.y+P.h/2,dx=px-s.x,dy=py-s.y,d=Math.hypot(dx,dy)||1;
    if(l){const ex=s.x-l.x,ey=s.y-l.y,e=Math.hypot(ex,ey)||1;s.vx+=ex/e*900*dt;s.vy+=ey/e*900*dt;}
    else if(!P.dead&&state==='play'&&d<s.range){s.awake=Math.min(1,s.awake+dt*1.4);if(s.awake>=1){s.vx+=dx/d*s.spd*DIFF.foe*4*dt;s.vy+=dy/d*s.spd*DIFF.foe*4*dt;}}
    else{s.awake=Math.max(0,s.awake-dt*.3);s.vx+=(s.hx-s.x)*.5*dt;s.vy+=(s.hy-s.y)*.5*dt;}
    s.vy+=Math.sin(L.t*1.7+s.ph)*40*dt;
    const damp=Math.exp(-dt*2.4);s.vx*=damp;s.vy*=damp;
    const sp=Math.hypot(s.vx,s.vy),mx=l?s.spd*2.2:s.spd*DIFF.foe;if(sp>mx){s.vx*=mx/sp;s.vy*=mx/sp;}
    s.x+=s.vx*dt;s.y+=s.vy*dt;
    if((L.t*60|0)%2===0){s.tr.unshift({x:s.x,y:s.y});if(s.tr.length>16)s.tr.pop();}
    if(!l&&s.awake>=1&&!P.dead&&d<440)shadeNear=Math.max(shadeNear,1-d/440);
  },
  hazard:s=>!s.ban&&s.vis>.8&&s.lit<.5&&s.awake>=1&&dist(s.x,s.y,P.x+P.w/2,P.y+P.h/2)<22,
  draw(s,L){
    const t=L.t,fadeOut=(state==='ending'?1-Ending.bloom:1)*(s.vis??1);if(fadeOut<=.01)return;
    ctx.globalAlpha=fadeOut;ctx.fillStyle='rgba(2,2,4,.38)';
    for(let i=s.tr.length-1;i>0;i-=2){const q=s.tr[i],k=1-i/s.tr.length;ctx.beginPath();ctx.arc(q.x+Math.sin(t*3+i)*3,q.y+i*.8,4+k*12,0,TAU);ctx.fill();}
    ctx.fillStyle='rgba(2,2,4,.92)';ctx.beginPath();
    const n=14,rr=17-s.lit*5;
    for(let i=0;i<=n;i++){const a=i/n*TAU,w=rr+Math.sin(a*3+t*5+s.ph)*3+(a>PI*.2&&a<PI*.8?7*Math.sin(t*4+a*5):0);const x=s.x+Math.cos(a)*w,y=s.y+Math.sin(a)*w*1.15;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    ctx.fill();ctx.globalAlpha=1;
  },
  emit(s,L){
    const open=(.25+.75*s.awake)*(1-s.lit*.8)*(state==='ending'?1-Ending.bloom:1)*(s.vis??1);if(open<.05)return;
    const lx=clamp((P.x-s.x)*.02,-3,3);
    ctx.fillStyle=`rgba(225,232,255,${.9*open})`;
    for(const ex of[-5,5]){ctx.beginPath();ctx.ellipse(s.x+ex+lx,s.y-3,2.6,1.6*open+.3,0,0,TAU);ctx.fill();}
  }
});

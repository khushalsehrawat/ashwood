/* ---------- objects/bramble.js : a wall of thorns that withers in light and grows back in the dark ----------
   b.bramble(x, groundY, height=140) */
defineObject('bramble',{
  make:(x,y,h=140)=>({x,y:y-h,w:30,h,base:y,g:1}),
  init(b,L,k){const r=rng(500+k+L.i*13);b.st=[];for(let i=0;i<8;i++)b.st.push({x:r()*b.w,c:(r()-.5)*44,top:.55+r()*.45,ph:r()*6,n:3+(r()*4|0)});},
  reset(b){b.g=1;},
  update(b,dt,L){
    const lit=rectLit(b),g0=b.g;
    b.g=clamp(b.g+(lit?-2.4:1.3)*dt,0,1);
    if(g0>=.5&&b.g<.5&&near(b.x,700)){sfx('wither',b.x);for(let i=0;i<8;i++)addPart({x:b.x+Math.random()*b.w,y:b.base-Math.random()*b.h*.6,vx:rand(-40,40),vy:rand(-80,-10),s:rand(1.5,3.5),r:Math.random()*6,vr:rand(-5,5),life:rand(.6,1.2),max:1,c:'#0a0a09',g:.35,k:'bit'});}
    if(g0<.5&&b.g>=.5&&near(b.x,700))sfx('regrow',b.x);
  },
  hazard:b=>b.g>.35&&ov(P,{x:b.x+5,y:b.base-b.h*b.g,w:b.w-10,h:b.h*b.g}),
  draw(b,L){
    const g=Math.max(.13,b.g);ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineCap='round';
    for(const s of b.st){
      const x0=b.x+s.x,hh=b.h*s.top*g,sw=Math.sin(L.t*1.4+s.ph)*2*g,ex=x0+s.c*g*.6+sw,ey=b.base-hh;
      ctx.lineWidth=2.6*(.5+g*.5);ctx.beginPath();ctx.moveTo(x0,b.base+2);ctx.quadraticCurveTo(x0+s.c*.3,b.base-hh*.55,ex,ey);ctx.stroke();
      ctx.beginPath();
      for(let j=1;j<=s.n;j++){const t=j/(s.n+1),px=lerp(x0,ex,t)+s.c*.15*(1-t),py=lerp(b.base,ey,t),d=j%2?1:-1,len=(5+g*5);
        ctx.moveTo(px,py-2);ctx.lineTo(px+d*len,py-len*.5);ctx.lineTo(px,py+2);}
      ctx.fill();
    }
  }
});

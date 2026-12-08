/* ---------- objects/bird.js : b.bird(x) — a crow pecking at the ground; it takes off when you come close ---------- */
defineObject('bird',{
  make:x=>({x,y:0,hx:x,st:0,vx:0,vy:0,f:0,face:Math.random()<.5?-1:1,peck:Math.random()*4}),
  init(b,L){b.hy=b.y=L.surf(b.x);},
  reset(b){if(b.st&&Math.abs(P.x-b.hx)>500){b.st=0;b.x=b.hx;b.y=b.hy;}},
  update(b,dt,L){
    if(b.st===0){
      b.peck-=dt;if(b.peck<0){b.peck=2+Math.random()*4;if(Math.random()<.3)b.face*=-1;}
      if(Math.abs(P.x-b.x)<170&&!P.dead){b.st=1;const s=P.x<b.x?1:-1;b.vx=s*rand(150,230);b.vy=-rand(240,320);b.face=s;if(state==='play'||state==='intro')sfx('flutter',b.x);}
    }else{b.vy-=60*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.f+=dt*17;}
  },
  draw(b){
    const d=b.face,x=b.x,y=b.y;ctx.fillStyle=ctx.strokeStyle=INK;
    if(b.st===0){
      const pk=b.peck<.25?5:0;
      ctx.beginPath();ctx.ellipse(x,y-8,8,5,-d*.15,0,TAU);ctx.fill();
      ctx.beginPath();ctx.arc(x+d*7,y-12+pk,3.4,0,TAU);ctx.fill();
      ctx.beginPath();ctx.moveTo(x+d*9,y-13+pk);ctx.lineTo(x+d*15,y-11+pk);ctx.lineTo(x+d*9,y-10+pk);ctx.fill();
      ctx.beginPath();ctx.moveTo(x-d*7,y-9);ctx.lineTo(x-d*15,y-12);ctx.lineTo(x-d*7,y-6);ctx.fill();
      ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-2,y-4);ctx.lineTo(x-3,y);ctx.moveTo(x+2,y-4);ctx.lineTo(x+2,y);ctx.stroke();
    }else{
      const w=Math.sin(b.f)*12;
      ctx.beginPath();ctx.ellipse(x,y,8,4,0,0,TAU);ctx.fill();
      ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x-14,y-w);ctx.lineTo(x+2,y-2);ctx.moveTo(x+4,y);ctx.lineTo(x+14,y-w);ctx.lineTo(x-2,y-2);ctx.fill();
      ctx.beginPath();ctx.arc(x+d*8,y-2,3,0,TAU);ctx.fill();
    }
  }
});

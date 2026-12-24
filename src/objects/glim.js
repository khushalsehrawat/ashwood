/* ---------- objects/glim.js : glimmers — motes of old light that lead the way ----------
   Placed automatically (scatterGlimmers in engine/level.js); b.glim(x,y) adds one by hand.
   Picking them up in one flowing run climbs a scale. They buy flames and scarves in the wardrobe. */
const CHAIN={n:0,t:0,show:0,x:0,y:0};
defineObject('glim',{
  make:(x,y,o={})=>({x,y,hx:x,hy:y,vx:o.vx||0,vy:o.vy||0,fly:!!o.fly,age:0,got:false,ph:(x*.013)%TAU}),
  update(g,dt,L){
    if(g.got||P.dead)return;
    const px=P.x+P.w/2,py=P.y+P.h/2,dx=px-g.x,dy=py-g.y,d2=dx*dx+dy*dy;
    if(d2>1.2e6&&!g.fly)return;
    if(g.fly){ // spilled by a boss: burst out, then come home
      g.age+=dt;if(g.age<.7){g.vy+=900*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;}else{const d=Math.sqrt(d2)||1,s=300+g.age*420;g.x+=dx/d*s*dt;g.y+=dy/d*s*dt;}
    }else if(d2<6400){const k=Math.min(1,dt*9);g.x+=dx*k;g.y+=dy*k;}
    if(d2<560&&(state==='play'||state==='clear')&&(!g.fly||g.age>.35)){
      g.got=true;CHAIN.n=CHAIN.t>0?CHAIN.n+1:1;CHAIN.t=1.9;CHAIN.show=1.2;L.glim=(L.glim||0)+1;Save.d.glim++;Save.stat('glims');
      if(CHAIN.n>Save.d.stats.chain)Save.d.stats.chain=CHAIN.n;
      const st=(CHAIN.n-1)%16;sfx('glim',g.x,st>10?20-st>=0?20-st:0:st);
      if(CHAIN.n%10===0){Save.d.glim+=5;P.joy=1.2;sparks(g.x,g.y,16,200);sfx('star',g.x);}
      for(let i=0;i<4;i++)addPart({x:g.x,y:g.y,vx:rand(-70,70),vy:rand(-90,20),s:rand(1,2),r:0,vr:0,life:rand(.25,.5),max:.5,g:.05,k:'spark'});
    }
  },
  emit(g,L,cx){
    if(g.got||g.x<cx-20||g.x>cx+W+20)return;
    const y=g.y+(g.fly?0:Math.sin(L.t*2.6+g.ph*4)*3),k=.75+.25*Math.sin(L.t*5+g.ph*7);
    ctx.globalCompositeOperation='lighter';glowAt(SPR.gold,g.x,y,15,.5*k);ctx.globalCompositeOperation='source-over';
    const s=2.6+k;ctx.fillStyle='rgba(255,240,200,.95)';ctx.beginPath();ctx.moveTo(g.x,y-s*1.5);ctx.quadraticCurveTo(g.x,y,g.x+s,y);ctx.quadraticCurveTo(g.x,y,g.x,y+s*1.5);ctx.quadraticCurveTo(g.x,y,g.x-s,y);ctx.quadraticCurveTo(g.x,y,g.x,y-s*1.5);ctx.fill();
  }
});

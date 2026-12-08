/* ---------- objects/boat.js : b.boat(x, x1, {spd, ch, w}) — a rope ferry ----------
   Docked with its left edge at x. Step aboard and it hauls itself along the ferry line to x1
   (and back again if you board it at the far end). With a channel it only sails while powered.
   A gate or wall across the river stops it until it opens.                                     */
defineObject('boat',{
  make:(x,x1,o={})=>({home:x,end:x1,x,y:0,w:o.w||200,h:14,spd:o.spd||110,ch:o.ch??null,v:0,to:x1,vx:0,vy:0,mv:true,t:0,was:false,oar:0,bump:0,boat:true}),
  init(b,L){
    const w=waterAt(L,b.home+b.w/2);b.wy=w?w.y:575;
    const s=L.surf(b.home-2);b.dock=s<9000?s:b.wy-15;b.y=b.dock;b.lineY=b.dock-96;
  },
  reset(b,L,cx){
    const dh=Math.abs(cx-(b.home+b.w/2)),de=Math.abs(cx-(b.end+b.w/2));
    b.x=dh<=de?b.home:b.end;b.to=b.x===b.home?b.end:b.home;b.v=0;b.y=b.dock;b.vx=b.vy=0;b.was=false;b.bump=0;
  },
  update(b,dt,L){
    b.t+=dt;
    const on=!P.dead&&P.gnd===b;
    if(on&&!b.was){sfx('board',b.x+b.w/2);if(Math.abs(b.x-b.to)<1)b.to=b.to===b.end?b.home:b.end;}
    b.was=on;
    const dist=Math.abs(b.to-b.x),dir=Math.sign(b.to-b.x);
    let tv=on&&powered(L,b.ch)&&dist>.5?b.spd:0;
    tv=Math.min(tv,Math.sqrt(2*150*dist)+6);
    b.v+=clamp(tv-b.v,-260*dt,130*dt);if(b.v<0)b.v=0;
    let dx=dir*b.v*dt;if(Math.abs(dx)>dist)dx=dir*dist;
    if(dx){ // the hull, and whoever stands on it, must fit past whatever is ahead
      const nr={x:b.x+dx,y:b.y,w:b.w,h:b.h},pr=on?{x:P.x+dx,y:P.y,w:P.w,h:P.h}:null;
      for(const s of L.sol){if(s===b||s.crate||s.mv||s.gh)continue;
        if((ov(nr,s)&&!ov(b,s))||(pr&&ov(pr,s)&&!ov(P,s))){dx=0;b.v=0;if(!b.bump){b.bump=1;sfx('dock',b.x+b.w/2,.7);addShake(2);}break;}}}
    if(dx)b.bump=0;
    const arrived=dist>.5&&Math.abs(b.to-(b.x+dx))<=.5;
    if(arrived&&on){sfx('dock',b.x+b.w/2);Save.stat('boats');}
    // bob gently while afloat; sit exactly level with the bank when docked
    const docked=Math.abs(b.x+dx-b.home)<.5||Math.abs(b.x+dx-b.end)<.5;
    const ny=docked&&b.v<1?b.dock:b.dock+Math.sin(b.t*2.1)*1.8*clamp(b.v/40+.4,0,1);
    b.vx=dx;b.vy=ny-b.y;b.x+=dx;b.y=ny;
    if(b.v>20){
      if(Math.random()<dt*24)addPart({x:dir>0?b.x+4:b.x+b.w-4,y:b.wy+2,vx:-dir*rand(20,60),vy:rand(-12,-2),s:rand(4,8),r:0,vr:0,life:rand(.6,1.1),max:1.1,g:-.005,k:'puff'});
      b.oar-=dt;if(b.oar<=0){b.oar=.9;sfx('oar',b.x+b.w/2,.7);}
    }
  },
  solid:b=>b,
  draw(b,L,cx,cy){
    ctx.fillStyle=ctx.strokeStyle=INK;ctx.lineCap='round';
    // the ferry line and its two posts
    const ax=b.home-26,bx=b.end+b.w+26;
    if(bx>cx-40&&ax<cx+W+40){
      ctx.fillRect(ax-3,b.lineY-10,6,b.dock-b.lineY+10);ctx.fillRect(bx-3,b.lineY-10,6,b.dock-b.lineY+10);
      ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(ax,b.lineY);
      const mx=b.x+b.w/2;ctx.quadraticCurveTo((ax+mx)/2,b.lineY+10,mx,b.lineY+2);ctx.quadraticCurveTo((mx+bx)/2,b.lineY+10,bx,b.lineY);ctx.stroke();
    }
    const x=b.x,y=b.y,w=b.w,tilt=Math.sin(b.t*1.7)*.012*clamp(b.v/40,0,1);
    ctx.save();ctx.translate(x+w/2,y);ctx.rotate(tilt);
    ctx.beginPath();ctx.moveTo(-w/2-16,-7);ctx.quadraticCurveTo(-w/2-4,24,-w/2+22,26);ctx.lineTo(w/2-22,26);
    ctx.quadraticCurveTo(w/2+4,24,w/2+18,-9);ctx.lineTo(w/2,0);ctx.lineTo(-w/2,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='#1b1b19';for(let px=-w/2+14;px<w/2-8;px+=24)ctx.fillRect(px,3,2,9);
    ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(-w/2,0,w,1);
    // mast with the pulley that rides the line
    ctx.fillStyle=INK;ctx.fillRect(-2,-94,4,94);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-96,5,0,TAU);ctx.stroke();
    // a small unlit lamp at the stern
    ctx.fillRect(-w/2+10,-38,3,38);ctx.fillRect(-w/2+6,-42,11,4);ctx.lineWidth=1.2;ctx.strokeRect(-w/2+8,-37,7,9);
    ctx.restore();
  }
});

/* ---------- render/hud.js : progress thread, embers, level card ---------- */
function drawHUD(){
  {const g=ctx.createLinearGradient(0,0,0,92);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,92);}
  const x0=W*.24,x1=W*.76,y=40,span=L.exit.x-L.start,pos=x=>x0+(x1-x0)*clamp((x-L.start)/span,0,1);
  const prog=clamp((P.x-L.start)/span,0,1),px=x0+(x1-x0)*prog;
  ctx.lineCap='round';ctx.lineWidth=2;ctx.strokeStyle='rgba(235,235,228,.22)';ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();
  ctx.strokeStyle='rgba(245,245,238,.8)';ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(px,y);ctx.stroke();
  L.cps.forEach((c,i)=>{if(!i)return;const tx=pos(c.x);ctx.strokeStyle=i<=cpI?'rgba(255,205,140,.9)':'rgba(235,235,228,.3)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx,y-5);ctx.lineTo(tx,y+5);ctx.stroke();});
  ctx.globalCompositeOperation='screen';glowAt(SPR.pale,x1,y,26,.9);glowAt(SPR.warm,px,y,20,1);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='rgba(255,236,200,.95)';ctx.beginPath();ctx.arc(px,y,3.2,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(235,235,228,.6)';ctx.beginPath();ctx.arc(x1,y,4,0,TAU);ctx.fill();
  ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(235,235,228,.78)';
  ctx.textAlign='left';ctx.fillText(`${ROMAN[LI]}  ·  ${L.name}`,x0,y-13);
  ctx.textAlign='right';ctx.fillText(`${Math.ceil(Math.max(0,L.exit.x-P.x)/40)} m to the light`,x1,y-13);
  ctx.font='13px Georgia,serif';ctx.fillStyle='rgba(235,235,228,.45)';
  ctx.textAlign='left';ctx.fillText(`level ${LI+1} of ${LEVELS.length}   ·   ${DIFF.name}   ·   falls ${deaths}`,x0,y+22);
  drawFlareHUD(x1,y);
  // blows the flame can still take, and glimmers gathered
  for(let k=0;k<DIFF.guard;k++){const gx=x0-26-k*19,on=k<P.guard;ctx.fillStyle=on?rgba(FLAMES[flameI()].col,.95):'rgba(235,235,228,.16)';ctx.beginPath();ctx.moveTo(gx,y-13);ctx.quadraticCurveTo(gx+10,y+1,gx,y+7);ctx.quadraticCurveTo(gx-10,y+1,gx,y-13);ctx.fill();}
  ctx.textAlign='right';ctx.font='15px Georgia,serif';ctx.fillStyle='rgba(255,222,160,.85)';ctx.fillText(`${Save.d.glim}`,x0-20,y+27);
  ctx.globalCompositeOperation='screen';glowAt(SPR.gold,x0-11,y+22,11,.8);ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(255,240,200,.95)';ctx.beginPath();ctx.arc(x0-11,y+22,2.4,0,TAU);ctx.fill();
  drawBossBar();
  // embers found in this level
  const em=L.objs.ember;
  for(let k=0;k<em.length;k++){const e=em[k],has=e.taken||e.got,x=x1-k*16-4,yy=y+18;
    ctx.save();ctx.translate(x,yy);ctx.rotate(PI/4);
    if(has){ctx.fillStyle=e.taken?'rgba(255,200,130,.95)':'rgba(255,200,130,.5)';ctx.fillRect(-3.5,-3.5,7,7);}
    else{ctx.strokeStyle='rgba(235,235,228,.35)';ctx.lineWidth=1;ctx.strokeRect(-3.5,-3.5,7,7);}
    ctx.restore();}
  if(!LN.held&&!P.noLantern&&!LN.fly){
    ctx.font='italic 14px Georgia,serif';ctx.textAlign='center';ctx.fillStyle=`rgba(255,210,160,${.45+.15*Math.sin(T*3)})`;
    ctx.fillText('the lantern waits behind you',W/2,y+50);
  }
}
function drawCard(){
  if(card<=0||state!=='play')return;
  const a=clamp(Math.min(card,3.6-card)*1.4,0,1),light=L.dark>.25;ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=14;
  const c=light?'236,234,224':'10,10,9';
  ctx.textAlign='center';
  ctx.font='italic 15px Georgia,serif';ctx.fillStyle=`rgba(${c},${a*.6})`;ctx.fillText(`chapter ${ROMAN[L.ch]}  ·  ${CHAPTERS[L.ch].name}`,W/2,188);
  ctx.font='300 54px Georgia,serif';ctx.fillStyle=`rgba(${c},${a*.85})`;ctx.fillText(ROMAN[LI],W/2,245);
  ctx.font='italic 22px Georgia,serif';ctx.fillText(L.name,W/2,282);ctx.shadowBlur=0;
}
// name and wounds of whatever holds the arena
function drawBossBar(){
  const b=L.boss;if(!b||(b.st!=='intro'&&b.st!=='fight'&&b.st!=='dead'))return;
  const a=b.st==='intro'?clamp(b.t*1.6,0,1):b.st==='dead'?clamp(1.6-b.t,0,1):1,y=H-46,gw=46,x0=W/2-(b.max*gw+(b.max-1)*8)/2;
  {const g=ctx.createLinearGradient(0,H-120,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.75*a})`);ctx.fillStyle=g;ctx.fillRect(0,H-120,W,120);}
  ctx.textAlign='center';ctx.font='italic 20px Georgia,serif';ctx.fillStyle=`rgba(255,226,196,${.95*a})`;ctx.fillText(b.K.name,W/2,y-14);
  for(let i=0;i<b.max;i++){const x=x0+i*(gw+8),on=i<b.hp;ctx.save();ctx.transform(1,0,-.35,1,x+4,y);ctx.fillStyle=`rgba(10,8,8,${.8*a})`;ctx.fillRect(-2,-2,gw+4,13);ctx.fillStyle=on?`rgba(224,84,56,${a})`:`rgba(90,70,66,${.4*a})`;ctx.fillRect(0,0,gw,9);if(on){ctx.fillStyle=`rgba(255,190,150,${.55*a})`;ctx.fillRect(0,0,gw,2.4);}ctx.restore();}
  if(b.st==='intro'){const k=clamp(Math.min(b.t*2.5,(1.7-b.t)*3),0,1);ctx.shadowColor='#000';ctx.shadowBlur=20;ctx.font='300 58px Georgia,serif';if('letterSpacing'in ctx)ctx.letterSpacing=(4+b.t*5)+'px';ctx.fillStyle=`rgba(255,232,206,${k})`;ctx.fillText(b.K.name,W/2,250);if('letterSpacing'in ctx)ctx.letterSpacing='0px';ctx.shadowBlur=0;}
  if((b.st==='intro'||b.st==='fight'&&b.t<4.5&&b.ph===0)){ctx.font='italic 18px Georgia,serif';ctx.fillStyle=`rgba(255,240,220,${.9*a})`;ctx.shadowColor='#000';ctx.shadowBlur=10;ctx.fillText(b.K.hint,W/2,112);ctx.shadowBlur=0;}
}

// the flare satchel, top right
function flareIcon(x,y,on,a=1){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.5);
  ctx.fillStyle=on?`rgba(255,150,95,${.95*a})`:`rgba(235,235,228,${.22*a})`;ctx.fillRect(-2,-7,4,13);
  if(on){ctx.fillStyle=`rgba(255,236,200,${a})`;ctx.beginPath();ctx.arc(0,-8,2.2,0,TAU);ctx.fill();}
  ctx.restore();
}
function drawFlareHUD(x1,y){
  if(!flaresOn())return;
  const bx=Math.min(W-36,x1+34+DIFF.flares*15);
  ctx.textAlign='right';ctx.font='12px Georgia,serif';ctx.fillStyle='rgba(235,235,228,.5)';ctx.fillText('flares',bx+6,y+22);
  for(let k=0;k<DIFF.flares;k++){const x=bx-k*15;flareIcon(x,y-2,k<FL.n,1);}
  if(FL.flash>0){ctx.globalCompositeOperation='screen';glowAt(SPR.flare,bx-((DIFF.flares-1)*7.5),y-2,40,FL.flash*.8);ctx.globalCompositeOperation='source-over';}
  if(FL.empty>0){ctx.textAlign='center';ctx.font='italic 15px Georgia,serif';ctx.fillStyle=`rgba(255,170,130,${FL.empty})`;ctx.fillText('no flares left  ·  the next resting place refills them',W/2,y+74);}
}

/* ---------- render/render.js : one frame, back to front ---------- */
const touchEl=document.getElementById('touch');let touchOn=false,touchMode='';
function render(){
  ctx.setTransform(S,0,0,S,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  const wantTouch=isTouch&&state==='play';if(wantTouch!==touchOn){touchOn=wantTouch;touchEl.classList.toggle('on',touchOn);if(!touchOn)gestClear();}
  const mode=(Save.d.ctrl?'swipe':'btn')+(L&&L.foes?' foes':'');
  if(mode!==touchMode){touchMode=mode;touchEl.classList.toggle('swipe',!!Save.d.ctrl);touchEl.classList.toggle('foes',!!(L&&L.foes));}
  if(state==='boot'){drawBoot();return;}
  const sh=cam.shake,cx=cam.x+(Math.random()-.5)*sh,cy=cam.y+(Math.random()-.5)*sh;

  drawBackdrop(cx,cy);
  ctx.save();ctx.translate(-cx,-cy);drawWorld(cx,cy);ctx.restore();
  drawDarkness(cx,cy);
  drawGrade();
  drawLit(cx,cy);
  ctx.save();ctx.translate(-cx,-cy);drawEmissive(cx,cy);ctx.restore();
  drawGlows(cx,cy);
  puffs(frontPuffs,cx,cy);
  {const ox=-(((cx*1.3)%LW)+LW)%LW,oy=-120-(cy-54)*.3;ctx.drawImage(fg,ox,oy);ctx.drawImage(fg,ox+LW,oy);}
  drawAsh();Sky.front();
  drawBloom(cx,cy);
  drawFilm();
  drawBars(state==='intro'||state==='ending'?62:0);
  if(state==='intro')Prologue.draw(true);
  if(fade>0){ctx.fillStyle=`rgba(0,0,0,${fade})`;ctx.fillRect(0,0,W,H);}

  switch(state){
    case'intro':Prologue.draw(false);break;
    case'title':drawTitle();break;
    case'select':drawSelect();break;
    case'stats':drawStats();break;
    case'help':drawHelp();break;
    case'wardrobe':drawWardrobe();break;
    case'soon':drawSoon();break;
    case'play':drawHUD();drawCard();drawGestures();break;
    case'tip':drawHUD();drawTip();break;
    case'paused':drawHUD();drawPause();break;
    case'clear':drawHUD();drawClear();break;
    case'ending':Ending.draw();break;
  }
  if(!Save.d.sfx&&!Save.d.music&&state==='play'){ctx.fillStyle='rgba(255,255,255,.35)';ctx.font='13px Georgia,serif';ctx.textAlign='left';ctx.fillText('sound off (M)',20,H-20);}
}
// faint rings where the thumbs are, so invisible controls still feel solid
function drawGestures(){
  if(!GEST.size)return;
  const r=cv.getBoundingClientRect(),sx=W/r.width,sy=H/r.height;
  for(const g of GEST.values()){
    const x0=(g.x0-r.left)*sx,y0=(g.y0-r.top)*sy,x=(g.x-r.left)*sx,y=(g.y-r.top)*sy;
    ctx.strokeStyle='rgba(255,240,220,.16)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x0,y0,34,0,TAU);ctx.stroke();
    ctx.fillStyle=g.act?'rgba(255,200,140,.3)':'rgba(255,240,220,.2)';ctx.beginPath();ctx.arc(x,y,g.act?16:11,0,TAU);ctx.fill();
    if(g.act){ctx.font='bold 13px Georgia,serif';ctx.textAlign='center';ctx.fillStyle='rgba(255,226,190,.7)';ctx.fillText('H',x,y+4);}
  }
}

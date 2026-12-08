/* ---------- render/render.js : one frame, back to front ---------- */
const touchEl=document.getElementById('touch');let touchOn=false;
function render(){
  ctx.setTransform(S,0,0,S,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  const wantTouch=isTouch&&state==='play';if(wantTouch!==touchOn){touchOn=wantTouch;touchEl.classList.toggle('on',touchOn);}
  if(state==='boot'){drawBoot();return;}
  const sh=cam.shake,cx=cam.x+(Math.random()-.5)*sh,cy=cam.y+(Math.random()-.5)*sh;

  drawBackdrop(cx,cy);
  ctx.save();ctx.translate(-cx,-cy);drawWorld(cx,cy);ctx.restore();
  drawDarkness(cx,cy);
  drawGrade();
  ctx.save();ctx.translate(-cx,-cy);drawEmissive(cx,cy);ctx.restore();
  drawGlows(cx,cy);
  puffs(frontPuffs,cx,cy);
  {const ox=-(((cx*1.3)%LW)+LW)%LW,oy=-120-(cy-54)*.3;ctx.drawImage(fg,ox,oy);ctx.drawImage(fg,ox+LW,oy);}
  drawAsh();
  drawFilm();
  drawBars(state==='intro'||state==='ending'?62:0);
  if(state==='intro')Prologue.draw(true);
  if(fade>0){ctx.fillStyle=`rgba(0,0,0,${fade})`;ctx.fillRect(0,0,W,H);}

  switch(state){
    case'intro':Prologue.draw(false);break;
    case'title':drawTitle();break;
    case'select':drawSelect();break;
    case'play':drawHUD();drawCard();break;
    case'paused':drawHUD();drawPause();break;
    case'clear':drawHUD();drawClear();break;
    case'ending':Ending.draw();break;
  }
  if(!Save.d.sfx&&!Save.d.music&&state==='play'){ctx.fillStyle='rgba(255,255,255,.35)';ctx.font='13px Georgia,serif';ctx.textAlign='left';ctx.fillText('sound off (M)',20,H-20);}
}

/* ---------- ui/menus.js : boot, title, level select, pause, level complete ---------- */
function drawBoot(){
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  const p=.7+.3*Math.sin(T*2.2)*Math.sin(T*5.1);
  ctx.globalCompositeOperation='screen';glowAt(SPR.warm,W/2,H/2-40,150,.55*p);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=`rgba(255,232,190,${p})`;ctx.beginPath();ctx.arc(W/2,H/2-40,3,0,TAU);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='rgba(232,230,220,.85)';
  ctx.font='300 30px Georgia,serif';if('letterSpacing'in ctx)ctx.letterSpacing='14px';ctx.fillText('ASHWOOD',W/2+7,H/2+50);if('letterSpacing'in ctx)ctx.letterSpacing='0px';
  ctx.font='italic 18px Georgia,serif';ctx.fillStyle=`rgba(232,230,220,${.45+.3*Math.sin(T*2.4)})`;ctx.fillText(isTouch?'tap to begin':'press any key to begin',W/2,H/2+100);
  ctx.font='13px Georgia,serif';ctx.fillStyle='rgba(232,230,220,.35)';ctx.fillText('headphones recommended',W/2,H-40);
}

function drawTitle(){
  uiFrame('title');
  const a=clamp(UI.t*1.2,0,1),ink='dark';
  ctx.fillStyle=`rgba(0,0,0,${.1*a})`;ctx.fillRect(0,0,W,H);
  { // a soft bank of fog behind the menu so the words always read
    const g=ctx.createRadialGradient(W/2,330,40,W/2,330,420);g.addColorStop(0,`rgba(214,214,206,${.55*a})`);g.addColorStop(1,'rgba(214,214,206,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  ctx.textAlign='center';ctx.fillStyle=`rgba(10,10,9,${a})`;
  ctx.font='300 78px Georgia,serif';if('letterSpacing'in ctx)ctx.letterSpacing='24px';ctx.fillText('ASHWOOD',W/2+12,210);if('letterSpacing'in ctx)ctx.letterSpacing='0px';
  ctx.font='italic 19px Georgia,serif';ctx.fillStyle=`rgba(10,10,9,${.7*a})`;
  ctx.fillText(Save.d.done?'the wood remembers its colour':`a small light in a grey wood  ·  ${LEVELS.length} levels  ·  3 chapters`,W/2,252);
  let y=335;
  const cur=Math.min(Save.d.cur,LEVELS.length-1),has=Save.d.cur>0||Save.d.unlocked>0;
  if(has){textButton(`continue  ·  ${ROMAN[cur]}  ${LEVELS[cur].name}`,W/2,y,{ink,alpha:a,cb:()=>startLevel(cur)});y+=48;}
  textButton(has?'new journey':'begin',W/2,y,{ink,alpha:a,cb:()=>startLevel(0)});y+=48;
  textButton('levels',W/2,y,{ink,alpha:a,cb:openSelect});y+=48;
  textButton('prologue',W/2,y,{ink,alpha:a,cb:()=>Prologue.start()});y+=52;
  const sm='italic 17px Georgia,serif';
  textButton(`music  ${Save.d.music?'on':'off'}`,W/2-170,y,{ink,alpha:a,font:sm,cb:()=>setMusic(!Save.d.music)});
  textButton(`sound  ${Save.d.sfx?'on':'off'}`,W/2,y,{ink,alpha:a,font:sm,cb:()=>setSfx(!Save.d.sfx)});
  textButton(`graphics  ${GFX[Save.d.gfx|0].name}`,W/2+185,y,{ink,alpha:a,font:sm,cb:()=>setGfx((Save.d.gfx|0)+1)});
  ctx.font='13px Georgia,serif';ctx.fillStyle=`rgba(232,230,220,${.55*a})`;
  ctx.textAlign='right';ctx.fillText(`${Save.total()} / ${LEVELS.length*3} embers found`,W-34,H-28);
  diamond(W-34-ctx.measureText(`${Save.total()} / ${LEVELS.length*3} embers found`).width-14,H-32,3.5,true,a);
  ctx.textAlign='left';ctx.fillStyle=`rgba(232,230,220,${.35*a})`;ctx.fillText(`v${VERSION}`,34,H-28);
}

function drawTile(i,x,y,w,h,f,lock){
  const lv=LEVELS[i],cur=i===Save.d.cur;
  ctx.fillStyle=f?'rgba(40,36,30,.72)':'rgba(10,10,12,.55)';ctx.fillRect(x,y,w,h);
  ctx.strokeStyle=f?'rgba(255,205,140,.75)':cur?'rgba(235,235,228,.4)':'rgba(235,235,228,.14)';ctx.lineWidth=f?1.6:1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
  if(f){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,x+w/2,y+h/2,w*.7,.18);ctx.globalCompositeOperation='source-over';}
  ctx.textAlign='left';
  if(lock){
    ctx.fillStyle='rgba(235,235,228,.22)';ctx.font='300 26px Georgia,serif';ctx.fillText(ROMAN[i],x+14,y+36);
    const lx=x+w-26,ly=y+24;ctx.strokeStyle='rgba(235,235,228,.3)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(lx,ly-4,5,PI,0);ctx.stroke();ctx.fillStyle='rgba(235,235,228,.3)';ctx.fillRect(lx-7,ly-4,14,10);
    ctx.font='italic 13px Georgia,serif';ctx.fillStyle='rgba(235,235,228,.22)';ctx.fillText('not yet walked',x+14,y+h-16);
    return;
  }
  ctx.fillStyle=f?'rgba(255,236,206,.98)':'rgba(238,236,226,.85)';ctx.font='300 26px Georgia,serif';ctx.fillText(ROMAN[i],x+14,y+36);
  ctx.font='italic 13px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.72)';ctx.fillText(lv.name,x+14,y+h-36);
  for(let k=0;k<3;k++)diamond(x+20+k*16,y+h-16,3.5,Save.has(i,k));
  const b=Save.d.best[i];
  if(b){ctx.textAlign='right';ctx.font='12px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.45)';ctx.fillText(`${fmtTime(b.t)}  ·  ${b.d} falls`,x+w-12,y+h-12);}
  if(cur){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,x+w-18,y+22,16,.8+.2*Math.sin(T*4));ctx.globalCompositeOperation='source-over';}
}
function drawSelect(){
  uiFrame('select');
  ctx.fillStyle='rgba(0,0,0,.64)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.92)';ctx.font='300 40px Georgia,serif';ctx.fillText('the wood',W/2,74);
  ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';ctx.fillText(`${Math.min(Save.d.unlocked+1,LEVELS.length)} of ${LEVELS.length} paths open   ·   ${Save.total()} of ${LEVELS.length*3} embers`,W/2,102);
  const tw=160,th=104,gap=14,x0=(W-(6*tw+5*gap))/2;
  CHAPTERS.forEach((c,ci)=>{
    const y=160+ci*162;
    ctx.textAlign='left';ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';
    ctx.fillText(`chapter ${ROMAN[ci]}  ·  ${c.name}`,x0,y-12);
    for(let j=0;j<6;j++){const i=ci*6+j;if(i>=LEVELS.length)break;
      const x=x0+j*(tw+gap),lock=i>Save.d.unlocked,f=uiAdd({x,y,w:tw,h:th,cb:()=>startLevel(i),dis:lock});
      drawTile(i,x,y,tw,th,f,lock);}
  });
  textButton('‹  back',96,H-30,{cb:toTitle,font:'italic 19px Georgia,serif'});
}

function drawPause(){
  uiFrame('pause');
  ctx.fillStyle='rgba(0,0,0,.62)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.92)';ctx.font='300 50px Georgia,serif';ctx.fillText('paused',W/2,200);
  ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';ctx.fillText(`${ROMAN[LI]}  ·  ${L.name}`,W/2,232);
  let y=300;
  textButton('resume',W/2,y,{cb:resumeGame});y+=46;
  textButton('return to the resting place',W/2,y,{cb:()=>{resumeGame();die();}});y+=46;
  textButton('begin the level again',W/2,y,{cb:()=>startLevel(LI)});y+=46;
  textButton('levels',W/2,y,{cb:openSelect});y+=46;
  textButton('title',W/2,y,{cb:toTitle});y+=54;
  const sm='italic 17px Georgia,serif';
  textButton(`music  ${Save.d.music?'on':'off'}`,W/2-170,y,{font:sm,cb:()=>setMusic(!Save.d.music)});
  textButton(`sound  ${Save.d.sfx?'on':'off'}`,W/2,y,{font:sm,cb:()=>setSfx(!Save.d.sfx)});
  textButton(`graphics  ${GFX[Save.d.gfx|0].name}`,W/2+185,y,{font:sm,cb:()=>setGfx((Save.d.gfx|0)+1)});
  ctx.font='13px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.32)';ctx.textAlign='center';
  ctx.fillText(isTouch?'◀ ▶ walk   ▲ jump   ✋ pull / use   ◉ set down or lift the lantern':'←→ / AD walk   space jump   E pull / use   F set down or lift the lantern   R rest   M mute',W/2,H-26);
}

function drawClear(){
  if(clearT<1.1){UI.btns=[];return;}
  uiFrame('clear');
  const a=clamp((clearT-1.1)*2.5,0,1);
  ctx.fillStyle=`rgba(0,0,0,${.5*a})`;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=a;
  panel(W/2-260,170,520,330,.5);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.55)';ctx.font='italic 15px Georgia,serif';ctx.fillText(`chapter ${ROMAN[L.ch]}  ·  ${CHAPTERS[L.ch].name}`,W/2,214);
  ctx.fillStyle='rgba(238,236,226,.95)';ctx.font='300 40px Georgia,serif';ctx.fillText(`${ROMAN[LI]}  ·  ${L.name}`,W/2,262);
  ctx.font='italic 17px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';ctx.fillText('passed',W/2,292);
  ctx.font='16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.8)';
  ctx.fillText(`${fmtTime(L.time)}   ·   ${deaths} ${deaths===1?'fall':'falls'}`,W/2,334);
  const em=L.objs.ember;for(let k=0;k<em.length;k++){const e=em[k];diamond(W/2-24+k*24,362,5,e.taken||Save.has(LI,k),e.taken?1:.5);}
  if(L.fresh){ctx.font='italic 14px Georgia,serif';ctx.fillStyle=`rgba(255,205,140,${.7+.3*Math.sin(T*4)})`;ctx.fillText(`${L.fresh} new ${L.fresh===1?'ember':'embers'} found`,W/2,392);}
  ctx.globalAlpha=1;
  if(clearT>1.4){
    const next=LEVELS[LI+1],nc=next&&next.ch!==L.ch;
    textButton(nc?`on to chapter ${ROMAN[next.ch]}  ›`:'onward  ›',W/2,440,{cb:()=>startLevel(LI+1),alpha:a});
    textButton('again',W/2-150,486,{cb:()=>startLevel(LI),alpha:a,font:'italic 18px Georgia,serif'});
    textButton('levels',W/2+150,486,{cb:openSelect,alpha:a,font:'italic 18px Georgia,serif'});
  }
}

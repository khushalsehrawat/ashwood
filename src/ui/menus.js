/* ---------- ui/menus.js : boot, home, level select, statistics, how to play, pause, tips, level complete, coming soon ---------- */
function drawBoot(){
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  const p=.7+.3*Math.sin(T*2.2)*Math.sin(T*5.1);
  ctx.globalCompositeOperation='screen';glowAt(SPR.warm,W/2,H/2-40,150,.55*p);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=`rgba(255,232,190,${p})`;ctx.beginPath();ctx.arc(W/2,H/2-40,3,0,TAU);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='rgba(232,230,220,.85)';
  ctx.font='300 30px Georgia,serif';spaced(14);ctx.fillText('ASHWOOD',W/2+7,H/2+50);spaced(0);
  ctx.font='italic 18px Georgia,serif';ctx.fillStyle=`rgba(232,230,220,${.45+.3*Math.sin(T*2.4)})`;ctx.fillText(isTouch?'tap to begin':'press any key to begin',W/2,H/2+100);
  ctx.font='13px Georgia,serif';ctx.fillStyle='rgba(232,230,220,.35)';ctx.fillText('headphones recommended',W/2,H-40);
}
function spaced(px){if('letterSpacing'in ctx)ctx.letterSpacing=px+'px';}
function star(x,y,r,filled,a=1){
  ctx.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.45:r,an=-PI/2+i*PI/5;ctx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr);}ctx.closePath();
  if(filled){ctx.fillStyle=`rgba(255,206,130,${a})`;ctx.fill();}else{ctx.strokeStyle=`rgba(235,235,228,${.35*a})`;ctx.lineWidth=1.2;ctx.stroke();}
}
const fmtLong=s=>{s=s|0;const h=(s/3600)|0,m=((s%3600)/60)|0;return h?`${h} h ${m} min`:m?`${m} min`:`${s} s`;};
const continueIndex=()=>clamp(Math.min(Save.d.cur,Save.open()),0,LEVELS.length-1);

/* ---------- home ---------- */
function drawTitle(){
  if(Track.needAsk()){drawAsk();return;}
  uiFrame('title');
  const a=clamp(UI.t*1.2,0,1),lt=k=>`rgba(238,238,228,${k*a})`;
  { // a dark hush behind the menu so the words always read
    const g=ctx.createRadialGradient(W/2,360,80,W/2,360,660);g.addColorStop(0,`rgba(7,9,13,${.66*a})`);g.addColorStop(.7,`rgba(7,9,13,${.42*a})`);g.addColorStop(1,'rgba(7,9,13,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  ctx.textAlign='center';ctx.shadowColor='rgba(255,176,92,.55)';ctx.shadowBlur=26;ctx.fillStyle=lt(.97);
  ctx.font='300 78px Georgia,serif';spaced(24);ctx.fillText('ASHWOOD',W/2+12,124);spaced(0);ctx.shadowBlur=0;
  ctx.font='italic 17px Georgia,serif';ctx.fillStyle=lt(.62);
  ctx.fillText(Save.d.done?'the wood remembers its colour  ·  the paths are still yours to walk':`a small light in a dark wood  ·  ${LEVELS.length} paths  ·  ${CHAPTERS.length} guardians`,W/2,158);

  // the big play button: straight into the next unfinished level
  const ci=continueIndex(),fresh=Save.d.cur===0&&Save.d.unlocked===0&&!Save.d.best[lvId(0)];
  const f=uiAdd({x:W/2-170,y:184,w:340,h:178,cb:()=>startLevel(ci)}),cx=W/2,cy=246,p=.8+.2*Math.sin(T*3),r=f?50:46;
  ctx.globalCompositeOperation='screen';glowAt(SPR.flame[flameI()],cx,cy,(f?150:120)*p,.9*a);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=`rgba(14,11,9,${.9*a})`;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();
  ctx.strokeStyle=`rgba(255,214,160,${(f?.95:.6)*a})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r+5,0,TAU);ctx.stroke();
  ctx.strokeStyle=`rgba(255,214,160,${.3*a})`;ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,r+13+3*Math.sin(T*2),T*.4,T*.4+PI*1.3);ctx.stroke();
  ctx.fillStyle=`rgba(255,226,180,${a})`;ctx.beginPath();ctx.moveTo(cx-13,cy-20);ctx.lineTo(cx+22,cy);ctx.lineTo(cx-13,cy+20);ctx.closePath();ctx.fill();
  ctx.font='italic 28px Georgia,serif';ctx.fillStyle=lt(.97);ctx.fillText(fresh?'play':'continue',cx,334);
  ctx.font='italic 15px Georgia,serif';ctx.fillStyle=lt(.62);ctx.fillText(`${ROMAN[ci]}  ·  ${LEVELS[ci].name}   ·   chapter ${ROMAN[LEVELS[ci].ch]}`,cx,357);

  ctx.font='12px Georgia,serif';ctx.fillStyle=lt(.45);ctx.fillText('difficulty',W/2,398);
  DIFFS.forEach((d,i)=>{const x=W/2+(i-1.5)*132,sel=(Save.d.diff|0)===i,hot=i===3;
    textButton(d.name,x,430,{alpha:a*(sel?1:.8),font:sel?'italic 24px Georgia,serif':'italic 19px Georgia,serif',cb:()=>setDiff(i)});
    if(sel){ctx.strokeStyle=hot?`rgba(255,96,64,${.95*a})`:`rgba(255,196,120,${.9*a})`;ctx.lineWidth=2;const w=ctx.measureText(d.name).width;ctx.beginPath();ctx.moveTo(x-w/2,439);ctx.lineTo(x+w/2,439);ctx.stroke();}});
  ctx.font='italic 13.5px Georgia,serif';ctx.fillStyle=lt(.58);ctx.textAlign='center';ctx.fillText(DIFF.blurb,W/2,463);

  let y=516;
  [['levels',openSelect],['wardrobe',openWardrobe],['statistics',openStats],['how to play',openHelp],['prologue',()=>Prologue.start()]].forEach(([n,cb],i)=>textButton(n,W/2+(i-2)*172,y,{alpha:a,cb}));
  y=570;const sm='italic 16px Georgia,serif';
  [[`music  ${Save.d.music?'on':'off'}`,()=>setMusic(!Save.d.music)],[`sound  ${Save.d.sfx?'on':'off'}`,()=>setSfx(!Save.d.sfx)],[`vibration  ${Save.d.hap?'on':'off'}`,()=>{Save.d.hap=Save.d.hap?0:1;Save.write();haptic(30);}],
   [`graphics  ${GFX[Save.d.gfx|0].name}`,()=>setGfx((Save.d.gfx|0)+1)],[`controls  ${Save.d.ctrl?'swipe only':'buttons + swipe'}`,()=>{Save.d.ctrl=Save.d.ctrl?0:1;Save.write();}]]
    .forEach(([n,cb],i)=>textButton(n,W/2+[-390,-235,-70,110,335][i],y,{alpha:a,font:sm,cb}));

  if(Save.gift){ctx.textAlign='center';ctx.font='italic 16px Georgia,serif';ctx.fillStyle=`rgba(255,216,150,${(.7+.25*Math.sin(T*3))*a})`;ctx.fillText(`the wood is glad you came  ·  +${Save.gift} glimmers  ·  day ${Save.d.stats.streak}`,W/2,626);}
  ctx.font='13px Georgia,serif';ctx.fillStyle=lt(.62);ctx.textAlign='right';
  const s0=`${Save.d.glim} glimmers`,s1=`${Save.starTotal()} / ${LEVELS.length*3}`,s2=`${Save.total()} / ${LEVELS.length*3} embers`;
  ctx.fillText(s2,W-34,H-28);const w2=ctx.measureText(s2).width;diamond(W-34-w2-12,H-32,3.5,true,a);
  ctx.fillText(s1,W-34-w2-40,H-28);const w1=ctx.measureText(s1).width;star(W-34-w2-40-w1-12,H-32,6,true,a);
  ctx.fillStyle=`rgba(255,220,160,${.85*a})`;ctx.fillText(s0,W-34-w2-w1-76,H-28);
  ctx.textAlign='left';ctx.fillStyle=lt(.4);
  const st=Save.d.stats;ctx.fillText(`v${VERSION}${RELEASE?'':' test'}   ·   ${st.streak>1?`day streak ${st.streak}   ·   `:''}${fmtLong(st.time)} in the wood`,34,H-28);
}
function setDiff(i){Save.d.diff=i;DIFF=DIFFS[i];Save.write();Track.difficulty();}
// Google Play wants the policy reachable from inside the game. In the app, Capacitor hands an outside address to the phone's browser.
function openPolicy(){if(window.Capacitor)location.href=POLICY_URL;else window.open(POLICY_URL,'_blank','noopener');}
// asked once, before any play data leaves the phone, where the law wants a clear yes
function drawAsk(){
  uiFrame('ask');ctx.fillStyle='rgba(4,5,8,.8)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
  ctx.font='300 38px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.95)';ctx.fillText('may the wood learn from your steps?',W/2,220);
  ctx.font='italic 18px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.75)';
  ['Ashwood can send play data to its maker through Google Firebase:','which levels you play, where you fall, your kind of phone and your country.','It never asks for your name. You can change this at any time under statistics.'].forEach((l,i)=>ctx.fillText(l,W/2,280+i*30));
  textButton('yes, share play data',W/2-170,430,{cb:()=>Track.choose(true)});textButton('no, thank you',W/2+170,430,{cb:()=>Track.choose(false)});
  textButton('privacy policy',W/2,500,{cb:openPolicy,font:'italic 17px Georgia,serif'});
}

/* ---------- wardrobe: flames and scarves for glimmers ---------- */
function wear(kind,i){
  const list=kind==='flame'?FLAMES:SCARVES,k=kind+i;
  if(!list[i].cost||Save.d.own[k]){Save.d[kind]=i;Save.write();return;}
  if(Save.d.glim<list[i].cost){sfx('lampOff');UI.no=1;return;}
  Save.d.glim-=list[i].cost;Save.d.own[k]=1;Save.d[kind]=i;Save.write();sfx('ember');P.joy=2;UI.yes=1;Track.ev('wardrobe_buy',{item:list[i].name,kind,cost:list[i].cost});
}
function drawWardrobe(){
  uiFrame('wardrobe');ctx.fillStyle='rgba(4,5,8,.74)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.95)';ctx.font='300 38px Georgia,serif';ctx.fillText('the wardrobe',W/2,66);
  UI.no=Math.max(0,(UI.no||0)-.02);UI.yes=Math.max(0,(UI.yes||0)-.012);
  ctx.font='italic 17px Georgia,serif';ctx.fillStyle=UI.no>0?`rgba(255,140,110,.95)`:'rgba(255,220,160,.9)';ctx.fillText(UI.no>0?'not enough glimmers yet':`${Save.d.glim} glimmers  ·  gather them along every path`,W/2,96);
  { // the wanderer, large, trying things on
    const bx=230,by=420,fc=FLAMES[flameI()].col;ctx.globalCompositeOperation='screen';glowAt(SPR.flame[flameI()],bx+52,by-50,210+90*UI.yes,.8);ctx.globalCompositeOperation='source-over';
    const keep={x:P.x,y:P.y,vx:P.vx,on:P.on,face:P.face,scarf:P.scarf,rope:P.rope,zip:P.zip,kneel:P.kneel,joy:P.joy,dead:P.dead,inv:P.inv,sq:P.sq,vy:P.vy,phase:P.phase,fear:P.fear,noLantern:P.noLantern},ln={x:LN.x,y:LN.y,held:LN.held};
    Object.assign(P,{x:-10,y:-36,vx:0,vy:0,on:true,face:1,rope:null,zip:null,kneel:0,dead:false,inv:0,sq:0,phase:0,fear:0,joy:UI.yes>0?1:0,noLantern:false});
    P.scarf=Array.from({length:7},(_,i)=>({x:-3-i*4.6,y:-22+Math.sin(T*3-i*.7)*i*.9+i*1.1}));LN.held=true;const h=handPos();LN.x=h.x;LN.y=h.y;
    ctx.save();ctx.translate(bx,by);ctx.scale(4.6,4.6);ctx.fillStyle='rgba(20,22,26,.9)';ctx.beginPath();ctx.ellipse(0,1,30,3.4,0,0,TAU);ctx.fill();drawPlayer();drawPlayerEyes();
    ctx.fillStyle=rgba(fc,1);ctx.beginPath();ctx.ellipse(h.x,h.y,2.2,3.2,0,0,TAU);ctx.fill();ctx.restore();Object.assign(P,keep);Object.assign(LN,ln);
  }
  const row=(title,kind,list,y0)=>{ctx.textAlign='left';ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.62)';ctx.fillText(title,440,y0-12);
    list.forEach((q,i)=>{const w=122,x=440+i*(w+8),on=(Save.d[kind]|0)===i,own=!q.cost||Save.d.own[kind+i],f=uiAdd({x,y:y0,w,h:150,cb:()=>wear(kind,i)});
      ctx.fillStyle=f?'rgba(52,44,34,.85)':'rgba(12,13,17,.8)';ctx.fillRect(x,y0,w,150);ctx.strokeStyle=on?'rgba(255,205,140,.95)':f?'rgba(255,205,140,.6)':'rgba(235,235,228,.14)';ctx.lineWidth=on?2:1;ctx.strokeRect(x+.5,y0+.5,w-1,149);
      const mx=x+w/2,my=y0+56;
      if(kind==='flame'){ctx.globalCompositeOperation='screen';glowAt(SPR.flame[i],mx,my,54,own?.95:.4);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=own?1:.5;const s=1+Math.sin(T*8+i)*.05;ctx.fillStyle=rgba(q.col,1);ctx.beginPath();ctx.moveTo(mx,my-22*s);ctx.quadraticCurveTo(mx+17,my+4,mx,my+15);ctx.quadraticCurveTo(mx-17,my+4,mx,my-22*s);ctx.fill();ctx.fillStyle='rgba(255,250,235,.9)';ctx.beginPath();ctx.ellipse(mx,my+5,4,7,0,0,TAU);ctx.fill();}
      else{ctx.globalAlpha=own?1:.5;ctx.strokeStyle=rgba(q.col,1);ctx.lineCap='round';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(mx+26,my-10);ctx.bezierCurveTo(mx+4,my-22+Math.sin(T*3+i)*4,mx-6,my+16,mx-30,my+2+Math.sin(T*3+i+1)*6);ctx.stroke();}
      ctx.globalAlpha=1;ctx.textAlign='center';ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.9)';ctx.fillText(q.name,mx,y0+108);
      ctx.font='13px Georgia,serif';ctx.fillStyle=on?'rgba(255,205,140,.95)':own?'rgba(238,236,226,.5)':Save.d.glim>=q.cost?'rgba(255,220,150,.95)':'rgba(238,236,226,.38)';ctx.fillText(on?'worn':own?'wear':`${q.cost} glimmers`,mx,y0+131);});};
  row('the flame','flame',FLAMES,170);row('the scarf','scarf',SCARVES,390);
  textButton('‹  back',90,H-26,{cb:toTitle,font:'italic 19px Georgia,serif'});
  if(Ads.canGift())textButton(`watch an ad  ·  +${ADS.gift} glimmers`,W/2,H-60,{cb:()=>Ads.gift()});
}

/* ---------- level select ---------- */
function drawTile(i,x,y,w,h,f,lock){
  const lv=LEVELS[i],cur=i===Save.d.cur;
  ctx.fillStyle=f?'rgba(40,36,30,.78)':'rgba(10,10,12,.58)';ctx.fillRect(x,y,w,h);
  ctx.strokeStyle=f?'rgba(255,205,140,.8)':cur?'rgba(235,235,228,.42)':'rgba(235,235,228,.14)';ctx.lineWidth=f?1.6:1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
  if(f){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,x+w/2,y+h/2,w*.7,.18);ctx.globalCompositeOperation='source-over';}
  ctx.textAlign='left';
  if(lock){
    ctx.fillStyle='rgba(235,235,228,.22)';ctx.font='300 24px Georgia,serif';ctx.fillText(ROMAN[i],x+12,y+32);
    const lx=x+w-22,ly=y+22;ctx.strokeStyle='rgba(235,235,228,.3)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(lx,ly-4,5,PI,0);ctx.stroke();ctx.fillStyle='rgba(235,235,228,.3)';ctx.fillRect(lx-7,ly-4,14,10);
    ctx.font='italic 12px Georgia,serif';ctx.fillStyle='rgba(235,235,228,.22)';ctx.fillText(lv.bossLevel?'a guardian':'not yet walked',x+12,y+h-14);
    return;
  }
  ctx.fillStyle=f?'rgba(255,236,206,.98)':'rgba(238,236,226,.86)';ctx.font='300 24px Georgia,serif';ctx.fillText(ROMAN[i],x+12,y+32);
  ctx.font='italic 12px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.74)';ctx.fillText(lv.name,x+12,y+h-32);
  for(let k=0;k<3;k++)diamond(x+17+k*14,y+h-14,3.2,Save.has(i,k));
  const s=Save.stars(i);for(let k=0;k<3;k++)star(x+w-46+k*15,y+h-14,5.2,k<s);
  const b=Save.bestOf(i);
  if(b){ctx.textAlign='right';ctx.font='11px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.45)';ctx.fillText(fmtTime(b.t),x+w-10,y+20);}
  if(lv.bossLevel){const k=.6+.3*Math.sin(T*3+i),ex=x+w-34,ey=y+h/2-8;ctx.globalCompositeOperation='screen';glowAt(SPR.flare,ex,ey,34,.55*k);ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(255,96,64,${k})`;for(const d of[-7,7]){ctx.beginPath();ctx.moveTo(ex+d*1.5,ey-4);ctx.quadraticCurveTo(ex+d*.6,ey-3,ex+d*.35,ey+3);ctx.quadraticCurveTo(ex+d*1.3,ey+4,ex+d*1.5,ey-4);ctx.fill();}}
  if(cur){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,x+w-16,y+h/2-4,14,.8+.2*Math.sin(T*4));ctx.globalCompositeOperation='source-over';}
}
function drawSelect(){
  uiFrame('select');const pg=UI.page=clamp(UI.page|0,0,1);
  ctx.fillStyle='rgba(4,5,8,.72)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.92)';ctx.font='300 36px Georgia,serif';ctx.fillText('the wood',W/2,52);
  ctx.font='italic 14px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';
  ctx.fillText(`${Save.cleared()} of ${LEVELS.length} paths walked   ·   ${Save.starTotal()} stars   ·   ${Save.total()} embers   ·   ${Object.keys(Save.d.bosses).length} of ${CHAPTERS.length} guardians`,W/2,78);
  const tw=172,th=94,gap=13,x0=(W-(6*tw+5*gap))/2;
  for(let r=0;r<4;r++){const ci=pg*4+r,c=CHAPTERS[ci],y=126+r*134;
    ctx.textAlign='left';ctx.font='italic 14px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.62)';ctx.fillText(`chapter ${ROMAN[ci]}  ·  ${c.name}`,x0,y-9);
    chapterLevels(ci).forEach((i,j)=>{const x=x0+j*(tw+gap),lock=i>Save.open(),f=uiAdd({x,y,w:tw,h:th,cb:()=>startLevel(i),dis:lock});drawTile(i,x,y,tw,th,f,lock);});}
  textButton('‹  back',90,H-26,{cb:toTitle,font:'italic 19px Georgia,serif'});
  textButton(pg?'‹  chapters I – IV':'chapters V – VIII  ›',W/2,H-26,{cb:()=>{UI.page=1-pg;UI.focus=0;},font:'italic 19px Georgia,serif'});
}

/* ---------- statistics ---------- */
function milestones(){
  const st=Save.d.stats,ch1=chapterLevels(0).every(i=>Save.bestOf(i));
  return[
    ['first light','reach the light once',Save.cleared()>=1],
    ['the grey edge','walk all of chapter I',ch1],
    ['ember keeper','find 30 embers',Save.total()>=30],
    ['rope dancer','swing on 25 ropes',st.ropes>=25],
    ['ferryman','cross the river 10 times',st.boats>=10],
    ['giant feller','defeat 4 guardians',Object.keys(Save.d.bosses).length>=4],
    ['shadow breaker','drive back 25 foes',st.repel>=25],
    ['golden run','gather 30 glimmers in one chain',st.chain>=30],
    ['heart of the wood','break the last Warden',!!Save.d.done],
    ['wanderer','spend an hour in the wood',st.time>=3600]
  ];
}
function drawStats(){
  uiFrame('stats');
  ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.92)';ctx.font='300 36px Georgia,serif';ctx.fillText('your journey',W/2,62);
  ctx.font='italic 13px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.45)';ctx.fillText(Track.plug&&Track.allowed()?'your progress is kept on this device  ·  play data is shared to improve the game':'kept only on this device',W/2,86);
  const st=Save.d.stats,N=LEVELS.length;
  const cards=[
    ['levels walked',`${Save.cleared()} / ${N}`],['stars',`${Save.starTotal()} / ${N*3}`],['embers',`${Save.total()} / ${N*3}`],['time in the wood',fmtLong(st.time)],
    ['falls',`${Save.d.deaths}`],['guardians broken',`${st.bosses}`],['flares thrown',`${st.flares}`],['foes driven back',`${st.repel}`],
    ['ropes swung',`${st.ropes}`],['river crossings',`${st.boats}`],['longest glimmer chain',`${st.chain}`],['day streak',`${st.streak}  ·  best ${st.bestStreak}`]
  ];
  const cw=262,chh=70,gx=14,x0=(W-(4*cw+3*gx))/2;
  cards.forEach(([k,v],i)=>{const x=x0+(i%4)*(cw+gx),y=110+((i/4)|0)*(chh+12);
    panel(x,y,cw,chh,.5);ctx.textAlign='left';ctx.font='italic 13px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';ctx.fillText(k,x+16,y+24);
    ctx.font='300 25px Georgia,serif';ctx.fillStyle='rgba(255,236,206,.95)';ctx.fillText(v,x+16,y+55);});
  ctx.textAlign='center';ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';ctx.fillText('milestones',W/2,376);
  const ms=milestones(),mw=226,mh=58,mx0=(W-(5*mw+4*10))/2;
  ms.forEach(([n,d,ok],i)=>{const x=mx0+(i%5)*(mw+10),y=392+((i/5)|0)*(mh+10);
    ctx.fillStyle=ok?'rgba(60,44,24,.6)':'rgba(10,10,12,.5)';ctx.fillRect(x,y,mw,mh);
    ctx.strokeStyle=ok?'rgba(255,205,140,.6)':'rgba(235,235,228,.12)';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,mw-1,mh-1);
    star(x+22,y+mh/2,8,ok);
    ctx.textAlign='left';ctx.font='italic 15px Georgia,serif';ctx.fillStyle=ok?'rgba(255,230,196,.95)':'rgba(238,236,226,.55)';ctx.fillText(n,x+40,y+25);
    ctx.font='12px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.42)';ctx.fillText(d,x+40,y+44);});
  ctx.textAlign='center';ctx.font='italic 14px Georgia,serif';ctx.fillStyle='rgba(255,214,160,.7)';
  ctx.fillText(`${ms.filter(m=>m[2]).length} of ${ms.length} milestones`,W/2,555);
  textButton('‹  back',90,H-26,{cb:toTitle,font:'italic 19px Georgia,serif'});
  textButton('privacy policy',290,H-26,{cb:openPolicy,font:'italic 17px Georgia,serif'});
  if(Track.plug)textButton(`share play data  ${Track.allowed()?'on':'off'}`,W-150,H-26,{cb:()=>Track.choose(!Track.allowed()),font:'italic 17px Georgia,serif'});
  if(Ads.privacy)textButton('ad privacy',W-150,H-72,{cb:()=>calm(Ads.plug.showPrivacyOptionsForm()),font:'italic 17px Georgia,serif'});
  textButton('play',W/2,H-40,{cb:()=>startLevel(continueIndex())});
}

/* ---------- how to play (also the first-level tip) ---------- */
function keycap(t,x,y){ctx.font='13px Georgia,serif';const w=Math.max(26,ctx.measureText(t).width+14);
  ctx.strokeStyle='rgba(20,20,18,.7)';ctx.lineWidth=1.3;ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y-17,w,24,5);else ctx.rect(x,y-17,w,24);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(14,14,12,.92)';ctx.textAlign='center';ctx.fillText(t,x+w/2,y);return x+w+6;}
function helpRows(){
  if(isTouch)return[
    [['slide & hold'],'on the left half  ⟷  walk  ·  release to stop'],
    [['swipe up'],'on the right half  —  jump  (keep holding for a higher jump)'],
    [['press & hold'],'the right half  —  H : pull crates, throw levers'],
    [['tap'],'the right half  —  set down or lift the lantern'],
    [['swipe down'],'on the right half  —  throw a flare, where there are foes'],
    [['◀','▶','▲','H','◉','✸'],Save.d.ctrl?'buttons are hidden — switch “controls” on the home screen':'the same moves on buttons, if you prefer']
  ];
  return[
    [['←','→'],'or  A  D  —  walk'],
    [['space'],'or  W  ↑  —  jump  (hold for a higher jump)'],
    [['H'],'hold beside a crate to pull it  ·  press by a lever to throw it'],
    [['F'],'set down or lift the lantern  ·  hang it on a hook'],
    [['G'],'throw a flare — it scares crawlers, banishes shades, burns thieves'],
    [['R','P','M'],'back to the resting place  ·  pause  ·  mute']
  ];
}
function parchment(x,y,w,h,a=1){
  ctx.fillStyle=`rgba(222,220,210,${.95*a})`;ctx.fillRect(x,y,w,h);
  ctx.strokeStyle=`rgba(255,214,160,${.6*a})`;ctx.lineWidth=1.5;ctx.strokeRect(x+5.5,y+5.5,w-11,h-11);
}
function drawHelpPanel(y0,a=1){
  const pw=760,px=(W-pw)/2;parchment(px,y0,pw,330,a);
  ctx.textAlign='center';ctx.font='300 30px Georgia,serif';ctx.fillStyle=`rgba(12,12,10,${a})`;ctx.fillText('how to walk the wood',W/2,y0+48);
  ctx.font='italic 14px Georgia,serif';ctx.fillStyle=`rgba(12,12,10,${.6*a})`;ctx.fillText('carry the flame east, to the light at the end of every path',W/2,y0+72);
  helpRows().forEach(([keys,txt],i)=>{const y=y0+116+i*36;let x=px+40;ctx.globalAlpha=a;
    for(const k of keys)x=keycap(k,x,y);
    ctx.textAlign='left';ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(14,14,12,.85)';ctx.fillText(txt,Math.max(x+8,px+210),y);ctx.globalAlpha=1;});
}
function drawHelp(){
  uiFrame('help');
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,W,H);
  drawHelpPanel(130);
  ctx.textAlign='center';ctx.font='italic 15px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';
  ctx.fillText('rest at the stone cairns  ·  three embers hide on every path  ·  guardians fall when you land on them from above',W/2,500);
  textButton('‹  back',90,H-26,{cb:toTitle,font:'italic 19px Georgia,serif'});
  textButton('play',W/2,H-60,{cb:()=>startLevel(continueIndex())});
}

/* ---------- one-time tips (the game waits underneath) ---------- */
function drawTip(){
  const a=clamp(TIP.t*3,0,1);
  ctx.fillStyle=`rgba(0,0,0,${.5*a})`;ctx.fillRect(0,0,W,H);
  if(TIP.k==='controls')drawHelpPanel(150,a);
  else{
    const pw=700,px=(W-pw)/2,y0=170;parchment(px,y0,pw,300,a);ctx.globalAlpha=a;
    const k=TIP.k,ink='rgba(12,12,10,';
    const fake={x:px+120,y:y0+200,face:1,alert:1,fear:0,legs:T*2,w:42,h:22,blink:1};
    if(k==='foe'){Types.crawl.draw(fake,L);}
    else{ctx.save();ctx.translate(px+130,y0+250);ctx.scale(.62,.62);Types.warden.draw({x:60,y:0,t:T,on:true,fade:1,stun:0},L);ctx.restore();}
    ctx.textAlign='left';ctx.font='300 30px Georgia,serif';ctx.fillStyle=ink+'1)';
    ctx.fillText(k==='foe'?'a hollow crawler':'the Warden',px+230,y0+60);
    const lines=k==='foe'?[
      'It rushes you when it sees you — your small lantern',
      'does not frighten it. Jump clean over it, or throw a flare:',
      '',
      'a burning flare sends crawlers fleeing and banishes shades.',
      'Flares refill at every resting place.']:[
      'The thing that put the fires out. It follows you east.',
      'Keep moving — it is slower than you when you run.',
      '',
      'A flare in its path stuns it and drives it back.',
      'It will not walk in the pale light of the old lamps.'];
    ctx.font='italic 16px Georgia,serif';ctx.fillStyle=ink+'.8)';lines.forEach((l,i)=>ctx.fillText(l,px+230,y0+100+i*26));
    let x=px+230,y=y0+100+2*26;
    if(isTouch){ctx.font='italic 15px Georgia,serif';ctx.fillStyle=ink+'.9)';ctx.fillText(Save.d.ctrl?'swipe down on the right half':'tap  ✸  or swipe down on the right half',x,y);}
    else{x=keycap('G',x,y);ctx.textAlign='left';ctx.font='italic 15px Georgia,serif';ctx.fillStyle=ink+'.9)';ctx.fillText('throws a flare ahead of you',x+4,y);}
    ctx.globalAlpha=1;
  }
  if(TIP.t>.45){ctx.textAlign='center';ctx.font='italic 16px Georgia,serif';ctx.fillStyle=`rgba(238,236,226,${.5+.3*Math.sin(T*3)})`;ctx.fillText(isTouch?'tap to continue':'press any key to continue',W/2,H-70);}
}

/* ---------- pause ---------- */
function drawPause(){
  uiFrame('pause');
  ctx.fillStyle='rgba(0,0,0,.62)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.92)';ctx.font='300 50px Georgia,serif';ctx.fillText('paused',W/2,190);
  ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';ctx.fillText(`${ROMAN[LI]}  ·  ${L.name}   ·   ${DIFF.name}`,W/2,222);
  let y=290;
  textButton('resume',W/2,y,{cb:resumeGame});y+=46;
  textButton('return to the resting place',W/2,y,{cb:()=>{resumeGame();die();}});y+=46;
  textButton('begin the level again',W/2,y,{cb:()=>startLevel(LI)});y+=46;
  textButton('levels',W/2,y,{cb:openSelect});y+=46;
  textButton('home',W/2,y,{cb:toTitle});y+=54;
  const sm='italic 17px Georgia,serif';
  textButton(`music  ${Save.d.music?'on':'off'}`,W/2-300,y,{font:sm,cb:()=>setMusic(!Save.d.music)});
  textButton(`sound  ${Save.d.sfx?'on':'off'}`,W/2-120,y,{font:sm,cb:()=>setSfx(!Save.d.sfx)});
  textButton(`graphics  ${GFX[Save.d.gfx|0].name}`,W/2+60,y,{font:sm,cb:()=>setGfx((Save.d.gfx|0)+1)});
  textButton(`controls  ${Save.d.ctrl?'swipe':'buttons'}`,W/2+260,y,{font:sm,cb:()=>{Save.d.ctrl=Save.d.ctrl?0:1;Save.write();}});
  if(Ads.canSkip())textButton('watch an ad  ·  skip to the next resting place',W/2,y+58,{cb:()=>Ads.skip()});
  ctx.font='13px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.32)';ctx.textAlign='center';
  ctx.fillText(isTouch?'slide to walk · swipe up to jump · hold right side = H · tap right side = lantern · swipe down = flare':'←→ / AD walk   space jump   hold H pull / use   F lantern   G flare   R rest   M mute',W/2,H-26);
}

/* ---------- level complete ---------- */
function drawClear(){
  if(clearT<1.1){UI.btns=[];return;}
  uiFrame('clear');
  const a=clamp((clearT-1.1)*2.5,0,1);
  ctx.fillStyle=`rgba(0,0,0,${.5*a})`;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=a;
  panel(W/2-280,150,560,410,.55);
  ctx.textAlign='center';ctx.fillStyle='rgba(238,236,226,.55)';ctx.font='italic 15px Georgia,serif';ctx.fillText(`chapter ${ROMAN[L.ch]}  ·  ${CHAPTERS[L.ch].name}`,W/2,192);
  ctx.fillStyle='rgba(238,236,226,.95)';ctx.font='300 38px Georgia,serif';ctx.fillText(`${ROMAN[LI]}  ·  ${L.name}`,W/2,238);
  ctx.font='italic 17px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';ctx.fillText(`${L.def.bossLevel?'guardian broken':'passed'}  ·  ${DIFF.name}`,W/2,266);
  // stars pop in one by one
  for(let k=0;k<3;k++){const t0=1.5+k*.32,e=clamp((clearT-t0)*4,0,1),got=k<L.stars;
    if(got&&e>0&&!(L.starSnd>k)){L.starSnd=k+1;sfx('star',null,.8+k*.1);}
    const s=got?20*(e<1?1+Math.sin(e*PI)*.5:1):18;
    if(got&&e>0){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,W/2+(k-1)*58,318,50*e,.6*e);ctx.globalCompositeOperation='source-over';}
    star(W/2+(k-1)*58,318,s,got&&e>0,a);}
  ctx.font='12px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.42)';
  ctx.fillText('reach the light   ·   all three embers   ·   fall at most once',W/2,358);
  ctx.font='16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.82)';
  ctx.fillText(`${fmtTime(L.time)}   ·   ${deaths} ${deaths===1?'fall':'falls'}`,W/2,392);
  const em=L.objs.ember;for(let k=0;k<em.length;k++){const e=em[k];diamond(W/2-24+k*24,416,5,e.taken||Save.has(LI,k),e.taken?1:.5);}
  const notes=[];if(L.glim)notes.push(`${L.glim} glimmers`);if(L.fresh)notes.push(`${L.fresh} new ${L.fresh===1?'ember':'embers'} found`);if(L.newBest)notes.push('a new best time');
  if(notes.length){ctx.font='italic 14px Georgia,serif';ctx.fillStyle=`rgba(255,205,140,${.7+.3*Math.sin(T*4)})`;ctx.fillText(notes.join('   ·   '),W/2,446);}
  ctx.globalAlpha=1;
  if(clearT>1.4){
    const next=LEVELS[LI+1],nc=next&&next.ch!==L.ch;
    if(next)textButton(nc?`on to chapter ${ROMAN[next.ch]}  ›`:'onward  ›',W/2,494,{cb:()=>Ads.onward(LI+1,()=>startLevel(LI+1)),alpha:a});
    else textButton('what lies beyond  ›',W/2,494,{cb:openSoon,alpha:a});
    textButton('again',W/2-170,540,{cb:()=>startLevel(LI),alpha:a,font:'italic 18px Georgia,serif'});
    textButton('levels',W/2,540,{cb:openSelect,alpha:a,font:'italic 18px Georgia,serif'});
    textButton('home',W/2+170,540,{cb:toTitle,alpha:a,font:'italic 18px Georgia,serif'});
    if(Ads.canDouble())textButton(`watch an ad  ·  double your ${L.glim} glimmers`,W/2,600,{cb:()=>Ads.double(),alpha:a,font:'italic 19px Georgia,serif'});
    else if(L.doubled){ctx.textAlign='center';ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(255,216,150,.85)';ctx.fillText(`glimmers doubled  ·  +${L.doubled}`,W/2,600);}
  }
}

/* ---------- after the last level ---------- */
function drawSoon(){
  uiFrame('soon');
  const a=clamp(UI.t*1.5,0,1);
  ctx.fillStyle=`rgba(0,0,0,${.62*a})`;ctx.fillRect(0,0,W,H);ctx.globalAlpha=a;
  ctx.globalCompositeOperation='screen';glowAt(SPR.warm,W/2,200,160+10*Math.sin(T*2),.5);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='rgba(255,236,200,.95)';ctx.beginPath();ctx.arc(W/2,200,3,0,TAU);ctx.fill();
  ctx.textAlign='center';ctx.font='italic 16px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.6)';ctx.fillText('the road is walked  ·  try it on extreme',W/2,270);
  ctx.font='300 46px Georgia,serif';ctx.fillStyle='rgba(255,240,214,.95)';ctx.fillText('new paths are coming soon',W/2,330);
  ctx.font='italic 18px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.72)';
  ctx.fillText('Every guardian is broken, and the Heart-tree burns again.',W/2,374);
  ctx.fillText('Keep the flame close — new levels are on their way.',W/2,400);
  ctx.font='14px Georgia,serif';ctx.fillStyle='rgba(238,236,226,.5)';
  ctx.fillText(`${Save.cleared()} of ${LEVELS.length} levels   ·   ${Save.starTotal()} of ${LEVELS.length*3} stars   ·   ${Save.total()} of ${LEVELS.length*3} embers   ·   ${fmtLong(Save.d.stats.time)}`,W/2,444);
  ctx.globalAlpha=1;
  textButton('home',W/2-160,520,{cb:toTitle,alpha:a});
  textButton('levels',W/2,520,{cb:openSelect,alpha:a});
  textButton('statistics',W/2+160,520,{cb:openStats,alpha:a});
}

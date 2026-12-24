/* ---------- render/player.js : the little hooded wanderer ----------
   A big soft hood with a drooping tip, a stub of a cloak, short quick legs and two large bright eyes.
   The body is drawn with the world; the scarf, eyes and blush are drawn after the darkness, so you can
   always find yourself. The face shows how it feels: happy after a find, wide-eyed when afraid.     */
const PSX=1.2,PSY=1.24;
function playerPose(){
  const run=P.on?clamp(Math.abs(P.vx)/200,0,1):0,kn=P.kneel*9,hang=!!(P.rope||P.zip);
  return{d:P.face,cx:P.x+P.w/2,by:P.y+P.h,run,kn,hang,s:Math.sin(P.phase)*run,sx:PSX*(1+P.sq*.55),sy:PSY*(1-P.sq),
    sw:clamp(-P.vx*.018,-5,5)+(P.on?0:clamp(-P.vy*.004,-3,3)),t0:P.y+(P.on?Math.abs(Math.sin(P.phase))*run*2+Math.sin(T*2.4)*.35:0)+kn};
}
function drawPlayer(){
  if(P.dead)return;
  if(P.inv>0&&P.inv<5&&(T*18|0)%2)ctx.globalAlpha=.45;
  const{d,cx,by,run,kn,hang,s,sx,sy,sw,t0}=playerPose();
  ctx.fillStyle=ctx.strokeStyle='#050506';ctx.lineCap='round';ctx.lineJoin='round';
  ctx.save();ctx.translate(cx,by);ctx.scale(sx,sy);if(P.zip)ctx.rotate(-.2*d);else if(!P.on&&P.launch&&P.vy<0)ctx.rotate(d*.08);ctx.translate(-cx,-by);
  // legs and little boots
  ctx.lineWidth=4;const leg=(x0,y0,x1,y1)=>{ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.beginPath();ctx.ellipse(x1+d*1.6,y1-.4,3.6,2.3,0,0,TAU);ctx.fill();};
  if(hang){const q=Math.sin(P.phase)*3.4;leg(cx-2.5,by-12,cx-3+q,by-1);leg(cx+2.5,by-12,cx+2-q,by-2);}
  else if(kn>.4){leg(cx-2,by-13+kn,cx-d*10,by-1);leg(cx+2,by-13+kn,cx+d*4,by-1);}
  else if(P.on){leg(cx-3,by-12,cx-3+s*8.5,by-1.4-Math.max(0,s)*3);leg(cx+3,by-12,cx+3-s*8.5,by-1.4-Math.max(0,-s)*3);}
  else{leg(cx-3,by-12,cx-5*d,by-4);leg(cx+3,by-12,cx+5*d,by-7);}
  // cloak
  ctx.beginPath();ctx.moveTo(cx-6,t0+13);ctx.quadraticCurveTo(cx-10+sw*.3,t0+20,cx-11.5+sw,by-9+kn*.5);
  for(const[hx,hy]of[[-11.5,0],[-7,3],[-3,.4],[1,3.2],[5,.4],[9,2.6],[11.5,0]])ctx.lineTo(cx+hx+sw,by-9+kn*.5+hy+Math.sin(T*8+hx)*.6);
  ctx.quadraticCurveTo(cx+10+sw*.3,t0+20,cx+6,t0+13);ctx.closePath();ctx.fill();
  // the hood: a round head with a soft tip that lags behind
  const tip=sw*2.2+Math.sin(T*3.1)*1.1,ty=clamp(P.vy*.006,-6,6);
  ctx.beginPath();ctx.ellipse(cx+d*1.2,t0+6.5,12.2,11.4,0,0,TAU);ctx.fill();
  ctx.beginPath();ctx.moveTo(cx+d*6,t0-4.4);ctx.quadraticCurveTo(cx-d*6,t0-10,cx-d*15+tip,t0-5-ty);ctx.quadraticCurveTo(cx-d*19+tip*1.3,t0-2-ty,cx-d*18+tip*1.4,t0+3-ty);ctx.quadraticCurveTo(cx-d*14+tip,t0+2-ty,cx-d*10,t0+11);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(cx-d*18.5+tip*1.45,t0+4.4-ty,2.5,0,TAU);ctx.fill();
  P.eye={x:cx+(d*5.2)*sx,y:by+(t0+7.6-by)*sy,d,s:sx,neck:[cx-d*1,by+(t0+16-by)*sy],hood:[cx+d*1.2*sx,by+(t0+6.5-by)*sy,12.2*sx,11.4*sy]};
  ctx.lineWidth=3.2;
  if(hang){ctx.beginPath();ctx.moveTo(cx-d*2,t0+13);ctx.lineTo(cx,P.y-3);ctx.stroke();}
  if(!P.noLantern&&LN.held){
    const hp=handPos();ctx.beginPath();ctx.moveTo(cx+d*3,t0+16);ctx.lineTo(hp.hx,hp.hy);ctx.stroke();ctx.restore();
    ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx+(hp.hx-cx)*sx,by+(hp.hy-by)*sy);ctx.lineTo(hp.x,hp.y-5.5);ctx.stroke();drawLanternBody(hp.x,hp.y);
  }else{if(!hang){ctx.beginPath();ctx.moveTo(cx+d*3,t0+16);ctx.lineTo(cx+d*8,t0+24-P.kneel*4+s*2);ctx.stroke();}ctx.restore();}
  ctx.globalAlpha=1;
}
function drawPlayerEyes(){
  if(P.dead||!P.eye)return;
  const e=P.eye,col=SCARVES[clamp(Save.d.scarf|0,0,SCARVES.length-1)].col,lit=1-L.dark*.35;
  // scarf
  const sc=P.scarf;ctx.lineCap='round';ctx.lineJoin='round';
  for(const[o,k]of[[1.4,.55],[0,1]]){ctx.strokeStyle=rgba(col.map(v=>v*lit*k|0),1);for(let i=1;i<sc.length;i++){ctx.lineWidth=Math.max(1.6,6-i*.55);ctx.beginPath();ctx.moveTo(sc[i-1].x,sc[i-1].y+o);ctx.lineTo(sc[i].x,sc[i].y+o);ctx.stroke();}
    ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(e.neck[0]-7.4,e.neck[1]-1+o);ctx.quadraticCurveTo(e.neck[0],e.neck[1]+3.4+o,e.neck[0]+7.8,e.neck[1]-1+o);ctx.stroke();}
  // the lantern's warmth along the edge of the hood
  if(!P.noLantern){const[hx,hy,rx,ry]=e.hood,an=Math.atan2(LN.y-hy,LN.x-hx),dd=dist(LN.x,LN.y,hx,hy),k=clamp(1-dd/220,0,1);
    if(k>0){ctx.strokeStyle=rgba(FLAMES[flameI()].col,.7*k);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(hx,hy,rx-.6,ry-.6,0,an-.95,an+.95);ctx.stroke();}}
  if(state==='intro'&&P.kneel>.5)return;
  const blink=((T+.7)%3.7)<.12,happy=P.joy>0||state==='clear',scared=P.fear>.1||shadeNear>.35,x0=e.x+(P.on?0:e.d*.6),y=e.y+clamp(P.vy*.0025,-1.6,2);
  for(const o of[-4.3,4]){const x=x0+o*(o*e.d<0?.86:1);
    ctx.fillStyle=ctx.strokeStyle='rgba(255,243,218,.97)';
    if(happy){ctx.lineWidth=1.9;ctx.beginPath();ctx.arc(x,y+1.4,2.7,PI*1.08,PI*1.92);ctx.stroke();}
    else if(blink)ctx.fillRect(x-2.2,y-.4,4.4,1.1);
    else{const k=scared?1.22:1;ctx.beginPath();ctx.ellipse(x,y,2.35*k,3.2*k,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(28,18,14,.92)';ctx.beginPath();ctx.ellipse(x+e.d*.7,y+.4,scared?.75:1.25,scared?1:1.8,0,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x+e.d*.2-.5,y-1.5,1.1,1.1);}
    ctx.fillStyle=`rgba(255,120,100,${happy?.6:.3})`;ctx.beginPath();ctx.ellipse(x+Math.sign(o)*1.6,y+4.6,2,1.05,0,0,TAU);ctx.fill();}
}

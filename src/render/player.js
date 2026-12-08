/* ---------- render/player.js : the hooded wanderer, scarf, lantern ----------
   Drawn a little taller than its hitbox (PSX × PSY from the feet), with a big soft hood and two
   small glowing eyes that blink, drawn after the darkness so you can always find yourself.   */
const PSX=1.08,PSY=1.17;
function drawPlayer(){
  if(P.dead)return;
  const d=P.face,cx=P.x+P.w/2,by=P.y+P.h,kn=P.kneel*9;
  ctx.fillStyle=ctx.strokeStyle='#040404';ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=1;i<P.scarf.length;i++){ctx.lineWidth=Math.max(1,4.2-i*.45);ctx.beginPath();ctx.moveTo(P.scarf[i-1].x,P.scarf[i-1].y);ctx.lineTo(P.scarf[i].x,P.scarf[i].y);ctx.stroke();}
  ctx.save();
  const sx=PSX*(1+P.sq*.55),sy=PSY*(1-P.sq);ctx.translate(cx,by);ctx.scale(sx,sy);ctx.translate(-cx,-by);
  const run=P.on?clamp(Math.abs(P.vx)/200,0,1):0,s=Math.sin(P.phase)*run;
  ctx.lineWidth=3.6;ctx.beginPath();
  if(P.rope){const sw=Math.sin(P.phase)*3;ctx.moveTo(cx-2,by-13);ctx.lineTo(cx-3+sw,by);ctx.moveTo(cx+2,by-13);ctx.lineTo(cx+2-sw,by-1);}
  else if(P.kneel>.05){ctx.moveTo(cx-2,by-13+kn);ctx.lineTo(cx-d*10,by-1);ctx.moveTo(cx+2,by-13+kn);ctx.lineTo(cx+d*6,by-4+kn*.4);ctx.lineTo(cx+d*2,by-1);}
  else if(P.on){ctx.moveTo(cx-2,by-13);ctx.lineTo(cx-2+s*8,by-1);ctx.moveTo(cx+2,by-13);ctx.lineTo(cx+2-s*8,by-1);}
  else{ctx.moveTo(cx-2,by-13);ctx.lineTo(cx-5*d,by-4);ctx.moveTo(cx+2,by-13);ctx.lineTo(cx+4*d,by-6);}
  ctx.stroke();
  const sw=clamp(-P.vx*.018,-5,5)+(P.on?0:clamp(-P.vy*.004,-3,3)),t0=P.y+(P.on?Math.abs(Math.sin(P.phase))*run*1.5:0)+kn;
  ctx.beginPath();ctx.moveTo(cx-6,t0+12);ctx.quadraticCurveTo(cx-9+sw*.3,t0+20,cx-11+sw,by-11+kn*.5);
  for(const[hx,hy]of[[-11,0],[-7,3],[-3,0],[1,3],[5,0],[9,2.5],[11,0]])ctx.lineTo(cx+hx+sw,by-11+kn*.5+hy+Math.sin(T*8+hx)*.6);
  ctx.quadraticCurveTo(cx+9+sw*.3,t0+20,cx+6,t0+12);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.ellipse(cx+d*1.5,t0+7.5,9.6,9.8,0,0,TAU);ctx.fill();
  P.eye={x:cx+(cx+d*5-cx)*sx,y:by+(t0+8.5-by)*sy,d,s:sx};
  ctx.beginPath();ctx.moveTo(cx-d*3,t0+1);ctx.quadraticCurveTo(cx-d*13+sw,t0+1,cx-d*18+sw*1.5,t0+11+Math.sin(T*5)*1.2);ctx.lineTo(cx-d*5,t0+14);ctx.closePath();ctx.fill();
  ctx.lineWidth=3;
  if(P.rope){ctx.beginPath();ctx.moveTo(cx-d*2,t0+12);ctx.lineTo(cx,P.y-2);ctx.stroke();}
  if(!P.noLantern&&LN.held){
    const hp=handPos();
    ctx.beginPath();ctx.moveTo(cx+d*3,t0+15);ctx.lineTo(hp.hx,hp.hy);ctx.stroke();
    ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(hp.hx,hp.hy);ctx.lineTo(hp.x,hp.y-5.5);ctx.stroke();
    drawLanternBody(hp.x,hp.y);
  }else if(!P.rope){ctx.beginPath();ctx.moveTo(cx+d*3,t0+15);ctx.lineTo(cx+d*7,t0+25-P.kneel*4);ctx.stroke();}
  ctx.restore();
}

function drawPlayerEyes(){
  if(P.dead||!P.eye||state==='intro'&&P.kneel>.5)return;
  const e=P.eye,blink=((T+.7)%3.7)<.13,a=.82;
  for(const o of[-3,2.6]){const x=e.x+o*e.d*.9,y=e.y;
    ctx.fillStyle=`rgba(255,238,206,${a})`;
    if(blink)ctx.fillRect(x-1.6,y-.3,3.2,.9);
    else{ctx.beginPath();ctx.ellipse(x,y,1.35,1.75,0,0,TAU);ctx.fill();}}
}

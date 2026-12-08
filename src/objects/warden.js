/* ---------- objects/warden.js : b.warden(triggerX, stopX) — the Warden, who put the fires out ----------
   Once you pass triggerX a towering shape rises behind you and follows you east. It is slower
   than you when you keep moving, faster when you dawdle. A burning flare stuns it and drives it
   back. It will not pass stopX (always put a wisp-lamp there: it fears the old light).
   While it is close the music turns grave.                                                     */
defineObject('warden',{
  make:(trig,stop)=>({trig,stop,arm:trig,x:-9999,y:560,on:false,stun:0,fade:0,t:0,step:0,seen:false}),
  reset(w,L,cx){w.on=false;w.x=-9999;w.stun=0;w.fade=0;w.arm=Math.max(w.trig,cx+160);},
  update(w,dt,L){
    w.t+=dt;
    if(!w.on){
      if(state==='play'&&!P.dead&&P.x>w.arm&&P.x<w.stop-250){
        w.on=true;w.x=P.x-760;w.y=P.y+P.h;w.fade=0;sfx('roar',P.x-300);addShake(6);
        if(!w.seen){w.seen=true;maybeTip('warden');}
      }
      return;
    }
    const halt=w.x>=w.stop-2;
    w.fade=clamp(w.fade+(halt?-.5:.9)*dt,0,1);
    if(P.dead||state!=='play')return;
    const gap=P.x-w.x;
    let sp=(gap>560?285:gap>240?172:118)*DIFF.warden;
    const fl=flareNear(w.x-40,w.y-110,LIGHT.flare*1.05);
    if(fl&&w.stun<=0){w.stun=3.4;sfx('wardenHit',w.x);Save.stat('repel');addShake(5);sparks(w.x-40,w.y-120,20,220);}
    if(w.stun>0){w.stun-=dt;sp=-70;}
    w.x=Math.min(w.x+sp*dt,w.stop);
    const s=L.surf(w.x-40),ty=s<9000?Math.min(s,P.y+P.h+120):P.y+P.h;
    w.y=lerp(w.y,ty,Math.min(1,dt*2.5));
    if(sp>0&&!halt){w.step-=dt;if(w.step<=0){w.step=.75;const k=clamp(1-Math.abs(gap)/1100,0,1);if(k>0){sfx('wardenStep',w.x,.35+k*.65);if(k>.55)addShake(1.5*k);}}}
    if(Math.random()<dt*20*w.fade)addPart({x:w.x-rand(20,150),y:w.y-rand(0,200),vx:rand(-40,-10),vy:rand(-30,10),s:rand(6,14),r:0,vr:0,life:rand(.6,1.2),max:1.2,g:-.01,k:'puff'});
  },
  hazard:w=>w.on&&w.stun<=0&&w.fade>.6&&ov(P,{x:w.x-115,y:w.y-210,w:105,h:210}),
  draw(w,L){
    if(!w.on||w.fade<.01)return;
    const x=w.x,y=w.y,t=w.t,a=w.fade*(w.stun>0?.75+.25*Math.sin(t*30):1),lean=w.stun>0?-.12:.06;
    ctx.save();ctx.globalAlpha=a;ctx.translate(x-60,y);ctx.rotate(lean);ctx.fillStyle=ctx.strokeStyle='#030304';ctx.lineCap='round';
    // tattered cloak
    ctx.beginPath();ctx.moveTo(-28,-200);ctx.quadraticCurveTo(-70,-120,-90,0);
    for(let i=0;i<=8;i++){const px=-90+i*21,py=Math.sin(t*4+i*1.3)*7+(i%2?-12:0);ctx.lineTo(px,py);}
    ctx.quadraticCurveTo(70,-110,30,-200);ctx.closePath();ctx.fill();
    // hood and head
    ctx.beginPath();ctx.ellipse(4,-212,30,36,.1,0,TAU);ctx.fill();
    // a crown of dead branches
    ctx.lineWidth=5;ctx.beginPath();
    for(const[s,l]of[[-1,1],[1,1],[-1,.7],[1,.6]]){const bx=s*14,by=-236;ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+s*20*l,by-40*l,bx+s*34*l,by-70*l);ctx.moveTo(bx+s*18*l,by-36*l);ctx.lineTo(bx+s*36*l,by-44*l);}
    ctx.stroke();
    // long arm reaching after you
    const reach=w.stun>0?-.5:Math.sin(t*1.6)*.15+.25;
    ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(20,-170);ctx.quadraticCurveTo(60,-150+reach*40,92,-120+reach*60);ctx.stroke();
    ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(92,-120+reach*60);ctx.lineTo(112+i*2,-128+i*7+reach*60);}ctx.stroke();
    ctx.restore();ctx.globalAlpha=1;
  },
  emit(w,L){
    if(!w.on||w.fade<.05)return;
    const a=w.fade*(w.stun>0?.3:1),ex=w.x-56+Math.sin(w.t*.7)*2,ey=w.y-214;
    ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,ex+4,ey,60,a*.5);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=`rgba(255,70,48,${a})`;
    for(const e of[-7,13]){ctx.beginPath();ctx.ellipse(ex+e,ey,3.4,w.stun>0?1:2.2,0,0,TAU);ctx.fill();}
  }
});

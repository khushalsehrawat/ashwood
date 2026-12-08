/* ---------- objects/crawler.js : b.crawl(x, x0, x1, {spd}) — a hollow crawler ----------
   A low, many-legged thing that patrols flat ground between x0 and x1 and rushes you when it
   sees you. It is not afraid of your small lantern — but a burning flare sends it scuttling
   away, harmless, for a few seconds. You can also jump clean over it.                        */
defineObject('crawl',{
  make:(x,x0,x1,o={})=>({hx:x,x0,x1,x,y:0,w:42,h:22,face:-1,v:0,fear:0,alert:0,legs:0,cd:0,spd:o.spd||1,seen:false,blink:0}),
  init(c,L){c.y=L.surf(c.hx);},
  reset(c){c.x=c.hx;c.v=0;c.fear=0;c.alert=0;c.face=-1;},
  update(c,dt,L){
    const f=DIFF.foe*c.spd,px=P.x+P.w/2,dx=px-c.x,dy=P.y+P.h-c.y;
    const fl=flareNear(c.x,c.y-10,LIGHT.flare*.95);
    if(fl){if(c.fear<=0){sfx('shriek',c.x);Save.stat('repel');sparks(c.x,c.y-12,8,120);}c.fear=2.8;c.face=c.x<fl.x?-1:1;}
    let tv;
    if(c.fear>0){c.fear-=dt;tv=c.face*240;c.alert=0;}
    else{
      const sees=!P.dead&&state==='play'&&Math.abs(dx)<320&&dy>-110&&dy<60&&px>c.x0-90&&px<c.x1+90;
      c.alert=sees?Math.min(1,c.alert+dt*2.6):Math.max(0,c.alert-dt*.8);
      if(sees&&c.alert>=1){c.face=Math.sign(dx)||c.face;tv=c.face*175*f;c.cd-=dt;if(c.cd<=0){sfx('chitter',c.x);c.cd=1.5;}}
      else tv=c.face*48*f;
    }
    c.v=lerp(c.v,tv,Math.min(1,dt*7));c.x+=c.v*dt;
    if(c.x<c.x0){c.x=c.x0;c.v=0;if(c.fear<=0)c.face=1;}
    if(c.x>c.x1){c.x=c.x1;c.v=0;if(c.fear<=0)c.face=-1;}
    c.legs+=Math.abs(c.v)*dt*.16+dt*.6;
    c.blink-=dt;if(c.blink<-3.5)c.blink=.12;
    if(!c.seen&&state==='play'&&!P.dead&&Math.abs(c.x-(cam.x+W/2))<W*.42){c.seen=true;maybeTip('foe');}
  },
  hazard:c=>c.fear<=0&&ov(P,{x:c.x-c.w/2+7,y:c.y-c.h+5,w:c.w-14,h:c.h-5}),
  draw(c,L){
    const x=c.x,y=c.y,d=c.face,crouch=c.alert>=1&&c.fear<=0?2:0,shiver=c.fear>0?Math.sin(L.t*60)*1.2:0;
    ctx.fillStyle=ctx.strokeStyle=INK;ctx.lineCap='round';ctx.lineWidth=2;
    ctx.beginPath();
    for(let i=0;i<4;i++){const ph=c.legs*TAU+i*1.6,lx=x+(i-1.5)*9,lift=Math.max(0,Math.sin(ph))*5;
      for(const s of[-1,1]){ctx.moveTo(lx,y-12+crouch);ctx.lineTo(lx+s*9,y-17+crouch);ctx.lineTo(lx+s*13+Math.cos(ph)*3,y-lift*(s>0?1:.4));}}
    ctx.stroke();
    ctx.beginPath();ctx.ellipse(x+shiver,y-14+crouch,20,10,d*.06,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(x+d*18+shiver,y-13+crouch,8,7,0,0,TAU);ctx.fill();
    ctx.beginPath();for(let i=0;i<6;i++){const sx=x-14+i*5.5+shiver;ctx.moveTo(sx-2,y-21+crouch);ctx.lineTo(sx-d*2,y-29-(i%2)*3+crouch);ctx.lineTo(sx+2,y-21+crouch);}ctx.fill();
  },
  emit(c,L){
    if(c.blink>0)return;
    const a=c.fear>0?.35:.55+.45*c.alert,x=c.x+c.face*21,y=c.y-15+(c.alert>=1&&c.fear<=0?2:0);
    const col=c.alert>=1&&c.fear<=0?'255,96,70':'236,230,214';
    ctx.globalCompositeOperation='lighter';glowAt(c.alert>=1?SPR.flare:SPR.pale,x,y,16,a*.35);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=`rgba(${col},${a})`;
    for(const e of[-2.6,2.6]){ctx.beginPath();ctx.ellipse(x+e,y,1.6,c.fear>0?.7:1.4,0,0,TAU);ctx.fill();}
  }
});

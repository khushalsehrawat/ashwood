/* ---------- objects/lamp.js : pale wisp-lamp, a cold light that is not yours ----------
   b.lamp(x, y, {r, per, on, ph, ch, post})
     r   reach (default LIGHT.lamp)      per  seconds per on/off cycle (0 = steady)
     on  fraction of the cycle it is lit ph   phase offset 0..1
     ch  only lit while this channel is powered        post  stand on a post instead of hanging */
defineObject('lamp',{
  make:(x,y,o={})=>({x,y,r:o.r||LIGHT.lamp,per:o.per||0,on:o.on??.5,ph:o.ph||0,ch:o.ch??null,post:!!o.post,k:0,was:null}),
  init(l){l.k=(l.ch==null&&!l.per)?1:0;},
  update(l,dt,L){
    let act=true,warn=false;
    if(l.per){const u=((L.ht/l.per+l.ph)%1+1)%1;act=u<l.on;warn=act&&u>l.on-.13;}
    if(l.ch!=null)act=act&&powered(L,l.ch);
    const tgt=act?(warn?(Math.sin(L.t*55)>0?1:.4):1):0;
    l.k=lerp(l.k,tgt,Math.min(1,dt*(tgt>l.k?14:9)));
    if(l.was!==null&&act!==l.was&&near(l.x,900))sfx(act?'lampOn':'lampOff',l.x);
    l.was=act;
  },
  light:l=>l.k>.5?{x:l.x,y:l.y,r:l.r,col:'cold',a:l.k,ring:1}:(l.k>.02?{x:l.x,y:l.y,r:l.r,col:'cold',a:l.k,mech:false}:null),
  draw(l,L,cx,cy){
    ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineWidth=2;
    if(l.post){const s=L.surf(l.x);ctx.fillRect(l.x-3,l.y+12,6,s-l.y-12);ctx.fillRect(l.x-10,s-6,20,6);}
    else{ctx.beginPath();ctx.moveTo(l.x,cy-40);ctx.lineTo(l.x,l.y-18);ctx.stroke();}
    ctx.beginPath();ctx.moveTo(l.x-10,l.y-12);ctx.lineTo(l.x+10,l.y-12);ctx.lineTo(l.x+5,l.y-19);ctx.lineTo(l.x-5,l.y-19);ctx.closePath();ctx.fill();
    ctx.fillRect(l.x-9,l.y+9,18,4);
    ctx.lineWidth=1.6;ctx.beginPath();for(const dx of[-8,0,8]){ctx.moveTo(l.x+dx,l.y-12);ctx.lineTo(l.x+dx*.8,l.y+9);}ctx.stroke();
  },
  emit(l,L){
    const k=l.k;
    ctx.fillStyle=`rgba(${lerp(70,225,k)|0},${lerp(80,236,k)|0},${lerp(95,255,k)|0},${.35+.65*k})`;
    ctx.beginPath();ctx.ellipse(l.x,l.y-1,3.5,6+Math.sin(L.t*11)*.8,0,0,TAU);ctx.fill();
    drawChGlyph(L,l.ch,l.x,l.y+26,5);
  }
});

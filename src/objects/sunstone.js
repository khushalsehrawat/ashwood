/* ---------- objects/sunstone.js : an old carved stone that wakes in light ----------
   b.sunstone(x, channel, {y, need, hold})
     need  seconds of light to wake it      hold  seconds it stays awake once the light leaves
     y     omit to stand it on the ground; give a y to mount it on a wall or under a ledge     */
defineObject('sunstone',{
  make:(x,ch,o={})=>({x,y:o.y??null,ch,need:o.need||.5,hold:o.hold||.6,c:0,pw:false,wall:o.y!=null,lit:false}),
  init(s,L){if(s.y==null)s.y=L.surf(s.x)-30;},
  reset(s){s.c=0;s.pw=false;},
  update(s,dt,L){
    s.lit=!!isLit(s.x,s.y);
    s.c=clamp(s.c+(s.lit?dt/s.need:-dt/s.hold),0,1);
    if(!s.pw&&s.c>=1){s.pw=true;sfx('stone',s.x);sparks(s.x,s.y,12,80);}
    if(s.pw&&s.c<=0){s.pw=false;sfx('stoneOff',s.x);}
    if(s.pw)emitSig(L,s.ch);
  },
  light:s=>s.c>.04?{x:s.x,y:s.y,r:30+s.c*50,col:'warm',a:s.c*.75,mech:false}:null,
  draw(s,L){
    ctx.fillStyle=INK;
    if(s.wall){ctx.fillRect(s.x-3,s.y-30,6,14);ctx.beginPath();ctx.arc(s.x,s.y,17,0,TAU);ctx.fill();}
    else{const b=s.y+30;ctx.beginPath();ctx.moveTo(s.x-17,b);ctx.lineTo(s.x-15,s.y-14);ctx.quadraticCurveTo(s.x,s.y-34,s.x+15,s.y-14);ctx.lineTo(s.x+17,b);ctx.closePath();ctx.fill();}
  },
  emit(s,L){
    const c=s.c;
    ctx.lineWidth=2;ctx.strokeStyle='rgba(225,225,215,.22)';ctx.beginPath();ctx.arc(s.x,s.y,11,0,TAU);ctx.stroke();
    if(c>0){ctx.strokeStyle=`rgba(255,${180+c*40|0},110,${.5+.5*c})`;ctx.beginPath();ctx.arc(s.x,s.y,11,-PI/2,-PI/2+TAU*c);ctx.stroke();}
    ctx.fillStyle=s.pw?`rgba(255,214,150,${.75+.25*Math.sin(L.t*6)})`:`rgba(225,225,215,${.15+c*.5})`;
    ctx.beginPath();ctx.ellipse(s.x,s.y,4.5,2.6+c*1.4,0,0,TAU);ctx.fill();
    drawChGlyph(L,s.ch,s.x,s.wall?s.y+30:s.y+52,5);
  }
});

/* ---------- objects/spike.js : spikes on a pit floor (b.pit() places these for you) ---------- */
defineObject('spike',{
  make:(x0,x1,fy)=>({x:x0,y:fy-14,w:x1-x0,h:14}),
  lethal:true,
  hazard:s=>ov(P,{x:s.x+4,y:s.y+4,w:s.w-8,h:s.h}),
  draw(s){ctx.fillStyle=INK;ctx.beginPath();for(let x=s.x;x<s.x+s.w;x+=10){ctx.moveTo(x,s.y+s.h);ctx.lineTo(x+5,s.y-(x*7%9));ctx.lineTo(x+10,s.y+s.h);}ctx.fill();}
});

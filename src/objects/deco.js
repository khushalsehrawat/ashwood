/* ---------- objects/deco.js : scenery that does nothing but tell the story ----------
   b.hut(x)    a ruined cottage                b.hearth(x)  the last fire (prologue)
   b.post(x)   a leaning waymarker                                                     */
defineObject('hut',{
  make:x=>({x}),init(h,L){h.y=L.surf(h.x);},layer:'back',
  draw(h){
    const x=h.x,y=h.y;ctx.fillStyle='#0b0b0a';
    ctx.beginPath();ctx.moveTo(x-110,y);ctx.lineTo(x-110,y-120);ctx.lineTo(x-130,y-120);ctx.lineTo(x-20,y-210);ctx.lineTo(x+40,y-170);ctx.lineTo(x+55,y-185);ctx.lineTo(x+70,y-150);ctx.lineTo(x+120,y-118);ctx.lineTo(x+100,y-118);ctx.lineTo(x+100,y);ctx.closePath();ctx.fill();
    ctx.fillRect(x+30,y-240,20,60);
    ctx.fillStyle='rgba(120,120,112,.55)';ctx.fillRect(x-70,y-95,26,30);ctx.fillRect(x+20,y-80,30,80);
    ctx.strokeStyle='#0b0b0a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-57,y-95);ctx.lineTo(x-57,y-65);ctx.moveTo(x-70,y-80);ctx.lineTo(x-44,y-80);ctx.stroke();
  }
});
defineObject('hearth',{
  make:x=>({x,k:1}),init(h,L){h.y=L.surf(h.x);},
  update(h,dt){if(h.k>.05&&Math.random()<dt*22*h.k)addPart({x:h.x+rand(-8,8),y:h.y-12,vx:rand(-15,15),vy:rand(-100,-40),s:rand(1,2.4),r:0,vr:0,life:rand(.8,1.7),max:1.7,g:-.01,k:'spark'});},
  light:h=>h.k>.01?{x:h.x,y:h.y-16,r:30+120*h.k,col:'warm',a:h.k*(.85+.15*Math.sin(L.t*13)*Math.sin(L.t*5.3)),mech:false}:null,
  draw(h){
    ctx.fillStyle=INK;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.ellipse(h.x+i*7,h.y-4,5,4.5,0,0,TAU);ctx.fill();}
    ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(h.x-14,h.y-3);ctx.lineTo(h.x+12,h.y-12);ctx.moveTo(h.x+14,h.y-3);ctx.lineTo(h.x-12,h.y-12);ctx.stroke();
  },
  emit(h,L){
    if(h.k<.02)return;
    for(let i=0;i<3;i++){const f=Math.sin(L.t*(9+i*3)+i)*.3+.7,hh=(14+i*5)*h.k*f;
      ctx.fillStyle=i?`rgba(255,${150+i*40},90,${.7*h.k})`:`rgba(255,236,190,${.9*h.k})`;
      ctx.beginPath();ctx.moveTo(h.x-6+i*2,h.y-8);ctx.quadraticCurveTo(h.x-5,h.y-8-hh*.6,h.x+Math.sin(L.t*7+i)*2,h.y-8-hh);ctx.quadraticCurveTo(h.x+5,h.y-8-hh*.6,h.x+6-i*2,h.y-8);ctx.fill();}
  }
});
defineObject('post',{
  make:x=>({x}),init(p,L){p.y=L.surf(p.x);},layer:'back',
  draw(p){ctx.fillStyle=INK;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.08);ctx.fillRect(-3,-90,6,92);ctx.beginPath();ctx.moveTo(-4,-84);ctx.lineTo(34,-80);ctx.lineTo(40,-72);ctx.lineTo(34,-64);ctx.lineTo(-4,-66);ctx.fill();ctx.restore();}
});

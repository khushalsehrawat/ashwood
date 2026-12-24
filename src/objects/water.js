/* ---------- objects/water.js : b.water(x0, x1, surfaceY=575) — a dark, slow river ----------
   Leave no ground under it: falling in puts the flame out. Lights shimmer on its surface.   */
const waterAt=(L,x)=>{for(const w of L.objs.water)if(x>=w.x0&&x<w.x1)return w;return null;};
const waveY=(w,x,t)=>w.y+Math.sin(x*.034+t*1.5)*1.5+Math.sin(x*.011-t*.8)*2;
function splash(x,y,k=1){
  for(let i=0;i<22*k;i++){const a=-PI/2+rand(-.9,.9),v=rand(120,420)*k;addPart({x:x+rand(-10,10),y:y-2,vx:Math.cos(a)*v*.6,vy:Math.sin(a)*v,s:rand(1.4,3),r:0,vr:0,life:rand(.5,1),max:1,g:.55,k:'drop'});}
  for(let i=0;i<5*k;i++)addPart({x:x+rand(-20,20),y:y-4,vx:rand(-60,60),vy:rand(-40,-10),s:rand(6,12),r:0,vr:0,life:rand(.5,.9),max:.9,g:-.01,k:'puff'});
  if(near(x,900))sfx('splash',x,Math.min(1,.5+k*.4));
}
defineObject('water',{
  make:(x0,x1,y=575)=>({x0,x1,y}),
  layer:'front',lethal:true,
  hazard(w){
    const cx=P.x+P.w/2;
    if(cx>w.x0&&cx<w.x1&&P.y+P.h>w.y+10&&!P.rope&&!P.zip){splash(cx,w.y,1.2);return true;}
    return false;
  },
  draw(w,L,cx){
    const x0=Math.max(w.x0,cx-20),x1=Math.min(w.x1,cx+W+20);if(x1<=x0)return;
    const t=L.t,g=ctx.createLinearGradient(0,w.y-4,0,w.y+300);
    g.addColorStop(0,'rgba(30,34,38,.80)');g.addColorStop(.12,'rgba(10,12,15,.94)');g.addColorStop(1,'rgba(2,2,3,1)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,waveY(w,x0,t));
    for(let x=x0;x<=x1;x+=10)ctx.lineTo(x,waveY(w,x,t));
    ctx.lineTo(x1,waveY(w,x1,t));ctx.lineTo(x1,w.y+1500);ctx.lineTo(x0,w.y+1500);ctx.closePath();ctx.fill();
  },
  emit(w,L,cx){ // a pale rim on the surface and every light's reflection broken into ripples
    const x0=Math.max(w.x0,cx-20),x1=Math.min(w.x1,cx+W+20);if(x1<=x0)return;
    const t=L.t,dk=L.dark;
    ctx.strokeStyle=`rgba(205,214,222,${.16+dk*.12})`;ctx.lineWidth=1.1;ctx.beginPath();
    for(let x=x0;x<=x1;x+=10){const y=waveY(w,x,t);x===x0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();
    // little glints
    for(let x=Math.ceil(x0/37)*37;x<x1;x+=37){const k=Math.sin(t*2.3+x*.7);if(k<.6)continue;
      ctx.fillStyle=`rgba(225,232,240,${(k-.6)*.6})`;ctx.fillRect(x+Math.sin(t+x)*6,waveY(w,x,t)+3+((x*13)%9),6,1);}
    const refl=(lx,ly,r,a,col)=>{
      if(ly>w.y||lx+r<x0||lx-r>x1)return;
      const dy=w.y-ly,reach=Math.min(r*1.6,260);if(dy>reach*1.5)return;
      const k=a*clamp(1-dy/(reach*1.5),0,1);
      for(let j=0;j<9;j++){const yy=w.y+5+j*7+dy*.15,wd=(16+j*5)*(r/140)*(1+Math.sin(t*3+j)*.25),xx=lx+Math.sin(t*2.2+j*1.7)*4*(j+1)*.4;
        if(xx+wd<w.x0||xx-wd>w.x1)continue;
        ctx.fillStyle=`rgba(${col},${k*.55*(1-j/9)})`;ctx.fillRect(Math.max(w.x0,xx-wd),yy,Math.min(w.x1,xx+wd)-Math.max(w.x0,xx-wd),1.6);}
    };
    for(const l of L.lights)refl(l.x,l.y,l.r,l.a??1,l.col==='cold'?'190,214,255':l.col==='flare'?'255,150,100':'255,200,140');
    for(const l of L.glows)refl(l.x,l.y,l.r,(l.a??1)*.7,'255,200,140');
  }
});

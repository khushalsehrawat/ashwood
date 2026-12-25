/* ---------- art/backdrop.js : pre-rendered parallax forest, fog, grain ---------- */
function tree(g,r,x,base,w,top,t0,t1){
  const lean=(r()-.5)*w*.8,mid=(base+top)/2,Ht=base-top;
  g.beginPath();g.moveTo(x-w*.55,base+40);g.quadraticCurveTo(x-w*.42+lean*.4,mid,x-w*.3+lean,top);
  g.lineTo(x+w*.3+lean,top);g.quadraticCurveTo(x+w*.42+lean*.4,mid,x+w*.55,base+40);g.closePath();g.fill();
  g.beginPath();g.moveTo(x-w*1.5,base+40);g.quadraticCurveTo(x-w*.6,base-2,x-w*.45,base-w*1.4);
  g.lineTo(x+w*.45,base-w*1.4);g.quadraticCurveTo(x+w*.6,base-2,x+w*1.5,base+40);g.closePath();g.fill();
  g.lineCap='round';
  const nb=2+(r()*4|0);
  for(let i=0;i<nb;i++){
    const t=t0+r()*(t1-t0),y=base-Ht*t,tx=x+lean*t,sd=r()<.5?-1:1,len=w*(1.6+r()*3.6),ex=tx+sd*len,ey=y-len*(.15+r()*.6);
    g.lineWidth=Math.max(1.5,w*.2);g.beginPath();g.moveTo(tx,y);g.quadraticCurveTo(tx+sd*len*.5,y-len*.05,ex,ey);g.stroke();
    g.lineWidth=Math.max(1,w*.09);g.beginPath();g.moveTo(lerp(tx,ex,.6),lerp(y,ey,.6));g.quadraticCurveTo(ex,ey-len*.1,ex+sd*len*.4,ey-len*.45*r());g.stroke();
    g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+sd*len*.25,ey+len*.2);g.stroke();
  }
}
function blurred(c,b){if(!b)return c;const o=mk(c.width,c.height),g=o.getContext('2d');g.filter=`blur(${b}px)`;g.drawImage(c,0,0);return o;}
// a ragged clump of leaves
function leaves(g,r,x,y,rad,n){g.beginPath();for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r())*rad,px=x+Math.cos(a)*d*1.5,py=y+Math.sin(a)*d*.7,s=3+r()*6;g.moveTo(px+s,py);g.ellipse(px,py,s*1.5,s*.8,r()*PI,0,TAU);}g.fill();}
// one parallax band: trees with crowns, a hill, ferns; its foot dissolves into mist
function makeLayer(seed,col,mist,blur,n,wmin,wmax,hz,hill,sc=1,crown=0,fern=0){
  const c=mk(Math.round(LW*sc),Math.round(1100*sc)),g=c.getContext('2d');g.scale(sc,sc);
  g.fillStyle=g.strokeStyle=col;
  const hy=x=>hz-hill*(.55*Math.sin(x/LW*PI*4+seed)+.45*Math.sin(x/LW*PI*10+seed*1.7));
  for(const o of[-LW,0,LW]){const r=rng(seed);for(let i=0;i<n;i++){const x=r()*LW,w=lerp(wmin,wmax,r()),b=hz+(r()-.5)*24;tree(g,r,x+o,b,w,-60,.3,.85);}
    const q=rng(seed+5);for(let i=0;i<crown;i++)leaves(g,q,q()*LW+o,q()*q()*330,46+q()*70,60);
    const f=rng(seed+9);g.lineCap='round';for(let i=0;i<fern;i++){const x=f()*LW,y=hy(x)+4,k=.6+f()*.9;for(let j=-3;j<=3;j++){const ex=x+o+j*13*k,ey=y-(34-Math.abs(j)*6)*k;g.lineWidth=2.2*k;g.beginPath();g.moveTo(x+o,y);g.quadraticCurveTo(x+o+j*5*k,y-30*k,ex,ey);g.stroke();
      for(let m=1;m<5;m++){const u=m/5,mx=lerp(x+o,ex,u),my=lerp(y,ey,u)-9*k*Math.sin(u*PI);g.lineWidth=1.3*k;g.beginPath();g.moveTo(mx-6*k,my+4*k);g.lineTo(mx,my);g.lineTo(mx+6*k,my+4*k);g.stroke();}}}}
  g.beginPath();g.moveTo(0,1100);for(let x=0;x<=LW;x+=16)g.lineTo(x,hy(x));g.lineTo(LW,1100);g.closePath();g.fill();
  g.globalCompositeOperation='source-atop';
  const lg=g.createLinearGradient(0,hz-420,0,hz+90);lg.addColorStop(0,`rgba(${mist},0)`);lg.addColorStop(.75,`rgba(${mist},.55)`);lg.addColorStop(1,`rgba(${mist},.75)`);g.fillStyle=lg;g.fillRect(0,0,LW,1100);
  g.globalCompositeOperation='source-over';
  return frozen(blurred(c,blur*sc));
}
const layers=[
  {c:makeLayer(11,'#77807f','168,176,172',5,20,8,18,770,34,.8,6),p:.1,hy:780},
  {c:makeLayer(23,'#4d5557','122,132,130',2.6,14,14,30,790,38,1,9,14),p:.24,hy:800},
  {c:makeLayer(37,'#262b2e','66,74,76',1.1,10,22,48,812,42,clamp(S,1,1.5),12,26),p:.46,hy:820}
];
const fg=(()=>{const fg0=mk(LW,H+240);{
  const g=fg0.getContext('2d');g.fillStyle=g.strokeStyle='#000';g.lineCap='round';
  for(const o of[-LW,0,LW]){
    const r=rng(91);
    for(let i=0;i<8;i++){const x=r()*LW+o;g.beginPath();g.ellipse(x,-6,90+r()*90,22+r()*16,0,0,PI*2);g.fill();
      const k=5+(r()*6|0);for(let j=0;j<k;j++){const xx=x+(r()-.5)*150,len=40+r()*190;g.lineWidth=1.5+r()*2;g.beginPath();g.moveTo(xx,0);g.quadraticCurveTo(xx+(r()-.5)*30,len*.6,xx+(r()-.5)*20,len);g.stroke();
        for(let y=14;y<len;y+=13){g.beginPath();g.ellipse(xx+(r()-.5)*10,y,4+r()*5,2+r()*2,r()*PI,0,PI*2);g.fill();}}}
    const B=H+240;
    for(let i=0;i<16;i++){const x=r()*LW+o;for(let k=0;k<16;k++){const bx=x+(r()-.5)*80,h=50+r()*170,l=(r()-.5)*60;g.beginPath();g.moveTo(bx-3,B);g.quadraticCurveTo(bx+l*.4,B-h*.5,bx+l,B-h);g.quadraticCurveTo(bx+l*.4+3,B-h*.5,bx+3,B);g.fill();}}
  }
}
  return frozen(blurred(fg0,5));})();
const MOON={x:W*.7,y:128,r:46};
const sky0=mk(W,H);{const g=sky0.getContext('2d'),r=rng(4242);
  const lg=g.createLinearGradient(0,0,0,H);lg.addColorStop(0,'#171b21');lg.addColorStop(.3,'#3d454c');lg.addColorStop(.62,'#8d9793');lg.addColorStop(.8,'#a7afa8');lg.addColorStop(1,'#555c5a');g.fillStyle=lg;g.fillRect(0,0,W,H);
  for(let i=0;i<150;i++){const y=r()*r()*330;g.fillStyle=`rgba(236,240,244,${(.15+r()*.55)*(1-y/360)})`;const s=.6+r()*1.3;g.beginPath();g.arc(r()*W,y,s,0,TAU);g.fill();}
  let rg=g.createRadialGradient(MOON.x,MOON.y,10,MOON.x,MOON.y,560);rg.addColorStop(0,'rgba(236,242,240,.62)');rg.addColorStop(.18,'rgba(222,230,228,.3)');rg.addColorStop(1,'rgba(220,230,228,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  g.fillStyle='#eef1ea';g.beginPath();g.arc(MOON.x,MOON.y,MOON.r,0,TAU);g.fill();
  g.save();g.beginPath();g.arc(MOON.x,MOON.y,MOON.r,0,TAU);g.clip();for(const[a,b,s]of[[-16,-10,13],[12,14,9],[18,-16,6],[-8,20,7],[-30,8,6],[2,-28,5]]){g.fillStyle='rgba(150,160,158,.28)';g.beginPath();g.arc(MOON.x+a,MOON.y+b,s,0,TAU);g.fill();}
  rg=g.createRadialGradient(MOON.x-14,MOON.y-14,8,MOON.x,MOON.y,MOON.r);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(60,70,74,.45)');g.fillStyle=rg;g.fillRect(MOON.x-60,MOON.y-60,120,120);g.restore();
  for(let i=0;i<9;i++){const x=r()*W,y=60+r()*250,w=200+r()*340;const cg=g.createRadialGradient(0,0,0,0,0,1);cg.addColorStop(0,`rgba(28,33,38,${.2+r()*.2})`);cg.addColorStop(1,'rgba(28,33,38,0)');g.save();g.translate(x,y);g.scale(w,16+r()*20);g.fillStyle=cg;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore();}}
const sky=frozen(sky0),vig0=mk(W,H);{const g=vig0.getContext('2d');const rg=g.createRadialGradient(W/2,H*.46,H*.22,W/2,H*.5,W*.72);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(.68,'rgba(0,0,2,.3)');rg.addColorStop(1,'rgba(0,0,2,.9)');g.fillStyle=rg;g.fillRect(0,0,W,H);}
const vig=frozen(vig0);
const grains=[0,1,2,3].map(()=>{const c=mk(256,256),g=c.getContext('2d'),d=g.createImageData(256,256);for(let j=0;j<d.data.length;j+=4){const v=Math.random()*255|0;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255;}g.putImageData(d,0,0);return ctx.createPattern(c,'repeat');});
const blob0=mk(512,256);{const g=blob0.getContext('2d');const rg=g.createRadialGradient(256,256,0,256,256,256);rg.addColorStop(0,'rgba(196,206,204,1)');rg.addColorStop(1,'rgba(196,206,204,0)');g.setTransform(1,0,0,.5,0,0);g.fillStyle=rg;g.fillRect(0,0,512,512);}
const blob=frozen(blob0);
const fogStrip=(()=>{const c=mk(256,256),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(186,196,194,0)');q.addColorStop(.5,'rgba(186,196,194,1)');q.addColorStop(1,'rgba(186,196,194,0)');g.fillStyle=q;g.fillRect(0,0,256,256);return frozen(c);})();
const mkPuffs=(seed,n,y0,y1,p0,p1,a0,a1)=>{const r=rng(seed),a=[];for(let i=0;i<n;i++)a.push({x:r()*(W+800),y:lerp(y0,y1,r()),s:.8+r()*1.6,v:6+r()*16,a:lerp(a0,a1,r()),p:lerp(p0,p1,r())});return a;};
const backPuffs=mkPuffs(8,10,280,520,.2,.6,.08,.18),frontPuffs=mkPuffs(9,6,420,620,1.1,1.3,.05,.1);

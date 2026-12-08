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
function makeLayer(seed,col,blur,n,wmin,wmax,hz,hill,sc=1){
  const c=mk(Math.round(LW*sc),Math.round(1100*sc)),g=c.getContext('2d');g.scale(sc,sc);
  g.fillStyle=g.strokeStyle=col;
  for(const o of[-LW,0,LW]){const r=rng(seed);for(let i=0;i<n;i++){const x=r()*LW,w=lerp(wmin,wmax,r()),b=hz+(r()-.5)*24;tree(g,r,x+o,b,w,-60,.3,.85);}}
  g.beginPath();g.moveTo(0,1100);
  for(let x=0;x<=LW;x+=16){const y=hz-hill*(.55*Math.sin(x/LW*PI*4+seed)+.45*Math.sin(x/LW*PI*10+seed*1.7));g.lineTo(x,y);}
  g.lineTo(LW,1100);g.closePath();g.fill();
  return blurred(c,blur*sc);
}
const layers=[
  {c:makeLayer(11,'#a9a9a1',6,16,10,22,780,26),p:.12,hy:780},
  {c:makeLayer(23,'#85857e',3.5,13,16,32,800,34),p:.28,hy:800},
  {c:makeLayer(37,'#565651',1.8,10,24,50,820,40,clamp(S,1,1.6)),p:.5,hy:820}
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
  return blurred(fg0,5);})();
const sky=mk(W,H);{const g=sky.getContext('2d');const lg=g.createLinearGradient(0,0,0,H);lg.addColorStop(0,'#5c5c57');lg.addColorStop(.45,'#c6c6bd');lg.addColorStop(1,'#74746d');g.fillStyle=lg;g.fillRect(0,0,W,H);
  const rg=g.createRadialGradient(W*.62,H*.16,10,W*.62,H*.16,720);rg.addColorStop(0,'rgba(255,255,250,.55)');rg.addColorStop(1,'rgba(255,255,250,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);}
const vig=mk(W,H);{const g=vig.getContext('2d');const rg=g.createRadialGradient(W/2,H*.46,H*.22,W/2,H*.5,W*.72);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(.68,'rgba(0,0,0,.35)');rg.addColorStop(1,'rgba(0,0,0,.93)');g.fillStyle=rg;g.fillRect(0,0,W,H);}
const grains=[0,1,2,3].map(()=>{const c=mk(256,256),g=c.getContext('2d'),d=g.createImageData(256,256);for(let j=0;j<d.data.length;j+=4){const v=Math.random()*255|0;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255;}g.putImageData(d,0,0);return ctx.createPattern(c,'repeat');});
const blob=mk(512,256);{const g=blob.getContext('2d');const rg=g.createRadialGradient(256,256,0,256,256,256);rg.addColorStop(0,'rgba(232,232,225,1)');rg.addColorStop(1,'rgba(232,232,225,0)');g.setTransform(1,0,0,.5,0,0);g.fillStyle=rg;g.fillRect(0,0,512,512);}
const mkPuffs=(seed,n,y0,y1,p0,p1,a0,a1)=>{const r=rng(seed),a=[];for(let i=0;i<n;i++)a.push({x:r()*(W+800),y:lerp(y0,y1,r()),s:.8+r()*1.6,v:6+r()*16,a:lerp(a0,a1,r()),p:lerp(p0,p1,r())});return a;};
const backPuffs=mkPuffs(8,10,280,520,.2,.6,.08,.18),frontPuffs=mkPuffs(9,6,420,620,1.1,1.3,.05,.1);

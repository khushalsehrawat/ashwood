/* ---------- art/sprites.js : light sprites, wiring glyphs, the Heart-tree ---------- */
function glowSprite(r,g,b){
  const c=mk(256,256),x=c.getContext('2d'),rg=x.createRadialGradient(128,128,0,128,128,128);
  rg.addColorStop(0,`rgba(${r},${g},${b},1)`);rg.addColorStop(.16,`rgba(${r},${g},${b},.45)`);
  rg.addColorStop(.5,`rgba(${r},${g},${b},.12)`);rg.addColorStop(1,`rgba(${r},${g},${b},0)`);
  x.fillStyle=rg;x.fillRect(0,0,256,256);return frozen(c);
}
const SPR={warm:glowSprite(255,176,92),pale:glowSprite(255,246,228),cold:glowSprite(170,204,255),gold:glowSprite(255,214,140),flare:glowSprite(255,112,64)};
// one flame sprite per wardrobe colour: the glow, and its hotter heart
SPR.flame=FLAMES.map(f=>glowSprite(...f.col));SPR.heart=FLAMES.map(f=>glowSprite(...f.col.map(v=>Math.round(v+(255-v)*.45))));
const flameI=()=>clamp(Save.d.flame|0,0,FLAMES.length-1);
// opaque-to-clear disc used to cut light holes out of the darkness layer
SPR.hole=(()=>{const c=mk(256,256),x=c.getContext('2d'),rg=x.createRadialGradient(128,128,0,128,128,128);
  rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.5,'rgba(0,0,0,.82)');rg.addColorStop(.8,'rgba(0,0,0,.3)');rg.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=rg;x.fillRect(0,0,256,256);return frozen(c);})();

function glowAt(spr,x,y,r,a){if(a<=.003||r<=0)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(spr,x-r,y-r,r*2,r*2);ctx.globalAlpha=1;}

// Wiring glyphs: a plate, stone or lever shares its glyph with the gate/bridge/lamp it powers.
function drawGlyph(g,x,y,id,s){
  g.beginPath();
  switch(id%8){
    case 0:g.arc(x,y,s,0,TAU);break;
    case 1:g.moveTo(x,y-s);g.lineTo(x+s,y+s*.8);g.lineTo(x-s,y+s*.8);g.closePath();break;
    case 2:g.moveTo(x,y-s);g.lineTo(x+s,y);g.lineTo(x,y+s);g.lineTo(x-s,y);g.closePath();break;
    case 3:g.moveTo(x-s,y);g.lineTo(x+s,y);g.moveTo(x,y-s);g.lineTo(x,y+s);break;
    case 4:g.moveTo(x-s*.5,y-s);g.lineTo(x-s*.5,y+s);g.moveTo(x+s*.5,y-s);g.lineTo(x+s*.5,y+s);break;
    case 5:g.moveTo(x,y+s);g.lineTo(x+s,y-s*.8);g.lineTo(x-s,y-s*.8);g.closePath();break;
    case 6:g.rect(x-s*.8,y-s*.8,s*1.6,s*1.6);g.moveTo(x+1.6,y);g.arc(x,y,1.6,0,TAU);break;
    default:g.moveTo(x-s,y+s*.5);g.lineTo(x,y-s*.6);g.lineTo(x+s,y+s*.5);
  }
  g.stroke();
}

// The Heart-tree at the end of the wood: drawn once, 1000×1100, trunk base at (500,1060).
const HEART=(()=>{
  const c=mk(2000,2200),g=c.getContext('2d'),r=rng(777);g.scale(2,2);
  g.fillStyle=g.strokeStyle='#050505';g.lineCap='round';
  const branch=(x,y,a,len,w,d)=>{
    const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;
    g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+.3)*len*.5,y+Math.sin(a+.3)*len*.5,ex,ey);g.stroke();
    if(d<=0||w<1.2)return;
    const n=2+(r()*2|0);
    for(let i=0;i<n;i++)branch(ex,ey,a+(r()-.5)*1.3,len*(.62+r()*.2),w*.62,d-1);
  };
  // trunk
  g.beginPath();g.moveTo(330,1100);g.quadraticCurveTo(430,900,420,640);g.quadraticCurveTo(415,560,380,500);
  g.lineTo(620,500);g.quadraticCurveTo(585,560,580,640);g.quadraticCurveTo(570,900,670,1100);g.closePath();g.fill();
  // roots
  for(let i=0;i<9;i++){const sx=lerp(380,620,r()),dir=sx<500?-1:1;g.lineWidth=10+r()*16;g.beginPath();g.moveTo(sx,1000);g.quadraticCurveTo(sx+dir*(60+r()*80),1050,sx+dir*(140+r()*180),1100);g.stroke();}
  // crown
  for(let i=0;i<7;i++)branch(500+(r()-.5)*80,520,-PI/2+(i-3)*.42+(r()-.5)*.2,170+r()*90,34,5);
  // hollow where the lantern rests
  g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(500,870,26,38,0,0,TAU);g.fill();
  g.globalCompositeOperation='source-over';g.fillStyle='rgba(5,5,5,.55)';g.beginPath();g.ellipse(500,870,26,38,0,0,TAU);g.fill();
  return frozen(c);
})();

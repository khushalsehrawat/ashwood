/* ---------- core/canvas.js : the game canvas, rendered at the screen's native resolution ----------
   The game is designed in a 1280×720 coordinate space (W×H). The canvas itself is sized in real
   device pixels (up to 3840×2160) and every frame is drawn through a scale of S, so lines, the
   wanderer and text stay razor sharp on high-density phones and 4K monitors.                      */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const GFX=[{name:'ultra 4K',max:2160},{name:'high',max:1440},{name:'smooth',max:900}];
let S=1,onResize=[],perfDrop=0;
function fit(){
  const css=Math.min(innerWidth/W,innerHeight/H),cw=W*css,ch=H*css;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=window.devicePixelRatio||1,cap=GFX[Math.min(GFX.length-1,(Save.d.gfx|0)%GFX.length+perfDrop)].max;
  S=Math.max(.5,Math.min(ch*dpr,cap)/H);
  const w=Math.round(W*S),h=Math.round(H*S);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  for(const f of onResize)f();
}
function setGfx(i){Save.d.gfx=i%GFX.length;perfDrop=0;Save.write();fit();}
addEventListener('resize',fit);
fit();
const toCanvas=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};};
const isTouch='ontouchstart'in window||navigator.maxTouchPoints>0;

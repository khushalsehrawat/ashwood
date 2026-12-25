/* ---------- core/canvas.js : the game canvas, sized to the screen and to the phone's strength ----------
   The game is designed in a 1280×720 coordinate space (W×H). The canvas itself is sized in real
   device pixels and every frame is drawn through a scale of S, so lines, the wanderer and text stay
   sharp. "auto" starts at up to 900 lines and steps down by itself if a phone cannot keep up.
   ctx is the canvas being painted: the backdrop and the light borrow it (see paintOn).             */
const cv=document.getElementById('c'),mainCtx=cv.getContext('2d',{alpha:false});let ctx=mainCtx;
const GFX=[{name:'auto',max:900},{name:'high',max:1440},{name:'smooth',max:720},{name:'ultra 4K',max:2160}];
// steps taken, one at a time, when frames run long: [resolution, leave out the faintest decoration]
const DROPS=[[1,0],[.8,0],[.8,1],[.64,1]],lite=()=>DROPS[perfDrop][1];
// run f with every drawing function painting on another canvas
function paintOn(g,f){const c=ctx;ctx=g;try{f();}finally{ctx=c;}}
let S=1,onResize=[],perfDrop=0;
function fit(){
  const css=Math.min(innerWidth/W,innerHeight/H),cw=W*css,ch=H*css;
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=window.devicePixelRatio||1,top=GFX[(Save.d.gfx|0)%GFX.length].max,cap=Math.max(Math.min(top,ch*dpr,500),Math.min(ch*dpr,top)*DROPS[perfDrop][0]);
  S=Math.max(.5,Math.min(ch*dpr,cap)/H);
  const w=Math.round(W*S),h=Math.round(H*S);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  mainCtx.imageSmoothingEnabled=true;mainCtx.imageSmoothingQuality='low'; // never 'high': it rebuilds every picture's mipmaps on every draw, which cost more than half the frame
  for(const f of onResize)f();
}
function setGfx(i){Save.d.gfx=i%GFX.length;perfDrop=0;Save.write();fit();}
addEventListener('resize',fit);
fit();
const toCanvas=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};};
const isTouch='ontouchstart'in window||navigator.maxTouchPoints>0;

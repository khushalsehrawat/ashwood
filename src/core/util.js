/* ---------- core/util.js : small math + canvas helpers ---------- */
const rng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
// finished art, frozen: drawing a live canvas makes the browser take a snapshot of it every single time
const frozen=c=>{try{const o=new OffscreenCanvas(c.width,c.height);o.getContext('2d').drawImage(c,0,0);return o.transferToImageBitmap();}catch(e){return c;}};
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const R=(x,y,w,h,g=true)=>({x,y,w,h,g});
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
const smooth=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t);};
const dist=(ax,ay,bx,by)=>Math.hypot(ax-bx,ay-by);
const rectDist=(x,y,r)=>Math.hypot(clamp(x,r.x,r.x+r.w)-x,clamp(y,r.y,r.y+r.h)-y);
const circRect=(x,y,rad,r)=>rectDist(x,y,r)<rad;
const rand=(a,b)=>a+Math.random()*(b-a);
const poly=(seed,n,r0)=>{const r=rng(seed),a=[];for(let i=0;i<n;i++){const ang=i/n*TAU,rr=r0*(.82+r()*.28);a.push([Math.cos(ang)*rr,Math.sin(ang)*rr]);}return a;};
const rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
function haptic(p){if(Save.d.hap&&navigator.vibrate)try{navigator.vibrate(p);}catch(e){}}
const fmtTime=s=>{s=Math.max(0,s|0);return `${(s/60)|0}:${String(s%60).padStart(2,'0')}`;};

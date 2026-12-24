/* ---------- ui/ui.js : tiny immediate-mode canvas UI (tap, mouse, keyboard, gamepad-style focus) ----------
   Each frame a screen calls uiFrame(name) then adds buttons; input hit-tests last frame's buttons. */
const UI={btns:[],focus:0,scr:'',t:0,mouse:false};
function uiFrame(scr){if(UI.scr!==scr){UI.scr=scr;UI.focus=0;UI.t=0;}UI.btns=[];}
function uiAdd(b){UI.btns.push(b);return UI.btns.length-1===UI.focus;}
function uiHit(x,y){for(let i=UI.btns.length-1;i>=0;i--){const b=UI.btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return i;}return -1;}
function uiActivate(i){const b=UI.btns[i];if(!b||Ads.busy)return;UI.focus=i;if(b.dis){sfx('lampOff');return;}sfx('uiOk');b.cb();}
function uiNav(dx,dy){
  const a=UI.btns[UI.focus];if(!a){UI.focus=0;return;}
  const ax=a.x+a.w/2,ay=a.y+a.h/2;let best=-1,bs=1e9;
  UI.btns.forEach((b,i)=>{if(i===UI.focus)return;const bx=b.x+b.w/2-ax,by=b.y+b.h/2-ay,along=bx*dx+by*dy;if(along<=4)return;
    const sc=along+Math.abs(bx*dy-by*dx)*2.5;if(sc<bs){bs=sc;best=i;}});
  if(best>=0){UI.focus=best;sfx('ui');}
}
// a lantern-marked text button, centred on x with its baseline at y
function textButton(label,x,y,o={}){
  ctx.font=o.font||'italic 23px Georgia,serif';
  const w=ctx.measureText(label).width+48,h=42,f=uiAdd({x:x-w/2,y:y-h+13,w,h,cb:o.cb,dis:o.dis});
  const base=o.ink==='dark'?'14,14,12':'238,236,226',a=(o.alpha??1)*(o.dis?.28:f?1:.6);
  ctx.textAlign='center';ctx.fillStyle=`rgba(${base},${a})`;ctx.fillText(label,x,y);
  if(f&&!o.dis){
    const tw=w-48,lx=x-tw/2-20,ly=y-7,p=.75+.25*Math.sin(T*4);
    ctx.globalCompositeOperation='screen';glowAt(SPR.warm,lx,ly,22,.9*p*(o.alpha??1));ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=`rgba(255,226,180,${(o.alpha??1)})`;ctx.beginPath();ctx.arc(lx,ly,2.6,0,TAU);ctx.fill();
    ctx.strokeStyle=`rgba(${base},${.35*(o.alpha??1)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-tw/2,y+8);ctx.lineTo(x+tw/2,y+8);ctx.stroke();
  }
}
function panel(x,y,w,h,a=.55){ctx.fillStyle=`rgba(8,8,10,${a})`;ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(235,235,228,.14)';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);}
function diamond(x,y,s,filled,a=1){ctx.save();ctx.translate(x,y);ctx.rotate(PI/4);
  if(filled){ctx.fillStyle=`rgba(255,200,130,${a})`;ctx.fillRect(-s,-s,s*2,s*2);}else{ctx.strokeStyle=`rgba(235,235,228,${.35*a})`;ctx.lineWidth=1;ctx.strokeRect(-s,-s,s*2,s*2);}
  ctx.restore();}

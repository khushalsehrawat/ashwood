/* ---------- objects/zip.js : b.zip(x0, y0, x1, y1, {spd}) — a wire to ride ----------
   Leap at the wire anywhere along it: the hook bites and you slide, faster and faster, trailing
   sparks. Jump to let go (with a kick upward). See zipRide in engine/player.js.               */
const zipY=(z,x)=>{const t=clamp((x-z.x0)/(z.x1-z.x0),0,1);return lerp(z.y0,z.y1,t)+Math.sin(t*PI)*10;};
defineObject('zip',{
  make:(x0,y0,x1,y1,o={})=>({x0,y0,x1,y1,spd:o.spd||430,snd:0,pd:null}),
  reset(z){z.pd=null;},
  update(z){
    const cx=P.x+P.w/2;
    if(P.dead||P.zip||P.rope||P.on||P.ropeCD>0||state!=='play'||cx<z.x0||cx>z.x1-70){z.pd=null;return;}
    const d=P.y+6-zipY(z,cx);
    if(Math.abs(d)<DIFF.grab*.8||(z.pd!==null&&z.pd*d<0)){P.zip=z;P.zx=cx;P.zv=Math.max(170,P.vx);P.jb=0;z.pd=null;sfx('hang',cx);sfx('rope',cx);sparks(cx,P.y,8,140);Save.stat('ropes');return;}
    z.pd=d;
  },
  draw(z){
    ctx.strokeStyle=ctx.fillStyle=INK;ctx.lineCap='round';
    for(const[x,y,s]of[[z.x0-14,z.y0,-1],[z.x1+14,z.y1,1]]){ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x+s*10,y+320);ctx.lineTo(x,y-18);ctx.stroke();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-14,y-12);ctx.lineTo(x+14,y-12);ctx.stroke();}
    ctx.lineWidth=2.2;ctx.beginPath();const pull=P.zip===z;ctx.moveTo(z.x0-14,z.y0);
    if(pull)ctx.lineTo(P.zx,zipY(z,P.zx));else ctx.quadraticCurveTo((z.x0+z.x1)/2,(z.y0+z.y1)/2+20,z.x1+14,z.y1);
    ctx.lineTo(z.x1+14,z.y1);ctx.stroke();
  },
  emit(z,L){ // light runs down the wire: this way
    for(let i=0;i<4;i++){const u=((L.t*.35+i/4)%1),x=lerp(z.x0,z.x1,u);ctx.fillStyle=`rgba(255,220,160,${.5*Math.sin(u*PI)})`;ctx.fillRect(x-7,zipY(z,x)-1,14,1.6);}
    if(P.zip===z){ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,P.zx,P.y,26+Math.random()*8,.7);ctx.globalCompositeOperation='source-over';}
  }
});

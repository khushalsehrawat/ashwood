/* ---------- engine/camera.js : smoothed follow camera with look-ahead and shake ---------- */
const cam={x:0,y:0,shake:0,lx:0};
function addShake(v){cam.shake=Math.max(cam.shake,v);}
function camSnap(){cam.x=P.x-W*.42+40;cam.y=P.y-470;}
function camUpdate(dt){
  cam.shake=Math.max(0,cam.shake-dt*(20+cam.shake*1.5));
  const k=P.dead?0:1;
  let tx=P.x-W*.42+P.face*60,ty=Math.min(P.y,700)-470;
  if(state==='title'||state==='select')tx+=Math.sin(T*.07)*90-40;
  if(state==='ending')tx=Math.max(tx,L.exit.x+300-W*.5);
  { // a boss holds the camera on its arena
    const b=L.boss;if(b&&(b.st==='intro'||b.st==='fight'||b.st==='dead')){const mid=(b.x0+b.x1)/2-W/2;tx=mid+clamp(P.x-(b.x0+b.x1)/2,-160,160)*.35;ty=b.y-506;}
    else if(P.zip)tx+=110;
  }
  cam.lx=cam.x;
  cam.x=lerp(cam.x,tx,Math.min(1,dt*3.2*k));
  cam.y=lerp(cam.y,ty,Math.min(1,dt*2.6*k));
  cam.x=clamp(cam.x,-260,L.end-W);
}

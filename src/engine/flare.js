/* ---------- engine/flare.js : flares — thrown fire that blazes for a few seconds ----------
   G / ✸ / swipe down throws one ahead of you. A burning flare is a big mechanical light
   (LIGHT.flare px): crawlers flee from it, shades are banished, the Warden is stunned.
   You carry DIFF.flares of them; every resting place (and every fall) refills the satchel.  */
const FL={n:3,list:[],flash:0,empty:0};
const flaresOn=()=>!!(L&&L.foes);
const flareK=f=>Math.min(1,f.t/.22)*clamp((f.life-f.t)/1.4,0,1);

function throwFlare(){
  if(state!=='play'||P.dead||!flaresOn()||P.noLantern)return false;
  if(FL.n<=0){sfx('lampOff',P.x);FL.empty=1;return false;}
  FL.n--;Save.stat('flares');
  const hp=handPos();
  FL.list.push({x:hp.x,y:hp.y-6,vx:P.face*440+P.vx*.4,vy:-430+Math.min(0,P.vy*.2),t:0,life:7.5,on:null,ox:0,rest:false,rot:0,snd:0});
  sfx('flare',hp.x);sparks(hp.x,hp.y,16,200);
  return true;
}
// the strongest burning flare within r of (x,y), or null
function flareNear(x,y,r){
  for(const f of FL.list){const k=flareK(f);if(k>.2&&(f.x-x)**2+(f.y-y)**2<(r*Math.max(.6,k))**2)return f;}
  return null;
}
function flareUpdate(dt){
  FL.flash=Math.max(0,FL.flash-dt*1.5);FL.empty=Math.max(0,FL.empty-dt*1.2);
  for(const f of FL.list){
    f.t+=dt;
    if(!f.rest){
      f.vy=Math.min(1400,f.vy+G*dt);const ox=f.x,oy=f.y;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vx*dt*.05;
      const r={x:f.x-4,y:f.y-4,w:8,h:8};
      for(const s of L.sol){
        if(!ov(r,s))continue;
        if(oy+4<=s.y+2&&f.vy>0){f.y=s.y-4;f.vy*=-.28;f.vx*=.5;if(f.vy>-70){f.vy=0;f.rest=true;f.on=s;f.ox=f.x-s.x;}if(near(f.x,900))sfx('clink',f.x,.4);}
        else{f.x=ox;f.vx*=-.35;}
        break;
      }
      const w=L.objs.water&&waterAt(L,f.x);
      if(w&&f.y>w.y+2){splash(f.x,w.y,.6);f.t=Math.max(f.t,f.life);}
      if(f.y>1150)f.t=f.life+1;
    }else if(f.on){
      if(!L.sol.includes(f.on)||f.x<f.on.x-4||f.x>f.on.x+f.on.w+4){f.rest=false;f.on=null;}
      else if(f.on.mv||f.on.crate||!L.statics.includes(f.on)){f.x=f.on.x+f.ox;f.y=f.on.y-4;}
    }
    const k=flareK(f);
    if(k>.05){
      if(Math.random()<dt*70*k)addPart({x:f.x+rand(-2,2),y:f.y-3,vx:rand(-50,50),vy:rand(-160,-50),s:rand(1.2,2.6),r:0,vr:0,life:rand(.3,.8),max:.8,g:.05,k:'spark'});
      if(Math.random()<dt*7*k)addPart({x:f.x,y:f.y-8,vx:rand(-12,12),vy:rand(-50,-25),s:rand(5,9),r:0,vr:0,life:rand(.8,1.4),max:1.4,g:-.01,k:'puff'});
      f.snd-=dt;if(f.snd<=0){f.snd=.16;if(near(f.x,900))sfx('flareBurn',f.x,.7*k);}
    }
  }
  if(FL.list.length&&FL.list.some(f=>f.t>f.life+.3))FL.list=FL.list.filter(f=>f.t<=f.life+.3);
}
function flareLights(out){
  for(const f of FL.list){const k=flareK(f);if(k>.03)out.push({x:f.x,y:f.y-4,r:LIGHT.flare*k*(.93+.07*Math.sin(T*29+f.x)),col:'flare',a:k,ring:.6});}
}
function drawFlares(){ // the stick itself, in world space before the darkness
  ctx.fillStyle=INK;
  for(const f of FL.list){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rest?-.2:f.rot);ctx.fillRect(-7,-2,14,4);ctx.restore();}
}
function emitFlares(){ // the white-hot tip, after the darkness
  for(const f of FL.list){const k=flareK(f);if(k<.03)continue;
    ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,f.x,f.y-3,26+Math.random()*6,k*.9);ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=`rgba(255,245,225,${k})`;ctx.beginPath();ctx.arc(f.x+(f.rest?5:0),f.y-3,2.4+Math.random()*.8,0,TAU);ctx.fill();}
}

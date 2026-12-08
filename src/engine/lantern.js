/* ---------- engine/lantern.js : the one warm light ----------
   Carried, it lights a small circle around you. Set down (F / ◉), it burns brighter and stays.
   Hung on a hook, it rides the rail. It returns to your hand at every new resting place.   */
const LN={held:true,x:0,y:0,vy:0,on:null,ox:0,hook:null,fly:0,fx:0,fy:0,tgt:null};

function lanternLight(){
  if(P.noLantern)return null;
  const fl=.88+.12*Math.sin(T*23)*Math.sin(T*7.3);
  if(P.dead){if(!drop.on)return LN.held?null:{x:LN.x,y:LN.y,r:LIGHT.place,col:'warm',a:fl,ring:1};
    const k=Math.max(0,1-P.dT/1.1);return k>0?{x:drop.x,y:drop.y,r:LIGHT.carry*k,col:'warm',a:fl*k}:null;}
  return{x:LN.x,y:LN.y,r:LN.held||LN.fly?LIGHT.carry:LIGHT.place,col:'warm',a:fl,ring:LN.held?.45:1,lantern:1};
}

function lanternPlace(){
  if(!LN.held||P.dead||P.noLantern||P.rope)return false;
  const hp=handPos();
  for(const hk of L.objs.hook)if(dist(hp.x,hp.y,hk.x,hk.y)<LIGHT.hook){LN.held=false;LN.hook=hk;LN.on=null;sfx('hang',hk.x);return true;}
  if(!P.on)return false;
  LN.held=false;LN.hook=null;LN.on=null;LN.vy=0;
  LN.x=P.x+P.w/2+P.face*14;LN.y=P.y+P.h-8;
  const r={x:LN.x-5,y:LN.y-7,w:10,h:14};
  if(L.sol.some(s=>ov(r,s)&&s.y<LN.y-6))LN.x=P.x+P.w/2;   // don't push it into a wall
  sfx('place',LN.x);sparks(LN.x,LN.y,6,60);
  return true;
}
function lanternTake(){
  if(LN.held||LN.fly||LN.tgt)return false;
  if(dist(P.x+P.w/2,P.y+P.h/2,LN.x,LN.y)<LIGHT.pickup){LN.held=true;LN.hook=null;LN.on=null;sfx('pick',LN.x);return true;}
  return false;
}
// fly home to the hand (or to a fixed point, for the ending)
function lanternRecall(tgt=null){
  if(LN.held&&!tgt)return;
  LN.held=false;LN.fly=.0001;LN.fx=LN.x;LN.fy=LN.y;LN.hook=null;LN.on=null;LN.tgt=tgt;sfx('recall',LN.x);
}

function lanternUpdate(dt){
  if(P.noLantern)return;
  // dust motes drifting through the warm light
  if(Math.random()<dt*5)addPart({x:LN.x+rand(-110,110),y:LN.y+rand(-100,50),vx:rand(-8,8),vy:rand(-12,-2),s:rand(.8,1.8),r:0,vr:0,life:rand(2.2,4),max:4,g:0,k:'mote'});
  if(LN.held){const hp=handPos();LN.x=hp.x;LN.y=hp.y;return;}
  if(LN.fly){
    LN.fly+=dt/.85;const t=ease(Math.min(1,LN.fly));
    const tg=LN.tgt||handPos(),d=dist(LN.fx,LN.fy,tg.x,tg.y);
    LN.x=lerp(LN.fx,tg.x,t);LN.y=lerp(LN.fy,tg.y,t)-Math.sin(t*PI)*Math.min(160,40+d*.25);
    if(Math.random()<dt*50)addPart({x:LN.x,y:LN.y,vx:rand(-30,30),vy:rand(-30,30),s:rand(1.2,2.4),r:0,vr:0,life:rand(.4,.8),max:.8,g:0,k:'spark'});
    if(LN.fly>=1){LN.fly=0;if(LN.tgt){LN.hook=LN.tgt;LN.tgt=null;}else{LN.held=true;sfx('pick',LN.x);}}
    return;
  }
  if(LN.hook){LN.x=LN.hook.x;LN.y=LN.hook.y;return;}
  if(LN.on){ // riding a crate, a moving platform, a plank…
    const s=LN.on;
    if(L.sol.includes(s)&&LN.x>s.x-3&&LN.x<s.x+s.w+3){LN.x=s.x+LN.ox;LN.y=s.y-7;return;}
    LN.on=null;
  }
  LN.vy=Math.min(1400,LN.vy+G*dt);LN.y+=LN.vy*dt;
  const r={x:LN.x-5,y:LN.y-7,w:10,h:14};
  for(const s of L.sol)if(ov(r,s)&&LN.vy>=0){
    LN.y=s.y-7;if(LN.vy>280)sfx('clink',LN.x,clamp(LN.vy/900,.3,1));LN.vy=0;
    if(s.mv||s.crate||s.gh||s.cb||!L.statics.includes(s)){LN.on=s;LN.ox=LN.x-s.x;}
    break;
  }
  if(LN.y>1100)lanternRecall();
}

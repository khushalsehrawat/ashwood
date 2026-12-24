/* ---------- engine/level.js : turns a level script into a playable world ---------- */
function buildLevel(def,i){
  const o={i,def,name:def.name,ch:def.ch||0,dark:Math.max(def.dark||0,.3),flashes:[],statics:[],objs:{},cps:[],hints:[],
    exit:{x:4000,kind:'arch'},sig:{},sigN:{},lights:[],glows:[],sol:[],gl:{},glN:0,t:0,ht:0,time:0,got:0,fresh:0};
  for(const n of TORDER)o.objs[n]=[];
  const b={
    g:(x0,x1,y=560)=>o.statics.push(R(x0,y,x1-x0,1400)),                 // ground slab, top at y
    wall:(x0,x1,y0,y1)=>o.statics.push(R(x0,y0,x1-x0,y1-y0,false)),
    pit:(x0,x1,fy)=>{o.statics.push(R(x0,fy,x1-x0,1000));b.spike(x0,x1,fy);},
    cp:(x,y=560)=>o.cps.push({x,y}),                                      // resting place (checkpoint)
    hint:(x,y,t)=>o.hints.push([x,y,t]),
    exit:(x,kind)=>{o.exit={x,kind:kind||'arch'};}
  };
  for(const n of TORDER){const T=Types[n];if(T.make)b[n]=(...a)=>{const x=T.make(...a);x.type=n;o.objs[n].push(x);return x;};}
  def.build(b);
  o.surf=x=>{let y=9999;for(const s of o.statics)if(s.g&&s.x<=x&&x<s.x+s.w&&s.y<y)y=s.y;return y;};
  if(i>=0&&def.rope)ropeTask(o,b,def.rope,def.ch); // a rope crossing before the light (see levels/index.js)

  o.exit.y=o.surf(o.exit.x);o.statics.push(R(o.exit.x-50,o.exit.y,1100,1400));
  o.end=o.exit.x+700;
  o.statics.push(R(-700,-2000,400,4000,false),R(o.end,-2000,400,4000,false));
  for(const n of TORDER){const T=Types[n];if(T.init)o.objs[n].forEach((x,k)=>T.init(x,o,k));}
  o.foes=['crawl','shade','warden','bat','raider','boss'].some(n=>o.objs[n].length>0);
  o.boss=o.objs.boss[0]||null;
  if(i>=0)scatterGlimmers(o);

  // scenery
  const r=rng(100+(i+1)*17);
  o.trees=[];for(let x=200+r()*200;x<o.end+300;x+=320+r()*420){const s=o.surf(x);if(s<9000)o.trees.push({x,w:20+r()*30,b:s+6,s:(r()*1e9)|0});}
  o.vines=[];for(let k=0;k<34;k++)o.vines.push({x:r()*(o.end+600)-200,len:80+r()*220,ph:r()*6,w:1+r()*1.6,lv:r()<.6});
  o.blades=[];
  for(const s of o.statics){if(!s.g)continue;for(let x=s.x;x<s.x+s.w;x+=3+r()*4){
    if(o.objs.plate.some(p=>x>p.x-4&&x<p.x+p.w+4&&s.y===p.y))continue;
    if(o.objs.water.some(w=>x>w.x0-2&&x<w.x1+2&&s.y>w.y-30))continue;
    o.blades.push({x,y:s.y,h:3+r()*(r()<.1?20:10),l:(r()-.5)*7});}}
  // small glowing mushrooms and buried stones
  o.flora=[];o.strata=[];
  for(const s of o.statics){if(!s.g||s.w<60||s.y>740)continue;
    for(let x=s.x+20+r()*90;x<s.x+s.w-16;x+=70+r()*190){if(o.objs.water.some(w=>x>w.x0-4&&x<w.x1+4))continue;
      if(o.objs.plate.some(p=>x>p.x-10&&x<p.x+p.w+10))continue;
      o.flora.push({x,y:s.y,n:1+(r()*3|0),h:7+r()*9,s:(r()*1e6)|0,k:0});}
    for(let x=s.x+14;x<s.x+s.w-20;x+=26+r()*70)o.strata.push({x,y:s.y+18+r()*r()*230,w:8+r()*26,h:4+r()*10,a:(r()-.5)*.5});}
  o.start=o.cps[0].x;
  return o;
}

/* The rope crossing: the ground is cut where the light used to be, a spiked gulf opens,
   ropes hang over it and the light moves to the far side. It grows harder through the game:
     single rope → two ropes → rope, crumbling ledge, rope → three ropes.                     */
const ROPE_KINDS=[
  {gw:360,ropes:[130]},
  {gw:600,ropes:[130,370]},
  {gw:720,ropes:[130,530],crumb:[290,-60,90]},
  {gw:860,ropes:[130,370,610]}
];
/* Glimmers: little lights that lead the way — rows along the ground, arcs over gaps, a string over the water. */
function scatterGlimmers(o){
  const x0=o.start0||o.cps[0].x+220,x1=(o.boss?o.boss.x0-120:o.exit.x-60),r=rng(900+o.i*31);
  const put=(x,y)=>o.objs.glim.push(Types.glim.make(x,y));
  for(let x=x0;x<x1;){
    const s=o.surf(x),w=o.objs.water.find(q=>x>=q.x0&&x<q.x1);
    if(w){for(let k=0;k<6&&x+k*36<w.x1-40;k++)put(x+k*36,w.y-70-(k%6>1&&k%6<4?26:0));x+=420;continue;}
    if(s>760){ // a gap: an arc of lights shows the jump
      let e=x;while(e<x1&&o.surf(e)>760)e+=10;
      const gw=e-x;if(gw<190){const y0=Math.min(o.surf(x-14),o.surf(e+4));if(y0<760)for(let k=0;k<5;k++)put(x+gw*(k+.5)/5,y0-62-Math.sin((k+.5)/5*PI)*52);}
      x=e+60;continue;
    }
    const flat=o.surf(x+150)===s;if(!flat){x+=60;continue;}
    const hi=r()<.3;for(let k=0;k<5;k++)put(x+k*32,s-(hi?70+Math.sin((k+.5)/5*PI)*48:42));
    x+=330+r()*220;
  }
}
const ROPE_PLAN=[0,0,1,1,2,1,2,3,1,2,3,2,3];
function ropeTask(o,b,n,ch){
  const X=o.exit.x;let y=o.surf(X);
  if(y>9000){ // the light stood past the last ground: carry that ground up to it
    let last=null;for(const s of o.statics)if(s.g&&s.x+s.w<=X&&(!last||s.x+s.w>last.x+last.w))last=s;
    y=last?last.y:560;const x0=last?last.x+last.w:X-300;o.statics.push(R(x0,y,X-x0,1400));
  }
  o.statics=o.statics.filter(s=>!(s.g&&s.x>=X));
  for(const s of o.statics)if(s.g&&s.x<X&&s.x+s.w>X)s.w=X-s.x;
  const k=ROPE_KINDS[ROPE_PLAN[(n-1)%ROPE_PLAN.length]];
  const last=o.cps[o.cps.length-1];if(X-last.x>520)o.cps.push({x:X-150,y});
  b.pit(X,X+k.gw,y+220);
  for(const rx of k.ropes)b.rope(X+rx,y-410,360,14,ch>=4?{fray:3.4}:{}); // deep in the wood the ropes are rotten
  if(k.crumb)b.crumb(X+k.crumb[0],y+k.crumb[1],k.crumb[2]);
  b.g(X+k.gw,X+k.gw+1700,y);
  b.hint(X-40,y-160,n===1?'leap into the rope  ·  ◀ ▶ to swing  ·  jump to let go':k.ropes.length>1?'rope to rope  ·  let go at the top of the swing':'one more swing to the light');
  o.exit.x=X+k.gw+320;o.ropeX=X;
}

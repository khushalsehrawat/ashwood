/* ---------- engine/level.js : turns a level script into a playable world ---------- */
function buildLevel(def,i){
  const o={i,def,name:def.name,ch:def.ch||0,dark:def.dark||0,statics:[],objs:{},cps:[],hints:[],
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
  // every even-numbered level ends with a rope crossing before the light
  if(i>=0&&(i+1)%2===0&&!def.noRope)ropeTask(o,b,(i+1)/2);

  o.exit.y=o.surf(o.exit.x);o.statics.push(R(o.exit.x-50,o.exit.y,1100,1400));
  o.end=o.exit.x+700;
  o.statics.push(R(-700,-2000,400,4000,false),R(o.end,-2000,400,4000,false));
  for(const n of TORDER){const T=Types[n];if(T.init)o.objs[n].forEach((x,k)=>T.init(x,o,k));}
  o.foes=o.objs.crawl.length+o.objs.shade.length+o.objs.warden.length>0;

  // scenery
  const r=rng(100+(i+1)*17);
  o.trees=[];for(let x=200+r()*200;x<o.end+300;x+=320+r()*420){const s=o.surf(x);if(s<9000)o.trees.push({x,w:20+r()*30,b:s+6,s:(r()*1e9)|0});}
  o.vines=[];for(let k=0;k<34;k++)o.vines.push({x:r()*(o.end+600)-200,len:80+r()*220,ph:r()*6,w:1+r()*1.6,lv:r()<.6});
  o.blades=[];
  for(const s of o.statics){if(!s.g)continue;for(let x=s.x;x<s.x+s.w;x+=3+r()*4){
    if(o.objs.plate.some(p=>x>p.x-4&&x<p.x+p.w+4&&s.y===p.y))continue;
    if(o.objs.water.some(w=>x>w.x0-2&&x<w.x1+2&&s.y>w.y-30))continue;
    o.blades.push({x,y:s.y,h:3+r()*(r()<.1?20:10),l:(r()-.5)*7});}}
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
const ROPE_PLAN=[0,0,1,1,2,1,2,3,1,2,3,2,3];
function ropeTask(o,b,n){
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
  for(const rx of k.ropes)b.rope(X+rx,y-410,360);
  if(k.crumb)b.crumb(X+k.crumb[0],y+k.crumb[1],k.crumb[2]);
  b.g(X+k.gw,X+k.gw+1700,y);
  b.hint(X-40,y-160,n===1?'leap into the rope  ·  ◀ ▶ to swing  ·  jump to let go':k.ropes.length>1?'rope to rope  ·  let go at the top of the swing':'one more swing to the light');
  o.exit.x=X+k.gw+320;o.ropeX=X;
}

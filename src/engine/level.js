/* ---------- engine/level.js : turns a level script into a playable world ---------- */
function buildLevel(def,i){
  const o={i,def,name:def.name,ch:def.ch||0,dark:def.dark||0,statics:[],objs:{},cps:[],hints:[],
    exit:{x:4000,kind:'arch'},sig:{},sigN:{},lights:[],glows:[],sol:[],gl:{},glN:0,t:0,time:0,got:0,fresh:0};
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
  o.exit.y=o.surf(o.exit.x);o.statics.push(R(o.exit.x-50,o.exit.y,1100,1400));
  o.end=o.exit.x+700;
  o.statics.push(R(-700,-2000,400,4000,false),R(o.end,-2000,400,4000,false));
  for(const n of TORDER){const T=Types[n];if(T.init)o.objs[n].forEach((x,k)=>T.init(x,o,k));}

  // scenery
  const r=rng(100+(i+1)*17);
  o.trees=[];for(let x=200+r()*200;x<o.end+300;x+=320+r()*420){const s=o.surf(x);if(s<9000)o.trees.push({x,w:20+r()*30,b:s+6,s:(r()*1e9)|0});}
  o.vines=[];for(let k=0;k<34;k++)o.vines.push({x:r()*(o.end+600)-200,len:80+r()*220,ph:r()*6,w:1+r()*1.6,lv:r()<.6});
  o.blades=[];
  for(const s of o.statics){if(!s.g)continue;for(let x=s.x;x<s.x+s.w;x+=3+r()*4){
    if(o.objs.plate.some(p=>x>p.x-4&&x<p.x+p.w+4&&s.y===p.y))continue;
    o.blades.push({x,y:s.y,h:3+r()*(r()<.1?20:10),l:(r()-.5)*7});}}
  o.start=o.cps[0].x;
  return o;
}

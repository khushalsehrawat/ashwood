/* ---------- engine/lights.js : who is lit ----------
   L.lights = mechanical lights (they wake stones, solidify pale planks, wither thorns, repel shades)
   L.glows  = decorative lights (embers, cairns, hearth) — only seen, never felt.               */
function computeLights(){
  const Ls=L.lights,Gs=L.glows;Ls.length=0;Gs.length=0;
  const lp=lanternLight();if(lp)Ls.push(lp);
  flareLights(Ls);
  eachObj('light',(T,o)=>{const l=T.light(o,L);if(l)(l.mech===false?Gs:Ls).push(l);});
  for(const f of L.flashes)Gs.push({x:f.x,y:f.y,r:f.r,col:f.col,a:f.a*(f.t/f.d),mech:false});
  for(let i=1;i<=cpI&&i<L.cps.length;i++){const c=L.cps[i];Gs.push({x:c.x-10,y:c.y-34,r:62,col:'warm',a:.6+.1*Math.sin(T*9+i),mech:false});}
}
// a short burst of light that is only seen: stone on stone, a pot of fire, a boss struck
function flash(x,y,r=130,a=.9,d=.28,col='gold'){if(L&&L.flashes.length<14)L.flashes.push({x,y,r,a,d,t:d,col});}
const isLit=(x,y)=>{for(const l of L.lights)if((l.x-x)**2+(l.y-y)**2<l.r*l.r)return l;return null;};
const rectLit=r=>{for(const l of L.lights)if(rectDist(l.x,l.y,r)<l.r)return true;return false;};

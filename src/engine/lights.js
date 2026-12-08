/* ---------- engine/lights.js : who is lit ----------
   L.lights = mechanical lights (they wake stones, solidify pale planks, wither thorns, repel shades)
   L.glows  = decorative lights (embers, cairns, hearth) — only seen, never felt.               */
function computeLights(){
  const Ls=L.lights,Gs=L.glows;Ls.length=0;Gs.length=0;
  const lp=lanternLight();if(lp)Ls.push(lp);
  flareLights(Ls);
  eachObj('light',(T,o)=>{const l=T.light(o,L);if(l)(l.mech===false?Gs:Ls).push(l);});
  for(let i=1;i<=cpI&&i<L.cps.length;i++){const c=L.cps[i];Gs.push({x:c.x-10,y:c.y-34,r:34,col:'warm',a:.55+.1*Math.sin(T*9+i),mech:false});}
}
const isLit=(x,y)=>{for(const l of L.lights)if((l.x-x)**2+(l.y-y)**2<l.r*l.r)return l;return null;};
const rectLit=r=>{for(const l of L.lights)if(rectDist(l.x,l.y,r)<l.r)return true;return false;};

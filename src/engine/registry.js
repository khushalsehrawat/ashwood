/* ---------- engine/registry.js : the object plug-in system ----------
   Every file in src/objects/ calls defineObject(name, def). The level builder then gets a
   b.<name>(...) function automatically, and the world loop calls the hooks below.
   To add a new object: create src/objects/myThing.js, list it in manifest.json, use b.myThing() in a level.

   def hooks (all optional):
     make(...args)        -> new object (called by the level script)
     init(o, L, index)    after the whole level is built (surface heights are known)
     reset(o, L, cpX)     when the player respawns at checkpoint x = cpX
     update(o, dt, L)     every physics tick (1/120 s), in manifest order
     solid(o, L)          -> rect or null : collides with player, crates and lantern
     hazard(o, L)         -> true if it is hurting the player right now (lethal:true = no guard helps)
     light(o, L)          -> {x,y,r,col,a,mech?} a light source (mech:false = only visual)
     draw(o, L, cx, cy)   world-space drawing before darkness; layer:'back'|'main'|'front'
     emit(o, L, cx, cy)   world-space drawing AFTER darkness (glowing parts, glyphs)

   Wiring: sources call emit(L, channel) each tick they are active; consumers read powered(L, ch).
   A channel can be a string or an array of strings (all must be active). */
const Types={},TORDER=[];
function defineObject(name,def){Types[name]=def;TORDER.push(name);}
const powered=(L,ch)=>ch==null?true:Array.isArray(ch)?ch.every(c=>L.sig[c]):!!L.sig[ch];
const emitSig=(L,ch)=>{if(ch!=null)L.sigN[ch]=true;};
const glyphOf=(L,ch)=>L.gl[ch]??(L.gl[ch]=L.glN++);
function drawChGlyph(L,ch,x,y,s=6){
  if(ch==null)return;
  const list=Array.isArray(ch)?ch:[ch];
  list.forEach((c,i)=>{const on=!!L.sig[c];
    ctx.strokeStyle=on?'rgba(255,196,120,.95)':'rgba(225,225,215,.38)';ctx.lineWidth=1.6;
    drawGlyph(ctx,x+(i-(list.length-1)/2)*(s*2.8),y,glyphOf(L,c),s);});
}
const near=(x,r=800)=>Math.abs(x-P.x)<r;
function eachObj(hook,fn){for(const n of TORDER){const T=Types[n];if(!T[hook])continue;for(const o of L.objs[n])fn(T,o);}}

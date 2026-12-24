/* ---------- levels/index.js : play order — eight chapters, each five paths and a boss ----------
   Each level's id is its name (or its own `id`): progress is saved by id, so order changes never
   scramble a save. `rope` adds the rope crossing before the light; its number sets how hard it is.
   The level marked `ending:true` plays the ending.                                                 */
const OLDL=[...CH1,...CH2,...CH3,...CH4];
OLDL.forEach((l,i)=>{if((i+1)%2===0&&!l.noRope)l.rope=(i+1)/2;}); // the crossings of the original 27 levels, unchanged
const old=n=>{const l=OLDL.find(q=>q.name===n);if(!l)throw Error('no level '+n);return l;};
{ // small upgrades to the original paths: new foes and toys where they had only distance
  const more=(n,f)=>{const l=old(n),g=l.build;l.build=b=>{g(b);f(b);};};
  more('the edge of the wood',b=>{b.cap(3380,544);b.glim(3380,340);b.glim(3380,310);b.glim(3380,280);});
  more('the gallows grove',b=>{b.spider(1660,300,505,2.8);});
  more('the still water',b=>{b.raider(3420,3380,3560,{every:3.4});});
  more('the lantern barge',b=>{b.bat(3260,210);});
  more('the shade hollow',b=>{b.bat(2060,180);});
  more('the black current',b=>{b.raider(2850,2700,3080,{every:3.2});});
  more('the flooded road',b=>{b.raider(2850,2700,3080,{every:3});});
  more('the drowned bells',b=>{b.bat(1300,190);b.raider(3000,2800,3180,{every:3.2});});
  more('the sunken stair',b=>{b.bat(3380,200);});
  more("the warden's hollow",b=>{b.raider(2300,2150,2580,{every:3.4});});
}
old('the heart-tree').id='the heart-tree';old('the heart-tree').ending=false;
{const h=old('the heart-tree'),g=h.build;h.name='almost home';h.build=b=>{g(b);b.exit(4100);};}
const PLAN=[
  [...['the edge of the wood','the thorn steps','the lifting wood','the hollow gate','the long fall'].map(old),BOSSL.mossback],
  [old('the gallows grove'),NEWL.wires,NEWL.caps,old('the still water'),NEWL.bells,BOSSL.widow],
  [...['the pale planks','the bramble road','the stone that wakes','the light ferry','the lantern barge'].map(old),BOSSL.moth],
  [NEWL.stones,old('the shade hollow'),NEWL.bats,old('the weight of light'),NEWL.hill,BOSSL.golem],
  [...['the broken stair','the iron gates','the night river','the black current','the grinding dark'].map(old),BOSSL.king],
  [...['the flooded road','the drowned bells','the reed maze','the sunken stair'].map(old),NEWL.raiders,BOSSL.serpent],
  [NEWL.updraft,old('the last light'),NEWL.fraying,old("the warden's wake"),NEWL.orchard,BOSSL.twins],
  [NEWL.fleet,old("the warden's hollow"),NEWL.falling,NEWL.night,old('almost home'),BOSSL.warden]
];
const LEVELS=PLAN.flatMap((c,ch)=>c.map(l=>Object.assign(l,{ch})));
LEVELS.forEach(l=>{l.id=l.id||l.name;});
const CHAPTER_OF=i=>LEVELS[i].ch;
const chapterLevels=ch=>LEVELS.map((l,i)=>l.ch===ch?i:-1).filter(i=>i>=0);

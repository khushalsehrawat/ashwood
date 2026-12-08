/* ---------- levels/index.js : play order. Re-order or add chapters here. ----------
   Each level's id is its name: progress is saved by id, so order changes never scramble a save.
   The level marked `ending:true` (the Heart-tree) plays the ending; chapter IV comes after it,
   and finishing the last level shows the "new paths coming soon" screen.                       */
const LEVELS=[...CH1,...CH2,...CH3,...CH4];
LEVELS.forEach(l=>{l.id=l.id||l.name;});
const CHAPTER_OF=i=>LEVELS[i].ch;
const chapterLevels=ch=>LEVELS.map((l,i)=>l.ch===ch?i:-1).filter(i=>i>=0);

/* ---------- core/save.js : progress, settings and statistics, kept on the device only (localStorage) ----------
   Progress is stored per level *id* (its name), so levels can be inserted or re-ordered
   without scrambling anyone's embers or best times.                                        */
const OLD_ORDER=['the edge of the wood','the thorn steps','the lifting wood','the hollow gate','the long fall','the gallows grove',
  'the pale planks','the bramble road','the stone that wakes','the light ferry','the shade hollow','the weight of light',
  'the broken stair','the iron gates','the night river','the grinding dark','the last light','the heart-tree'];
const lvId=li=>LEVELS[li]?LEVELS[li].id:String(li);
const lvIndex=id=>LEVELS.findIndex(l=>l.id===id);
const Save={
  d:{v:3,unlocked:0,cur:0,unlId:null,curId:null,embers:{},best:{},music:1,sfx:1,seenIntro:0,deaths:0,done:0,gfx:0,
     diff:RELEASE?1:0,ctrl:0,tips:{},soon:0,glim:0,flame:0,scarf:0,own:{},hap:1,gift:0,bosses:{},easyOnce:0,share:null,adDay:0,adN:0,
     stats:{time:0,jumps:0,flares:0,repel:0,ropes:0,boats:0,levels:0,rocks:0,sessions:0,firstDay:0,lastDay:0,streak:0,bestStreak:0,bosses:0,chain:0,glims:0}},
  load(){
    try{
      const s=JSON.parse(localStorage.getItem('ashwood.save')||'null');
      if(s&&s.v===3){const st=Object.assign({},this.d.stats,s.stats||{});Object.assign(this.d,s);this.d.stats=st;}
      else if(s&&s.v===2){ // 1.1 save: progress was stored by position in the old 18-level order
        const keep=['music','sfx','seenIntro','deaths','done','gfx'];for(const k of keep)if(k in s)this.d[k]=s[k];
        for(const i in s.embers)if(OLD_ORDER[i])this.d.embers[OLD_ORDER[i]]=s.embers[i];
        for(const i in s.best)if(OLD_ORDER[i])this.d.best[OLD_ORDER[i]]=s.best[i];
        this.d.unlId=OLD_ORDER[Math.min(s.unlocked|0,17)];this.d.curId=OLD_ORDER[Math.min(s.cur|0,17)];
      }else{ // migrate the 1.0 save (single level number, 11 levels)
        const old=parseInt(localStorage.getItem('ashwood.lv')||'0',10)||0;
        if(old>0){const m=old>=6?old+6:old;this.d.unlId=this.d.curId=OLD_ORDER[Math.min(m,17)];this.d.seenIntro=1;}
      }
    }catch(e){}
    if(!RELEASE&&!this.d.easyOnce){this.d.easyOnce=1;this.d.diff=0;} // the testing build begins on easy
    DIFF=DIFFS[clamp(this.d.diff|0,0,DIFFS.length-1)];
  },
  gift:0,
  open(){return RELEASE?this.d.unlocked:LEVELS.length-1;}, // the last level that may be played
  // called once the level list exists: turn stored ids back into positions
  resolve(){
    const u=this.d.unlId!=null?lvIndex(this.d.unlId):-1,c=this.d.curId!=null?lvIndex(this.d.curId):-1;
    if(u>=0)this.d.unlocked=u;if(c>=0)this.d.cur=c;
    if(this.d.done){const hx=lvIndex('the heart-tree');if(hx>=0)this.d.unlocked=Math.max(this.d.unlocked,Math.min(hx+1,LEVELS.length-1));}
    this.d.unlocked=clamp(this.d.unlocked|0,0,LEVELS.length-1);this.d.cur=clamp(this.d.cur|0,0,LEVELS.length-1);
    // a new day of play keeps the streak alive
    const day=Math.floor(Date.now()/864e5),st=this.d.stats;
    if(!st.firstDay)st.firstDay=day;
    if(st.lastDay!==day){st.streak=st.lastDay===day-1?st.streak+1:1;st.lastDay=day;st.sessions++;
      this.gift=20+10*Math.min(8,st.streak);this.d.glim+=this.gift;} // a small gift for coming back
    st.bestStreak=Math.max(st.bestStreak,st.streak);
    this.write();
  },
  write(){
    if(typeof LEVELS!=='undefined'){this.d.unlId=lvId(this.d.unlocked);this.d.curId=lvId(this.d.cur);}
    try{localStorage.setItem('ashwood.save',JSON.stringify(this.d));}catch(e){}
  },
  has(li,k){const e=this.d.embers[lvId(li)];return !!(e&&e[k]);},
  take(li,k){if(li<0)return false;const id=lvId(li),e=this.d.embers[id]||(this.d.embers[id]=[0,0,0]);if(e[k])return false;e[k]=1;this.write();return true;},
  count(li){const e=this.d.embers[lvId(li)];return e?e[0]+e[1]+e[2]:0;},
  total(){let n=0;for(let i=0;i<LEVELS.length;i++)n+=this.count(i);return n;},
  bestOf(li){return this.d.best[lvId(li)];},
  best(li,deaths,time,stars){const id=lvId(li),b=this.d.best[id];
    this.d.best[id]={d:b?Math.min(b.d,deaths):deaths,t:b?Math.min(b.t,time):time,s:Math.max(b&&b.s||0,stars)};},
  stars(li){const b=this.d.best[lvId(li)];return b?(b.s||1):0;},
  starTotal(){let n=0;for(let i=0;i<LEVELS.length;i++)n+=this.stars(i);return n;},
  cleared(){let n=0;for(let i=0;i<LEVELS.length;i++)if(this.d.best[lvId(i)])n++;return n;},
  tip(k){if(this.d.tips[k])return false;this.d.tips[k]=1;this.write();return true;},
  stat(k,v=1){this.d.stats[k]=(this.d.stats[k]||0)+v;}
};
Save.load(); // early, so the graphics setting is known before the canvas is sized

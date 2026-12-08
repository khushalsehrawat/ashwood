/* ---------- core/save.js : progress kept on the device only ---------- */
const Save={
  d:{v:2,unlocked:0,cur:0,embers:{},best:{},music:1,sfx:1,seenIntro:0,deaths:0,done:0,gfx:0},
  load(){
    try{
      const s=JSON.parse(localStorage.getItem('ashwood.save')||'null');
      if(s&&s.v===2)Object.assign(this.d,s);
      else{ // migrate the 1.0 save (single level number, 11 levels)
        const old=parseInt(localStorage.getItem('ashwood.lv')||'0',10)||0;
        if(old>0){const m=old>=6?old+6:old;this.d.unlocked=this.d.cur=m;this.d.seenIntro=1;}
      }
    }catch(e){}
  },
  write(){try{localStorage.setItem('ashwood.save',JSON.stringify(this.d));}catch(e){}},
  has(li,k){const e=this.d.embers[li];return !!(e&&e[k]);},
  take(li,k){if(li<0)return false;const e=this.d.embers[li]||(this.d.embers[li]=[0,0,0]);if(e[k])return false;e[k]=1;this.write();return true;},
  count(li){const e=this.d.embers[li];return e?e[0]+e[1]+e[2]:0;},
  total(){let n=0;for(const k in this.d.embers)n+=this.count(k);return n;},
  best(li,deaths,time){const b=this.d.best[li];this.d.best[li]={d:b?Math.min(b.d,deaths):deaths,t:b?Math.min(b.t,time):time};}
};
Save.load(); // early, so the graphics setting is known before the canvas is sized

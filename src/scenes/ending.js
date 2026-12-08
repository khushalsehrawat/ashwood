/* ---------- scenes/ending.js : the lantern returns to the Heart-tree and colour comes back ---------- */
const Ending={
  t:0,bloom:0,sent:false,flash:0,done:false,
  start(){
    state='ending';this.t=0;this.bloom=0;this.sent=false;this.flash=0;this.done=false;UI.scr='';
    P.auto=1;P.autoSpd=80;Music.set('ending');
    Save.d.done=1;Save.d.cur=Math.min(LI+1,LEVELS.length-1);Save.d.unlocked=Math.max(Save.d.unlocked,Save.d.cur);Save.write();
  },
  tree(){return{x:L.exit.x+300,y:L.exit.y-190};},
  update(dt){
    const t=this.t+=dt,tr=this.tree();
    if(P.x>tr.x-110)P.auto=0;
    if(t>3&&!this.sent){this.sent=true;lanternRecall({x:tr.x,y:tr.y});}
    if(t>4.1&&!this.flash){this.flash=1;sfx('bloom',tr.x);addShake(5);sparks(tr.x,tr.y,60,320);}
    if(this.flash)this.flash=Math.max(.0001,this.flash-dt*.5);
    this.bloom=smooth(4.1,10,t);
    if(this.bloom>0&&Math.random()<dt*28*this.bloom){
      const hue=[38,48,95,110,20][(Math.random()*5)|0];
      addPart({x:cam.x+Math.random()*W,y:cam.y-20,vx:rand(-30,10),vy:rand(30,70),s:rand(3,6),r:Math.random()*6,vr:0,life:rand(5,8),max:8,g:0,c:`hsl(${hue},${55+Math.random()*25|0}%,${45+Math.random()*15|0}%)`,k:'leaf'});
    }
    if(t>15)this.done=true;
  },
  grade(){
    const b=this.bloom;if(b<=0)return;
    const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f2b866');g.addColorStop(.45,'#e59a72');g.addColorStop(.75,'#7fa86a');g.addColorStop(1,'#3f7a48');
    ctx.globalCompositeOperation='color';ctx.globalAlpha=.62*b;ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=.35*b;ctx.fillStyle='#ffcf8a';ctx.fillRect(0,0,W,H);
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  },
  draw(){
    if(this.flash>0){ctx.fillStyle=`rgba(255,244,220,${this.flash*.8})`;ctx.fillRect(0,0,W,H);}
    const t=this.t;ctx.textAlign='center';
    const a=smooth(9.5,11,t);
    if(a>0){ctx.fillStyle=`rgba(255,250,240,${a})`;ctx.font='italic 26px Georgia,serif';ctx.fillText('and the wood remembered its colour.',W/2,190);}
    const b=smooth(11.5,13,t);
    if(b>0){ctx.font='15px Georgia,serif';ctx.fillStyle=`rgba(255,250,240,${b*.8})`;
      ctx.fillText(`${LI+1} levels walked   ·   ${Save.d.deaths} falls along the way   ·   ${Save.total()} embers found`,W/2,226);}
    const c=smooth(13.5,15,t);
    if(c>0){ctx.font='italic 18px Georgia,serif';ctx.fillStyle=`rgba(255,250,240,${c*.85})`;ctx.fillText('…but far below, in the drowned hollow, something old opened its eyes.',W/2,H-140);}
    if(this.done){ctx.font='italic 16px Georgia,serif';ctx.fillStyle=`rgba(255,250,240,${.45+.3*Math.sin(T*2.4)})`;ctx.fillText(isTouch?'tap to return':'press any key to return',W/2,H-90);}
  }
};

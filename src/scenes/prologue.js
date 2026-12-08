/* ---------- scenes/prologue.js : the opening ----------
   Words on black → a kneeling figure at the last fire → the ember leaps into the lantern →
   the fire dies → the figure walks east → the title. Tap / any key skips.                   */
const Prologue={
  t:0,ember:null,taken:false,
  lines:[
    [.8,4.2,'When the grey came down, every fire in the valley went out.'],
    [4.6,8.2,'Colour left the leaves. Then the birds. Then the names of things.'],
    [8.6,11.4,'One ember was still breathing.']
  ],
  start(){
    loadLevel(-1);state='intro';UI.scr='';
    P.kneel=1;P.noLantern=true;P.face=1;P.auto=0;P.x=500;P.y=560-P.h;scarfReset();camSnap();
    this.t=0;this.ember=null;this.taken=false;fade=1;bars=62;
    Music.set('prologue');
  },
  hearth(){return L.objs.hearth[0];},
  update(dt){
    const t=this.t+=dt,h=this.hearth();
    fade=t<11.6?1:Math.max(0,1-(t-11.6)/2.2);
    if(t>14.4&&!this.ember){this.ember={x:h.x,y:h.y-18,t:0};sfx('emberRise',h.x);}
    if(this.ember&&!this.taken){
      const e=this.ember;e.t+=dt;const k=ease(clamp(e.t/1.7,0,1)),hp=handPos();
      e.cx=lerp(h.x,hp.x,k);e.cy=lerp(h.y-18,hp.y,k)-Math.sin(k*PI)*70;
      if(Math.random()<dt*40)addPart({x:e.cx,y:e.cy,vx:rand(-20,20),vy:rand(-30,10),s:rand(1,2.2),r:0,vr:0,life:rand(.4,.9),max:.9,g:0,k:'spark'});
      if(e.t>=1.7){this.taken=true;P.noLantern=false;LN.held=true;sfx('pick',P.x);sfx('rest',P.x);sparks(hp.x,hp.y,18,120);}
    }
    if(this.taken)h.k=Math.max(0,h.k-dt*.45);
    if(t>18)P.kneel=Math.max(0,P.kneel-dt*1.5);
    if(t>19.4){P.auto=1;P.autoSpd=92;}
    if(t>27.5)fade=Math.min(1,(t-27.5)/1.4);
    if(t>29)this.finish();
  },
  skip(){if(this.t>.6)this.finish();},
  finish(){Save.d.seenIntro=1;Save.write();P.auto=null;toTitle();},
  draw(world){
    const t=this.t;
    if(world){ // the leaping ember, in front of the scene but under the fade
      const e=this.ember;if(e&&!this.taken&&e.cx!=null){ctx.globalCompositeOperation='screen';glowAt(SPR.warm,e.cx-cam.x,e.cy-cam.y,60,1);ctx.globalCompositeOperation='source-over';
        ctx.fillStyle='rgba(255,236,200,1)';ctx.beginPath();ctx.arc(e.cx-cam.x,e.cy-cam.y,2.6,0,TAU);ctx.fill();}
      return;
    }
    ctx.textAlign='center';
    for(const[a,b,s]of this.lines){const k=Math.min(smooth(a,a+1,t),1-smooth(b-.9,b,t));if(k<=0)continue;
      ctx.font='italic 25px Georgia,serif';ctx.fillStyle=`rgba(232,230,220,${k*.9})`;ctx.fillText(s,W/2,H/2);}
    const c1=Math.min(smooth(15.6,16.8,t),1-smooth(19.6,20.6,t));
    if(c1>0){ctx.font='italic 21px Georgia,serif';ctx.fillStyle=`rgba(236,232,220,${c1*.85})`;ctx.fillText('Carry it east, through Ashwood, to the Heart-tree.',W/2,H-92);}
    const c2=Math.min(smooth(20.8,22,t),1-smooth(23.8,24.6,t));
    if(c2>0){ctx.font='italic 21px Georgia,serif';ctx.fillStyle=`rgba(236,232,220,${c2*.85})`;ctx.fillText('Let it remember what colour was.',W/2,H-92);}
    const ti=Math.min(smooth(24.4,25.8,t),1-smooth(27.2,28.3,t));
    if(ti>0){ctx.font='300 74px Georgia,serif';if('letterSpacing'in ctx)ctx.letterSpacing='24px';ctx.fillStyle=`rgba(236,232,220,${ti*.92})`;ctx.fillText('ASHWOOD',W/2+12,H/2-40);if('letterSpacing'in ctx)ctx.letterSpacing='0px';}
    if(t>1.2){ctx.font='13px Georgia,serif';ctx.textAlign='right';ctx.fillStyle='rgba(232,230,220,.3)';ctx.fillText(isTouch?'tap to skip':'any key to skip',W-28,H-24);}
  }
};

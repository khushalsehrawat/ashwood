/* ---------- bosses/base.js : what every boss shares ----------
   b.boss(kind, x0, x1) puts a boss in the arena x0…x1. Walking in closes the gates; the fight ends when
   the boss has taken DIFF.hp hits. A boss can only be hurt while it is open (kind.core returns a
   rectangle): fall on it from above. While it is open its body is harmless.
   A kind supplies: name, hint, start(o), run(o,dt,f), core(o), hazard(o), draw(o), emit(o), struck(o).
   o.st: wait → intro → fight → dead → done      o.m, o.mt: the kind's own mode and mode clock
   o.ph: hits taken so far · f: speed factor, grows with difficulty and with every hit                  */
const BOSSES={};
const setMode=(o,m)=>{o.m=m;o.mt=0;};
defineObject('bwall',{ // the two gates of the arena
  make:(x,side)=>({x,side,k:side>0?1:0,boss:null}),
  update(g,dt){const b=g.boss,shut=g.side>0?b.st!=='done':(b.st==='intro'||b.st==='fight'||b.st==='dead'),k0=g.k;
    g.k=clamp(g.k+(shut?dt*3.2:-dt*1.1),0,1);if(k0<1&&g.k>=1&&g.side<0){sfx('gateShut',g.x);addShake(5);sparks(g.x+15,b.y,16,240);}if(k0>=1&&g.k<1)sfx('gate',g.x);},
  solid:g=>g.k>.5?{x:g.x,y:g.boss.y-900,w:30,h:900}:null,
  draw(g){const y=g.boss.y,h=300*g.k;ctx.fillStyle=INK;ctx.fillRect(g.x-12,y-330,54,18);ctx.fillRect(g.x-12,y-1200,54,870);
    if(h>1)for(let i=0;i<4;i++){const bx=g.x+1+i*8;ctx.fillRect(bx,y-312,4,h+12);ctx.beginPath();ctx.moveTo(bx-1,y-312+h+12);ctx.lineTo(bx+2,y-300+h+12);ctx.lineTo(bx+5,y-312+h+12);ctx.fill();}
    for(let yy=y-290;yy<y-312+h;yy+=46)ctx.fillRect(g.x,yy,30,4);}
});
defineObject('boss',{
  make:(kind,x0,x1,o={})=>Object.assign({kind,x0,x1,y:560,st:'wait',t:0,m:'',mt:0,ph:0,hp:3,max:3,inv:0,x:0,face:-1,open:0},o),
  init(o,L){
    o.K=BOSSES[o.kind];o.y=L.surf((o.x0+o.x1)/2);if(o.y>900)o.y=560;o.x=(o.x0+o.x1)/2+200;
    for(const[x,s]of[[o.x0-30,-1],[o.x1,1]]){const g=Types.bwall.make(x,s);g.boss=o;L.objs.bwall.push(g);L.statics.push(R(x-10,-1600,50,o.y+1600-330,false));}
    if(o.K.init)o.K.init(o,L);
  },
  reset(o){if(o.st==='done')return;Object.assign(o,{st:'wait',t:0,ph:0,inv:0,open:0,hp:DIFF.hp,max:DIFF.hp});o.K.start(o);if(o.dark0!=null)L.dark=o.dark0;},
  update(o,dt,L){
    o.t+=dt;o.inv=Math.max(0,o.inv-dt);
    if(o.st==='wait'){if(state==='play'&&!P.dead&&P.x>o.x0+36&&P.on){o.st='intro';o.t=0;o.hp=o.max=DIFF.hp;sfx('bossRoar',o.x);addShake(9);haptic(80);}return;}
    if(o.st==='intro'){if(o.K.intro)o.K.intro(o,dt);if(o.t>1.7){o.st='fight';o.t=0;}return;}
    if(o.st==='dead'){
      if(Math.random()<dt*14){const x=o.x+rand(-60,60),y=(o.cy??o.y-50)+rand(-50,40);flash(x,y,150,.9,.25);sparks(x,y,14,300);}
      if(o.K.dying)o.K.dying(o,dt);
      if(o.t>2.2){o.st='done';o.t=0;const cy=o.cy??o.y-50;spill(o.x,cy,34);flash(o.x,cy,420,1,.9,'warm');sparks(o.x,cy,60,480);addShake(14);sfx('victory');P.joy=4;Save.d.bosses[o.kind]=1;Save.stat('bosses');Track.level('boss_defeated',{boss:o.kind,falls:deaths});Save.write();}
      return;}
    if(o.st!=='fight')return;
    if(P.dead)return;
    o.mt+=dt;const f=Math.sqrt(DIFF.foe)*(1+.09*o.ph);
    if(FL.n<DIFF.flares){o.fr=(o.fr||0)+dt;if(o.fr>4.5){o.fr=0;FL.n++;FL.flash=1;}}
    o.K.run(o,dt,f);
    const c=o.K.core(o);o.open=c?Math.min(1,o.open+dt*5):0;
    if(c&&o.inv<=0&&P.vy>40&&P.x+P.w>c.x-4&&P.x<c.x+c.w+4&&P.y+P.h>=c.y-6&&P.y+P.h<c.y+Math.max(34,c.h*.75))this.hit(o,c);
  },
  hit(o,c){
    o.hp--;o.ph++;o.inv=1.1;o.open=0;P.vy=-700;P.launch=true;P.on=false;P.sq=-.3;P.inv=Math.max(P.inv,.9);P.joy=1;
    const x=P.x+P.w/2,y=c.y;sfx('bossHit',x);haptic(45);addShake(11);slowmo=.2;flash(x,y,300,1,.4);sparks(x,y,44,480);spill(x,y-20,5);
    if(o.hp<=0){o.st='dead';o.t=0;L.objs.shot.forEach(s=>{if(!s.gone)burst(s);});sfx('bossDie',o.x);slowmo=.9;P.inv=9;}
    else sfx('bossRoar',o.x,.5);
    o.K.struck(o);
  },
  hazard:o=>o.st==='fight'&&o.inv<=0&&!o.K.core(o)&&o.K.hazard(o),
  light:(o,L)=>o.st==='wait'||o.st==='done'?null:o.K.light?o.K.light(o):{x:o.x,y:o.cy??o.y-50,r:150,col:'flare',a:.35+.25*o.open,mech:false},
  draw(o,L,cx,cy){if(o.st==='done')return;ctx.save();if(o.st==='dead')ctx.globalAlpha=clamp(2.2-o.t,0,1);if(o.inv>0&&o.st==='fight')ctx.translate(Math.sin(o.t*90)*3,0);o.K.draw(o,L,cx,cy);ctx.restore();ctx.globalAlpha=1;},
  emit(o,L,cx,cy){
    if(o.st==='done')return;ctx.save();if(o.st==='dead')ctx.globalAlpha=clamp(1.6-o.t,0,1);o.K.emit(o,L,cx,cy);ctx.restore();ctx.globalAlpha=1;
    const c=o.st==='fight'&&o.inv<=0&&o.K.core(o);
    if(c){const x=c.x+c.w/2,k=.6+.4*Math.sin(L.t*13),y=c.y-34-Math.abs(Math.sin(L.t*5))*12;
      ctx.globalCompositeOperation='lighter';glowAt(SPR.gold,x,c.y+8,70,.8*k);ctx.globalCompositeOperation='source-over';
      ctx.strokeStyle=`rgba(255,226,160,${k})`;ctx.lineWidth=3.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-11,y-8);ctx.lineTo(x,y+3);ctx.lineTo(x+11,y-8);ctx.moveTo(x-11,y-19);ctx.lineTo(x,y-8);ctx.lineTo(x+11,y-19);ctx.stroke();}
  }
});
// shared drawing: a pair of burning eyes
function bossEyes(x,y,d,s,open,col='255,80,50'){
  ctx.globalCompositeOperation='lighter';glowAt(SPR.flare,x,y,s*9,.7*ctx.globalAlpha);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=`rgba(${col},.96)`;for(const e of[-d,d]){ctx.beginPath();ctx.ellipse(x+e,y,s,Math.max(.5,s*.75*open),0,0,TAU);ctx.fill();}
}
const waves=(o,x,sp=300)=>{for(const d of[-1,1])shoot('wave',x+d*24,o.y-15,d*sp,0,{x0:o.x0+4,x1:o.x1-4,life:5});};

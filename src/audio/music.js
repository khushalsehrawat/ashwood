/* ---------- audio/music.js : generative score ----------
   Slow detuned pads change chord every bar; a felt-piano voice wanders the mode on top;
   a low drone holds it together. Each place has its own mood (key, mode, pace, brightness). */
const MOODS={
  title:   {root:146.83,scale:[0,2,3,5,7,8,10],prog:[[0,7,15],[-4,3,12],[-7,0,8],[-2,5,14]],bar:7,cut:900,pad:.05,pl:.32,beat:.55,drone:.05,oct:[1,3]},
  prologue:{root:130.81,scale:[0,2,3,5,7,8,10],prog:[[0,7,15],[-4,8,15],[-2,10,14],[-5,7,14]],bar:9,cut:650,pad:.06,pl:.16,beat:.75,drone:.06,oct:[1,2]},
  ch1:     {root:146.83,scale:[0,2,3,5,7,9,10],prog:[[0,7,15],[5,12,17],[-2,10,14],[3,10,15]],bar:8,cut:800,pad:.045,pl:.26,beat:.6,drone:.045,oct:[1,3]},
  ch2:     {root:164.81,scale:[0,2,3,5,7,9,10],prog:[[0,7,14,15],[-4,3,10,14],[5,12,15],[-2,7,10,14]],bar:8,cut:1100,pad:.045,pl:.36,beat:.5,drone:.04,oct:[1,3]},
  ch3:     {root:110,   scale:[0,1,3,5,7,8,10],prog:[[0,7,15],[1,8,13],[-4,3,12],[0,6,15]],bar:10,cut:560,pad:.055,pl:.16,beat:.8,drone:.06,oct:[2,3]},
  ending:  {root:146.83,scale:[0,2,4,6,7,9,11],prog:[[0,7,16,19],[5,12,16,21],[-3,9,16],[7,14,19,23]],bar:6,cut:1900,pad:.06,pl:.55,beat:.38,drone:.04,oct:[2,4]}
};
const Music={
  mood:null,next:0,chordAt:0,ci:0,deg:0,drone:null,
  set(m){
    if(this.mood===m)return;this.mood=m;this.ci=0;this.chordAt=0;
    if(!AU.ctx)return;
    const A=AU.ctx,M=MOODS[m],t=A.currentTime;
    if(!this.drone){
      this.drone=[0,7].map(s=>{const o=A.createOscillator();o.type='sine';const g=A.createGain();g.gain.value=0;o.connect(g).connect(AU.music);o.start();return{o,g,s};});
    }
    for(const d of this.drone){d.o.frequency.setTargetAtTime(M.root/2*2**(d.s/12),t,1.5);d.g.gain.setTargetAtTime(M.drone*(d.s?.45:1),t,2);}
  },
  tick(){
    if(!AU.ctx||!this.mood)return;
    if(!this.drone){const m=this.mood;this.mood=null;this.set(m);}
    const A=AU.ctx,M=MOODS[this.mood],now=A.currentTime;
    if(this.next<now)this.next=now+.05;
    while(this.next<now+.3){
      const t=this.next;
      if(t>=this.chordAt){this.chord(M,t);this.chordAt=t+M.bar;this.ci=(this.ci+1)%M.prog.length;}
      if(Math.random()<M.pl)this.pluck(M,t);
      this.next+=M.beat*(Math.random()<.22?2:1);
    }
  },
  chord(M,t){
    const A=AU.ctx,dur=M.bar+3.5;
    for(const s of M.prog[this.ci%M.prog.length]){
      const f=M.root*2**(s/12);
      const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(M.cut*.6,t);lp.frequency.linearRampToValueAtTime(M.cut,t+dur*.5);lp.frequency.linearRampToValueAtTime(M.cut*.5,t+dur);lp.Q.value=.6;
      const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(M.pad/3,t+2.8);g.gain.setValueAtTime(M.pad/3,t+dur-3.6);g.gain.linearRampToValueAtTime(.0001,t+dur);
      lp.connect(g).connect(AU.music);
      for(const det of[-7,6]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=det;o.connect(lp);o.start(t);o.stop(t+dur+.1);}
    }
  },
  pluck(M,t){
    const A=AU.ctx,sc=M.scale,n=sc.length;
    this.deg+=[-2,-1,-1,1,1,2,0][(Math.random()*7)|0];
    const lo=M.oct[0]*n,hi=M.oct[1]*n+n-1;
    if(this.deg<lo)this.deg=lo+1;if(this.deg>hi)this.deg=hi-1;
    const st=sc[((this.deg%n)+n)%n]+12*Math.floor(this.deg/n);
    const f=M.root/2*2**(st/12),v=.045*(.55+Math.random()*.45);
    const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.6);
    const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.connect(g).connect(AU.music);
    const o1=A.createOscillator();o1.frequency.value=f;o1.connect(lp);
    const o2=A.createOscillator();o2.frequency.value=f*2.001;const g2=A.createGain();g2.gain.value=.22;o2.connect(g2).connect(lp);
    o1.start(t);o2.start(t);o1.stop(t+2.7);o2.stop(t+2.7);
  }
};

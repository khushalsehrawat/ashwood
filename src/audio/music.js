/* ---------- audio/music.js : generative score ----------
   Slow detuned pads change chord every bar; a felt-piano (or music-box) voice wanders the mode on
   top; a low drone holds it together. Each place has its own mood. Changing mood crossfades: the
   old voices fade on their own bus while the new mood starts at once.
     wave  pad oscillator (triangle = soft and calm, sawtooth = darker)   bell  chance of a music-box note
     pulse heartbeat on every beat (the Warden's theme)                                                 */
const MOODS={
  title:   {root:146.83,scale:[0,2,4,7,9],prog:[[0,7,16],[-3,9,16],[5,12,16],[-5,7,14]],bar:8,cut:820,pad:.06,pl:.36,beat:.62,drone:.035,oct:[2,3],wave:'triangle',bell:.45},
  prologue:{root:130.81,scale:[0,2,3,5,7,8,10],prog:[[0,7,15],[-4,8,15],[-2,10,14],[-5,7,14]],bar:9,cut:650,pad:.06,pl:.16,beat:.75,drone:.06,oct:[1,2],wave:'triangle'},
  ch1:     {root:146.83,scale:[0,2,4,7,9],prog:[[0,7,16],[5,12,16],[-3,9,16],[-5,7,14]],bar:8,cut:760,pad:.055,pl:.28,beat:.62,drone:.035,oct:[1,3],wave:'triangle',bell:.25},
  ch2:     {root:164.81,scale:[0,2,3,5,7,9,10],prog:[[0,7,14,15],[-4,3,10,14],[5,12,15],[-2,7,10,14]],bar:8,cut:900,pad:.05,pl:.3,beat:.55,drone:.04,oct:[1,3],wave:'triangle',bell:.2},
  ch3:     {root:110,   scale:[0,1,3,5,7,8,10],prog:[[0,7,15],[1,8,13],[-4,3,12],[0,6,15]],bar:10,cut:560,pad:.05,pl:.16,beat:.8,drone:.055,oct:[2,3],wave:'sawtooth'},
  ch4:     {root:123.47,scale:[0,2,3,5,7,8,10],prog:[[0,7,15],[-4,3,12],[-2,5,14],[-7,0,8]],bar:9,cut:700,pad:.055,pl:.24,beat:.68,drone:.045,oct:[1,3],wave:'triangle',bell:.3},
  villain: {root:73.42, scale:[0,1,3,5,6,8,10],prog:[[0,7,13],[1,8,13],[-1,6,12],[0,3,6,12]],bar:4,cut:520,pad:.07,pl:.45,beat:.4,drone:.075,oct:[1,2],wave:'sawtooth',pulse:.16},
  ending:  {root:146.83,scale:[0,2,4,6,7,9,11],prog:[[0,7,16,19],[5,12,16,21],[-3,9,16],[7,14,19,23]],bar:6,cut:1900,pad:.06,pl:.55,beat:.38,drone:.04,oct:[2,4],wave:'triangle',bell:.4}
};
const Music={
  mood:null,next:0,chordAt:0,ci:0,deg:0,drone:null,bus:null,
  set(m){
    if(this.mood===m)return;this.mood=m;this.ci=0;this.chordAt=0;
    if(!AU.ctx)return;
    const A=AU.ctx,M=MOODS[m],t=A.currentTime;
    if(this.bus)this.bus.gain.setTargetAtTime(0,t,m==='villain'?.25:.9);
    this.bus=A.createGain();this.bus.gain.value=1;this.bus.connect(AU.music);this.next=t+.05;
    if(!this.drone){
      this.drone=[0,7].map(s=>{const o=A.createOscillator();o.type='sine';const g=A.createGain();g.gain.value=0;o.connect(g).connect(AU.music);o.start();return{o,g,s};});
    }
    for(const d of this.drone){d.o.frequency.setTargetAtTime(M.root/2*2**(d.s/12),t,1.2);d.g.gain.setTargetAtTime(M.drone*(d.s?.45:1),t,1.6);}
  },
  tick(){
    if(!AU.ctx||!this.mood)return;
    if(!this.drone||!this.bus){const m=this.mood;this.mood=null;this.set(m);}
    const A=AU.ctx,M=MOODS[this.mood],now=A.currentTime;
    if(this.next<now)this.next=now+.05;
    while(this.next<now+.3){
      const t=this.next;
      if(t>=this.chordAt){this.chord(M,t);this.chordAt=t+M.bar;this.ci=(this.ci+1)%M.prog.length;}
      if(Math.random()<M.pl)this.pluck(M,t);
      if(M.pulse)this.beat(M,t);
      this.next+=M.beat*(M.pulse?1:Math.random()<.22?2:1);
    }
  },
  chord(M,t){
    const A=AU.ctx,dur=M.bar+3.5;
    for(const s of M.prog[this.ci%M.prog.length]){
      const f=M.root*2**(s/12);
      const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(M.cut*.6,t);lp.frequency.linearRampToValueAtTime(M.cut,t+dur*.5);lp.frequency.linearRampToValueAtTime(M.cut*.5,t+dur);lp.Q.value=.6;
      const g=A.createGain(),pk=M.pad/3*(M.wave==='triangle'?1.5:1);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+Math.min(2.8,M.bar*.4));g.gain.setValueAtTime(pk,t+dur-3.6);g.gain.linearRampToValueAtTime(.0001,t+dur);
      lp.connect(g).connect(this.bus);
      for(const det of[-7,6]){const o=A.createOscillator();o.type=M.wave||'sawtooth';o.frequency.value=f;o.detune.value=det;o.connect(lp);o.start(t);o.stop(t+dur+.1);}
    }
  },
  pluck(M,t){
    const A=AU.ctx,sc=M.scale,n=sc.length;
    this.deg+=[-2,-1,-1,1,1,2,0][(Math.random()*7)|0];
    const lo=M.oct[0]*n,hi=M.oct[1]*n+n-1;
    if(this.deg<lo)this.deg=lo+1;if(this.deg>hi)this.deg=hi-1;
    const st=sc[((this.deg%n)+n)%n]+12*Math.floor(this.deg/n);
    const box=M.bell&&Math.random()<M.bell,f=M.root/2*2**(st/12)*(box?2:1),v=(box?.03:.045)*(.55+Math.random()*.45),dec=box?3.6:2.6;
    const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dec);
    const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=box?4200:2600;lp.connect(g).connect(this.bus);
    const o1=A.createOscillator();o1.frequency.value=f;o1.connect(lp);
    const o2=A.createOscillator();o2.frequency.value=f*(box?3.01:2.001);const g2=A.createGain();g2.gain.value=box?.12:.22;o2.connect(g2).connect(lp);
    o1.start(t);o2.start(t);o1.stop(t+dec+.1);o2.stop(t+dec+.1);
  },
  beat(M,t){ // a low double heartbeat
    const A=AU.ctx;
    for(const[dl,k]of[[0,1],[.17,.6]]){const o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(62,t+dl);o.frequency.exponentialRampToValueAtTime(34,t+dl+.22);
      g.gain.setValueAtTime(.0001,t+dl);g.gain.linearRampToValueAtTime(M.pulse*k,t+dl+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dl+.3);
      o.connect(g).connect(this.bus);o.start(t+dl);o.stop(t+dl+.35);}
  }
};

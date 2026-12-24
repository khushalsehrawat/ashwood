/* ---------- audio/music.js : the score ----------
   A small sequencer plays written tunes: a kalimba lead, a soft arpeggio, warm pads, a round bass
   and a quiet beat, all synthesized. Every chapter has its own hook; chases and bosses have their own.
     bpm    tempo                 root   midi note of the key        scale  semitones of the mode
     prog   one chord per bar, as a scale degree (0 = home)          A, B   melodies, 4 bars × 8 notes
     tune notation: a number is a scale degree (7 = an octave up), '-' lets the last note ring
     kit    0 none · 1 soft · 2 walking · 3 driving                  lead   box | felt | glass
   Form: A A B A, then a verse where only the arpeggio plays, so the tune never wears out.       */
const MINOR=[0,2,3,5,7,8,10],DORIAN=[0,2,3,5,7,9,10],MAJOR=[0,2,4,5,7,9,11],PHRYG=[0,1,3,5,7,8,10];
const MOODS={
  title:{bpm:72,root:50,scale:MAJOR,prog:[0,5,3,4],kit:0,lead:'box',cut:900,drone:.03,
    A:'9 - 11 - 14 - 11 - | 12 - 11 - 9 - 7 - | 10 - 12 - 14 - 12 - | 11 - - 9 8 - - -',
    B:'14 - 13 14 16 - 14 - | 12 - 11 12 14 - - - | 12 - 10 12 14 - 12 - | 11 - 8 - 11 - - -'},
  prologue:{bpm:58,root:48,scale:MINOR,prog:[0,5,3,4],kit:0,lead:'felt',cut:650,drone:.05,sparse:true,
    A:'7 - - - 9 - - - | 7 - - - 5 - - - | 10 - - - 9 - 7 - | 8 - - - - - - -',B:'11 - - - 9 - - - | 12 - - - 11 - - - | 10 - - 9 - - 7 - | 8 - - - 4 - - -'},
  ch1:{bpm:84,root:50,scale:MINOR,prog:[0,5,2,6],kit:1,lead:'box',cut:950,drone:.025,
    A:'7 - 9 11 - 9 8 - | 7 - 5 7 - - - - | 9 - 11 13 - 11 9 - | 8 - 6 8 - - 4 -',
    B:'11 - 11 12 11 - 9 - | 9 - 7 9 - - - - | 11 - 11 12 13 - 11 - | 10 - 8 6 - - - -'},
  ropes:{bpm:92,root:52,scale:DORIAN,prog:[0,3,0,6],kit:2,lead:'box',cut:1100,drone:.02,
    A:'11 - 9 7 - 9 11 - | 12 - 10 7 - - 10 - | 11 - 9 7 - 9 11 13 | 13 - 12 10 - - - -',
    B:'14 - 13 11 - - 11 13 | 14 - 12 10 - - - - | 11 13 14 - 13 11 9 - | 10 - 8 6 - - - -'},
  ch2:{bpm:80,root:52,scale:MINOR,prog:[0,2,5,4],kit:1,lead:'glass',cut:900,drone:.03,
    A:'11 - - 9 7 - 9 - | 9 - - 11 13 - - - | 12 - - 11 9 - 7 - | 8 - 11 - - - - -',
    B:'14 - 13 - 11 - 9 - | 13 - 11 - 9 - - - | 12 - 11 12 14 - 12 - | 11 - 8 - 11 - - -'},
  hills:{bpm:96,root:45,scale:MINOR,prog:[0,6,5,6],kit:2,lead:'felt',cut:1000,drone:.025,
    A:'14 - 14 16 14 - 11 - | 13 - 13 14 13 - 10 - | 12 - 12 14 12 - 9 - | 10 - 11 13 - - - -',
    B:'16 - 14 - 11 - 14 - | 15 - 13 - 10 - - - | 14 - 12 - 9 - 12 - | 13 - 11 10 8 - - -'},
  ch3:{bpm:76,root:45,scale:MINOR,prog:[0,3,5,4],kit:1,lead:'glass',cut:700,drone:.045,
    A:'14 - - 15 14 - 11 - | 12 - - 14 12 - 10 - | 9 - - 11 12 - 14 - | 15 - 13 - 11 - - -',
    B:'16 - 15 14 - - 11 - | 17 - 16 14 - - - - | 16 - 14 12 - - 9 - | 11 - 13 - 15 - - -'},
  ch4:{bpm:78,root:47,scale:DORIAN,prog:[0,3,6,0],kit:1,lead:'box',cut:850,drone:.035,
    A:'11 9 - 7 - - 9 11 | 12 10 - 7 - - - - | 13 12 - 10 - - 8 10 | 11 - 9 - 7 - - -',
    B:'14 - - 13 11 - - - | 14 - - 12 10 - - - | 15 - - 13 12 - 10 - | 11 - - 9 7 - - -'},
  iron:{bpm:100,root:43,scale:MINOR,prog:[0,5,6,0],kit:2,lead:'felt',cut:1000,drone:.03,
    A:'14 - 11 14 - 16 14 - | 12 - 9 12 - 14 12 - | 13 - 10 13 - 15 13 - | 14 - - 11 7 - - -',
    B:'18 - 16 - 14 - 16 - | 16 - 14 - 12 - - - | 17 - 15 - 13 - 15 - | 14 - 16 - 18 - - -'},
  heart:{bpm:88,root:50,scale:MINOR,prog:[0,5,3,6],kit:2,lead:'glass',cut:1100,drone:.03,
    A:'7 9 11 - 14 - 13 11 | 12 - 9 - 7 - - - | 10 12 14 - 17 - 16 14 | 15 - 13 - 10 - - -',
    B:'16 - 14 - 11 - 14 16 | 16 - 14 - 12 - - - | 17 - 14 - 12 - 14 17 | 17 - 15 - 13 - - -'},
  villain:{bpm:132,root:38,scale:PHRYG,prog:[0,0,1,0],kit:3,lead:'felt',cut:620,drone:.06,low:true,
    A:'14 - - 15 14 - - - | 14 - - 16 15 14 - - | 15 - - 17 15 - - - | 14 - 11 - 7 - - -',B:'18 - 17 - 15 - 14 - | 18 - 17 - 15 - - - | 19 - 17 - 15 - - - | 14 - 15 - 14 - - -'},
  boss:{bpm:138,root:40,scale:MINOR,prog:[0,5,6,4],kit:3,lead:'glass',cut:900,drone:.05,low:true,
    A:'14 - 16 18 - 16 14 - | 14 - 16 19 - 18 16 - | 15 - 17 20 - 17 15 - | 18 - 15 13 11 - 13 -',
    B:'21 - - 20 18 - - - | 19 - - 18 16 - - - | 20 - - 19 17 - 15 - | 18 - 20 - 22 - - -'},
  ending:{bpm:76,root:50,scale:MAJOR,prog:[0,4,5,3],kit:1,lead:'box',cut:1700,drone:.03,
    A:'14 - 16 - 18 - 16 14 | 15 - 13 - 11 - - - | 12 - 14 - 16 - 14 12 | 14 - 12 - 10 - - -',
    B:'18 - 16 18 21 - 18 - | 18 - 15 - 13 - 15 - | 16 - 14 16 19 - 16 - | 17 - 16 - 14 - - -'}
};
for(const k in MOODS)for(const p of['A','B'])MOODS[k][p]=MOODS[k][p].split(/[\s|]+/).filter(Boolean).map(v=>v==='-'?null:+v);
const midi=n=>440*2**((n-69)/12);
const Music={
  mood:null,next:0,step:0,drone:null,bus:null,echo:null,
  set(m){
    if(this.mood===m)return;const was=this.mood;this.mood=m;this.step=0;
    if(!AU.ctx)return;
    const A=AU.ctx,M=MOODS[m],t=A.currentTime,fast=m==='villain'||m==='boss';
    if(this.bus){const old=this.bus;old.gain.setTargetAtTime(0,t,fast?.15:.7);setTimeout(()=>old.disconnect(),fast?1500:5000);}
    this.bus=A.createGain();this.bus.gain.setValueAtTime(was?.0001:1,t);this.bus.gain.setTargetAtTime(1,t,fast?.05:.5);this.bus.connect(AU.music);
    if(!this.echo){ // a dotted-eighth echo for the lead
      const d=A.createDelay(1.5),fb=A.createGain(),lp=A.createBiquadFilter(),w=A.createGain();fb.gain.value=.36;w.gain.value=.3;lp.type='lowpass';lp.frequency.value=2200;
      d.connect(lp);lp.connect(fb).connect(d);lp.connect(w).connect(AU.music);this.echo=d;
      this.drone=[0,7].map(s=>{const o=A.createOscillator(),g=A.createGain();o.type='sine';g.gain.value=0;o.connect(g).connect(AU.music);o.start();return{o,g,s};});
    }
    this.echo.delayTime.setTargetAtTime(60/M.bpm*.75,t,.05);
    this.next=t+.06;
    for(const d of this.drone){d.o.frequency.setTargetAtTime(midi(M.root-12+(M.low?12:0)+d.s),t,1);d.g.gain.setTargetAtTime(M.drone*(d.s?.4:1),t,1.4);}
  },
  tick(){
    if(!AU.ctx||!this.mood||!Save.d.music)return;
    if(!this.bus){const m=this.mood;this.mood=null;this.set(m);}
    const A=AU.ctx,M=MOODS[this.mood],now=A.currentTime,e8=30/M.bpm;
    if(this.next<now-.2)this.next=now+.05;
    while(this.next<now+.22){this.play(M,this.next+(this.step%2?e8*(M.kit===3?0:.1):0),this.step,e8);this.step++;this.next+=e8;}
  },
  deg(M,d){const n=M.scale.length;return M.root+M.scale[((d%n)+n)%n]+12*Math.floor(d/n);},
  play(M,t,i,e8){
    const bar=i>>3,s=i&7,ch=M.prog[bar%4],sec=(bar>>2)%6,form=[0,0,1,0,2,1][sec]; // A A B A – rest – B
    if(s===0)this.pad(M,t,ch,e8*8);
    // the tune
    if(form<2||M.sparse){const note=(form===1?M.B:M.A)[i&31];if(note!=null)this.pluck(M,t,this.deg(M,note)+(M.low?12:0),(s===0||s===4?1:.82)*.105);}
    // arpeggio: chord tones rolling underneath, louder when the tune rests
    if(!M.sparse&&(i>=32||form===2)){const ar=[0,2,4,7,4,2,4,2][s];if(form===2||s%2===1||M.kit>=2)this.pluck(M,t,this.deg(M,ch+ar)+(M.low?12:0),form===2?.055:.026,true);}
    // bass
    if(!M.sparse&&M.kit){const pat=M.kit===3?[1,0,1,1,1,0,1,.7]:M.kit===2?[1,0,0,.7,0,0,.8,0]:[1,0,0,0,.6,0,0,0],v=pat[s];
      if(v){const d=M.kit===3&&s===6?ch+4:M.kit===2&&s===6?ch+4:ch;this.bass(M,t,this.deg(M,d>4?d-7:d)-(M.low?0:12),v*(M.kit===3?.17:.2),M.kit===3?e8*.9:e8*2.6);}}
    // beat; it enters after the first phrase so every level opens quietly
    if(M.kit&&(i>=16||M.kit===3)){
      const K=M.kit;
      if(K===3?(s%2===0):K===2?(s===0||s===5):(s===0))this.kick(t,K===3?.34:.24);
      if(K===3?(s===2||s===6):s===4)this.snap(t,K===3?.085:.045,K===3);
      if(K>=2||s%2===1)this.hat(t,(s%2?.02:.011)*(K===3?1.4:1));
      if(K===3&&(bar&3)===3&&s>=5)this.kick(t+e8*.5,.24);
    }
  },
  env(t,v,att,dur){const g=AU.ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);g.connect(this.bus);return g;},
  osc(type,f,t,dur,to,det=0){const o=AU.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.detune.value=det;o.connect(to);o.start(t);o.stop(t+dur+.05);return o;},
  pluck(M,t,n,v,soft){
    const A=AU.ctx,f=midi(n+12),L0=M.lead,dur=soft?1.1:L0==='glass'?2.6:1.9,g=this.env(t,v,.004,dur);
    if(!soft)g.connect(this.echo);
    const mix=(type,r,k,d)=>{const h=A.createGain();h.gain.setValueAtTime(k,t);h.gain.exponentialRampToValueAtTime(.001,t+d);h.connect(g);this.osc(type,f*r,t,d,h);};
    this.osc('sine',f,t,dur,g);
    if(L0==='box'){mix('sine',3,.22,.35);mix('sine',6.2,.1,.09);mix('triangle',1,.25,.7);}
    else if(L0==='felt'){mix('triangle',1,.55,1.2);mix('sine',2,.28,.6);}
    else{mix('sine',2.01,.3,1.4);mix('sine',4.02,.09,.5);}
  },
  pad(M,t,ch,bar){
    const A=AU.ctx,dur=bar+1.4,pk=.024;
    const lp=A.createBiquadFilter();lp.type='lowpass';lp.Q.value=.5;lp.frequency.setValueAtTime(M.cut*.55,t);lp.frequency.linearRampToValueAtTime(M.cut,t+dur*.5);lp.frequency.linearRampToValueAtTime(M.cut*.5,t+dur);
    const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+Math.min(1.1,bar*.35));g.gain.setValueAtTime(pk,t+bar);g.gain.linearRampToValueAtTime(.0001,t+dur);lp.connect(g).connect(this.bus);
    for(const d of[0,2,4,6]){const f=midi(this.deg(M,ch+d)+(M.low?12:0));this.osc('sawtooth',f,t,dur,lp,-7);this.osc('triangle',f,t,dur,lp,6);}
  },
  bass(M,t,n,v,dur){const g=this.env(t,v,.012,dur);this.osc('sine',midi(n),t,dur,g);const h=AU.ctx.createGain();h.gain.value=.22;h.connect(g);this.osc('triangle',midi(n+12),t,dur,h);},
  kick(t,v){const g=this.env(t,v,.003,.28),o=this.osc('sine',110,t,.28,g);o.frequency.exponentialRampToValueAtTime(42,t+.12);},
  noise(t,v,dur,type,f){const A=AU.ctx,s=A.createBufferSource(),b=A.createBiquadFilter();s.buffer=AU.NB;b.type=type;b.frequency.value=f;s.connect(b).connect(this.env(t,v,.002,dur));s.start(t,Math.random());s.stop(t+dur+.03);},
  snap(t,v,big){this.noise(t,v,big?.16:.09,'bandpass',big?1500:2300);if(big){const g=this.env(t,v*1.1,.002,.12);this.osc('triangle',190,t,.12,g);}},
  hat(t,v){this.noise(t,v,.045,'highpass',7800);},
  // the little run up the scale when a level is finished
  fill(){if(!AU.ctx||!this.bus||!Save.d.music)return;const M=MOODS[this.mood],t=AU.ctx.currentTime;[0,2,4,7,9,11,14].forEach((d,i)=>this.pluck(M,t+.05+i*.085,this.deg(M,d+7),.08));}
};

/* ---------- audio/engine.js : mixer, hall reverb, wind ambience, shade whisper ----------
   Everything is synthesized with Web Audio: no sound files, works offline.
   Graph:  sources → (pan) → sfx bus ─┐
                     └──── reverb send ┼→ convolver → master → compressor → speakers
           music voices → music bus ──┘                                                   */
const AU={ctx:null,master:null,sfx:null,music:null,amb:null,revIn:null,NB:null,wind:null,windF:null,whisper:null,rumble:null};
const MUSIC_VOL=.85;
let shadeNear=0; // 0..1, set by shades each tick, drives the whisper

function audioInit(){
  if(AU.ctx)return;
  try{
    const A=new(window.AudioContext||window.webkitAudioContext)();AU.ctx=A;
    const gain=(v,to)=>{const g=A.createGain();g.gain.value=v;if(to)g.connect(to);return g;};
    const comp=A.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.25;comp.connect(A.destination);
    AU.master=gain(.95,comp);
    AU.sfx=gain(Save.d.sfx?1:0,AU.master);
    AU.music=gain(Save.d.music?MUSIC_VOL:0,AU.master);
    AU.amb=gain(1,AU.sfx);

    // hall reverb from a generated impulse response
    const len=A.sampleRate*3,ir=A.createBuffer(2,len,A.sampleRate);
    for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const k=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-k,2.8)*(i<A.sampleRate*.012?i/(A.sampleRate*.012):1);}}
    const conv=A.createConvolver();conv.buffer=ir;
    const wet=gain(.55,AU.master);conv.connect(wet);
    AU.revIn=gain(1,conv);
    AU.music.connect(gain(.3,AU.revIn));

    const nlen=A.sampleRate*2;AU.NB=A.createBuffer(1,nlen,A.sampleRate);const nd=AU.NB.getChannelData(0);for(let i=0;i<nlen;i++)nd[i]=Math.random()*2-1;
    const loopNoise=()=>{const s=A.createBufferSource();s.buffer=AU.NB;s.loop=true;s.start(0,Math.random()*2);return s;};

    // wind: two band-passed noise beds panned apart, swept slowly in audioTick
    AU.wind=[];
    for(const p of[-.6,.6]){
      const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.55;
      const g=gain(.0,null);
      let tail=g;if(A.createStereoPanner){const pn=A.createStereoPanner();pn.pan.value=p;g.connect(pn);tail=pn;}
      tail.connect(AU.amb);loopNoise().connect(f).connect(g);AU.wind.push({f,g,ph:Math.random()*9});
    }
    // deep forest rumble
    {const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=110;const g=gain(.0,AU.amb);loopNoise().connect(f).connect(g);AU.rumble=g;}
    {const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=3400;const g=gain(0,AU.amb);loopNoise().connect(f).connect(g);AU.rain=g;}
    // shade whisper: breathy noise with a tremolo
    {const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=2300;f.Q.value=2.5;
      const trem=gain(.5,null),lfo=A.createOscillator();lfo.frequency.value=7.5;const lg=gain(.5,trem.gain);lfo.connect(lg);lfo.start();
      const g=gain(0,AU.sfx);loopNoise().connect(f).connect(trem).connect(g);g.connect(AU.revIn);AU.whisper=g;}
  }catch(e){AU.ctx=null;}
}

function audioWake(){audioInit();if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume();}

function audioTick(dt){
  if(!AU.ctx)return;
  const t=AU.ctx.currentTime;
  const dark=L?L.dark:0,ch=L?L.ch:0;
  const base=state==='boot'?0:.045+dark*.03;
  for(const w of AU.wind){
    const s=Math.sin(T*.11+w.ph)*.5+Math.sin(T*.37+w.ph*2)*.3+Math.sin(T*.05+w.ph)*.2;
    w.f.frequency.setTargetAtTime(330+s*230,t,.4);
    w.g.gain.setTargetAtTime(base*(.75+s*.45),t,.4);
  }
  AU.rumble.gain.setTargetAtTime(state==='boot'?0:.03+Math.min(ch,3)*.02,t,.8);
  AU.whisper.gain.setTargetAtTime(state==='play'?shadeNear*.11:0,t,.08);
  Music.tick();
  // rain on the leaves, thunder over the iron storm
  const sk=L&&CHAPTERS[L.ch].sky;AU.rain.gain.setTargetAtTime(sk&&state!=='boot'&&L.i>=0?(sk==='rain'?.03:.02):0,t,.6);
  // the lantern's flame crackles softly while carried
  if(state==='play'&&!P.dead&&!P.noLantern&&Math.random()<dt*2.4)sfx('crackle',LN.x,.6+Math.random()*.6);
}

function setMusic(on){Save.d.music=on?1:0;Save.write();if(AU.music)AU.music.gain.setTargetAtTime(on?MUSIC_VOL:0,AU.ctx.currentTime,.2);}
function setSfx(on){Save.d.sfx=on?1:0;Save.write();if(AU.sfx)AU.sfx.gain.setTargetAtTime(on?1:0,AU.ctx.currentTime,.05);}

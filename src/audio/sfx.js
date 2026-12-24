/* ---------- audio/sfx.js : every sound effect, synthesized and placed in stereo ----------
   sfx(name, worldX?, volume?)  — worldX pans the sound by where it happens on screen.      */
const REVERB={die:.6,chime:.7,ember:.6,rest:.6,stone:.5,gate:.35,thump:.35,bloom:.8,recall:.5,emberRise:.6,whoosh:.3,lampOn:.5,plankOn:.5,uiOk:.3,ui:.2,step:.05,stepWood:.06,crackle:.1,scrape:.1,stoneHit:.45,splash:.45,roar:.8,wardenStep:.4,wardenHit:.6,shriek:.5,star:.6,tip:.5,flare:.35,clash:.5,glim:.35,gong:.8,bossRoar:.9,bossHit:.6,bossDie:.9,victory:.7,thunder:.9,hurt:.4,bounce:.3,zip:.05,tick:.1};

function sfx(n,wx,vol=1){
  if(!AU.ctx||!Save.d.sfx)return;
  const A=AU.ctx,t=A.currentTime;
  const out=A.createGain();out.gain.value=n==='glim'?1:vol; // for glimmers vol is the step on the scale
  if(A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=wx==null?0:clamp((wx-cam.x-W/2)/(W*.6),-1,1)*.75;out.connect(p);p.connect(AU.sfx);}
  else out.connect(AU.sfx);
  const send=A.createGain();send.gain.value=REVERB[n]??.25;out.connect(send);send.connect(AU.revIn);

  // filtered noise burst; f1 sweeps the filter
  const noise=(dur,type,f0,q,g,o={})=>{
    const dl=o.dl||0,s=A.createBufferSource();s.buffer=AU.NB;
    const f=A.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t+dl);if(o.f1)f.frequency.exponentialRampToValueAtTime(o.f1,t+dl+dur);f.Q.value=q;
    const e=A.createGain();e.gain.setValueAtTime(.0001,t);e.gain.setValueAtTime(.0001,t+dl);e.gain.linearRampToValueAtTime(g,t+dl+(o.att||.004));e.gain.exponentialRampToValueAtTime(.0001,t+dl+dur);
    s.connect(f).connect(e).connect(out);s.start(t+dl,Math.random()*1.5);s.stop(t+dl+dur+.05);
  };
  // pitched tone with a pitch glide
  const tone=(f0,f1,dur,g,type='sine',dl=0,att=.012)=>{
    const o=A.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t+dl);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dl+dur);
    const e=A.createGain();e.gain.setValueAtTime(.0001,t);e.gain.setValueAtTime(.0001,t+dl);e.gain.linearRampToValueAtTime(g,t+dl+att);e.gain.exponentialRampToValueAtTime(.0001,t+dl+dur);
    o.connect(e).connect(out);o.start(t+dl);o.stop(t+dl+dur+.05);
  };
  // struck bell: fundamental plus inharmonic partials
  const bell=(f,g,dur,dl=0)=>{tone(f,f,dur,g,'sine',dl,.004);tone(f*2.756,f*2.756,dur*.45,g*.3,'sine',dl,.002);tone(f*5.404,f*5.404,dur*.2,g*.12,'sine',dl,.002);};

  switch(n){
    case'step':noise(.09,'lowpass',rand(220,320),1.1,.17*vol,{att:.006});noise(.05,'bandpass',rand(1300,2100),2,.02*vol,{dl:.012});tone(92,52,.08,.05*vol);break;
    case'stepWood':noise(.07,'bandpass',rand(520,760),4,.08*vol);tone(150,105,.06,.035*vol,'triangle');break;
    case'stoneHit':tone(78,36,.4,.3*vol);noise(.3,'lowpass',420,.8,.22*vol,{f1:90});for(let i=0;i<5;i++)noise(.03,'bandpass',rand(2400,4400),6,.05*vol,{dl:rand(0,.09)});bell(rand(1900,2500),.012*vol,.18,.01);break;
    case'clash':tone(150,48,.32,.2*vol);noise(.16,'bandpass',rand(1700,2300),1.4,.2*vol,{f1:600});noise(.4,'lowpass',380,.8,.16*vol,{f1:80});bell(rand(1350,1700),.035*vol,.35);bell(rand(2500,3100),.02*vol,.22,.008);for(let i=0;i<6;i++)noise(.03,'highpass',rand(3500,6500),4,.035*vol,{dl:rand(.02,.24)});break;
    case'glim':{const f=587.33*2**([0,2,4,7,9,12,14,16,19,21,24][Math.min(10,vol|0)]/12);tone(f,f,.5,.035,'sine',0,.004);tone(f*2,f*2,.22,.014,'sine',0,.003);tone(f*3.01,f*3.01,.1,.007,'sine',0,.002);break;}
    case'gong':bell(174.6,.16,4);bell(261.6,.07,3.2,.02);bell(349.2,.05,2.6,.01);noise(.2,'bandpass',900,1,.05);break;
    case'tick':noise(.025,'bandpass',2400,8,.09*vol);tone(1250,1100,.04,.02*vol,'triangle');break;
    case'snap':noise(.09,'highpass',1800,1,.16);tone(420,90,.18,.09,'triangle');noise(.3,'bandpass',700,2,.05,{dl:.03});break;
    case'zip':noise(.1,'bandpass',900+1500*vol,5,.035);tone(300+520*vol,310+520*vol,.1,.008,'sawtooth');break;
    case'bounce':tone(180,560,.22,.14,'sine');tone(360,1100,.18,.03,'triangle');noise(.08,'lowpass',700,1,.08);break;
    case'hurt':tone(320,80,.35,.16,'triangle');noise(.25,'bandpass',1200,1,.12,{f1:300});bell(1900,.03,.4);break;
    case'bat':for(let i=0;i<3;i++)tone(rand(3200,4200),rand(2200,2800),.05,.014*vol,'square',i*.06);noise(.18,'bandpass',1500,1.4,.03*vol,{att:.04});break;
    case'throw':noise(.22,'bandpass',700,1.1,.07*vol,{f1:1500,att:.05});break;
    case'burn':noise(.5,'lowpass',900,.7,.17*vol,{f1:160});noise(.3,'highpass',2600,1,.05*vol);tone(110,44,.3,.14*vol);break;
    case'gust':noise(.8,'bandpass',520,.8,.05*vol,{f1:1300,att:.3});break;
    case'thunder':noise(2.6,'lowpass',240,.5,.3*vol,{f1:50,att:.05});noise(.4,'bandpass',900,.6,.08*vol);tone(60,30,2,.12*vol);break;
    case'bossRoar':tone(82,46,1.5,.26,'sawtooth',0,.12);tone(123,61,1.4,.1,'sawtooth',0,.15);noise(1.5,'lowpass',500,.7,.26,{f1:140,att:.12});tone(41,30,1.8,.3,'sine',0,.1);break;
    case'bossHit':tone(240,46,.4,.32,'triangle');noise(.22,'bandpass',1500,1,.22,{f1:400});bell(520,.09,1.1);bell(784,.06,.9,.05);bell(1046,.04,.8,.1);break;
    case'bossDie':tone(120,24,2.6,.34);noise(2.4,'lowpass',900,.6,.3,{f1:60});for(let i=0;i<9;i++)noise(.14,'bandpass',rand(500,2200),2,.1,{dl:i*.17});tone(700,60,1.8,.05,'sawtooth');break;
    case'victory':[293.7,440,587.3,740,880,1174.7].forEach((f,i)=>bell(f,.07,3.2,i*.13));[587.3,740,880].forEach(f=>tone(f,f,3,.035,'triangle',.85,.1));break;
    case'warn':tone(196,185,.28,.07*vol,'sawtooth');tone(98,92,.32,.1*vol,'triangle');break;
    case'splash':noise(.55,'bandpass',900,.7,.17*vol,{f1:280,att:.01});noise(.3,'highpass',3200,.8,.06*vol);tone(170,60,.22,.06*vol);break;
    case'oar':noise(.38,'bandpass',680,1.2,.05*vol,{f1:320,att:.09});noise(.12,'highpass',2800,1,.012*vol,{dl:.05});break;
    case'board':tone(115,72,.28,.12,'triangle');noise(.18,'bandpass',480,2.5,.07);noise(.4,'lowpass',300,.7,.05,{dl:.05});break;
    case'dock':tone(88,58,.32,.11*vol);noise(.22,'lowpass',420,1,.08*vol);noise(.08,'bandpass',900,3,.04*vol,{dl:.06});break;
    case'flare':noise(.7,'bandpass',2600,.8,.1,{f1:1100,att:.02});noise(.35,'highpass',5200,1,.05);tone(260,880,.25,.018,'sawtooth');break;
    case'flareBurn':noise(.05,'bandpass',rand(1500,3600),2,.02*vol);break;
    case'chitter':for(let i=0;i<5;i++)noise(.03,'bandpass',rand(2500,4100),8,.04,{dl:i*.05});tone(900,640,.16,.012,'square');break;
    case'shriek':tone(1500,520,.45,.03*vol,'sawtooth');noise(.4,'highpass',3000,1,.05*vol);noise(.3,'bandpass',1200,3,.03*vol,{dl:.05});break;
    case'roar':tone(48,34,2.6,.32,'triangle',0,.5);noise(2.4,'lowpass',210,.7,.2,{att:.6});tone(97,78,2.2,.035,'sawtooth',0,.7);bell(147,.03,2.5,.3);break;
    case'wardenStep':tone(52,30,.5,.24*vol);noise(.35,'lowpass',170,.6,.13*vol);break;
    case'wardenHit':tone(70,38,.9,.22,'triangle');noise(.7,'lowpass',320,.7,.15);bell(220,.03,1);noise(.5,'highpass',4000,1,.04,{att:.05});break;
    case'tip':bell(880,.03,1.1);bell(1320,.016,.9,.09);break;
    case'star':bell(1046*vol,.035,1.3);bell(1568*vol,.016,1,.04);break;
    case'land':noise(.16,'lowpass',520,1,.15*vol,{f1:160});tone(95,45,.14,.13*vol);break;
    case'jump':noise(.18,'bandpass',1500,.9,.035,{f1:600});break;
    case'die':tone(110,28,.95,.32);noise(.8,'lowpass',420,.7,.22,{f1:70});bell(2350,.035,.6,.02);bell(3120,.02,.4,.07);break;
    case'thump':tone(72,34,.5,.32);noise(.35,'lowpass',260,.7,.17);break;
    case'rumble':noise(1.5,'lowpass',150,.5,.17,{att:.3});tone(45,38,1.4,.06,'sine',0,.3);break;
    case'crack':noise(.12,'bandpass',2200,4,.07);noise(.05,'highpass',3200,1,.03,{dl:.04});break;
    case'crumble':noise(.6,'lowpass',420,.8,.14,{f1:110});for(let i=0;i<5;i++)noise(.05,'bandpass',rand(700,1600),3,.04,{dl:rand(0,.4)});break;
    case'scrape':noise(.12,'bandpass',rand(250,330),2.5,.05);break;
    case'gate':for(let i=0;i<9;i++)noise(.05,'bandpass',rand(1800,3200),6,.022,{dl:i*.11});tone(62,48,1.1,.08,'triangle');noise(1,'lowpass',180,.5,.07);break;
    case'gateShut':tone(84,40,.45,.22);noise(.3,'lowpass',320,.6,.15);bell(410,.025,.7);break;
    case'plate':tone(90,58,.25,.12);noise(.15,'lowpass',420,1,.08);break;
    case'chime':[392,523,659,784].forEach((f,i)=>bell(f,.05,3.4,i*.42));break;
    case'creak':{const o=A.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(80,t);o.frequency.linearRampToValueAtTime(55,t+1.5);
      const v=A.createOscillator();v.frequency.value=13;const vg=A.createGain();vg.gain.value=9;v.connect(vg).connect(o.frequency);
      const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=500;f.Q.value=3;const g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.08,t+.1);g.gain.linearRampToValueAtTime(.0001,t+1.6);
      o.connect(f).connect(g).connect(out);o.start(t);v.start(t);o.stop(t+1.7);v.stop(t+1.7);break;}
    case'place':bell(1760,.035,.3);bell(2630,.015,.2,.03);noise(.08,'lowpass',700,1,.08);break;
    case'clink':bell(2100,.02*vol,.18);break;
    case'pick':tone(1200,1800,.2,.03,'triangle');noise(.25,'bandpass',900,.8,.03,{f1:2400,att:.05});break;
    case'hang':bell(1500,.03,.35);for(let i=0;i<4;i++)noise(.04,'bandpass',2800,6,.02,{dl:.05+i*.05});break;
    case'recall':tone(500,1700,.9,.025,'triangle',0,.2);noise(.9,'highpass',5000,1,.025,{att:.3});[1320,1760,2093].forEach((f,i)=>bell(f,.018,.8,.6+i*.08));break;
    case'ember':[880,1175,1319,1760].forEach((f,i)=>bell(f,.03,1.3,i*.06));noise(.5,'highpass',6000,1,.02,{att:.05});break;
    case'emberRise':tone(300,900,1.6,.03,'sine',0,.4);noise(1.4,'highpass',5000,1,.015,{att:.5});break;
    case'rest':bell(196,.07,2.6);bell(392,.03,2);bell(587,.015,1.4,.05);break;
    case'stone':tone(220,330,.9,.05,'triangle',0,.15);tone(330,495,.9,.03,'triangle',0,.2);bell(660,.025,1.4,.5);break;
    case'stoneOff':tone(330,150,.7,.04,'triangle');break;
    case'plankOn':bell(1318,.016,.6);bell(1975,.008,.5,.02);break;
    case'plankOff':tone(990,640,.35,.014);break;
    case'umbraOff':noise(.5,'bandpass',900,.8,.05,{f1:260});tone(70,48,.45,.06);break;
    case'umbraOn':noise(.45,'lowpass',240,.6,.06,{att:.1});break;
    case'wither':noise(.45,'highpass',2600,1,.05);for(let i=0;i<6;i++)noise(.03,'bandpass',rand(2000,5000),4,.03,{dl:rand(0,.35)});break;
    case'regrow':noise(.4,'bandpass',600,2,.04,{f1:1400,att:.15});break;
    case'lampOn':bell(660,.022,.6);noise(.2,'highpass',4000,1,.02);break;
    case'lampOff':tone(440,300,.3,.016);break;
    case'flutter':for(let i=0;i<7;i++)noise(.05,'bandpass',rand(1200,1900),1.5,.045,{dl:i*.045});break;
    case'whoosh':noise(.42,'bandpass',480,1.1,.06,{f1:1000,att:.15});break;
    case'thorn':noise(.08,'highpass',3000,1,.05);tone(700,1100,.06,.018,'triangle');break;
    case'rope':noise(.18,'bandpass',300,3,.05);tone(160,120,.2,.03,'triangle');break;
    case'crackle':noise(.02,'bandpass',rand(1800,4200),3,.012*vol);break;
    case'ui':tone(880,880,.08,.022,'triangle');break;
    case'uiOk':tone(660,990,.14,.03,'triangle');bell(1320,.012,.4,.05);break;
    case'bloom':[196,294,392,494,587,740].forEach((f,i)=>tone(f,f,6,.035,'sine',i*.12,1.4));noise(3,'bandpass',800,.6,.05,{f1:3000,att:1});break;
  }
}

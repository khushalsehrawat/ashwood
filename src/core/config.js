/* ---------- core/config.js : constants shared by every module ---------- */
const W=1280,H=720,STEP=1/120,G=2200,LW=2400,PI=Math.PI,TAU=PI*2;
const VERSION='2.0';

// Player movement feel. Jump apex ≈ jump²/(2G) ≈ 118 px, flat jump ≈ 160 px.
const PHYS={run:250,push:150,pull:105,accG:14,accA:5,jump:720,cut:280,fall:1400,coyote:.1,buffer:.13};

// Mechanical reach of each light, in px. Things inside this circle count as "lit".
const LIGHT={carry:128,place:155,lamp:140,pickup:52,hook:80,flare:250};

const toRoman=n=>{let s='';for(const[v,r]of[[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=r;n-=v;}return s;};
const ROMAN=Array.from({length:60},(_,i)=>toRoman(i+1));
const INK='#060606';

// grade = colour wash over the grey world, mood = music preset
const CHAPTERS=[
  {name:'the grey edge',     grade:'#8f978a',ga:.10,mood:'ch1',shade:.02},
  {name:"the lantern's law", grade:'#5b6f8c',ga:.17,mood:'ch2',shade:.10},
  {name:'the hollow night',  grade:'#34416a',ga:.22,mood:'ch3',shade:.18},
  {name:'the drowned hollow',grade:'#2f5f63',ga:.20,mood:'ch4',shade:.14}
];

/* Difficulty. Medium is the original game; easy and hard scale it.
   haz    speed of crushers, thorns, swinging stones and timed lamps
   foe    speed of shades and crawlers        warden  speed of the Warden
   crumb  how long a crumbling ledge waits    coy     coyote time (late jumps)
   grab   rope catch radius                   flares  flares carried (refilled at resting places)
   fling  extra push when letting go of a rope                                                    */
const DIFFS=[
  {key:'easy',  name:'easy',  haz:.78,foe:.72,warden:.84,crumb:1.7,coy:.17,grab:36,flares:5,fling:1.16,blurb:'gentle hazards · more flares · forgiving jumps'},
  {key:'medium',name:'medium',haz:1,  foe:1,  warden:1,  crumb:1,  coy:.1, grab:24,flares:3,fling:1.08,blurb:'the wood as it was meant to be walked'},
  {key:'hard',  name:'hard',  haz:1.2,foe:1.3,warden:1.1,crumb:.72,coy:.06,grab:20,flares:2,fling:1.04,blurb:'faster traps · hungrier shadows · two flares'}
];
let DIFF=DIFFS[1];

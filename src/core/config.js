/* ---------- core/config.js : constants shared by every module ---------- */
const W=1280,H=720,STEP=1/120,G=2200,LW=2400,PI=Math.PI,TAU=PI*2;
const VERSION='3.0';
const POLICY_URL='https://khushalsehrawat.github.io/ashwood/privacy-policy.html'; // docs/privacy-policy.html, served by GitHub Pages

/* RELEASE switch.
     false  testing build: starts on easy and every level is open, so the whole game can be checked
     true   store build:   starts on medium and levels open one by one                              */
const RELEASE=true;

/* Ads. Everything is off until `on` is true AND the AdMob plugin is installed (see src/README.md → Ads).
   Keep `test` true while building: it shows Google's test ads. Clicking your own real ads can get an account banned. */
const ADS={
  on:false,test:true,
  rewarded:'',between:'',            // your AdMob ad unit ids ("rewarded" and "interstitial"), used when test is false
  everyLevels:3,gapSeconds:180,      // an ad between levels: at most every 3 levels and 3 minutes apart
  gift:60,giftsPerDay:5,             // glimmers for an ad in the wardrobe
  skipAfterFalls:5                   // offer to skip to the next resting place after this many falls
};

// Player movement feel. Jump apex ≈ jump²/(2G) ≈ 118 px, flat jump ≈ 160 px.
const PHYS={run:250,push:150,pull:105,accG:14,accA:5,jump:720,cut:280,fall:1400,coyote:.1,buffer:.13};

// Mechanical reach of each light, in px. Things inside this circle count as "lit".
const LIGHT={carry:128,place:155,lamp:140,pickup:52,hook:80,flare:250};

const toRoman=n=>{let s='';for(const[v,r]of[[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=r;n-=v;}return s;};
const ROMAN=Array.from({length:60},(_,i)=>toRoman(i+1));
const INK='#060606';

// grade = colour wash over the grey world, mood = music preset, sky = weather ('rain' | 'storm' | null)
const CHAPTERS=[
  {name:'the grey edge',     grade:'#7f8f86',ga:.20,mood:'ch1',shade:.04},
  {name:'the singing ropes', grade:'#8a8a5c',ga:.24,mood:'ropes',shade:.06},
  {name:"the lantern's law", grade:'#4f74a8',ga:.28,mood:'ch2',shade:.08},
  {name:'the striking hills',grade:'#8a6a52',ga:.26,mood:'hills',shade:.10},
  {name:'the hollow night',  grade:'#4450a0',ga:.30,mood:'ch3',shade:.14},
  {name:'the drowned hollow',grade:'#2a7f80',ga:.30,mood:'ch4',shade:.10,sky:'rain'},
  {name:'the iron storm',    grade:'#6a5a78',ga:.28,mood:'iron',shade:.14,sky:'storm'},
  {name:'the heart of ashwood',grade:'#9a4f3e',ga:.26,mood:'heart',shade:.12}
];

/* Difficulty. Medium is the original game; the others scale it.
   haz    speed of crushers, thorns, swinging stones and timed lamps
   foe    speed of shades, crawlers and bosses   warden  speed of the Warden and rolling boulders
   crumb  how long a crumbling ledge waits       coy     coyote time (late jumps)
   grab   rope catch radius                      flares  flares carried (refilled at resting places)
   fling  extra push when letting go of a rope   guard   blows the flame survives between resting places
   hp     hits a boss can take                                                                          */
const DIFFS=[
  {key:'easy',   name:'easy',   haz:.78,foe:.72,warden:.84,crumb:1.7,coy:.17,grab:36,flares:5,fling:1.16,guard:2,hp:3,blurb:'gentle hazards · the flame survives two blows · more flares'},
  {key:'medium', name:'medium', haz:1,  foe:1,  warden:1,  crumb:1,  coy:.1, grab:26,flares:3,fling:1.08,guard:1,hp:3,blurb:'the wood as it was meant to be walked · one blow forgiven'},
  {key:'hard',   name:'hard',   haz:1.2,foe:1.25,warden:1.08,crumb:.72,coy:.07,grab:22,flares:2,fling:1.04,guard:0,hp:4,blurb:'faster traps · hungrier shadows · no mercy'},
  {key:'extreme',name:'extreme',haz:1.34,foe:1.45,warden:1.13,crumb:.58,coy:.05,grab:20,flares:1,fling:1.03,guard:0,hp:5,blurb:'one flare · furious bosses · only for the fearless'}
];
let DIFF=DIFFS[1];

/* The wardrobe: flames and scarves bought with glimmers. col = r,g,b */
const FLAMES=[
  {name:'amber',col:[255,176,92],cost:0},{name:'rose',col:[255,120,140],cost:200},{name:'jade',col:[120,240,160],cost:400},
  {name:'azure',col:[110,190,255],cost:700},{name:'violet',col:[190,130,255],cost:1100},{name:'moon',col:[240,240,255],cost:1800}
];
const SCARVES=[
  {name:'ember red',col:[196,58,44],cost:0},{name:'moss',col:[96,140,70],cost:150},{name:'river',col:[60,130,160],cost:300},
  {name:'marigold',col:[226,160,50],cost:500},{name:'heather',col:[150,90,170],cost:900},{name:'ghost',col:[226,226,216],cost:1500}
];

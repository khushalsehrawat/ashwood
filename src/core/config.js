/* ---------- core/config.js : constants shared by every module ---------- */
const W=1280,H=720,STEP=1/120,G=2200,LW=2400,PI=Math.PI,TAU=PI*2;
const VERSION='1.1';

// Player movement feel. Jump apex ≈ jump²/(2G) ≈ 118 px, flat jump ≈ 160 px.
const PHYS={run:250,push:150,pull:105,accG:14,accA:5,jump:720,cut:280,fall:1400,coyote:.1,buffer:.13};

// Mechanical reach of each light, in px. Things inside this circle count as "lit".
const LIGHT={carry:128,place:155,lamp:140,pickup:52,hook:80};

const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];
const INK='#060606';

// grade = colour wash over the grey world, mood = music preset
const CHAPTERS=[
  {name:'the grey edge',     grade:'#8f978a',ga:.10,mood:'ch1',shade:.02},
  {name:"the lantern's law", grade:'#5b6f8c',ga:.17,mood:'ch2',shade:.10},
  {name:'the hollow night',  grade:'#34416a',ga:.22,mood:'ch3',shade:.18}
];

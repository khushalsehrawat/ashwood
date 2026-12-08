/* ---------- levels/chapter3.js : III · the hollow night — everything you learned, in the dark ---------- */
const CH3=[
{name:'the broken stair',ch:2,dark:.45,build:b=>{
  b.cp(60);b.g(-400,300);[[370,560],[520,520],[670,480],[820,520],[970,560],[1120,500],[1270,440]].forEach(([x,y])=>b.crumb(x,y,70));
  b.g(1400,1800,440);b.cp(1420,440);b.rock(1580,1440);b.rock(1680,1540);
  b.g(1900,2600);b.cp(1920);b.lamp(2100,470,{post:true});b.mover(2660,540,80,0,-160,1.8);b.crumb(2800,380,70);b.crumb(2950,420,70);b.mover(3060,440,80,180,120,2.4);
  b.g(3330,4400);b.cp(3350);b.crush(3500,70,560,1.3,0);b.crush(3620,70,560,1.3,.3);b.crush(3740,70,560,1.3,.6);b.exit(4000);
  b.shade(2300,300);b.crawl(2400,2160,2580);b.ember(705,400);b.ember(1850,380);b.ember(2875,320);
}},
{name:'the iron gates',ch:2,dark:.5,build:b=>{
  b.cp(60);b.g(-400,1800);b.crate(300);b.rock(560,380);b.rock(640,470);b.plate(700,560,100,'g0');b.gate(1100,300,560,'g0');
  b.cp(1150);b.crate(1300);b.lever(1720,560,'b');b.bridge(2200,560,400,'b');b.g(2200,4300);b.rock(2350,2230);
  b.plate(2500,560,100,'g1');b.gate(2900,300,560,'g1');b.cp(2950);b.pend(3100,90,430,.85,2.3,0);b.pend(3300,90,430,.85,2.3,2);b.crawl(3560,3430,3680);b.exit(3700);
  b.lamp(1000,470,{post:true});b.shade(1500,280);b.ember(900,480);b.ember(2000,480);b.ember(3200,470);
}},
{name:'the night river',ch:2,dark:.55,build:b=>{
  b.cp(60);b.g(-400,400);b.mover(460,540,100,400,0,3);b.g(1000,1060,500);b.mover(1120,480,90,0,-180,2.2);b.g(1260,1320,300);b.cp(1270,300);
  b.mover(1380,320,100,400,0,3.2);b.pend(1600,-160,430,.7,2.2,0);b.g(1920,1980,340);b.cp(1930,340);
  [[2050,380],[2190,420],[2330,460],[2470,500]].forEach(([x,y])=>b.crumb(x,y,70));
  b.g(2580,3800);b.cp(2600);b.pop(2700,2850,560,1.4,0,.5);b.pop(2950,3100,560,1.4,.5,.5);b.pop(3200,3350,560,1.4,0,.5);b.exit(3550);
  b.lamp(2640,470,{post:true});b.shade(3000,300);b.ember(700,450);b.ember(1700,250);b.ember(2260,340);
}},
{name:'the black current',ch:2,dark:.55,build:b=>{
  b.cp(60);b.g(-400,800);
  b.crawl(420,260,760);b.ember(560,470);
  b.cp(700);
  b.water(800,1900);b.boat(800,1700);
  b.hint(900,400,'they follow you over the water  ·  keep the flame close');
  b.rock(1130,1060);b.shade(1300,380);b.rock(1470,1400);b.shade(1600,330);b.ember(1260,470);
  b.g(1900,2300);b.cp(1960);b.lamp(2120,470,{post:true});
  b.water(2300,3300);b.boat(2300,3100);
  b.rock(2690,2620);b.shade(2900,360);b.rock(2990,2920);b.ember(2800,470);
  b.g(3300,4500);b.cp(3340);
  b.exit(3700);
}},
{name:'the grinding dark',ch:2,dark:.58,build:b=>{
  b.cp(60);b.g(-400,1200);b.crush(400,80,560,1.4,0);b.crush(520,80,560,1.4,.25);b.crush(640,80,560,1.4,.5);
  b.cp(800);b.pop(900,1100,560,1.6,.2,.45);b.pend(1000,90,430,.85,2.5,0);
  b.g(1330,2500);b.pend(1500,90,430,.85,2.5,1.5);b.crush(1650,80,560,1.5,.2);b.pend(1800,90,430,.85,2.5,3);
  b.cp(2170);b.rock(2320,2190);b.rock(2420,2290);
  b.g(2630,4300);b.crush(2800,80,560,1.2,0);b.crush(2930,80,560,1.2,.33);b.crush(3060,80,560,1.2,.66);b.crawl(3260,3160,3380);b.exit(3400);
  b.lamp(820,470,{post:true});b.lamp(2190,470,{post:true});b.ember(500,480);b.ember(1265,470);b.ember(2565,470);
}},
{name:'the last light',ch:2,dark:.6,build:b=>{
  b.cp(60);b.g(-400,500);[[560,520],[700,480],[840,520],[980,480]].forEach(([x,y])=>b.crumb(x,y,70));b.g(1100,1600,480);
  b.cp(1120,480);b.pend(1300,10,430,.85,2.6,0);
  b.g(1600,2300);b.cp(1620);b.crush(1750,80,560,1.3,0);b.crush(1900,80,560,1.3,.5);b.pop(2020,2180,560,1.4,0,.45);
  b.mover(2360,520,90,300,-100,2.6);b.g(2800,2860,380);b.mover(2920,400,90,0,160,2);
  b.g(3080,4600);b.cp(3100);b.rock(3260,3120);b.rock(3350,3210);b.pend(3500,90,430,.9,2.8,0);b.pop(3610,3740,560,1.2,0,.45);b.exit(4000);
  b.warden(3160,3880);b.lamp(3900,470,{post:true,r:150});b.hint(3200,330,'run  ·  a flare will stun it');
  b.shade(1400,250);b.shade(3300,280);b.ember(770,400);b.ember(2830,300);b.ember(3300,470);
}},
{name:'the heart-tree',ch:2,dark:.6,ending:true,build:b=>{
  b.cp(60);b.g(-400,500);
  b.hint(250,400,'hold fast to what swings');
  b.pit(500,860,780);b.rope(630,150,360);b.ember(780,460);
  b.g(860,1400);b.cp(980);
  b.hint(1180,420,'leave the flame  ·  run');
  b.shade(1100,300);b.shade(900,260);
  for(const x of[1400,1500,1600])b.umbra(x,560,100);
  b.g(1700,2000);b.lamp(1850,470,{r:140});b.ember(1850,400);
  for(const x of[2000,2100,2200])b.umbra(x,560,100);
  b.g(2300,2700);b.cp(2340);
  b.pit(2700,3060,780);b.rope(2830,150,360);b.ember(2980,460);
  b.g(3060,4600);b.cp(3200);
  b.shade(3500,300);b.shade(3700,260);b.shade(3900,330);
  b.hint(3400,420,'almost home');
  b.exit(4100,'tree');
}}
];

/* ---------- levels/chapter1.js : I · the grey edge — learning the wood ----------
   Level script cheat-sheet (ground top is y=560 unless given):
     b.g(x0,x1,y)  ground      b.pit(x0,x1,floorY) spiked pit     b.cp(x,y) resting place
     b.exit(x)     the light   b.hint(x,y,text)    b.ember(x,y)   + every object in src/objects/
   Jump reach: ~118 px up, ~160 px across.                                                        */
const CH1=[
{name:'the edge of the wood',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,900);b.pit(900,1010,700);b.g(1010,1600);b.g(1600,2100,410);b.pit(2100,2500,760);b.g(2500,2700,410);b.g(2700,5000);
  b.crate(1180);b.rock(1440,1300);b.rock(1530,1400);b.lever(2030,410,'b');b.bridge(2500,410,400,'b');
  b.pend(3000,90,430,.75,1.8,0);b.pend(3260,90,430,.75,1.8,PI*.9);b.crate(3640);b.plate(3800,560,160,'g');b.gate(4095,300,560,'g');
  b.cp(1060);b.cp(1680,410);b.cp(2760);b.cp(3560);b.exit(4500);
  b.bird(560);b.bird(610);b.post(300);
  b.ember(1250,470);b.ember(2300,330);b.ember(3130,470);
  b.hint(150,430,'←  →  walk        space  jump');b.hint(1130,430,'some things can be moved');b.hint(1870,290,'hold  H  beside it to pull');
  b.hint(2800,430,'R  returns you to the last resting place');b.hint(3600,430,'the way opens under weight');
}},
{name:'the thorn steps',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,400);b.g(530,700);b.g(820,900,500);b.g(1010,1090,440);b.g(1220,1300,500);b.g(1430,2000);
  b.cp(1450);b.pop(1520,1680,560,2,0,.5);b.pop(1760,1920,560,2,.5,.5);
  b.crumb(2050,560,90);b.crumb(2230,560,90);b.crumb(2410,560,90);b.crumb(2590,560,90);
  b.g(2760,3900);b.cp(2780);b.rock(2950,2810);b.rock(3060,2920);b.rock(3170,3030);
  b.hint(1960,440,'crumbling ground will not wait');b.exit(3450);
  b.ember(1050,370);b.ember(2320,480);b.ember(3000,480);b.bird(3300);
}},
{name:'the lifting wood',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,500);b.mover(560,540,100,300,0,3.2);b.mover(1010,500,90,0,-160,2.6);b.g(1180,1260,360);
  b.mover(1320,380,90,320,0,2.8,.3);b.pend(1500,-80,400,.7,2,0);b.g(1760,1840,400);b.mover(1900,480,80,220,0,2.6);
  b.g(2210,3300);b.cp(2230);b.crush(2450,80,560,1.8,0);b.crush(2600,80,560,1.8,.25);b.crush(2750,80,560,1.8,.5);b.crush(2900,80,560,1.8,.75);
  b.cp(3020);b.crumb(3360,560,80);b.crumb(3520,520,80);b.g(3700,4800);b.exit(4000);b.hint(300,430,'some paths move');
  b.ember(760,460);b.ember(1220,290);b.ember(2715,480);
}},
{name:'the hollow gate',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,700);b.crate(300);b.g(700,1100,430);b.pop(780,980,430,1.6,0,.4);
  b.g(1100,2800);b.cp(1120);b.crate(1200);b.rock(1450,1310);b.plate(1550,560,120,'g');b.gate(1850,300,560,'g');
  b.cp(1900);
  // the three swinging stones: hung higher on easy (rarely touch you) and a little higher on medium; hard is unchanged
  {const len={easy:405,medium:412}[DIFF.key]||430;b.pend(2150,90,len,.8,2.1,0);b.pend(2350,90,len,.8,2.1,1.9);b.pend(2550,90,len,.8,2.1,3.8);}
  b.g(2920,3000,500);b.g(3110,3190,440);b.g(3320,4500,500);b.cp(3340,500);b.exit(3800);
  b.ember(880,350);b.ember(1760,480);b.ember(3150,370);b.bird(3500);b.bird(3540);
}},
{name:'the long fall',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,400);b.crumb(470,500,80);b.crumb(620,440,80);b.crumb(770,380,80);b.crumb(920,320,80);b.g(1060,1300,300);
  b.pop(1100,1260,300,1.4,0,.5);b.g(1380,2100);b.cp(1420);
  b.crush(1600,70,560,1.5,0);b.crush(1750,70,560,1.5,.33);b.crush(1900,70,560,1.5,.66);
  b.mover(2160,520,90,250,0,2.2);b.mover(2520,520,90,0,-200,2);b.g(2660,2720,320);b.mover(2780,360,90,200,200,2.4);
  b.g(3080,4400);b.cp(3100);b.rock(3260,3120);b.rock(3350,3210);b.rock(3440,3300);b.rock(3530,3390);b.exit(3800);
  b.ember(1030,250);b.ember(1710,480);b.ember(2690,250);
  b.crawl(3700,3590,3780);b.hint(3420,420,'something crawls by the light  ·  G  or  ✸  throws a flare');
}},
{name:'the gallows grove',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,1000);b.pend(780,90,430,.85,2.2,0);b.g(1130,1700);b.pend(1300,90,430,.85,2.4,1);b.pend(1500,90,430,.85,2.4,2.5);
  b.g(1820,1900,500);b.g(2030,3400);b.cp(2060);b.pop(2150,2300,560,1.8,0,.45);b.pop(2400,2550,560,1.8,.5,.45);b.pend(2350,90,430,.8,2,0);
  b.crush(2800,80,560,1.6,0);b.crush(2950,80,560,1.6,.5);b.cp(3060);b.g(3530,4500);b.exit(3900);
  b.ember(1065,470);b.ember(1860,430);b.ember(3465,470);b.bird(400);b.post(200);
  b.crawl(520,330,650);
}},
{name:'the still water',ch:0,dark:0,build:b=>{
  b.cp(60);b.g(-400,1600);b.post(220);b.bird(420);b.bird(470);
  b.hint(330,430,'the river has taken the road');
  b.crawl(1000,820,1250);b.ember(1000,470);
  b.cp(1360);b.hint(1440,430,'step onto the boat  ·  it carries you across');
  b.water(1600,2600);b.boat(1600,2400);
  b.rock(1990,1920);b.rock(2280,2210);b.ember(2140,470);
  b.g(2600,3000);b.cp(2660);
  b.hint(2780,430,'stones fall where the cliffs lean  ·  keep moving on the deck');
  b.water(3000,3600);b.boat(3000,3400);b.rock(3330,3260);
  b.g(3600,4800);b.cp(3640);b.crawl(3900,3700,4080);b.ember(3900,470);
  b.exit(4200);
}}
];
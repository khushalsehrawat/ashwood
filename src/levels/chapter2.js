/* ---------- levels/chapter2.js : II · the lantern's law — light is a tool, and a cost ----------
   The rules this chapter teaches, one at a time:
     pale planks (ghost) need light · shadow planks (umbra) need darkness · thorns (bramble) wither in light
     sun-stones wake in light and hold a while · the lantern can be set down, hung on a hook, carried on a crate
     every new resting place calls the lantern home.
   Reaches: carried light 128 px, set-down light 155 px, wisp lamps as given.                              */
const CH2=[
{name:'the pale planks',ch:1,dark:.22,build:b=>{
  b.cp(60);b.g(-400,700);b.post(160);
  b.hint(330,420,'the lantern remembers the shape of things');
  b.ghost(700,560,100);b.ghost(800,560,100);b.ghost(900,560,100);
  b.g(1000,1520);b.cp(1040);
  b.ghost(1130,470,80);b.ghost(1250,380,80);b.ember(1290,320);
  b.hint(1190,250,'F  or  ◉  sets the lantern down  ·  again beside it to lift it');
  b.hint(1420,430,'some paths are only there in the dark');
  b.umbra(1520,560,100);b.umbra(1620,560,100);b.umbra(1720,560,100);b.ember(1670,470);
  b.g(1820,3600);b.cp(1880);
  b.hint(1960,430,'the flame finds its way to every resting place');
  b.sunstone(2250,'a',{need:.5,hold:2.5});b.gate(2600,300,560,'a');
  b.hint(2300,400,'the old stones wake in light');
  b.cp(2660);
  b.shade(3000,380);b.hint(2850,430,'they will not come near the flame');
  b.ghost(3150,470,90);b.ember(3195,440);
  b.crawl(2820,2700,2950);b.bird(3300);b.exit(3400);
}},
{name:'the bramble road',ch:1,dark:.38,build:b=>{
  b.cp(60);b.g(-400,1060);
  b.bramble(480,560,140);b.hint(300,420,'thorns wither in the light');
  b.bramble(860,560,150);b.hint(690,400,'but the dark path beyond will not bear it');
  b.umbra(1060,560,100);b.umbra(1160,560,100);b.umbra(1260,560,100);b.ember(1210,470);
  b.g(1360,1700);b.cp(1400);
  b.hint(1500,420,'wait for the pale lamp');
  b.umbra(1700,560,110);b.umbra(1810,560,110);
  b.ghost(1920,560,160);b.lamp(2000,430,{r:135,per:3.4,on:.5});
  b.umbra(2080,560,110);b.umbra(2190,560,110);b.ember(2000,470);
  b.g(2300,3400);b.cp(2340);
  b.sunstone(2600,'g',{need:.5,hold:.5});b.bramble(2850,560,150);b.gate(3000,300,560,'g');
  b.hint(2700,400,'one flame, two needs');b.ember(2850,470);
  b.cp(3060);b.crawl(3170,3090,3240);b.exit(3300);
}},
{name:'the stone that wakes',ch:1,dark:.42,build:b=>{
  b.cp(60);b.g(-400,600);
  b.hint(280,420,'it moves only while the stone sees light');
  b.sunstone(540,'m',{need:.4,hold:.4});b.mover(600,560,100,400,0,5.2,0,'m');b.ember(850,470);
  b.g(1088,3300);b.cp(1140);
  b.hint(1420,400,'light can climb');
  b.crate(1300);b.sunstone(1768,'w',{y:360,need:.8,hold:.5});b.gate(1800,380,560,'w');b.ember(1720,370);
  b.cp(1900);
  b.ghost(2100,470,80);b.ghost(2220,380,80);b.ember(2260,320);
  b.crawl(2200,1960,2380);b.bird(2400);b.exit(2500);
}},
{name:'the light ferry',ch:1,dark:.45,build:b=>{
  b.cp(60);b.g(-400,500);
  b.hint(250,400,'leap into the rope  ·  ◀ ▶ to swing  ·  jump to let go');
  b.pit(500,860,780);b.rope(630,150,360);b.ember(770,465);
  b.g(860,1700);b.cp(940);b.crawl(1250,1050,1500);
  b.hint(1250,420,'a lantern can travel without you');
  b.hint(1560,380,'hang it on the hook  ·  F  or  ◉');
  b.hook(1680,494,720,0,7);
  for(const x of[1700,1800,1900,2000,2100])b.umbra(x,690,100);b.umbra(2200,690,110);b.ember(2000,620);
  b.ghost(2310,600,90);b.ghost(2400,600,90);
  b.g(2490,3400,600);b.cp(2540,600);
  b.bramble(2800,600,140);b.ember(2800,470);
  b.exit(3100);
}},
{name:'the lantern barge',ch:1,dark:.5,build:b=>{
  b.cp(60);b.g(-400,1000);
  b.hint(260,420,'the old river gate wakes to light');
  b.crawl(560,380,880);b.ember(640,470);
  b.cp(930);
  b.water(1000,2600);b.boat(1000,2400);
  b.hint(1250,400,'carry the flame to the stone at the gate');
  b.sunstone(1650,'r',{y:470,need:.4,hold:3});b.gate(1700,300,610,'r');
  b.rock(1980,1910);b.shade(2150,360);b.ember(2120,470);
  b.g(2600,3800);b.cp(2650);
  b.crawl(3000,2800,3280);b.ember(3000,470);
  b.exit(3400);
}},
{name:'the shade hollow',ch:1,dark:.62,build:b=>{
  b.cp(60);b.g(-400,520);
  b.hint(200,420,'they wake when the flame is far');
  b.shade(180,250);b.shade(-40,320);
  for(const x of[520,615,710,805])b.umbra(x,560,95);b.ember(710,470);
  b.g(900,1200);b.lamp(1050,470,{r:140});b.hint(1050,390,'stand in the pale light');
  for(const x of[1200,1295,1390,1485])b.umbra(x,560,95);b.ember(1390,470);
  b.g(1580,2850);b.lamp(1730,470,{r:140});b.cp(1950);b.crawl(1800,1620,1930);
  b.crush(2200,80,560,1.6,0);b.crush(2350,80,560,1.6,.5);
  b.cp(2500);b.shade(2420,280);
  b.bramble(2650,560,150);
  for(const x of[2850,2950,3050])b.umbra(x,560,100);b.ember(3000,470);
  b.g(3150,4200);b.cp(3200);b.exit(3600);
}},
{name:'the weight of light',ch:1,dark:.5,build:b=>{
  b.cp(60);b.g(-400,1700);
  b.crate(380);b.ember(408,380);
  b.hint(600,420,'this door asks for weight and light');
  b.plate(650,560,100,'p');b.sunstone(850,'s',{need:.6,hold:.6});b.gate(1200,300,560,['p','s']);
  b.cp(1260);
  b.crate(1350);b.plate(1450,560,100,'L');b.sunstone(1620,'B',{need:.5,hold:.5});
  b.hint(1500,380,'the far lamp listens to the plate');
  b.bridge(2000,560,300,'B');b.ember(1850,470);
  b.g(2000,2900);b.bramble(2150,560,150);b.bramble(2300,560,150);b.lamp(2240,430,{r:150,ch:'L'});
  b.cp(2450);b.crawl(2700,2500,2880);
  b.ghost(2600,470,80);b.ghost(2720,380,80);b.ember(2760,320);
  b.exit(3000);
}}
];

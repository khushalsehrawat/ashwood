/* ---------- levels/chapter4.js : IV · the drowned hollow — the river, the crawlers and the Warden ----------
   After the Heart-tree the colour came back, and something old woke up angry.
   This chapter mixes everything: rope ferries, crumbling stones over water, crawlers, and the Warden's chase. */
const CH4=[
{name:'the flooded road',ch:3,dark:.4,build:b=>{
  b.cp(60);b.g(-400,600);
  b.hint(250,420,'the river has swallowed the road');
  b.water(600,1500);
  b.crumb(700,540,80);b.crumb(860,500,80);b.crumb(1020,540,80);b.crumb(1180,500,80);b.crumb(1340,540,80);b.ember(940,420);
  b.g(1500,2300);b.cp(1540);b.crawl(1850,1620,2250);b.ember(1950,470);
  b.water(2300,3300);b.boat(2300,3100);
  b.rock(2620,2550);b.shade(2800,380);b.rock(2960,2890);b.ember(2760,470);
  b.g(3300,4300);b.cp(3340);b.crawl(3620,3450,3880);
  b.exit(4000);
}},
{name:'the drowned bells',ch:3,dark:.5,build:b=>{
  b.cp(60);b.g(-400,700);b.crawl(420,260,680);
  b.hint(560,420,'the drowned path remembers the flame');
  b.water(700,1500);for(let x=700;x<1500;x+=100)b.ghost(x,560,100);
  b.pend(1100,90,430,.8,2.1,0);b.ember(1250,470);
  b.g(1500,2400);b.cp(1540);b.lamp(1720,470,{r:140});b.crawl(2050,1820,2380);b.ember(2050,470);
  b.water(2400,3400);b.boat(2400,3200);
  b.rock(2700,2630);b.shade(2860,360);b.rock(3020,2950);b.ember(2860,470);
  b.g(3400,4400);b.cp(3440);b.pend(3720,90,430,.85,2.4,0);
  b.exit(4000);
}},
{name:"the warden's wake",ch:3,dark:.55,build:b=>{
  b.cp(60);b.g(-400,1300);
  b.hint(300,420,'something vast walks behind you');
  b.warden(420,3420);
  b.pop(640,800,560,1.6,0,.45);b.crush(1030,80,560,1.5,0);
  b.pit(1300,1700,760);b.crumb(1380,520,80);b.crumb(1540,480,80);b.ember(1460,420);
  b.g(1700,2600);b.cp(1740);
  b.pop(1900,2050,560,1.4,0,.45);b.crush(2260,80,560,1.4,.3);b.ember(2120,470);
  b.pit(2600,2900,760);b.crumb(2680,520,80);b.crumb(2810,540,80);
  b.g(2900,4400);b.cp(2950);b.ember(3200,470);
  b.lamp(3460,470,{post:true,r:150});b.hint(3460,360,'it will not walk in the old light');
  b.exit(3800);
}},
{name:'the reed maze',ch:3,dark:.5,build:b=>{
  b.cp(60);b.g(-400,1200);
  b.hint(300,420,'the ferry answers to weight');
  b.crate(420);b.plate(800,560,100,'w');b.crawl(1060,960,1180);b.ember(600,470);
  b.water(1200,2400);b.boat(1200,2200,{ch:'w'});
  b.rock(1580,1510);b.shade(1800,380);b.ember(1720,470);
  b.g(2400,3000);b.cp(2440);b.lever(2620,560,'b');b.hint(2620,440,'press  H  by the lever');
  b.pit(3000,3300,760);b.bridge(3300,560,300,'b');b.ember(3150,450);
  b.g(3300,4400);b.cp(3340);b.crawl(3640,3450,3950);
  b.exit(4100);
}},
{name:'the sunken stair',ch:3,dark:.55,build:b=>{
  b.cp(60);b.g(-400,400);b.water(400,1920);
  b.mover(460,540,100,400,0,3);b.g(1000,1060,500);b.mover(1120,480,90,0,-180,2.2);b.g(1260,1320,300);b.cp(1270,300);
  b.mover(1380,320,100,400,0,3.2);b.pend(1600,-160,430,.7,2.2,0);b.g(1920,1980,340);b.cp(1930,340);
  b.water(1980,2580);[[2050,380],[2190,420],[2330,460],[2470,500]].forEach(([x,y])=>b.crumb(x,y,70));
  b.g(2580,3800);b.cp(2600);b.crawl(2950,2700,3250);b.shade(3150,300);
  b.exit(3500);
  b.ember(700,450);b.ember(1700,250);b.ember(2260,340);
}},
{name:"the warden's hollow",ch:3,dark:.6,build:b=>{
  b.cp(60);b.g(-400,1400);
  b.hint(300,420,'the Warden wakes  ·  do not stop');
  b.warden(380,3880);
  b.crush(620,80,560,1.5,0);b.crawl(1100,980,1340);b.ember(900,470);
  b.cp(1180);
  b.water(1400,2800);b.boat(1400,2600,{spd:175});
  b.rock(1800,1730);b.rock(2240,2170);b.ember(2000,470);
  b.g(2800,4600);b.cp(2840);
  b.pop(3000,3150,560,1.4,0,.45);b.ember(3075,430);b.pend(3400,90,430,.85,2.4,0);
  b.lamp(3920,470,{post:true,r:160});
  b.exit(4200);
}}
];

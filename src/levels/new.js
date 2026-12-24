/* ---------- levels/new.js : the 13 paths added in 3.0 — wires, caps, bells, bats, boulders, thieves on the water ---------- */
const NEWL={
wires:{name:'the singing wires',dark:.3,build:b=>{
  b.cp(60);b.g(-400,620);b.g(620,770,460);b.g(770,900,360);b.post(300);b.bird(480);
  b.hint(300,430,'the old wires still sing');b.hint(840,210,'leap at the wire  ·  the hook will catch  ·  jump to let go');
  b.pit(900,1910,800);b.zip(950,250,1900,400);b.ember(1450,372);
  b.g(1910,2720);b.cp(1980);b.crawl(2320,2150,2480);b.ember(2320,470);
  b.g(2720,2860,460);b.g(2860,2980,360);b.cp(2740,460);
  b.pit(2980,4420,800);b.zip(3030,250,3700,350);b.zip(3750,385,4400,470);b.ember(4080,455);b.hint(3560,240,'let go  ·  and catch the next');
  b.g(4420,5600);b.cp(4470);b.pend(4720,90,430,.75,1.8,0);b.exit(5000);
}},
caps:{name:'the lantern caps',dark:.34,build:b=>{
  b.cp(60);b.g(-400,560);b.hint(340,430,'soft things grow in the dark  ·  land on them');
  b.pit(560,1040,800);b.cap(690,560);b.cap(890,530);
  b.g(1040,1540,420);b.cp(1080,420);b.spider(1260,130,350,2.6);b.ember(1260,360);
  b.cap(1460,404);b.g(1540,1900,230);b.cp(1580,230);b.hint(1700,110,'wait at the top of the bounce');
  b.pit(1900,2620,800);b.cap(1990,540);b.spider(2095,170,330,2.8,0);b.cap(2200,540);b.spider(2305,170,330,2.8,.5);b.cap(2410,540);b.ember(2200,335);
  b.g(2620,3420);b.cp(2660);b.crawl(2960,2800,3130);b.cap(3260,544);b.ember(3260,345);
  b.pit(3420,3860,800);b.cap(3530,560);b.cap(3730,560);
  b.g(3860,5000);b.cp(3900);b.exit(4260);
}},
bells:{name:'the bell ropes',dark:.34,build:b=>{
  b.cp(60);b.g(-400,1700);b.hint(400,430,'leap up and hang on the rope  ·  the bell opens the way, but not for long');
  b.rope(560,130,350,14,{bell:'a',hold:4.5});b.gate(940,300,560,'a');b.ember(560,360);
  b.cp(1010);b.rope(1180,130,350,14,{bell:'b',hold:6});b.pop(1300,1420,560,1.8,0,.4);b.crawl(1530,1470,1610);b.gate(1660,300,560,'b');
  b.g(1700,2000);b.cp(1730);b.hint(1880,420,'swing  ·  ring  ·  run');
  b.pit(2000,2360,800);b.rope(2130,150,360,14,{bell:'c',hold:5});b.ember(2280,455);
  b.g(2360,2900);b.pend(2580,90,430,.7,1.9,0);b.gate(2760,300,560,'c');b.cp(2830);
  b.pit(2900,3500,800);b.rope(3030,150,360,14,{bell:'d',hold:8});b.rope(3270,150,360,14,{bell:'e',hold:8});b.ember(3150,450);
  b.g(3500,4900);b.cp(3540);b.gate(3860,300,560,['d','e']);b.hint(3700,430,'two bells, one door');
  b.rope(3620,130,350,14,{bell:'d',hold:9});b.rope(3740,130,350,14,{bell:'e',hold:9});
  b.exit(4280);
}},
stones:{name:'the striking stones',dark:.46,build:b=>{
  b.cp(60);b.g(-400,1700);b.hint(280,420,'stone meets stone  ·  go when they part');
  b.clash(720,220,300,1,1.05);b.ember(720,480);b.cp(1080);
  b.clash(1390,220,300,1,1.15,1.2);
  b.crumb(1770,540,84);b.crumb(1930,510,84);b.crumb(2090,540,84);b.ember(1970,430);
  b.g(2240,3900);b.cp(2280);b.crush(2470,80,560,1.7,0);b.clash(2820,220,300,1,1.1,.6);
  b.cp(3170);b.pop(3260,3380,560,1.7,0,.42);b.rock(3480,3400);b.rock(3570,3490);b.ember(3320,440);
  b.exit(3960);
}},
bats:{name:'the bat chapel',dark:.5,build:b=>{
  b.cp(60);b.g(-400,960);b.hint(330,410,'they sleep until you pass  ·  when they squeak, move');
  b.bat(640,220);b.ember(780,470);
  b.pit(960,1320,800);b.rope(1090,150,360);
  b.g(1320,2060);b.cp(1360);b.lamp(1480,470,{post:true});b.bat(1700,210);b.bat(1900,230);
  b.water(2060,2560);for(let x=2060;x<2560;x+=100)b.ghost(x,560,100);b.bat(2320,200);b.ember(2310,460);
  b.g(2560,3240);b.cp(2600);b.spider(2800,250,510,2.4);b.cap(3080,544);
  b.g(3240,3700,370);b.cp(3290,370);b.bat(3500,60);b.ember(3080,340);
  b.g(3700,4900);b.exit(4060);
}},
hill:{name:'the rolling hill',dark:.44,build:b=>{
  b.cp(60);b.g(-400,1240);b.hint(260,420,'the hill has been waiting');b.post(200);
  b.roller(470,3040);b.hint(640,420,'run');
  b.pit(1240,1350,760);b.g(1350,1900);b.ember(1295,440);
  b.g(1900,2300,500);b.pit(2300,2420,760);b.g(2420,3000);b.ember(2360,420);
  b.cp(2470);b.pit(2980,3340,820);b.rope(3110,150,360);
  b.g(3340,4060);b.cp(3390);b.bird(3600);b.hint(3500,420,'breathe');
  b.g(4060,5000,500);b.cp(3860);b.roller(3960,5900,{spd:200});
  b.g(5000,5400);b.pit(5400,5520,760);b.g(5520,5860);b.ember(5460,430);b.cap(5800,544);
  b.pit(5860,6240,820);b.rope(5990,150,360);b.g(6240,7200);b.cp(6290);
  b.exit(6500);
}},
raiders:{name:"the raiders' river",dark:.44,build:b=>{
  b.cp(60);b.g(-400,760);b.hint(300,420,'thieves on the water  ·  they throw fire');b.crawl(460,330,640);b.ember(460,470);
  b.cp(690);b.hint(900,330,'watch where the pots will land  ·  a flare burns a boat');
  b.water(760,2360);b.boat(760,2160,{spd:135});b.raider(1500,1150,2060);b.ember(1500,470);
  b.g(2360,2860);b.cp(2410);b.lamp(2560,470,{post:true});
  b.cp(2790);b.water(2860,5060);b.boat(2860,4860,{spd:165});b.raider(3500,3250,4100,{every:2.9});b.raider(4400,3900,4760,{every:2.9});b.rock(3960,3890);b.ember(3990,470);
  b.g(5060,6100);b.cp(5110);b.crawl(5330,5220,5440);b.exit(5560);
}},
updraft:{name:'the updraft',dark:.48,build:b=>{
  b.cp(60);b.g(-400,620);b.hint(340,420,'step into the rising wind');
  b.pit(620,1120,820);b.gust(630,1110,190,820);b.ember(870,300);
  b.g(1120,1520,300);b.cp(1160,300);b.bat(1330,-40);
  b.pit(1520,2160,820);b.rope(1650,-110,360,14,{dx:290,per:4.6});b.hint(1420,180,'the rope travels  ·  so can you');
  b.g(2160,2480,300);b.cp(2200,300);b.ember(2010,190);
  b.pit(2480,3120,820);b.gust(2490,3110,170,820,{per:3.6,on:.7});b.hint(2380,180,'the wind breathes');b.ember(2800,280);
  b.g(3120,4600,420);b.cp(3160,420);b.clash(3480,80,300,1,1.05);b.pop(3780,3900,420,1.6,0,.42);b.exit(4160);
}},
fraying:{name:'the fraying bridge',dark:.52,build:b=>{
  b.cp(60);b.g(-400,640);b.hint(330,420,'the ropes are rotten here  ·  do not linger');
  b.pit(640,1240,820);b.rope(770,150,360,14,{fray:2.8});b.rope(1010,150,360,14,{fray:2.8});b.ember(890,450);
  b.g(1240,1900);b.cp(1280);b.spider(1500,260,515,2.2);b.spider(1660,260,515,2.2,.5);
  b.cp(1820);b.pit(1900,2760,820);b.rope(2030,150,360,14,{fray:2.6});b.rope(2270,150,360,14,{fray:2.6});b.rope(2510,150,360,14,{fray:2.6});b.ember(2390,440);
  b.g(2760,3300);b.cp(2810);b.crawl(3030,2920,3160);b.g(3300,3420,460);b.g(3420,3540,360);
  b.pit(3540,4460,820);b.zip(3590,250,4440,430,{spd:470});b.spider(4010,120,310,2.4);b.ember(4200,395);
  b.g(4460,5400);b.cp(4510);b.exit(4800);
}},
orchard:{name:'the iron orchard',dark:.54,build:b=>{
  b.cp(60);b.g(-400,1500);b.hint(300,420,'nothing here has ever stopped');
  b.crush(480,80,560,1.5,0);b.crush(620,80,560,1.5,.5);b.clash(980,220,300,1,1.2);b.cp(1280);b.ember(980,480);
  b.pit(1500,1960,820);b.cap(1620,560);b.spider(1730,190,340,2.4);b.cap(1840,560);
  b.g(1960,3060);b.cp(2000);b.rope(2160,130,350,14,{bell:'o',hold:6});b.pop(2300,2430,560,1.5,0,.42);b.crush(2560,80,560,1.5,.2);b.gate(2760,300,560,'o');b.ember(2365,440);
  b.cp(2830);b.pit(3060,3420,820);b.rope(3190,150,360,14,{fray:2.6});
  b.g(3420,4700);b.cp(3460);b.pend(3680,90,430,.8,2.1,0);b.pend(3930,90,430,.8,2.1,PI);b.ember(3930,470);b.exit(4300);
}},
fleet:{name:'the burning fleet',dark:.54,build:b=>{
  b.cp(60);b.g(-400,700);b.hint(300,420,'this time they brought the whole fleet');b.cp(620);
  b.water(700,4300);b.boat(700,4100,{spd:180});
  b.raider(1300,1060,1900,{every:3.1});b.ember(1700,470);b.raider(2350,2100,2900,{every:2.8});b.bat(2500,170);b.rock(2120,2030);
  b.raider(3350,3050,3950,{every:2.6});b.shade(3200,300);b.rock(3600,3510);b.ember(2900,470);b.ember(3800,470);
  b.g(4300,5300);b.cp(4350);b.crawl(4580,4460,4700);b.exit(4850);
}},
falling:{name:'the falling mountain',dark:.54,build:b=>{
  b.cp(60);b.g(-400,1300);b.hint(260,420,'it is not a hill this time');
  b.roller(420,2560,{r:86,spd:210});b.g(1300,1700,500);b.pit(1700,1820,780);b.g(1820,2300,500);b.ember(1760,400);b.pit(2300,2420,780);b.g(2420,2560);
  b.pit(2560,2920,840);b.rope(2690,150,360);b.ember(2850,455);
  b.g(2920,3420);b.cp(2970);b.g(3420,3540,460);b.g(3540,3660,360);b.cp(3440,460);
  b.pit(3660,4700,840);b.zip(3710,250,4680,430,{spd:480});
  b.g(4700,5560);b.cp(4750);b.roller(4860,6760,{r:86,spd:206});b.pit(5560,5670,780);b.g(5670,6120);b.g(6120,6500,500);b.ember(5615,430);b.g(6500,6720);
  b.pit(6720,7080,840);b.rope(6850,150,360);b.g(7080,8000);b.cp(7130);b.exit(7340);
}},
night:{name:'the long night',dark:.6,build:b=>{
  b.cp(60);b.g(-400,900);b.hint(300,410,'everything you have learned');b.shade(700,280);b.bat(560,200);
  b.pit(900,1260,820);b.rope(1030,150,360,14,{fray:2.8});
  b.g(1260,2000);b.cp(1300);b.clash(1620,220,300,1,1.15);b.ember(1620,480);
  b.water(2000,2500);for(let x=2000;x<2500;x+=100)b.ghost(x,560,100);b.pend(2250,90,430,.8,2,0);
  b.g(2500,3160);b.cp(2540);b.lamp(2640,470,{post:true});b.rope(2740,130,350,14,{bell:'n',hold:6.5});b.crawl(2930,2850,3010);b.gate(3080,300,560,'n');b.ember(2740,370);
  b.cp(3130);b.pit(3160,3640,820);b.cap(3280,560);b.bat(3400,80);b.cap(3500,560);
  b.g(3640,4300);b.cp(3680);b.crush(3860,80,560,1.4,0);b.pop(4000,4130,560,1.5,.3,.42);b.shade(4100,260);
  b.pit(4300,4660,820);b.rope(4430,150,360,14,{fray:2.6});b.ember(4580,455);
  b.g(4660,5800);b.cp(4710);b.exit(5160);
}}
};
// the arenas: a short walk, a resting place, and something waiting
const arena=(name,kind,dark,extra)=>({name,dark,bossLevel:true,build:b=>{
  b.cp(60);b.g(-400,1900);b.cp(620);b.boss(kind,760,1760);b.exit(2060);b.ember(420,470);b.ember(1080,440);b.ember(1440,440);b.post(300);
  b.hint(420,400,BOSSES[kind].hint);if(extra)extra(b);
}});
const BOSSL={
  mossback:arena('the mossback','mossback',.34),
  widow:arena('the rope widow','widow',.4,b=>{b.spider(300,240,420,2.8);}),
  moth:arena('the moth queen','moth',.5),
  golem:arena('the stone choir','golem',.46),
  king:arena('the hollow king','king',.6),
  serpent:{name:'the drowned serpent',dark:.5,bossLevel:true,build:b=>{
    b.cp(60);b.g(-400,830);b.cp(620);b.water(830,950);b.g(950,1500);b.water(1500,1620);b.g(1620,2300);
    b.boss('serpent',740,1730,{isle:[950,1500]});b.exit(2040);b.ember(420,470);b.ember(1130,440);b.ember(1320,440);b.hint(420,400,BOSSES.serpent.hint);
  }},
  twins:arena('the iron twins','twins',.5,b=>{b.clash(330,60,300,1,1.05);}),
  warden:Object.assign(arena('the last warden','warden',.6),{ending:true})
};
BOSSL.warden.build=(f=>b=>{f(b);b.exit(2120,'tree');})(BOSSL.warden.build);

/* ---------- services/analytics.js : anonymous play data for the Firebase dashboard ----------
   Track.ev(name, params) sends one event. It does nothing in a browser or when the player said no,
   and Firebase itself keeps events until the phone is online, so the game never waits for it.
   Nothing is collected before Track.start() allows it (see AndroidManifest.xml). In Europe the player
   is asked first; everywhere there is a switch on the statistics screen.
   Events: level_start · level_fall · level_quit · level_complete · boss_defeated · game_complete ·
           wardrobe_buy · ad_shown                                                                  */
const nativePlugin=n=>(window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins[n])||null;
const calm=p=>{if(p&&p.catch)p.catch(()=>{});}; // a failed call must never disturb the game
const ASK_FIRST=(()=>{try{return/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone);}catch(e){return true;}})();
const Track={
  plug:nativePlugin('FirebaseAnalytics'),
  allowed(){return Save.d.share===1||(Save.d.share==null&&!ASK_FIRST);},
  needAsk(){return !!this.plug&&Save.d.share==null&&ASK_FIRST;},
  start(){
    if(!this.plug)return;
    const on=this.allowed();calm(this.plug.setEnabled({enabled:on}));
    if(on){calm(this.plug.setUserProperty({key:'build',value:RELEASE?'live':'test'}));this.difficulty();}
  },
  choose(on){Save.d.share=on?1:0;Save.write();this.start();},
  difficulty(){if(this.plug&&this.allowed())calm(this.plug.setUserProperty({key:'difficulty',value:DIFF.key}));},
  ev(name,params={}){if(this.plug&&this.allowed())calm(this.plug.logEvent({name,params}));},
  // an event about the level being played
  level(name,more){if(LI>=0&&L)this.ev(name,Object.assign({level:LI+1,level_name:LEVELS[LI].id,chapter:L.ch+1,difficulty:DIFF.key},more));},
  spot(){return clamp(Math.round(P.x/L.exit.x*100),0,100);} // how far along the path, in %
};

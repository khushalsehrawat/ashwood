/* ---------- services/ads.js : the ad spots (switched off in core/config.js → ADS) ----------
   Rewarded, always the player's choice:   double the glimmers of a level · glimmers in the wardrobe ·
                                           skip to the next resting place after many falls
   Between levels:                         after every few levels, never before a guardian, never during play
   While ADS.on is false, or without the AdMob plugin, or offline, every spot is simply absent.
   How to switch on: src/README.md → "Ads".                                                          */
const AD_TEST={rewarded:'ca-app-pub-3940256099942544/5224354917',between:'ca-app-pub-3940256099942544/1033173712'}; // Google's public test ads
const AD_API={
  rewarded:{prepare:'prepareRewardVideoAd',show:'showRewardVideoAd',ev:'onRewardedVideoAd'},
  between:{prepare:'prepareInterstitial',show:'showInterstitial',ev:'interstitialAd'}
};
const Ads={
  plug:nativePlugin('AdMob'),loaded:{rewarded:false,between:false},wait:{rewarded:60,between:60},
  busy:false,since:0,last:-1e9,privacy:false,end:null,got:false,
  async start(){
    if(!ADS.on||!this.plug)return;
    const p=this.plug;
    try{
      for(const kind in AD_API){const e=AD_API[kind].ev;
        await p.addListener(e+'Dismissed',()=>this.finish(kind));
        await p.addListener(e+'FailedToShow',()=>this.finish(kind));}
      await p.addListener('onRewardedVideoAdReward',()=>{this.got=true;});
      let c=await p.requestConsentInfo(); // Google's consent message, where the law asks for one
      if(!c.canRequestAds&&c.isConsentFormAvailable&&c.status==='REQUIRED')c=await p.showConsentForm();
      this.privacy=c.privacyOptionsRequirementStatus==='REQUIRED';
      if(!c.canRequestAds)return;
      await p.initialize({maxAdContentRating:'General'});
      this.load('rewarded');this.load('between');
    }catch(e){}
  },
  id(kind){return ADS.test?AD_TEST[kind]:ADS[kind];},
  async load(kind){
    if(!this.id(kind))return;
    try{await this.plug[AD_API[kind].prepare]({adId:this.id(kind),isTesting:ADS.test,immersiveMode:true});this.loaded[kind]=true;this.wait[kind]=60;}
    catch(e){setTimeout(()=>this.load(kind),this.wait[kind]*1000);this.wait[kind]=Math.min(900,this.wait[kind]*2);} // offline: try again later
  },
  ready(kind){return ADS.on&&this.loaded[kind]&&!this.busy;},
  // shows an ad; then(rewarded) runs exactly once, whatever happens
  show(kind,spot,then){
    if(!this.ready(kind)){then(false);return;}
    this.busy=true;this.got=false;this.end=then;this.loaded[kind]=false;if(AU.ctx)AU.ctx.suspend();
    Track.ev('ad_shown',{kind,spot});
    this.guard=setTimeout(()=>this.finish(kind),120000);
    this.plug[AD_API[kind].show]().catch(()=>this.finish(kind));
  },
  finish(kind){
    if(!this.busy)return;
    clearTimeout(this.guard);this.busy=false;this.last=performance.now();if(AU.ctx&&!document.hidden)AU.ctx.resume();
    const then=this.end;this.end=null;this.load(kind);if(then)then(this.got);
  },

  /* the spots */
  levelDone(){this.since++;},
  onward(i,go){ // between levels
    const quiet=this.since<ADS.everyLevels||performance.now()-this.last<ADS.gapSeconds*1000||LEVELS[i].bossLevel;
    if(quiet||!this.ready('between')){go();return;}
    this.since=0;this.show('between','levels',go);
  },
  canDouble(){return this.ready('rewarded')&&L.glim>0&&!L.doubled;},
  double(){this.show('rewarded','double',ok=>{if(!ok||L.doubled)return;L.doubled=L.glim;Save.d.glim+=L.doubled;Save.write();sfx('ember');});},
  canGift(){const day=Math.floor(Date.now()/864e5);if(Save.d.adDay!==day){Save.d.adDay=day;Save.d.adN=0;}return this.ready('rewarded')&&Save.d.adN<ADS.giftsPerDay;},
  gift(){this.show('rewarded','wardrobe',ok=>{if(!ok)return;Save.d.adN++;Save.d.glim+=ADS.gift;Save.write();sfx('ember');UI.yes=1;});},
  canSkip(){return this.ready('rewarded')&&state==='paused'&&!L.boss&&deaths>=ADS.skipAfterFalls&&cpI<L.cps.length-1;},
  skip(){const lv=L;this.show('rewarded','skip',ok=>{if(!ok||L!==lv||state!=='paused')return;cpI++;respawn();fade=1;state='play';});}
};

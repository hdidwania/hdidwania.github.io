// Excerpt first. Then a local section, cross-blended at both joins.
const tails={
 'IM-WY-01':[5.4,25.2], 'LP-TEM-02':[9.7,31.8],
 'PL-CONT-110':[82.48,99.4357], 'DT-MET-03':[27.3,52.9],
 'TAIM-ROD-03':[5.3,19.12], 'MET-WIMR-02':[5.1,22.6],
 'GNR-NR-05':[16,45], 'EV-BMTL-02':[4.2,18.8], 'LB-TALA-02':[9.9,29.1]
}
const extended=new WeakMap()
function sustained(ctx,buffer,cue){
 if(extended.has(buffer))return extended.get(buffer)
 const sr=buffer.sampleRate,N=Math.min(buffer.length,Math.round(cue.durationSeconds*sr)),[a,b]=tails[cue.cueId].map(x=>Math.round(x*sr)),len=b-a,H=Math.round(sr*.44)
 if(b>=N||a<H)throw Error('Invalid sustain window')
 const out=ctx.createBuffer(buffer.numberOfChannels,N+len,sr)
 for(let c=0;c<buffer.numberOfChannels;c++){
  const inp=buffer.getChannelData(c),dst=out.getChannelData(c)
  dst.set(inp.subarray(0,N));dst.set(inp.subarray(a,b),N)
  for(let j=0;j<H;j++){
   const mix=.5-.5*Math.cos(Math.PI*j/(H-1))
   for(const end of [N,N+len])dst[end-H+j]=dst[end-H+j]*(1-mix)+inp[a-H+j]*mix
  }
 }
 const result={out,head:N/sr,cycle:len/sr};extended.set(buffer,result);return result
}

;
window.ConcertWrappedCueRegistry={"cues":{"IM-WY-01":{"cueId":"IM-WY-01","variantId":"IM-WY-01","artist":"Iron Maiden","title":"Wasted Years","fileName":"IM-WY-01.m4a","durationSeconds":29,"kind":"music"},"LP-TEM-02":{"cueId":"LP-TEM-02","variantId":"LP-TEM-02","artist":"Linkin Park","title":"The Emptiness Machine","fileName":"LP-TEM-02.m4a","durationSeconds":35,"kind":"music"},"PL-CONT-110":{"cueId":"PL-CONT-110","variantId":"PL-CONT-110","artist":"Plini","title":"Electric Sunrise","fileName":"PL-CONT-110.m4a","durationSeconds":110,"kind":"music"},"DT-MET-03":{"cueId":"DT-MET-03","variantId":"DT-MET-03","artist":"Dream Theater","title":"Metropolis - Part I: The Miracle and the Sleeper","fileName":"DT-MET-03.m4a","durationSeconds":57,"kind":"music"},"TAIM-ROD-03":{"cueId":"TAIM-ROD-03","variantId":"TAIM-ROD-03","artist":"Thy Art Is Murder","title":"Reign of Darkness","fileName":"TAIM-ROD-03.m4a","durationSeconds":24,"kind":"music"},"MET-WIMR-02":{"cueId":"MET-WIMR-02","variantId":"MET-WIMR-02","artist":"Metallica","title":"Wherever I May Roam","fileName":"MET-WIMR-02.m4a","durationSeconds":26,"kind":"music"},"GNR-NR-05":{"cueId":"GNR-NR-05","variantId":"GNR-NR-05","artist":"Guns N' Roses","title":"November Rain","fileName":"GNR-NR-05.m4a","durationSeconds":95,"kind":"music"},"EV-BMTL-02":{"cueId":"EV-BMTL-02","variantId":"EV-BMTL-02-R2A","artist":"Evanescence","title":"Bring Me to Life","fileName":"EV-BMTL-02-R2A.m4a","durationSeconds":23,"kind":"music"},"LB-TALA-02":{"cueId":"LB-TALA-02","variantId":"LB-TALA-02-R2B","artist":"Limp Bizkit","title":"Take a Look Around","fileName":"LB-TALA-02-R2B.m4a","durationSeconds":40,"kind":"encore"}},"crossfadeSeconds":1.15,"silenceCueId":"SILENCE","encoreCueId":"LB-TALA-02","defaultPliniCueId":"PL-CONT-110"}
;
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.ConcertWrappedAudio=api;
})(globalThis,function(){
'use strict';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const finite=(n,f)=>Number.isFinite(n)?n:f;

class AdaptiveScore {
  constructor({registry,assetLoader,contextFactory,context,monitorVolume=1,volume=.82,
    crossfadeSeconds,entryFadeSeconds=.18,blackoutFadeSeconds=.30,scheduleLeadSeconds=.025,
    maxDecodedBytes=96*1024*1024,maxDecodedEntries=4}={}){
    if(!registry||!registry.cues)throw Error('Cue registry required');
    if(!assetLoader)throw Error('Local asset loader required');
    this.registry=registry;this.loader=typeof assetLoader==='function'?assetLoader:assetLoader.load.bind(assetLoader);
    this.contextFactory=contextFactory||(()=>new (globalThis.AudioContext||globalThis.webkitAudioContext)());
    this.ctx=context||null;this.ownsContext=!context;this.graphReady=false;
    this.crossfade=finite(crossfadeSeconds,registry.crossfadeSeconds||1.15);
    this.entryFade=entryFadeSeconds;this.blackoutFade=blackoutFadeSeconds;this.lead=scheduleLeadSeconds;
    this.volume=clamp(volume,0,1);this.monitorVolume=clamp(monitorVolume,0,1);
    this.limitBytes=maxDecodedBytes;this.limitEntries=maxDecodedEntries;
    this.cache=new Map();this.inflight=new Map();this.preloadQueue=new Set();
    this.listeners=new Set();this.voices=new Map();this.voiceSerial=0;this.totalStarts=0;
    this.requested=null;this.primary=null;this.generation=0;this.sceneRevision=0;
    this.ready=false;this.enabling=null;this.destroyed=false;this.loading=false;this.error=null;
    this.muted=false;this.userPaused=false;this.interaction=null;this.interactionSerial=0;this.clockEpoch=0;
    this.silenceUntil=0;this.transitionEnd=0;this.events=[];this.eventSeq=0;
  }
  canonical(id){return this.registry.aliases?.[id]||id;}
  _cue(id){const c=this.registry.cues[this.canonical(id)];if(!c)throw Error('Unknown approved cue: '+id);return c;}
  _assertLive(){if(this.destroyed)throw Error('Audio controller disposed');}
  _initGraph(){
    if(this.graphReady)return;
    if(!this.ctx)this.ctx=this.contextFactory();
    const c=this.ctx;this.musicBus=c.createGain();this.master=c.createGain();this.monitor=c.createGain();
    this.analyser=c.createAnalyser();this.analyser.fftSize=2048;
    this.musicBus.gain.value=1;this.master.gain.value=this.muted?0:this.volume;this.monitor.gain.value=this.monitorVolume;
    this.musicBus.connect(this.master);this.master.connect(this.analyser);this.analyser.connect(this.monitor);this.monitor.connect(c.destination);
    this.graphReady=true;
  }
  _record(type,details={}){
    const event={seq:++this.eventSeq,type,generation:this.generation,sceneRevision:this.sceneRevision,
      at:this.ctx?.currentTime??0,...details};
    this.events.push(event);if(this.events.length>150)this.events.shift();
    for(const listener of Array.from(this.listeners)){try{listener(this.getState(),event)}catch(e){console.error('Soundtrack subscriber',e)}}
    return event;
  }
  subscribe(listener){this.listeners.add(listener);listener(this.getState(),{type:'snapshot'});return()=>this.listeners.delete(listener);}
  async enableAudio({preloadCueIds=[]}={}){
    this._assertLive();for(const id of preloadCueIds)this.preloadQueue.add(this.canonical(id));
    if(this.ready){await this._reconcileClock();const pending=[...this.preloadQueue];this.preloadQueue.clear();if(pending.length)this.preload(pending).catch(()=>{});return this.getState();}
    if(this.enabling)return this.enabling;
    // Context construction and resume are invoked in the initiating gesture, before awaits.
    try{this._initGraph();}catch(e){this.error=String(e.message||e);this._record('audio-error');throw e;}
    let resumed;
    try{resumed=this.ctx.resume();}catch(e){this.error=String(e.message||e);this._record('audio-error');throw e;}
    this.enabling=(async()=>{
      try{
        await resumed;if(this.destroyed)return this.getState();
        this.ready=true;this.error=null;this._record('audio-enabled');
        if(this.userPaused||this.interaction?.policy==='pause')await this._reconcileClock();
        const pending=[...this.preloadQueue];this.preloadQueue.clear();
        // Current requested cue has priority. Preload does not block scene navigation.
        const active=this.requested?this._activate(this.generation):Promise.resolve();
        if(pending.length)this.preload(pending).catch(()=>{});
        await active;return this.getState();
      }catch(e){this.ready=false;this.error=String(e.message||e);this._record('audio-error');throw e;}
      finally{this.enabling=null;}
    })();
    return this.enabling;
  }
  _normalize(scene,nav){
    if(!scene||typeof scene.sceneId!=='string'||!scene.sceneId||typeof scene.groupId!=='string'||!scene.groupId)
      throw Error('sceneId and groupId must be stable nonempty strings');
    const kind=scene.kind||'music';
    if(!['music','silence','blackout','encore'].includes(kind))throw Error('Unsupported scene kind '+kind);
    const silent=kind==='blackout'||kind==='silence';const cueId=silent?this.registry.silenceCueId:this.canonical(scene.cueId);
    if(silent&&scene.cueId&&scene.cueId!==this.registry.silenceCueId)throw Error('Silent scene must be SILENCE');
    if(!silent){
      const c=this._cue(cueId);
      if((kind==='encore')!==(c.kind==='encore'))throw Error('Encore cue requires encore kind, and other cues require music kind');
    }
    return {sceneId:scene.sceneId,groupId:scene.groupId,cueId,kind,preloadCueIds:(Array.isArray(scene.preloadCueIds)?scene.preloadCueIds:[]).slice(0,2),
      reason:nav.reason||'jump',userInitiated:nav.userInitiated===true,armed:false};
  }
  navigate(scene,nav={}){
    this._assertLive();const next=this._normalize(scene,nav),prev=this.requested;
    const same=prev&&prev.groupId===next.groupId;
    if(same&&(prev.kind!==next.kind||prev.cueId!==next.cueId))throw Error('A shared group must keep the same cue and kind: '+next.groupId);
    // A visual replay within a group does not reset the score. Explicit audio restart is opt-in.
    if(this.interaction&&(!prev||prev.sceneId!==next.sceneId||nav.restartAudio))this.endInteraction(this.interaction.token,'navigation');
    if(same&&!nav.restartAudio){
      next.armed=prev.armed;this.requested=next;this.sceneRevision++;
      this._record('same-group',{groupId:next.groupId,sceneId:next.sceneId});
      if(next.preloadCueIds.length)this.preload(next.preloadCueIds).catch(()=>{});
      return Promise.resolve(this.getState());
    }
    if(next.kind==='encore'){
      // A direct jump or initialization cannot reveal the audio prematurely.
      next.armed=(same&&prev.armed===true)||(
        prev?.kind==='blackout'&&next.reason==='advance'&&next.userInitiated);
    }
    this.requested=next;this.sceneRevision++;this.generation++;this.error=null;
    this.loading=false;this._cancelUnstarted(next.kind==='music');
    this._record('navigation',{groupId:next.groupId,cueId:next.cueId,kind:next.kind,armed:next.armed});
    const generation=this.generation;
    if(!this.ready){
      for(const id of next.preloadCueIds)this.preloadQueue.add(this.canonical(id));
      return Promise.resolve(this.getState());
    }
    const task=this._activate(generation);
    if(next.preloadCueIds.length)this.preload(next.preloadCueIds).catch(()=>{});
    return task;
  }
  async retry(){
    this._assertLive();if(!this.requested)return this.getState();
    // Keep encore armed only if the original navigation armed it.
    this.generation++;this.error=null;this.loading=false;this._cancelUnstarted(this.requested.kind==='music');
    return this.ready?this._activate(this.generation):this.enableAudio();
  }
  async _decode(cueId){
    const id=this.canonical(cueId),cue=this._cue(id);
    if(this.cache.has(id)){
      const v=this.cache.get(id);this.cache.delete(id);this.cache.set(id,v);return v.buffer;
    }
    if(this.inflight.has(id))return this.inflight.get(id);
    const task=(async()=>{
      const bytes=await this.loader(cue);
      if(this.destroyed)throw Error('Audio controller disposed');
      const buffer=await this.ctx.decodeAudioData(bytes.slice(0));
      if(this.destroyed)throw Error('Audio controller disposed');
      if(buffer.duration<cue.durationSeconds-.15||buffer.duration>cue.durationSeconds+.35)
        throw Error('Decoded duration mismatch for '+id+': '+buffer.duration);
      const weight=(buffer.length||Math.ceil(buffer.duration*this.ctx.sampleRate))*(buffer.numberOfChannels||2)*4;
      this.cache.set(id,{buffer,weight});this._evict(id);return buffer;
    })();
    this.inflight.set(id,task);
    try{return await task;}finally{if(this.inflight.get(id)===task)this.inflight.delete(id);}
  }
  _evict(preserve){
    let size=[...this.cache.values()].reduce((s,v)=>s+v.weight,0);
    while(this.cache.size>this.limitEntries||size>this.limitBytes){
      const id=[...this.cache.keys()].find(k=>k!==preserve);if(!id)break;
      size-=this.cache.get(id).weight;this.cache.delete(id);
    }
  }
  async preload(ids){
    this._assertLive();const unique=[...new Set((ids||[]).filter(id=>id&&id!==this.registry.silenceCueId).map(id=>this.canonical(id)))];
    unique.forEach(id=>this._cue(id));
    if(!this.ready){unique.forEach(id=>this.preloadQueue.add(id));return unique.map(cueId=>({cueId,status:'queued'}));}
    // Limit a single preload batch to two concurrent decodes; do not decode a whole year into memory.
    const out=[];let next=0;const worker=async()=>{while(next<unique.length){let id=unique[next++];try{await this._decode(id);out.push({cueId:id,status:'ready'});}catch(e){out.push({cueId:id,status:'error',error:String(e.message||e)});}}};
    await Promise.all([worker(),worker()]);return out;
  }
  _now(){return this.ctx?.currentTime??0;}
  _gainAt(v,t){
    if(t<v.start||t>=v.stopAt)return 0;const e=v.env;
    if(t<=e.at)return e.from;if(t>=e.end)return e.to;
    return e.from+(e.to-e.from)*(t-e.at)/(e.end-e.at||1);
  }
  _ramp(v,target,at,duration){
    // Do not use AudioParam.value for an in-flight automation ramp: compute from owned envelope.
    const n=this._now(),g0=this._gainAt(v,n),g1=this._gainAt(v,at),p=v.gain.gain;
    p.cancelScheduledValues(n);p.setValueAtTime(g0,n);
    if(at>n)p.linearRampToValueAtTime(g1,at);else p.setValueAtTime(g1,at);
    const end=at+Math.max(0,duration);
    if(end===at)p.setValueAtTime(target,at);else p.linearRampToValueAtTime(target,end);
    v.env={from:g1,to:target,at,end};
  }
  _disconnect(v){
    if(!this.voices.has(v.id))return;
    this.voices.delete(v.id);try{v.source.disconnect();v.gain.disconnect();}catch{}
    if(this.primary===v)this.primary=null;
  }
  _stopImmediately(v){
    try{v.gain.gain.cancelScheduledValues(this._now());v.gain.gain.setValueAtTime(0,this._now());v.source.stop(this._now());}catch{}
    this._disconnect(v);
  }
  _cancelUnstarted(restoreOutgoing=false){
    if(!this.graphReady)return;
    const n=this._now();let removed=false;
    for(const v of [...this.voices.values()])if(v.start>n+.0001){this._stopImmediately(v);removed=true;}
    // A quick skip during the tiny scheduling lead cancels the not-yet-audible
    // incoming node. Preserve the already-audible outgoing track while decoding
    // the newest target rather than following its now-obsolete fade to silence.
    if(removed&&restoreOutgoing&&this.silenceUntil<=n){
      const v=[...this.voices.values()].filter(x=>x.start<=n&&x.stopAt>n+.02)
        .sort((a,b)=>this._gainAt(b,n)-this._gainAt(a,n))[0];
      if(v&&v.naturalEnd>n+.05){
        this._ramp(v,1,n,Math.min(.08,v.naturalEnd-n));
        try{v.source.stop(v.naturalEnd);v.stopAt=v.naturalEnd;}catch{}
        this.primary=v;this.transitionEnd=n+.08;
      }
    }
  }
  _pruneExpired(){
    const n=this._now();for(const v of [...this.voices.values()])if(v.stopAt<=n-0.08)this._disconnect(v);
  }
  _fadeOut(v,at,duration){
    if(v.start>at||v.stopAt<=at){this._stopImmediately(v);return;}
    const stop=Math.min(v.naturalEnd,at+Math.max(0,duration));
    this._ramp(v,0,at,Math.max(0,stop-at));v.stopAt=stop;
    try{v.source.stop(stop);}catch{}
  }
  _fadeToSilence(){
    const n=this._now();this._cancelUnstarted();this._pruneExpired();
    const active=[...this.voices.values()].filter(v=>v.start<=n&&v.stopAt>n);
    if(this.ctx.state==='suspended'){for(const v of active)this._stopImmediately(v);this.silenceUntil=n;}
    else{for(const v of active)this._fadeOut(v,n,this.blackoutFade);this.silenceUntil=Math.max(n,...active.map(v=>v.stopAt));}this.transitionEnd=this.silenceUntil;
    this.primary=null;this.loading=false;
    this._record('silence-requested',{until:this.silenceUntil});
  }
  _makeVoice(cue,buffer,at,fade,generation){
    const source=this.ctx.createBufferSource(),gain=this.ctx.createGain(),duration=Math.min(cue.durationSeconds,buffer.duration);
    const tail=sustained(this.ctx,buffer,cue);
    source.buffer=tail.out;source.loop=true;source.loopStart=tail.head;source.loopEnd=tail.head+tail.cycle;gain.gain.setValueAtTime(0,this._now());
    gain.gain.setValueAtTime(0,at);
    if(fade>0)gain.gain.linearRampToValueAtTime(1,at+fade);else gain.gain.setValueAtTime(1,at);
    source.connect(gain);gain.connect(this.musicBus);
    const v={id:++this.voiceSerial,source,gain,buffer,cue,groupId:this.requested.groupId,generation,
      start:at,tail,naturalEnd:at+86400,stopAt:at+86400,env:{from:0,to:1,at,end:at+fade},duration};
    this.voices.set(v.id,v);source.onended=()=>{
      const stillPresent=this.voices.has(v.id);this._disconnect(v);
      if(stillPresent)this._record('voice-ended',{cueId:cue.cueId,voiceId:v.id,voiceGeneration:generation});
    };
    source.start(at,0);this.primary=v;this.totalStarts++;return v;
  }
  async _activate(generation){
    if(!this.ready||this.destroyed||generation!==this.generation||!this.requested)return this.getState();
    const req=this.requested;
    if(req.kind==='blackout'||req.kind==='silence'||(req.kind==='encore'&&!req.armed)){this._fadeToSilence();return this.getState();}
    const cue=this._cue(req.cueId);
    this.loading=true;this._record('loading',{cueId:cue.cueId});
    let buffer;
    try{buffer=await this._decode(cue.cueId);}catch(e){
      if(generation===this.generation&&!this.destroyed){this.loading=false;this.error=String(e.message||e);this._record('audio-error',{cueId:cue.cueId,error:this.error});}
      return this.getState();
    }
    if(generation!==this.generation||this.destroyed){if(!this.destroyed)this._record('stale-decode-discarded',{cueId:cue.cueId,discardedGeneration:generation});return this.getState();}
    this.loading=false;this.error=null;this._pruneExpired();this._cancelUnstarted();
    const n=this._now(),at=Math.max(n+this.lead,this.silenceUntil);
    let active=[...this.voices.values()].filter(v=>v.start<=n&&v.stopAt>at&&this._gainAt(v,at)>.00001);
    // Retire minor voices quickly in rapid navigation; retain the dominant outgoing source.
    // Repeated skips cannot accumulate an orchestra of fading tracks.
    active.sort((a,b)=>this._gainAt(b,at)-this._gainAt(a,at));
    const dominant=active[0]||null;
    const fade=dominant?Math.min(this.crossfade,Math.max(.02,dominant.naturalEnd-at)):Math.min(this.entryFade,cue.durationSeconds/4);
    for(const v of [...this.voices.values()]){
      if(at>=this.silenceUntil&&this.silenceUntil>n&&v.stopAt<=this.silenceUntil)continue; // let an existing blackout fade finish
      if(v===dominant)this._fadeOut(v,at,fade);
      else if(v.start<=n&&v.stopAt>n&&this._gainAt(v,n)>.005){
        // Only one secondary retiring voice at most; already tiny/expired voices disconnect.
        const rank=active.indexOf(v);
        if(rank===1&&active.length<=2)this._fadeOut(v,n,.045);else this._stopImmediately(v);
      }else if(v.start>n||v.stopAt<=n)this._stopImmediately(v);
      else this._fadeOut(v,n,.025);
    }
    // If the blackout fade is still running, the outgoing voices already end by silenceUntil.
    // The new cue is scheduled only after that barrier, with no overlap.
    const v=this._makeVoice(cue,buffer,at,fade,generation);
    this.transitionEnd=at+fade;
    this._record(dominant?'crossfade-scheduled':'entry-scheduled',{
      fromCueId:dominant?.cue.cueId??null,toCueId:cue.cueId,at,seconds:fade,voiceId:v.id});
    return this.getState();
  }
  _automateBus(node,value,seconds=.12){
    if(!node)return;const n=this._now(),p=node.gain;
    if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(n);
    else{const v=p.value;p.cancelScheduledValues(n);p.setValueAtTime(v,n);}
    if(seconds>0)p.linearRampToValueAtTime(value,n+seconds);else p.setValueAtTime(value,n);
  }
  setMute(value){
    this.muted=!!value;if(this.graphReady)this._automateBus(this.master,this.muted?0:this.volume,0);
    this._record('mute',{muted:this.muted});return this.getState();
  }
  setVolume(value){this.volume=clamp(finite(value,this.volume),0,1);if(this.graphReady)this._automateBus(this.master,this.muted?0:this.volume,.05);this._record('volume');}
  setMonitorVolume(value){this.monitorVolume=clamp(finite(value,this.monitorVolume),0,1);if(this.graphReady)this._automateBus(this.monitor,this.monitorVolume,0);}
  async _reconcileClock(){
    if(!this.graphReady||this.destroyed)return;
    const epoch=++this.clockEpoch,paused=this.userPaused||this.interaction?.policy==='pause';
    try{
      if(paused&&this.ctx.state!=='suspended')await this.ctx.suspend();
      if(!paused&&this.ctx.state!=='running')await this.ctx.resume();
      if(epoch!==this.clockEpoch&&!this.destroyed){
        const shouldPause=this.userPaused||this.interaction?.policy==='pause';
        if((shouldPause&&this.ctx.state==='running')||(!shouldPause&&this.ctx.state==='suspended'))await this._reconcileClock();
      }
    }catch(e){if(!this.destroyed){this.error=String(e.message||e);this._record('audio-error');}}
  }
  async setPaused(value){this.userPaused=!!value;await this._reconcileClock();this._record('pause',{paused:this.userPaused});return this.getState();}
  pause(){return this.setPaused(true);}
  resume(){return this.setPaused(false);}
  // Open/close popups never call this. Only deliberate user-initiated local media calls it.
  beginInteraction({id,policy='pause',userInitiated=false}={}){
    if(!userInitiated)return null;
    if(['blackout','silence'].includes(this.requested?.kind))return null;
    if(!['pause','duck'].includes(policy))throw Error('Interaction policy must be pause or duck');
    if(this.interaction)this.endInteraction(this.interaction.token,'replaced');
    const token=++this.interactionSerial;this.interaction={token,id:id||'local-media',policy};
    if(policy==='duck')this._automateBus(this.musicBus,.22,.12);
    this._reconcileClock();this._record('interaction-start',{token,policy});return token;
  }
  endInteraction(token,reason='ended'){
    if(!this.interaction||this.interaction.token!==token)return false;
    const completed=this.interaction;this.interaction=null;
    if(completed.policy==='duck')this._automateBus(this.musicBus,1,.15);
    this._reconcileClock();this._record('interaction-end',{token,reason});return true;
  }
  async stop(){
    this.generation++;this.loading=false;this.requested=null;this.error=null;
    if(this.interaction)this.endInteraction(this.interaction.token,'stop');
    if(this.graphReady)this._fadeToSilence();else this._record('stopped');
    return this.getState();
  }
  _actualVoice(n){
    const eligible=[...this.voices.values()].filter(v=>v.start<=n&&n<v.stopAt);
    if(this.primary&&eligible.includes(this.primary))return this.primary;
    return eligible.sort((a,b)=>this._gainAt(b,n)-this._gainAt(a,n))[0]||null;
  }
  getState(){
    const n=this._now(),req=this.requested,voice=this._actualVoice(n);
    const requestedCue=req&&!['blackout','silence'].includes(req.kind)?this.registry.cues[req.cueId]||null:null;
    let phase;
    if(this.destroyed)phase='disposed';
    else if(!this.ready)phase=this.error?'error':'awaiting-gesture';
    else if(this.error)phase='error';
    else if(req?.kind==='blackout'||req?.kind==='silence')phase=n<this.silenceUntil?'fading-to-silence':req.kind;
    else if(req?.kind==='encore'&&!req.armed)phase=n<this.silenceUntil?'fading-to-silence':'encore-locked';
    else if(this.loading)phase='loading';
    else if(voice)phase=n<this.transitionEnd?'transitioning':'playing';
    else if([...this.voices.values()].some(v=>v.start>n))phase='scheduled';
    else if(req)phase='ended';
    else phase='silent';
    const paused=this.userPaused||this.interaction?.policy==='pause'||false;
    const age=voice?n-voice.start:0,held=voice&&age>=voice.tail.head;
    const nowPlaying=voice?{cueId:voice.cue.cueId,variantId:voice.cue.variantId,artist:voice.cue.artist,title:voice.cue.title,
      groupId:voice.groupId,generation:voice.generation,sustaining:held,elapsedSeconds:held?(age-voice.tail.head)%voice.tail.cycle:clamp(age,0,voice.duration),
      durationSeconds:held?voice.tail.cycle:voice.duration,remainingSeconds:held?voice.tail.cycle-(age-voice.tail.head)%voice.tail.cycle:Math.max(0,voice.duration-age)}:null;
    return {phase,ready:this.ready,contextState:this.ctx?.state||'not-created',muted:this.muted,paused,userPaused:this.userPaused,
      volume:this.volume,loading:this.loading,error:this.error,generation:this.generation,sceneRevision:this.sceneRevision,totalStarts:this.totalStarts,
      sceneId:req?.sceneId??null,groupId:req?.groupId??null,requestedCueId:req?.cueId??null,requestedTrack:requestedCue?{cueId:requestedCue.cueId,artist:requestedCue.artist,title:requestedCue.title}:null,
      nowPlaying,transitioning:phase==='transitioning'||phase==='fading-to-silence',silenceUntil:this.silenceUntil,
      interaction:this.interaction?{...this.interaction}:null,encoreArmed:req?.kind==='encore'?req.armed:false};
  }
  measureOutput(){
    if(!this.analyser)return 0;const a=new Float32Array(this.analyser.fftSize);this.analyser.getFloatTimeDomainData(a);
    return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
  }
  debugState(){
    const n=this._now();return {...this.getState(),contextTime:n,masterGain:this.master?.gain.value??0,musicGain:this.musicBus?.gain.value??1,
      voices:[...this.voices.values()].map(v=>({id:v.id,cueId:v.cue.cueId,generation:v.generation,start:v.start,stopAt:v.stopAt,naturalEnd:v.naturalEnd,gain:this._gainAt(v,n),env:{...v.env},loop:v.source.loop})),
      cache:{ids:[...this.cache.keys()],inflight:[...this.inflight.keys()],bytes:[...this.cache.values()].reduce((s,v)=>s+v.weight,0)},events:this.events.slice(-30),outputRms:this.measureOutput()};
  }
  async dispose(){
    if(this.destroyed)return;this.destroyed=true;this.generation++;this.loading=false;
    for(const v of [...this.voices.values()])this._stopImmediately(v);
    this.cache.clear();this.inflight.clear();this.preloadQueue.clear();
    if(this.graphReady){for(const node of [this.musicBus,this.master,this.analyser,this.monitor])try{node.disconnect();}catch{}}
    this._record('disposed');this.listeners.clear();
    if(this.ownsContext&&this.ctx&&this.ctx.state!=='closed')try{await this.ctx.close();}catch{}
  }
}
return {AdaptiveScore};
});

;
/* Consume a future approved scene-audio manifest. No built-in narrative sequence. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ConcertWrappedSequence=api;})(globalThis,function(){
'use strict';
function validate(registry,manifest,{fullExperience=false}={}){
  const rows=Array.isArray(manifest)?manifest:manifest?.scenes;
  if(!Array.isArray(rows)||!rows.length)throw Error('Final manifest must contain scene audio assignments');
  const seenScenes=new Set(),closedGroups=new Set();let previous=null;
  const normalized=rows.map(row=>{
    if(typeof row.sceneId!=='string'||!row.sceneId||seenScenes.has(row.sceneId))throw Error('Invalid/duplicate sceneId: '+row.sceneId);
    seenScenes.add(row.sceneId);
    if(typeof row.groupId!=='string'||!row.groupId)throw Error('Missing groupId: '+row.sceneId);
    if(!['music','silence','blackout','encore'].includes(row.kind))throw Error('Invalid scene kind: '+row.sceneId);
    let cueId=registry.aliases?.[row.cueId]||row.cueId,quiet=['silence','blackout'].includes(row.kind);
    if(quiet){if(cueId!==registry.silenceCueId)throw Error('Silent scene requires SILENCE: '+row.sceneId);}
    else{
      const cue=registry.cues[cueId];
      if(!cue)throw Error('Unapproved cue: '+cueId);
      if((row.kind==='encore')!==(cue.kind==='encore'))throw Error('Invalid encore cue/kind: '+row.sceneId);
    }
    const n={...row,cueId};
    if(previous){
      if(previous.groupId===n.groupId&&(previous.cueId!==cueId||previous.kind!==n.kind))throw Error('Shared group has inconsistent cue or kind: '+n.groupId);
      if(previous.groupId!==n.groupId){
        closedGroups.add(previous.groupId);
        if(closedGroups.has(n.groupId))throw Error('Musical group must be a contiguous run: '+n.groupId);
        if(previous.cueId===cueId&&previous.kind===n.kind)throw Error('Adjacent equal cues must share one group: '+row.sceneId);
      }
    }
    previous=n;return n;
  });
  if(fullExperience){
    if(normalized[0].cueId!=='IM-WY-01'||normalized[0].kind!=='music')throw Error('Approved overture must open the experience');
    if(!normalized.some(s=>s.cueId===registry.defaultPliniCueId))throw Error('Continuous Plini movement missing');
    const firstEncore=normalized.findIndex(s=>s.kind==='encore');
    if(firstEncore<1||normalized[firstEncore-1].kind!=='blackout')throw Error('Encore must follow deliberate blackout');
    if(normalized.slice(firstEncore).some(s=>s.kind!=='encore'||s.groupId!==normalized[firstEncore].groupId))throw Error('Closing encore scenes must share one group');
  }
  return normalized;
}
function createAdapter({score,registry,manifest,fullExperience=false,onError=()=>{}}){
  const scenes=validate(registry,manifest,{fullExperience}),byId=new Map(scenes.map((s,i)=>[s.sceneId,i]));
  function upcoming(index){
    const out=[];let last=scenes[index].groupId;
    // Preload two upcoming distinct audible groups, including the bumper after blackout.
    for(let j=index+1;j<scenes.length&&out.length<2;j++){
      const s=scenes[j];if(s.groupId===last)continue;last=s.groupId;
      if(s.cueId!==registry.silenceCueId&&!out.includes(s.cueId)&&s.cueId!==scenes[index].cueId)out.push(s.cueId);
    }
    return out;
  }
  function navigate(sceneId,options={}){
    const idx=byId.get(sceneId);if(idx===undefined)throw Error('Unknown final scene ID '+sceneId);
    const row=scenes[idx];
    // Return promise for observability only. Renderer must NOT await this before switching visuals.
    const promise=score.navigate({...row,preloadCueIds:upcoming(idx)},options);
    promise.catch(onError);return promise;
  }
  function enable(sceneId){
    const idx=byId.get(sceneId);if(idx===undefined)throw Error('Unknown final scene ID '+sceneId);
    // Call from an explicit user gesture. Set requested scene synchronously first.
    if(score.getState().sceneId!==sceneId)navigate(sceneId,{reason:'initial',userInitiated:true});
    return score.enableAudio({preloadCueIds:upcoming(idx)}).catch(e=>{onError(e);throw e;});
  }
  return {scenes,byId,upcoming,navigate,enable};
}
return {validate,createAdapter};
});

;
/* Renderer-neutral Now Playing view model and optional DOM adapters.
   No styling or scene assumptions; R5 owns the actual design. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ConcertWrappedNowPlaying=api;})(globalThis,function(){
'use strict';
const fmt=s=>{let n=Math.max(0,Math.floor(Number.isFinite(s)?s:0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
const label=t=>t?t.artist+' — '+t.title:'';
function presentation(state){
  const actual=state.nowPlaying,requested=state.requestedTrack;
  let title=actual?actual.title:null,artist=actual?actual.artist:null;
  let status='',detail='',progress=0;
  const silent=['blackout','silence','encore-locked','silent','ended'].includes(state.phase);
  if(!actual){title=state.phase==='awaiting-gesture'?'Enable sound':silent?'Silence':state.phase==='error'?'Audio unavailable':'Preparing audio';artist='';}
  switch(state.phase){
    case 'awaiting-gesture':status='Sound off';detail=requested?'Selected: '+label(requested):'Start audio when ready';break;
    case 'loading':status='Loading';detail=requested?'Next: '+label(requested):'Preparing next cue';break;
    case 'scheduled':status='Starting';detail=requested?label(requested):'';break;
    case 'transitioning':status='Crossfading';if(requested&&actual?.cueId!==requested.cueId)detail='Next: '+label(requested);break;
    case 'fading-to-silence':status='Fading out';break;
    case 'blackout':status='Blackout';detail='';break;
    case 'silence':case 'silent':status='Silence';break;
    case 'encore-locked':status='Encore awaits the blackout advance';break;
    case 'ended':status='Cue ended';detail='Waiting for navigation';break;
    case 'error':status='Audio error';detail=state.error||'Try again';break;
    case 'disposed':status='Audio closed';break;
    default:status='Playing';
  }
  if(state.paused&&state.ready)status=state.interaction?.policy==='pause'?'Concert audio · score paused':'Paused';
  if(state.interaction?.policy==='duck')status+=' · ducked';
  if(state.muted)status+=' · muted';
  if(actual)progress=actual.durationSeconds?Math.min(1,actual.elapsedSeconds/actual.durationSeconds):0;
  return {title,artist,status,detail,cueId:actual?.cueId??null,variantId:actual?.variantId??null,
    elapsed:actual?fmt(actual.elapsedSeconds):'0:00',duration:actual?fmt(actual.durationSeconds):'—',progress,
    muted:state.muted,paused:state.userPaused,enableVisible:!state.ready,retryVisible:state.phase==='error',
    isSilent:silent&&!actual,blackout:state.phase==='blackout',generation:state.generation,sceneRevision:state.sceneRevision};
}
function bind(score,els,{intervalMs=200,onError=()=>{},enableOptions=()=>({})}={}){
  const handlers=[];
  const listen=(el,type,fn)=>{if(!el)return;el.addEventListener(type,fn);handlers.push(()=>el.removeEventListener(type,fn));};
  const text=(el,value)=>{if(el&&el.textContent!==value)el.textContent=value;};
  function render(){
    const s=score.getState(),v=presentation(s);
    text(els.title,v.title);text(els.artist,v.artist);text(els.status,v.status);text(els.detail,v.detail);
    text(els.elapsed,v.elapsed);text(els.duration,v.duration);
    if(els.progress){if('value' in els.progress)els.progress.value=v.progress;else els.progress.style.width=(100*v.progress)+'%';}
    if(els.enable)els.enable.hidden=!v.enableVisible;
    if(els.retry)els.retry.hidden=!v.retryVisible;
    if(els.mute){text(els.mute,v.muted?'Unmute':'Mute');els.mute.setAttribute('aria-pressed',String(v.muted));}
    if(els.pause){text(els.pause,v.paused?'Resume':'Pause');els.pause.disabled=!s.ready;els.pause.setAttribute('aria-pressed',String(v.paused));}
    if(els.root){els.root.dataset.phase=s.phase;els.root.dataset.muted=String(v.muted);els.root.dataset.paused=String(v.paused);}
    return v;
  }
  listen(els.enable,'click',()=>{score.enableAudio(enableOptions()).catch(onError);});
  listen(els.retry,'click',()=>{score.retry().catch(onError);});
  listen(els.mute,'click',()=>score.setMute(!score.getState().muted));
  listen(els.pause,'click',()=>score.setPaused(!score.getState().userPaused).catch(onError));
  const unsub=score.subscribe(render),timer=setInterval(render,intervalMs);render();
  return {render,destroy(){clearInterval(timer);unsub();handlers.forEach(f=>f());}};
}
// Optional authorized local media adapter: call play() directly from a deliberate user click.
// It never changes the soundtrack group or autoplays a video; no implicit source selection.
function bindInteractionMedia(score,media,{policy='pause',id='local-concert-media',onError=()=>{}}={}){
  let token=null,epoch=0,disposed=false;
  const clear=(reason)=>{if(token!==null){const t=token;token=null;epoch++;score.endInteraction(t,reason);}};
  function onEnd(){clear('ended');}
  function onPause(){clear('media-paused');}
  function onMediaError(){clear('media-error');onError(media.error||Error('Local media playback failed'));}
  media.addEventListener('ended',onEnd);media.addEventListener('pause',onPause);media.addEventListener('error',onMediaError);
  const unsub=score.subscribe(s=>{
    media.muted=s.muted;
    if(token!==null&&(!s.interaction||s.interaction.token!==token||s.userPaused)){
      const previous=token;token=null;epoch++;media.pause();
      if(s.interaction?.token===previous)score.endInteraction(previous,'user-paused');
    }
  });
  return {
    async play(){
      if(disposed)return false;if(token!==null)return true;
      // Must run from explicit click/tap. Caller supplies an authorized local media src.
      token=score.beginInteraction({id,policy,userInitiated:true});
      if(token===null)return false;const current=++epoch;
      media.muted=score.getState().muted;
      try{await media.play();if(current!==epoch||token===null){media.pause();return false;}return true;}
      catch(e){clear('play-error');onError(e);return false;}
    },
    stop(){media.pause();clear('stopped');},
    destroy(){if(disposed)return;disposed=true;media.pause();clear('disposed');unsub();media.removeEventListener('ended',onEnd);media.removeEventListener('pause',onPause);media.removeEventListener('error',onMediaError);}
  };
}
return {presentation,bind,bindInteractionMedia};
});

;
(()=>{const registry=window.ConcertWrappedCueRegistry
    const loader=async cue=>{
      const res=await fetch('/_cw/'+encodeURIComponent(cue.fileName),{mode:'same-origin',cache:'force-cache'})
      if(!res.ok)throw Error('Recording unavailable: '+res.status)
      return res.arrayBuffer()
    }
    const score=new ConcertWrappedAudio.AdaptiveScore({registry,assetLoader:loader})
    const audio=ConcertWrappedSequence.createAdapter({registry,score,manifest:[{"sceneId":"R5-01","groupId":"movement-IM-WY-01","cueId":"IM-WY-01","kind":"music"},{"sceneId":"D1-31","groupId":"movement-IM-WY-01","cueId":"IM-WY-01","kind":"music"},{"sceneId":"R5-06","groupId":"movement-IM-WY-01","cueId":"IM-WY-01","kind":"music"},{"sceneId":"R5-02","groupId":"movement-LP-TEM-02","cueId":"LP-TEM-02","kind":"music"},{"sceneId":"R5-05","groupId":"movement-LP-TEM-02","cueId":"LP-TEM-02","kind":"music"},{"sceneId":"R5-04","groupId":"movement-LP-TEM-02","cueId":"LP-TEM-02","kind":"music"},{"sceneId":"R5-07","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"D1-32","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-08","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-09","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-10","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-11","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-12","groupId":"movement-PL-CONT-110","cueId":"PL-CONT-110","kind":"music"},{"sceneId":"R5-13","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"R5-14","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"R5-16","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"D1-33","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"R5-18","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"R5-17","groupId":"movement-DT-MET-03","cueId":"DT-MET-03","kind":"music"},{"sceneId":"R5-20","groupId":"movement-TAIM-ROD-03","cueId":"TAIM-ROD-03","kind":"music"},{"sceneId":"R5-21","groupId":"movement-TAIM-ROD-03","cueId":"TAIM-ROD-03","kind":"music"},{"sceneId":"R5-19b","groupId":"movement-TAIM-ROD-03","cueId":"TAIM-ROD-03","kind":"music"},{"sceneId":"R5-19","groupId":"movement-TAIM-ROD-03","cueId":"TAIM-ROD-03","kind":"music"},{"sceneId":"R5-22","groupId":"movement-MET-WIMR-02","cueId":"MET-WIMR-02","kind":"music"},{"sceneId":"D1-34","groupId":"movement-GNR-NR-05","cueId":"GNR-NR-05","kind":"music"},{"sceneId":"R5-23","groupId":"movement-GNR-NR-05","cueId":"GNR-NR-05","kind":"music"},{"sceneId":"R5-23b","groupId":"movement-GNR-NR-05","cueId":"GNR-NR-05","kind":"music"},{"sceneId":"D1-35","groupId":"movement-EV-BMTL-02-R2A","cueId":"EV-BMTL-02","kind":"music"},{"sceneId":"R5-24","groupId":"movement-EV-BMTL-02-R2A","cueId":"EV-BMTL-02","kind":"music"},{"sceneId":"R5-25","groupId":"movement-Silence","cueId":"SILENCE","kind":"blackout"},{"sceneId":"D1-36","groupId":"movement-LB-TALA-02-R2B","cueId":"LB-TALA-02","kind":"encore"},{"sceneId":"R5-27","groupId":"movement-LB-TALA-02-R2B","cueId":"LB-TALA-02","kind":"encore"},{"sceneId":"R5-28","groupId":"movement-LB-TALA-02-R2B","cueId":"LB-TALA-02","kind":"encore"},{"sceneId":"R5-26","groupId":"movement-LB-TALA-02-R2B","cueId":"LB-TALA-02","kind":"encore"},{"sceneId":"D1-37","groupId":"movement-LB-TALA-02-R2B","cueId":"LB-TALA-02","kind":"encore"}],fullExperience:true,onError:console.warn})
    const disc={
 'IM-WY-01':['Somewhere in Time',1986,'Heavy metal','United Kingdom'],
 'LP-TEM-02':['From Zero',2024,'Alternative rock','United States'],
 'PL-CONT-110':['Handmade Cities',2016,'Progressive rock','Australia'],
 'DT-MET-03':['Images and Words',1992,'Progressive metal','United States'],
 'TAIM-ROD-03':['Hate',2012,'Deathcore','Australia'],
 'MET-WIMR-02':['Metallica',1991,'Heavy metal','United States'],
 'GNR-NR-05':['Use Your Illusion I',1991,'Hard rock','United States'],
 'EV-BMTL-02':['Fallen',2003,'Alternative metal','United States'],
 'LB-TALA-02':['Chocolate Starfish and the Hot Dog Flavored Water',2000,'Nu metal','United States']
}

    const listening={"IM-WY-01":"https://open.spotify.com/track/1HM7Vp84E4SMzdrZONg6bH","LP-TEM-02":"https://open.spotify.com/track/2PnlsTsOTLE5jnBnNe2K0A","PL-CONT-110":"https://open.spotify.com/track/4ZskYxIkEE0PhYCLHsxcF6","DT-MET-03":"https://open.spotify.com/track/6nRCTb5b0N5zp8WTeY6xFZ","TAIM-ROD-03":"https://open.spotify.com/track/5v1MdVFx4wfeo2CPI7fYOS","MET-WIMR-02":"https://open.spotify.com/track/78m5YarfdWeMtlVyMVC2Mm","GNR-NR-05":"https://open.spotify.com/track/3YRCqOhFifThpSRFJ1VWFM","EV-BMTL-02":"https://open.spotify.com/track/0COqiPhxzoWICwFCS4eZcp","LB-TALA-02":"https://open.spotify.com/track/2avKuMN2QXkaG9vvHa2JLt"}

    window.deck={audio,score,disc,listening,view:ConcertWrappedNowPlaying.presentation}})()
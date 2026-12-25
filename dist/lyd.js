'use strict';
// Begge lydsporene er originale. Lagre nivåer uavhengig av spill og historikk.
const sound=(()=>{
  const key='julequiz.lyd.1';
  const settings={music:32,effects:60,musicOn:true,effectsOn:true};
  try{Object.assign(settings,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
  let ctx,bed,bus,loop,clips,loading,active=false,quiet=false,lastPhase,lastTick;
  const volume=k=>settings[k+'On']?settings[k]/100:0;
  function mix(){
    if(!ctx)return;
    bed.gain.setTargetAtTime(volume('music')*(quiet ? .36 : .85),ctx.currentTime,.12);
    bus.gain.setTargetAtTime(volume('effects'),ctx.currentTime,.015);
  }
  async function read(file){
    const response=await fetch(file);
    if(!response.ok)throw Error(file);
    return ctx.decodeAudioData(await response.arrayBuffer());
  }
  function warn(){note('Kunne ikke spille av lyd. Du kan fortsette å spille.')}
  function resume(){
    if(!active||document.hidden||!ctx)return;
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }
  function enable(){
    active=true;
    if(!ctx){
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        bed=ctx.createGain();bus=ctx.createGain();
        bed.gain.value=bus.gain.value=0;
        bed.connect(ctx.destination);bus.connect(ctx.destination);
      }catch{ctx=null;warn();return}
    }
    resume();mix();
    if(!loading)loading=read('effekter.mp3').then(b=>clips=b).catch(()=>{loading=null;warn()});
    if(!loop&&volume('music')){
      loop=read('julestemning.mp3').then(b=>{
        const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(bed);s.start();
        return s;
      }).catch(()=>{loop=null;warn()});
    }
  }
  function cue(type){
    if(!active||!ctx||!volume('effects')||document.hidden)return;
    const requested=performance.now();
    function play(){
      if(!clips||document.hidden||performance.now()-requested>950)return;
      function hit(start,len,rate=1,level=1,delay=0){
        const s=ctx.createBufferSource(),gain=ctx.createGain(),at=ctx.currentTime+delay;
        s.buffer=clips;s.playbackRate.value=rate;
        gain.gain.value=level;
        gain.gain.setValueAtTime(level,at+len/rate-.02);
        gain.gain.linearRampToValueAtTime(0,at+len/rate);
        s.connect(gain);gain.connect(bus);s.start(at,start,len);
      }
      switch(type){
        case 'tick':hit(.98,.16,1,.36);break;
        case 'right':hit(2.075,.79);break;
        case 'wrong':hit(2.183,.53,.42,.82);hit(.985,.18,.48,.72);break;
        case 'time':hit(.98,.18,.72);hit(.98,.18,.48,.95,.22);break;
        case 'gift':hit(5.54,2.02,1,.77);break;
        case 'intro':hit(5.54,1.96,.83,.78);break;
        case 'winner':hit(7.81,4.12,1,1.45);break;
      }
    }
    if(clips)play();else loading?.then(play);
  }
  function phase(game){
    const now=game?.phase;
    quiet=!!game&&(timed(game)||now==='miss');
    mix();
    if(now!==lastPhase){
      if(now==='board'&&lastPhase===undefined)enable();
      if(lastPhase==='question'&&['miss','result'].includes(now)){
        cue(game.last.correct?'right':game.last.letter?'wrong':'time');
      }else if(lastPhase&&['gift','intro','winner'].includes(now))cue(now);
      lastPhase=now;lastTick=null;
    }
  }
  function second(n){
    if(n<=5&&n!==lastTick){lastTick=n;cue('tick')}
  }
  function panel(){
    const rows=[['music','Julemusikk'],['effects','Lydeffekter']].map(([k,title])=>
      `<div class="audioRow"><label><input type="checkbox" data-on="${k}" ${settings[k+'On']?'checked':''}>${title}</label>
      <input type="range" min="0" max="100" step="1" data-vol="${k}" value="${settings[k]}" aria-label="Volum for ${title.toLowerCase()}">
      <output id="vol-${k}">${settings[k]} %</output></div>`).join('');
    dialog('Lyd',rows+'<p>Musikken dempes når dere svarer. De siste fem sekundene markeres med tikk.</p><div class="confirm">'+btn('listen','Test lydeffekt')+btn('close','Ferdig','cta')+'</div>');
    enable();
  }
  document.addEventListener('input',e=>{
    const el=e.target,k=el.dataset.vol||el.dataset.on;
    if(!k)return;
    if(el.dataset.vol){
      settings[k]=Number(el.value);
      $('#vol-'+k).textContent=el.value+' %';
      popup.querySelector('[data-on="'+k+'"]').checked=settings[k+'On']=settings[k]>0;
    }else{
      settings[k+'On']=el.checked;
      if(el.checked&&!settings[k]){
        settings[k]=k==='music'?32:60;
        popup.querySelector('[data-vol="'+k+'"]').value=settings[k];
        $('#vol-'+k).textContent=settings[k]+' %';
      }
    }
    try{localStorage.setItem(key,JSON.stringify(settings))}catch{}
    enable();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&ctx)ctx.suspend().catch(()=>{});else resume();
  });
  function interact(){if(!active&&g)enable();else resume()}
  document.addEventListener('click',interact,true);
  document.addEventListener('keydown',interact,true);
  return {panel,phase,second,preview(){
    if(volume('effects'))cue('right');else note('Slå på lydeffekter først.');
  }};
})();

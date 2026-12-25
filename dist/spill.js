'use strict';
const $=s=>document.querySelector(s);
const app=$('#app'), popup=$('#popup');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const format=n=>n.toLocaleString('nb-NO');
const sign=n=>(n>0?'+':'')+format(n);
const keys={
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
 plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',ok:'M4 12l5 5L20 6',go:'M6 4l13 8-13 8Z',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',shrink:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
 rules:'M12 21c-3-2-6-2-10-2V4c4 0 7 0 10 2 3-2 6-2 10-2v15c-4 0-7 0-10 2ZM12 6v15',
 dice:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h.1M16 8h.1M8 16h.1M16 16h.1M12 12h.1',
 users:'M14 21v-2a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v2M8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 3a4 4 0 0 1 0 7.5M18 14a5 5 0 0 1 4 5v2',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 undo:'M9 5l-6 6 6 6M3 11h11q7 0 7 8',
 repeat:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 cup:'M7 3h10v6c0 9-10 9-10 0ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7M12 16v5m-4 0h8',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
 time:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${keys[k]}"/></svg>`;
function art(i) {
  return `<span class="art a${i}" aria-hidden="true" style="--x:${i%4};--y:${Math.floor(i/4)}"></span>`;
}
const glyphs=['🏛️','🗽','🌍','🏔️','💵','🎨','📚','⚡','🎸','🎬','🥇','🚘','🌿','🐋','🍜','🌐','💬','📆','📐','🛠️','🧪','📈','⚙️','🏺','🎼'];
const expert=t=>themes.indexOf(t)>=40;
const topicName=t=>(expert(t)?'★ ':'')+t;
function themeArt(i){
  if(i>=20)return `<span class="art glyph" aria-hidden="true">${glyphs[i-20]}</span>`;
  if(i<10)return art(i);
  return `<span class="art extra" aria-hidden="true" style="--col:${i%5};--row:${i<15?0:1}"></span>`;
}
const face=i=>art([10,11,12,13,9,14,0,2][i]);
const btn=(action,label,cl='',attrs='')=>`<button type="button" class="${cl}" data-act="${action}" ${attrs}>${label}</button>`;
const cta=label=>btn('next',label,'cta');
const brand=`<h1><span class="spark" aria-hidden="true">✦</span>Julequiz<span class="spark" aria-hidden="true">✦</span></h1>`;
const storageKey='julequiz.nb.5';
let saved={},canSave=true;
try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')}catch{canSave=false}
let g=saved.g||null, names=saved.names||['',''], day=saved.day||evening(), seen=saved.seen||[];
let past=saved.past||[];
let chosen=saved.chosen||themes.slice(0,5);
let noteTimer;
function note(txt){
  clearTimeout(noteTimer);$('#notice').textContent=txt;
  noteTimer=setTimeout(()=>$('#notice').textContent='',4000);
}
function save(){
  if(!canSave) return;
  try{localStorage.setItem(storageKey,JSON.stringify({g,names,day,seen,chosen,past}))}
  catch{canSave=false;note('Lagring er blokkert. Hold fanen åpen i kveld.')}
}
function refreshDay(){
  if(day===evening()) return;
  past=remember(past,seen);
  day=evening();seen=[];
}
function toolsBar(){
  const full=document.fullscreenElement;
  return `<div class="tools">${g?btn('scores',icon('cup')+'Poengtavle'):''}${btn('audio',icon('sound')+'<span>Lyd</span>','audioBtn','aria-label="Lyd"')}${btn('rules',icon('rules')+'Spilleregler')}${document.fullscreenEnabled?btn('full',icon(full?'shrink':'expand'),'square','aria-label="'+(full?'Avslutt fullskjerm':'Fullskjerm')+'"'):''}</div>`;
}
let page=0;
function pages(){
  return ['Klassikere','Nye temaer','★ Ekspert'].map((label,i)=>btn('page',label,'',`data-i="${i}" aria-pressed="${i===page}"`)).join('')+
    (page===2?btn('experts','Velg alle fem','',themes.slice(40).every(t=>available(seen).includes(t))?'':'disabled'):'');
}
function selection(){
  return chosen.map(t=>btn('deselect',topicName(t)+icon('x'),'',
    `data-i="${themes.indexOf(t)}" aria-label="Fjern ${t}"`)).join('')||'<span>Velg fem temaer på tvers av fanene.</span>';
}
function tileList(){
  const allowed=available(seen);
  return themes.map((t,i)=>{
    if(Math.floor(i/20)!==page)return "";
    const on=chosen.includes(t),off=!allowed.includes(t);
    return btn('theme',themeArt(i)+`<span>${t}</span>`+(off?'<small>Tomt</small>':on?'<b>'+icon('ok')+'</b>':''),'topic',`data-i="${i}" aria-pressed="${on}" ${off?'disabled':''}`)
  }).join('');
}
function lobby(){
  refreshDay();
  const allowed=available(seen);
  chosen=chosen.filter(t=>allowed.includes(t));
  const exhausted=allowed.length<5||finals.every(r=>seen.includes(r[1]));
  return `<main class="lobby">
  <header>${brand}${toolsBar()}</header>
  <form id="setup" class="panel">
    <div class="line"><h2>${icon('users')}Spillere <small>${names.length} / 8</small></h2>${btn('add',icon('plus')+'Legg til spiller','small',names.length===8?'disabled':'')}</div>
    <div class="fields">${names.map((n,i)=>`<label>${face(i)}<input autocomplete="off" spellcheck="false" data-n="${i}" maxlength="20" value="${esc(n)}" placeholder="Spiller ${i+1}" aria-label="Navn på spiller eller lag ${i+1}">${names.length>2?btn('remove',icon('x'),'remove',`aria-label="Fjern spiller ${i+1}" data-i="${i}"`):''}</label>`).join('')}</div>
    <div class="line"><h2>${icon('grid')}Velg 5 temaer <small id="count">${chosen.length} / 5</small></h2>${btn('random',icon('dice')+'Tilfeldige temaer','small',exhausted?'disabled':'')}</div>
    <div class="tabs">${pages()}</div>
    <div class="topics">${tileList()}</div>
    <div class="picks"><div id="selection">${selection()}</div>${btn('clear','Tøm valg','small')}</div>
    ${exhausted?'<p>Det er ikke nok ubrukte spørsmål til et nytt brett i kveld. Neste spilledag starter kl. 06.00.</p>':'<button class="cta">Start spillet '+icon('go')+'</button>'}
  </form></main>`;
}
function board(){
  const p=g.players[g.turn], number=g.cells.filter(c=>c.used).length;
  return `<div class="line turn"><h2>${face(p.id)}<span>${esc(p.name)} velger rute</span></h2><span>${number} av 25 spilt</span></div>
  <section class="board">${g.topics.map(t=>`<div>${themeArt(themes.indexOf(t))}<span>${topicName(t)}</span></div>`).join('')}
  ${g.cells.map((c,i)=>btn('pick',c.used?icon('ok'):c.value,'cell',`data-i="${i}" aria-label="${c.topic}, ${c.value} poeng${c.used?', brukt':''}" ${c.used?'disabled':''}`)).join('')}</section>
  <div class="strip">${g.players.map(a=>`<div class="${a===p?'active':''}">${face(a.id)}<span>${esc(a.name)}</span><b>${format(a.score)}</b></div>`).join('')}</div>`;
}
function scores(final=false){
  return `<ol>${ranking(g).map(p=>`<li><b>${p.rank}.</b>${face(p.id)}<span>${esc(p.name)}</span>${final?`<small class="${p.answer===g.final.key?'good':'bad'}">${p.answer||'Tid ute'} · ${p.answer===g.final.key?'RETT':'FEIL'} · ${g.finalUndone?'Angret':sign(p.bet*(p.answer===g.final.key?1:-1))}</small>`:''}<strong>${format(p.score)} p</strong></li>`).join('')}</ol>`;
}
function question(final){
  const q=final?g.final:current(g),p=g.players[g.turn];
  return `<div class="line"><div class="who">${face(p.id)}${esc(p.name)}</div><span class="timer">${icon('time')}<b id="time">30</b> s</span></div>
  <div class="track"><div></div></div>
  <div class="kicker">${final?'Finale · ':g.attempts?'Stjeling · ':q.gift?'Julegaven · ':''}${topicName(q.topic)}${final?'':' · '+format(g.value)+' poeng'}</div>
  <h2>${q.text}</h2>
  <div class="answers">${q.answers.map((a,i)=>final?`<div><b>${letters[i]}</b>${a}</div>`:btn('option',`<b>${letters[i]}</b>${a}`,'',`data-letter="${letters[i]}"`)).join('')}</div>
  <form id="answerForm"><label for="letter">${final?icon('lock')+' Skjult svar':'Ditt svar'}</label><input id="letter" type="${final?'password':'text'}" aria-label="Svar med A, B, C eller D" autocapitalize="characters" placeholder="" autocomplete="off" spellcheck="false"><button class="cta">Svar ${icon('ok')}</button></form>
  ${final?'<p class="hint">Skriv A, B, C eller D på tastaturet.</p>':''}`;
}
function bet(final){
  const p=g.players[g.turn];
  return `${final?icon('lock'):art(14)}<div class="kicker">${final?'Finale · '+g.final.topic:'Julegaven · '+current(g).topic}</div><h2>${esc(p.name)}, hvor mye satser du?</h2>
  <p>Du har ${format(p.score)} poeng. Sats fra ${final?0:1} til ${format(maxStake(g))} poeng.</p>
  <form id="betForm"><input id="stake" aria-label="Innsats i poeng" type="${final?'password':'text'}" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="${final?'•••':'Poeng'}"><button class="cta">${final?'Lås innsats':'Vis spørsmål'} ${icon(final?'lock':'go')}</button></form>
  <p class="hint">${final?'Innsatsen holdes skjult til alle har svart.':'Ved feil kan de andre stjele for '+current(g).value+' poeng.'}</p>`;
}
function result(){
  const miss=g.phase==='miss', l=g.last, q=current(g), p=g.players[l.id];
  const done=g.cells.every(c=>c.used);
  const passed=g.passed!=null;
  const name=esc(g.players[g.turn].name);
  return `<div class="kicker">${topicName(q.topic)} · ${passed?esc(g.players[g.passed].name):esc(p.name)}</div>
  ${passed?'<h2>Sto over · 0 poeng</h2>':`<h2 class="verdict ${l.correct?'good':'bad'}">${l.correct?'RETT':'FEIL'}</h2>
  <div class="change">${l.letter?'Svar '+l.letter:'Tiden er ute'} · ${l.undone?'Poeng angret':sign(l.amount)+' poeng'}</div>`}
  <p>${q.text}</p>
  ${miss?`<div class="offer"><strong>${name}, vil du stjele for ${g.value} poeng?</strong>
    <p class="hint">Står du over, beholder du poengene og den vanlige turen din.</p>
    <div>${btn('pass','Stå over')}${cta('Prøv å stjele')}</div></div>`:
    `<div class="solution">${q.key} · ${q.answers[letters.indexOf(q.key)]}</div>
    <p>${done?'Brettet er ferdig!':name+' velger neste rute.'}</p>
    ${cta(done?'Til finalen':'Til brettet')}`}`;
}
function stage(){
  const p=g.players[g.turn];
  switch(g.phase){
    case 'gift':return bet(false);
    case 'question':return question(false);
    case 'miss':case 'result':return result();
    case 'intro':return art(15)+'<div class="kicker">Finale</div><h2>'+g.final.topic+'</h2><p>Alle satser først. Deretter får hver spiller 30 sekunder på samme spørsmål. Se bort når andre har tur.</p>'+cta('Start finalen');
    case 'passBet':case 'passAnswer': {
      const isBet=g.phase==='passBet';
      return face(p.id)+`<div class="kicker">Finale · ${isBet?'Innsats':'Svar'} ${p.id+1} av ${g.players.length}</div><h2>Gi tastaturet til ${esc(p.name)}</h2><p>Alle andre ser bort fra skjermen og tastaturet.</p>${cta(isBet?'Klar til å satse':'Vis spørsmål')}`;
    }
    case 'finalBet':return bet(true);
    case 'finalAnswer':return question(true);
    case 'sealed':return art(14)+'<h2>Alle svar er låst!</h2><p>Nå kan alle se på skjermen.</p>'+cta('Avslør resultatet');
    case 'winner':{
      const w=ranking(g).filter(p=>p.rank===1);
      return art(15)+`<h2>${w.length===1?esc(w[0].name)+' vant!':'Delt førsteplass!'}</h2><p>${g.final.text}</p><div class="solution">${g.final.key} · ${g.final.answers[letters.indexOf(g.final.key)]}</div>${scores(true)}${btn('restart','Nytt spill '+icon('repeat'),'cta')}`;
    }
  }
}
function render(){
  if(popup.open) popup.close();
  $('#notice').textContent='';
  if(!g) app.innerHTML=lobby();
  else app.innerHTML=`<main class="play fase-${g.phase}"><header>${brand}${toolsBar()}</header>
    ${g.phase==='board'?board():'<section class="panel stage">'+stage()+'</section>'}
    <footer>${btn('undo',icon('undo')+'Angre siste poeng','',g.undo?'':'disabled')}${g.phase==='winner'?'':btn('restart',icon('repeat')+'Nytt spill')}</footer></main>`;
  save();
  sound.phase(g);
  if(g?.phase==='winner'&&!g.finalUndone) celebrate();
  if($('#letter')||$('#stake')) ($('#letter')||$('#stake')).focus({preventScroll:true});
  window.scrollTo(0,0);
  tick();
}
function dialog(title,body,confirm='',action=''){
  popup.innerHTML=`<div class="line"><h2 id="modalTitle">${title}</h2>${btn('close',icon('x'),'square','aria-label="Lukk"')}</div>${body}${confirm?'<div class="confirm">'+btn('close','Avbryt')+btn(action,confirm,'cta')+'</div>':''}${g&&timed(g)?'<div id="modalTime"></div>':''}`;
  popup.showModal();tick();
}
function rules(){
  dialog('Spilleregler',`<p><b>Kom i gang · 16+</b><br>Skriv inn navn på 2–8 spillere eller lag og velg fem temaer. Første navn begynner. Trykk på et valgt tema for å bytte det ut.</p>
  <p><b>Velg rute og svar</b><br>Skriv A, B, C eller D og trykk Svar eller Enter. Du har 30 sekunder per forsøk. Klokken går også når du åpner en meny.</p>
  <p><b>Poeng og stjeling</b><br>Rett svar gir poeng. Dere velger én rute hver etter tur. Feil svar eller utløpt tid trekker poeng. De andre kan prøve å stjele etter tur. Velg «Stå over» for å beholde poengene og den vanlige turen din. Nedtellingen starter først når du velger «Prøv å stjele». Neste rute velges alltid av spilleren etter den som åpnet ruten, uansett hvem som svarte rett.</p>
  <p><b>Lyd</b><br>Julemusikken starter når spillet begynner. Knappen Lyd lar deg justere musikk og lydeffekter hver for seg. Valgene huskes på denne enheten.</p>
  <p><b>Julegaven</b><br>Én rute skjuler en gave. Sats fra 1 poeng til hele poengsummen din. Du kan alltid satse opptil 500. Andre kan stjele for rutens vanlige verdi.</p>
  <p><b>Finale</b><br>Alle satser skjult før spørsmålet vises. Samme grense som for Julegaven, men du kan også satse 0. Svar skjult etter tur. Rett gir innsatsen i pluss og feil gir den i minus. Ved lik toppscore deles seieren.</p>
  <p><b>Angre og starte på nytt</b><br>Angre fjerner den siste poengendringen og lar turen stå. I finalen gjelder det alle innsatsene samlet. Hvert tema har 44 spørsmål, åtte for 100 poeng og ni på hvert av de fire andre nivåene. Ingen spørsmål gjentas samme kveld. En ny spilledag starter kl. 06.00. Nettleseren husker hvilke spørsmål dere har sett og trekker nye først, også neste kveld. Når alle er brukt på et nivå, kommer det eldste tilbake først.</p>
  <p><b>Tilfeldige temaer</b><br>Vi gir sjeldnere spilte temaer forrang. 45 temaer gir opptil 72 hele spill uten gjentakelser. Finalen har 72 egne spørsmål. De fem eksperttemaene er merket med ★ og er ekstra krevende allerede fra 100 poeng. Du kan blande dem med vanlige temaer.</p>`);
}
function updateTiles(){
  $('.tabs').innerHTML=pages();$('#selection').innerHTML=selection();
  $('#count').textContent=chosen.length+' / 5';$('.topics').innerHTML=tileList();save();
}
function selectLetter(c){
  const field=$('#letter');
  field.value=c;
  document.querySelectorAll('[data-letter]').forEach(el=>el.classList.toggle('selected',el.dataset.letter===c));
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  const i=Number(b.dataset.i);
  switch(b.dataset.act){
    case 'full':
      try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
      catch{note('Bruk F11 for fullskjerm.')}return;
    case 'audio':sound.panel();return;
    case 'listen':sound.preview();return;
    case 'rules':rules();return;
    case 'close':popup.close();return;
    case 'scores':dialog('Poengtavle',scores());return;
    case 'add':if(names.length<8)names.push('');render();$('[data-n="'+(names.length-1)+'"]').focus();return;
    case 'remove':if(names.length>2)names.splice(i,1);render();return;
    case 'page':page=i;updateTiles();return;
    case 'clear':chosen=[];updateTiles();return;
    case 'experts':chosen=themes.slice(40);updateTiles();return;
    case 'deselect':chosen=chosen.filter(t=>t!==themes[i]);updateTiles();return;
    case 'theme':{
      const t=themes[i];$('#notice').textContent='';
      if(chosen.includes(t)) chosen=chosen.filter(x=>x!==t);
      else if(chosen.length===5){note('Velg bort ett av de fem markerte temaene først.');return}
      else chosen.push(t);
      updateTiles();$('[data-act="theme"][data-i="'+i+'"]').focus({preventScroll:true});return;
    }
    case 'random':{
      refreshDay();
      chosen=randomTopics(seen,past,chosen);
      $('#notice').textContent='';updateTiles();return;
    }
    case 'pick':pick(g,i,seen);break;
    case 'option':selectLetter(b.dataset.letter);$('#letter').focus();return;
    case 'pass':passSteal(g);break;
    case 'next':advance(g,seen);break;
    case 'restart':
      if(g.phase!=='winner'){dialog('Nytt spill?', '<p>Dette avslutter spillet. Navnene beholdes, og spørsmål dere har sett, forblir brukt i kveld.</p>','Nytt spill','restartYes');return}
    case 'restartYes':
      g=null;refreshDay();chosen=randomTopics(seen,past,chosen);break;
    case 'undo':
      dialog('Angre siste poeng?',g.phase==='winner'?'<p>Fjern poengendringene fra finalen for alle og beregn vinneren på nytt?</p>':'<p>Fjern '+sign(g.undo[0].amount)+' poeng for '+esc(g.players[g.undo[0].id].name)+'? Turen og spillets gang blir som før.</p>','Angre','undoYes');return;
    case 'undoYes':undo(g);break;
    default:return;
  }
  render();
});
document.addEventListener('fullscreenchange',()=>{$('.tools').outerHTML=toolsBar()});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.n!==undefined){names[el.dataset.n]=el.value;save()}
  if(el.id==='letter')selectLetter(/^[a-d]$/i.test(el.value.slice(-1))?el.value.slice(-1).toUpperCase():'');
  if(el.id==='stake'&&/\D/.test(el.value)){el.value='';note('Bruk bare sifre fra 0 til 9.')}
});
document.addEventListener('keydown',e=>{
  if(popup.open||e.altKey||e.ctrlKey||e.metaKey)return;
  if($('#letter')&&/^[abcd]$/i.test(e.key)){
    e.preventDefault();selectLetter(e.key.toUpperCase());$('#letter').focus();
  }
  if(e.repeat&&e.key==='Enter')e.preventDefault();
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  switch(e.target.id){
    case 'setup':
      refreshDay();
      try{g=start(names,chosen,seen,past)}catch(err){
        note(err.message);const n=names.findIndex(n=>!n.trim());if(n>=0)$('[data-n="'+n+'"]').focus();return
      }break;
    case 'answerForm':
      if(!$('#letter').value){note('Skriv A, B, C eller D først.');$('#letter').focus();return}
      answer(g,$('#letter').value,seen);break;
    case 'betForm':
      if(!$('#stake').value||!wager(g,Number($('#stake').value),seen)){note('Skriv en gyldig innsats i hele poeng.');$('#stake').select();return}
      break;
    default:return;
  }
  render();
});
function tick(){
  if(!g||!timed(g))return;
  const ms=g.deadline-Date.now();
  if(ms<=0){answer(g,'',seen);render();return}
  const s=Math.ceil(ms/1000);
  sound.second(s);
  $('#time').textContent=s;
  $('.timer').classList.toggle('bad',s<=5);
  $('.track div').style.width=ms/300+'%';
  if(popup.open&&$('#modalTime'))$('#modalTime').textContent=s+' sekunder igjen';
}
function celebrate(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let i=0;i<76;i++){
    const piece=document.createElement('i');piece.className='confetti';
    piece.style.cssText='left:'+Math.random()*100+'%;background:'+choice(['#ffd471','#fff6d4','#f04645','#6edd9c'])+';animation-delay:'+Math.random()*1.4+'s';
    document.body.append(piece);setTimeout(()=>piece.remove(),6000);
  }
}
for(let i=0;i<80;i++){
  const flake=document.createElement('i'),size=1+Math.random()*4;
  flake.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${10+Math.random()*17}s;animation-delay:-${Math.random()*30}s;opacity:${.15+Math.random()*.64}`;
  $('#snow').append(flake);
}
render();
if(!canSave)note('Lagring er blokkert. Hold fanen åpen i kveld.');
setInterval(tick,100);
document.addEventListener('visibilitychange',tick);

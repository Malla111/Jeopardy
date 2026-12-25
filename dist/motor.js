'use strict';
const themes = Object.keys(bank);
const letters = 'ABCD';
const choice = a => a[Math.floor(Math.random()*a.length)];
function shuffle(items) {
  const a = items.slice();
  for(let i=a.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function makeQuestion(row) {
  const [text,...options]=row;
  const answers=shuffle(options);
  return {text, answers, key:letters[answers.indexOf(options[0])]};
}
function evening(date=new Date()) {
  const d=new Date(date);
  d.setHours(d.getHours()-6);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
}
const perLevel=bank[themes[0]].length/5;
function pool(topic,level){
  return bank[topic].slice(level*perLevel,(level+1)*perLevel);
}
function available(seen) {
  const used=new Set(seen);
  return themes.filter(t=>[0,1,2,3,4].every(i=>pool(t,i).some(row=>!used.has(row[0]))));
}
// Trekk blant usette først. Etter en full runde kommer den eldste oppgaven først.
function draw(rows,field,used,recency){
  const options=rows.filter(r=>!used.has(r[field]));
  const fresh=options.filter(r=>!recency.has(r[field]));
  return fresh.length?choice(fresh):options.sort((a,b)=>recency.get(a[field])-recency.get(b[field]))[0];
}
function remember(past,seen){
  const recent=new Set(seen);
  return past.filter(q=>!recent.has(q)).concat(seen);
}
// Prioriter temaer med flest ubrukte nivåer igjen, deretter de minst spilte.
function randomTopics(seen,past=[],prior=[]){
  const played=new Set(seen), known=new Set(past);
  const weighted=shuffle(available(seen)).map(t=>{
    const left=Math.min(...[0,1,2,3,4].map(i=>pool(t,i).filter(r=>!played.has(r[0])).length));
    return {t,left,history:bank[t].filter(r=>known.has(r[0])).length};
  });
  weighted.sort((a,b)=>b.left-a.left||a.history-b.history);
  const result=weighted.slice(0,5).map(v=>v.t);
  if(result.length===5&&result.every(t=>prior.includes(t))&&weighted.length>5){
    const alt=weighted.find(v=>!prior.includes(v.t)&&v.left===weighted[4].left);
    if(alt)result[4]=alt.t;
  }
  return shuffle(result);
}
function start(names, topics, seen=[],past=[]) {
  const used=new Set(seen), recency=new Map(past.map((q,i)=>[q,i]));
  names=names.map(n=>n.trim());
  if(names.length<2 || names.length>8 || names.some(n=>!n || n.length>20)) throw Error('Fyll inn navn på alle spillerne.');
  if(new Set(names.map(n=>n.toLocaleLowerCase('nb'))).size!==names.length) throw Error('Alle må ha forskjellige navn.');
  if(topics.length!==5 || new Set(topics).size!==5 || topics.some(t=>!available(seen).includes(t))) throw Error('Velg fem ledige temaer.');
  const gift=Math.floor(Math.random()*25);
  const cells=Array.from({length:25},(_,i)=>{
    const level=Math.floor(i/5), topic=topics[i%5];
    const row=draw(pool(topic,level),0,used,recency);
    return {topic, value:(level+1)*100, gift:i===gift, used:false, ...makeQuestion(row)};
  });
  const f=draw(finals,1,used,recency);
  if(!f) throw Error('Alle finalespørsmålene er brukt i kveld.');
  return {phase:'board',topics,cells,players:names.map((name,id)=>({id,name,score:0})),turn:0,
    final:{topic:f[0],...makeQuestion(f.slice(1))},undo:null};
}
function ranking(g) {
  const sorted=g.players.slice().sort((a,b)=>b.score-a.score);
  return sorted.map(p=>({...p,rank:1+sorted.findIndex(other=>p.score===other.score)}));
}
function current(g) {return g.cells[g.index]}
function next(g){return (g.turn+1)%g.players.length}
function maxStake(g){return Math.max(500,g.players[g.turn].score)}
function timed(g){return ['question','finalAnswer'].includes(g.phase)}
function clock(g){g.deadline=Date.now()+30000}
function openQuestion(g,seen) {
  g.phase='question';
  const text=current(g).text;
  if(!seen.includes(text)) seen.push(text);
  clock(g);
}
function pick(g,i,seen) {
  if(g.phase!=='board'||!g.cells[i]||g.cells[i].used) return;
  g.index=i;g.owner=g.turn;g.attempts=0;g.last=null;g.passed=null;
  g.value=current(g).value;
  if(current(g).gift) g.phase='gift';
  else openQuestion(g,seen);
}
function wager(g,n,seen) {
  if(!['gift','finalBet'].includes(g.phase)||!Number.isInteger(n)||n<(g.phase==='gift'?1:0)||n>maxStake(g)) return false;
  if(g.phase==='gift') {
    g.value=n;
    openQuestion(g,seen);
  } else {
    g.players[g.turn].bet=n;
    g.turn=next(g);
    g.phase=g.turn===0?'passAnswer':'passBet';
  }
  return true;
}
function answer(g,letter,seen) {
  if(!timed(g)) return;
  if(Date.now()>=g.deadline) letter='';
  else if(!/^[ABCD]$/.test(letter)) return;
  const p=g.players[g.turn];
  if(g.phase==='finalAnswer'){
    p.answer=letter;
    g.turn=next(g);
    g.phase=g.turn===0?'sealed':'passAnswer';
    return;
  }
  const correct=letter===current(g).key;
  const amount=correct?g.value:-g.value;
  p.score+=amount;
  g.undo=[{id:p.id,amount}];
  g.last={id:p.id,letter,correct,amount};
  g.passed=null;
  finishAttempt(g,correct);
}
function passSteal(g){
  if(g.phase!=='miss') return;
  g.passed=g.turn;
  finishAttempt(g,false);
}
function finishAttempt(g,correct){
  g.attempts++;
  if(correct || g.attempts===g.players.length) {
    current(g).used=true;
    g.phase='result';
    g.turn=(g.owner+1)%g.players.length;
  } else {
    g.phase='miss';
    g.turn=next(g);
    g.value=current(g).value;
  }
}
function advance(g,seen) {
  switch(g.phase) {
    case 'miss':openQuestion(g,seen);break;
    case 'result':
      if(g.cells.every(c=>c.used)) {g.phase='intro';g.turn=0}
      else g.phase='board';
      break;
    case 'intro':g.phase='passBet';g.undo=null;break;
    case 'passBet':g.phase='finalBet';break;
    case 'passAnswer':
      if(!seen.includes(g.final.text)) seen.push(g.final.text);
      g.phase='finalAnswer';clock(g);break;
    case 'sealed':
      g.undo=g.players.map(p=>{
        const amount=p.bet*(p.answer===g.final.key?1:-1);
        p.score+=amount;return {id:p.id,amount};
      });
      g.phase='winner';break;
  }
}
function undo(g){
  if(!g.undo) return;
  for(const {id,amount} of g.undo) g.players[id].score-=amount;
  if(g.phase==='winner') g.finalUndone=true;
  else if(g.last) g.last.undone=true;
  g.undo=null;
}

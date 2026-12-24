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
function available(seen) {
  return themes.filter(t=>[0,2,4,6,8].every(i=>bank[t].slice(i,i+2).some(row=>!seen.includes(row[0]))));
}
function start(names, topics, seen=[]) {
  names=names.map(n=>n.trim());
  if(names.length<2 || names.length>8 || names.some(n=>!n || n.length>20)) throw Error('Fyll inn navn på alle spillerne.');
  if(new Set(names.map(n=>n.toLocaleLowerCase('nb'))).size!==names.length) throw Error('Alle må ha forskjellige navn.');
  if(topics.length!==5 || new Set(topics).size!==5 || topics.some(t=>!available(seen).includes(t))) throw Error('Velg fem ledige temaer.');
  const gift=Math.floor(Math.random()*25);
  const cells=Array.from({length:25},(_,i)=>{
    const level=Math.floor(i/5), topic=topics[i%5];
    const row=choice(bank[topic].slice(level*2,level*2+2).filter(r=>!seen.includes(r[0])));
    return {topic, value:(level+1)*100, gift:i===gift, used:false, ...makeQuestion(row)};
  });
  const f=choice(finals.filter(r=>!seen.includes(r[1])));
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
  g.index=i;g.owner=g.turn;g.attempts=0;g.last=null;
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
  g.attempts++;
  if(correct || g.attempts===g.players.length) {
    current(g).used=true;
    g.phase='result';
    if(!correct) g.turn=(g.owner+1)%g.players.length;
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

'use strict';
const app=document.getElementById('app');
const KEY='krchn-v2',DAY=864e5,GAP=[0,1,3,7,14,30],NEW_MAX=10,SESSION_MAX=20,LET=['A','B','C','D','E'];
let db={cards:{}};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
let topics=[],S=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const withTopic=t=>t.questions.map(q=>Object.assign({},q,{topic:t.id,tt:t.title}));
const allQ=()=>topics.flatMap(withTopic);
const card=id=>db.cards[id]||{b:0,d:0};
const isDue=q=>{const c=db.cards[q.id];return !!c&&c.d<=Date.now()};
const isNew=q=>!db.cards[q.id];

function dueSet(){
  const a=allQ();
  const due=a.filter(isDue).sort((x,y)=>card(x.id).b-card(y.id).b).slice(0,SESSION_MAX);
  const fresh=shuffle(a.filter(isNew)).slice(0,Math.min(NEW_MAX,SESSION_MAX-due.length));
  return shuffle(due.concat(fresh));
}
function rate(id,ok){
  const c=card(id);
  if(ok){c.b=Math.min(5,c.b+1);c.d=Date.now()+GAP[c.b]*DAY}
  else{c.b=1;c.d=Date.now()+10*60*1000}
  db.cards[id]=c;save();
}

function home(){
  const a=allQ(),due=a.filter(isDue).length,fresh=a.filter(isNew).length,learned=a.filter(q=>card(q.id).b>=3).length;
  const todo=Math.min(SESSION_MAX,due+Math.min(fresh,NEW_MAX));
  app.innerHTML=`<header><p class="eb">NCK licensing exam</p><h1>KRCHN Paper 2</h1>
  <p class="mu">Read a topic, quiz yourself, and missed questions keep coming back until they stick.</p></header>
  <section class="stats"><div class="st"><b>${due}</b><span>due for review</span></div>
  <div class="st"><b>${learned}/${a.length}</b><span>learned</span></div>
  <div class="st"><b>${fresh}</b><span>not seen yet</span></div></section>
  <button class="btn pri" data-act="revise" ${todo?'':'disabled'}>Revise now<small>${todo?todo+(todo===1?' question':' questions')+' today':'Nothing due right now'}</small></button>
  <button class="btn" data-act="practice">Practice anyway<small>15 questions, weakest first</small></button>
  <h2>Topics</h2>`+topics.map(t=>{
    const l=t.questions.filter(q=>card(q.id).b>=3).length,n=t.questions.length;
    return `<a class="topic" href="#/topic/${t.id}"><b>${esc(t.title)}</b><span>${l}/${n} learned</span><div class="bar"><i style="width:${100*l/n}%"></i></div></a>`}).join('');
}

function topicView(t){
  app.innerHTML=`<a href="#/">&larr; Topics</a><header><h1>${esc(t.title)}</h1>
  <p class="note">Last checked ${esc(t.verified)}. Source: ${esc(t.source)}</p></header>`
  +t.notes.map((n,i)=>`<details ${i===0?'open':''}><summary>${esc(n.h)}</summary><ul>${n.body.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></details>`).join('')
  +`<button class="btn pri" data-act="tq" data-t="${t.id}">Quiz this topic<small>${t.questions.length} questions</small></button>`;
}

function start(qs,title){
  if(!qs.length)return;
  S={title,items:qs.map(q=>({q,opts:shuffle(q.o.map((_,i)=>i)),pick:null,retry:0})),i:0,first:0,right:0,done:false};
  if(location.hash==='#/quiz')route();else location.hash='#/quiz';
}

function quizView(){
  const it=S.items[S.i],q=it.q,done=it.pick!==null,ok=it.pick===0,last=S.i===S.items.length-1;
  const opts=it.opts.map((oi,pos)=>{
    let c='opt',m='';
    if(done){if(oi===0){c+=' right';m=' &#10003;'}else if(it.pick===oi){c+=' wrong';m=' &#10007;'}}
    return `<button class="${c}" data-pos="${pos}" ${done?'disabled':''}><b>${LET[pos]}</b><span>${fmt(q.o[oi])}${m}</span></button>`}).join('');
  app.innerHTML=`<div class="row" style="align-items:center"><a href="#/">Exit</a>
  <span class="mu" style="margin-left:auto">${S.i+1} of ${S.items.length}${it.retry?' &middot; try again':''}</span></div>
  <div class="bar"><i style="width:${100*S.i/S.items.length}%"></i></div>
  <article class="q"><span class="pill">${esc(q.tt)}</span><h2>${fmt(q.q)}</h2>${opts}
  ${done?`<div class="expl"><b>${ok?'Correct':'Correct answer: '+fmt(q.o[0])}</b><br>${fmt(q.e)}<br><a href="#/topic/${q.topic}">Read the topic notes</a></div>`:''}</article>
  <button class="btn pri" data-act="next" ${done?'':'disabled'}>${last?'Finish':'Next'}</button>`;
}

function pick(pos){
  const it=S.items[S.i];if(it.pick!==null)return;
  it.pick=it.opts[pos];const ok=it.pick===0;
  if(!it.retry){S.first++;if(ok)S.right++;rate(it.q.id,ok)}
  if(!ok&&it.retry<2)S.items.push({q:it.q,opts:shuffle(it.q.o.map((_,i)=>i)),pick:null,retry:it.retry+1});
  quizView();
}

function resultView(){
  const p=Math.round(100*S.right/S.first);
  app.innerHTML=`<header><p class="eb">${esc(S.title)}</p><h1>Done</h1></header>
  <div class="score"><b>${p}%</b><span>${S.right} of ${S.first} right first time</span></div>
  <p class="mu">Missed questions are scheduled to return. Use Revise now again later today and tomorrow.</p>
  <a class="btn pri" href="#/">Back to topics</a>`;
}

function route(){
  window.scrollTo(0,0);
  if(!topics.length)return;
  const h=location.hash.replace(/^#\/?/,'').split('/');
  const t=topics.find(x=>x.id===h[1]);
  if(h[0]==='topic'&&t)topicView(t);
  else if(h[0]==='quiz'&&S)S.done?resultView():quizView();
  else{S=null;home();footer()}
}

app.addEventListener('click',e=>{
  const b=e.target.closest('[data-pos],[data-act]');if(!b)return;
  if(b.dataset.pos!==undefined){pick(+b.dataset.pos);return}
  const a=b.dataset.act;
  if(a==='revise')start(dueSet(),'Revision');
  else if(a==='tq'){const t=topics.find(x=>x.id===b.dataset.t);start(shuffle(withTopic(t)),t.title)}
  else if(a==='practice')start(practiceSet(),'Practice');
  else if(a==='reset'){if(b.dataset.sure){db={cards:{}};save();route()}else{b.dataset.sure='1';b.textContent='Tap again to erase all progress'}}
  else if(a==='next'){if(S.i>=S.items.length-1){S.done=true;resultView();window.scrollTo(0,0)}else{S.i++;quizView();window.scrollTo(0,0)}}
});
window.addEventListener('hashchange',route);
function practiceSet(){
  const a=allQ().sort((x,y)=>card(x.id).b-card(y.id).b);
  return shuffle(a.slice(0,Math.min(40,a.length))).slice(0,15);
}
function footer(){
  app.insertAdjacentHTML('beforeend','<p class="note"><button class="lnk" data-act="reset">Reset all progress</button></p>');
}

(async()=>{
  try{
    const ids=await (await fetch('data/index.json')).json();
    topics=await Promise.all(ids.map(async id=>{
      const t=await (await fetch('data/'+id+'.json')).json();
      t.id=id;t.questions.forEach((q,i)=>q.id=id+'-'+i);return t}));
    route();
  }catch(e){app.innerHTML='<p>Could not load content: '+esc(e)+'</p>'}
})();

'use strict';
function ringSVG(p){
  const r=22,c=2*Math.PI*r;
  return '<svg class="ring" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="'+r+'" fill="none" stroke="#CFE6EA" stroke-width="7"/>'
   +'<circle cx="28" cy="28" r="'+r+'" fill="none" stroke="'+(p>=1?'#178A52':'#FFC83D')+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-p)).toFixed(1)+'" transform="rotate(-90 28 28)"/>'
   +(p>=1?'<path d="m19 28 6 6 12-12" stroke="#178A52" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';
}
function greeting(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
function home(){
  const a=allQ(),due=a.filter(isDue).length,fresh=a.filter(isNew).length,learned=a.filter(q=>card(q.id).b>=3).length;
  const todo=Math.min(SESSION_MAX,due+Math.min(fresh,NEW_MAX));
  const L=lvl(db.xp),k=dayKey(),today=db.today.d===k?db.today.n:0,live=liveStreak();
  const msg=!db.answered?"Hi, I'm Nuru! Tap Revise now and let's begin.":today>=GOAL?'Daily goal done! Fancy a bonus round?':due?('You have '+due+' question'+(due===1?'':'s')+' ready to review.'):'All caught up. Try a game while you wait!';
  const RDY=readyCard(a);const tiles=topics.map(t=>{
    const l=t.questions.filter(q=>card(q.id).b>=3).length,n=t.questions.length;
    return '<a class="tile" style="--c:'+col(t.id)+'" href="#/topic/'+t.id+'">'+icon(t.id,44)+'<b>'+esc(t.title)+'</b><span>'+Math.round(100*ready(t.questions))+'% ready &middot; '+l+'/'+n+' learned</span><div class="pbar"><i style="width:'+Math.round(100*ready(t.questions))+'%"></i></div></a>';
  }).join('');
  const troph=BADGES.map((b,i)=>{const got=!!db.badges[b.id];return '<button class="tr" data-act="badge" data-b="'+b.id+'" aria-label="'+esc(b.n)+(got?'':' (locked)')+'">'+badgeSVG(i,!got)+'<span>'+esc(b.n)+'</span></button>'}).join('');
  app.innerHTML=
   '<section class="hero">'+scene()+'<div class="hero-in"><div class="hero-txt"><p class="eb">KRCHN Paper 2</p><h1>'+greeting()+'!</h1><p class="bubble">'+esc(msg)+'</p></div>'+mascot(db.answered?'happy':'cheer',104)+'</div></section>'
  +'<section class="chips" aria-label="Your progress">'
  +'<div class="chip">'+flame(30)+'<b>'+live+'</b><span>day streak</span></div>'
  +'<div class="chip"><b>Lv '+L.l+'</b><span>'+L.title+'</span><div class="lvbar"><i style="width:'+(100*L.cur/L.need)+'%"></i></div></div>'
  +'<div class="chip">'+ringSVG(Math.min(1,today/GOAL))+'<b>'+Math.min(today,GOAL)+'/'+GOAL+'</b><span>today</span></div></section>'
  +RDY+planCard()+'<button class="btn pri" data-act="revise" '+(todo?'':'disabled')+'><span>Revise now<small>'+(todo?todo+(todo===1?' question':' questions')+' today':'Nothing due. Practice anyway below')+'</small></span></button>'
  +'<button class="btn sun" data-act="practice"><span>Practice anyway<small>15 questions, weakest first</small></span></button>'+examBtn()
  +'<h2>Play</h2><div class="two">'
  +'<button class="play speed" data-act="speed">'+bolt(30)+'<b>Speed round</b><span>60 seconds. How many can you get right?</span></button>'
  +'<a class="play match" href="#/games">'+puzzle(30)+'<b>Match pairs</b><span>Link drugs, doses and signs together.</span></a></div>'+playMore()
  +'<h2>Topics</h2><div class="tiles">'+tiles+'</div>'
  +'<h2>Trophies</h2><div class="trophies">'+troph+'</div>'
  +'<p class="note" style="text-align:center">'+learned+' of '+a.length+' questions learned. '+db.xp+' XP earned.</p>'
  +'<div class="foot"><button class="lnk" data-act="snd">Sound: '+(db.sound?'on':'off')+'</button><button class="lnk" data-act="reset">Reset all progress</button></div>';
}
function topicView(t){
  const hasPairs=t.pairs&&t.pairs.length;
  app.innerHTML='<a class="back" href="#/">&larr; All topics</a>'
   +'<div class="tbanner" style="--c:'+col(t.id)+'">'+icon(t.id,64)+'<div><h1>'+esc(t.title)+'</h1><p class="note">Last checked: '+esc(t.verified)+'</p></div></div>'
   +t.notes.map(noteHTML).join('')
   +'<p class="note">Source: '+esc(t.source)+'</p>'
   +'<button class="btn pri" data-act="tq" data-t="'+t.id+'"><span>Quiz this topic<small>'+t.questions.length+' questions</small></span></button>'
   +(hasPairs?'<a class="btn" href="#/games">Play a match game</a>':'');
}
function newSession(qs,title,mode){
  clearInterval(tick);
  S={mode:mode||'learn',title:title,items:qs.map(q=>({q:q,opts:shuffle(q.o.map((_,i)=>i)),pick:null,retry:0,gain:0})),i:0,first:0,right:0,combo:0,xp:0,xp0:db.xp,done:false,t:60};
}
function start(qs,title){if(!qs.length)return;newSession(qs,title,'learn');nav('#/quiz')}
function startSpeed(){
  newSession(shuffle(allQ()),'Speed round','speed');
  tick=setInterval(()=>{if(!S||S.done)return;S.t--;const e=document.getElementById('tm'),b=document.getElementById('tb');if(e)e.textContent=S.t+'s';if(b)b.style.width=(100*S.t/60)+'%';if(S.t<=0)finish()},1000);
  nav('#/quiz');
}
const OKMSG=['Nice work!','Spot on!','You got it!','Brilliant!','Exactly right!'];
const NOMSG=['Not quite.','So close.','Let us fix that.','Good try.'];
function quizView(){if(S&&S.mode==='exam')return examView();
  const it=S.items[S.i],q=it.q,done=it.pick!==null,ok=it.pick===0,speed=S.mode==='speed',last=S.i>=S.items.length-1;
  const opts=it.opts.map((oi,pos)=>{
    let c='opt',m='';
    if(done){if(oi===0){c+=' right';m='Correct'}else if(it.pick===oi){c+=' wrong';m='Not this'}}
    return '<button class="'+c+'" data-pos="'+pos+'" '+(done?'disabled':'')+'><span class="k">'+LET[pos]+'</span><span>'+fmt(q.o[oi])+'</span><span class="mk">'+m+'</span></button>';
  }).join('');
  const top=speed
    ?'<div class="qbar time"><i id="tb" style="width:'+(100*S.t/60)+'%"></i></div><span class="tm" id="tm">'+S.t+'s</span>'
    :'<div class="qbar"><i style="width:'+(100*S.i/S.items.length)+'%"></i></div><div class="combo">'+(S.combo>=2?flame(24)+S.combo:'')+'</div>';
  const fb=(done&&!speed)
    ?'<div class="fb '+(ok?'ok':'no')+'" role="status"><div class="fbh">'+mascot(ok?'cheer':'oops',54)+'<span>'+(ok?esc(it.msg):esc(it.msg)+' Answer: '+fmt(q.o[0]))+'</span></div><p>'+fmt(q.e)+'</p>'+secLink(q)+'</div>'
    :'';
  app.innerHTML='<div class="qtop"><button class="x" data-act="quit" aria-label="Exit">&times;</button>'+top+'</div>'
   +'<article class="qcard"><span class="pill" style="--c:'+col(q.topic)+'">'+icon(q.topic,20)+esc(q.tt)+(it.retry?' &middot; try again':'')+'</span>'
   +(done&&it.gain?'<span class="xpfloat">+'+it.gain+' XP</span>':'')
   +(q.c?'<div class="stem"><b>Case</b>'+fmt(q.c)+'</div>':'')+'<h2>'+fmt(q.q)+'</h2><div class="opts">'+opts+'</div></article>'+fb
   +((!speed&&done)?'<button class="btn '+(ok?'leaf':'coral')+'" data-act="next">'+(last?'Finish':'Continue')+'</button>':'');
}
function pick(pos){if(S&&S.mode==='exam'){examPick(pos);return}
  const it=S.items[S.i];if(!it||it.pick!==null)return;
  it.pick=it.opts[pos];const ok=it.pick===0,speed=S.mode==='speed';
  let gain=0;
  if(!it.retry){
    touchDay();db.answered++;db.today.n++;S.first++;
    if(ok){S.right++;S.combo++;gain=speed?3:10+(S.combo>=3?5:0)}else{S.combo=0}
    rate(it.q.id,ok);
  }else if(ok){gain=2}
  it.gain=gain;db.xp+=gain;S.xp+=gain;save();
  it.msg=pickOne(ok?OKMSG:NOMSG);
  if(ok){sfx.ok();buzz(15)}else{sfx.no();buzz([30,40,30])}
  if(!ok&&!speed&&it.retry<2)S.items.push({q:it.q,opts:shuffle(it.q.o.map((_,i)=>i)),pick:null,retry:it.retry+1,gain:0});
  quizView();
  if(speed)setTimeout(advance,700);
}
function advance(){
  if(!S||S.done)return;
  if(S.i>=S.items.length-1){finish();return}
  S.i++;quizView();window.scrollTo(0,0);
}
function finish(){if(S&&S.mode==='exam'&&!S.done){finishExam();return}
  if(!S||S.done)return;
  clearInterval(tick);S.done=true;
  const speed=S.mode==='speed';
  if(S.plan)markPlan(S.plan);if(speed){db.best.speed=Math.max(db.best.speed,S.right)}
  else if(S.first>0){db.xp+=20;S.xp+=20}
  if(!speed&&S.first>=10&&S.right===S.first)db.flagPerfect=true;
  S.lv1=lvl(db.xp);S.lv0=lvl(S.xp0);S.nb=checkBadges();save();
  nav('#/quiz');window.scrollTo(0,0);
}
function resultView(){if(S.mode==='exam'){examResult();return}
  const speed=S.mode==='speed',pct=S.first?Math.round(100*S.right/S.first):0,up=S.lv1.l>S.lv0.l;
  const good=speed?S.right>=8:pct>=70;
  const nb=S.nb.map(b=>'<div class="chip" style="min-width:90px">'+badgeSVG(BADGES.indexOf(b),false)+'<span>'+esc(b.n)+'</span></div>').join('');
  app.innerHTML='<section class="res">'+mascot(good?'cheer':'happy',120)
   +'<p class="eb">'+esc(S.title)+'</p><h1>'+(speed?'Time is up!':good?'Great session!':'Good effort!')+'</h1>'
   +(speed?'<div class="big">'+S.right+'</div><p class="mu">right answers. Best: '+db.best.speed+'</p>':'<div class="big">'+pct+'%</div><p class="mu">'+S.right+' of '+S.first+' right first time</p>')
   +'</section>'
   +'<div class="stat3"><div class="chip"><b>+'+S.xp+'</b><span>XP earned</span></div><div class="chip"><b>Lv '+S.lv1.l+'</b><span>'+S.lv1.title+'</span></div><div class="chip">'+flame(26)+'<b>'+liveStreak()+'</b><span>day streak</span></div></div>'
   +(up?'<div class="lvup">Level up! New rank: '+esc(S.lv1.title)+'</div>':'')
   +(nb?'<div class="newb">'+nb+'</div>':'')
   +'<p class="mu" style="text-align:center">'+(speed?'Missed questions will come back in your next revision.':'Missed questions will return soon. Come back later today and tomorrow to lock them in.')+'</p>'
   +'<a class="btn pri" href="#/">Back home</a>'
   +(speed?'<button class="btn sun" data-act="speed">Play again</button>':'<button class="btn sun" data-act="revise">Keep going</button>');
  if(good||up){confetti();sfx.win()}
}
function gamesView(){
  const rows=[];
  topics.forEach(t=>(t.pairs||[]).forEach((s,i)=>rows.push('<button class="tile" style="--c:'+col(t.id)+';text-align:left" data-act="mg" data-t="'+t.id+'" data-i="'+i+'">'+icon(t.id,40)+'<b>'+esc(s.t)+'</b><span>'+s.items.length+' pairs</span></button>')));
  app.innerHTML='<a class="back" href="#/">&larr; Home</a><h1>Match pairs</h1><p class="mu">Tap an item on the left, then its partner on the right. Fewer mistakes means more stars.</p>'
   +(rows.length?'<div class="tiles">'+rows.join('')+'</div>':'<p class="note">No match games yet.</p>');
}
function startMatch(tid,si){
  const t=topics.find(x=>x.id===tid);if(!t||!t.pairs||!t.pairs[si])return;
  const set=t.pairs[si],items=set.items.map((p,i)=>({i:i,a:p[0],b:p[1]}));
  M={tid:tid,si:si,title:set.t,items:items,right:shuffle(items.map(x=>x.i)),sel:null,done:{},miss:0,wrong:null,fin:false,xp:0,stars:0,n:0};
  nav('#/match');
}
function matchView(){
  const L=M.items.map(x=>'<button class="mt'+(M.done[x.i]?' done':'')+(M.sel===x.i?' sel':'')+(M.wrong&&M.wrong[0]===x.i?' shake':'')+'" data-ml="'+x.i+'" '+(M.done[x.i]?'disabled':'')+'>'+fmt(x.a)+'</button>').join('');
  const R=M.right.map(i=>'<button class="mt r'+(M.done[i]?' done':'')+(M.wrong&&M.wrong[1]===i?' shake':'')+'" data-mr="'+i+'" '+(M.done[i]?'disabled':'')+'>'+fmt(M.items[i].b)+'</button>').join('');
  app.innerHTML='<div class="qtop"><button class="x" data-act="quit" aria-label="Exit">&times;</button><div class="qbar"><i style="width:'+(100*M.n/M.items.length)+'%"></i></div><span class="tm">'+M.miss+' miss</span></div>'
   +'<h2>'+esc(M.title)+'</h2><div class="mgrid"><div class="mcol">'+L+'</div><div class="mcol">'+R+'</div></div>'
   +'<p class="note" style="text-align:center">'+(M.sel===null?'Pick an item on the left.':'Now pick its match on the right.')+'</p>';
}
function matchTap(side,i){
  if(!M||M.fin)return;
  if(side==='l'){M.sel=(M.sel===i)?null:i;sfx.tap();matchView();return}
  if(M.sel===null){toast('Pick an item on the left first');return}
  if(M.sel===i){
    M.done[i]=true;M.n++;M.sel=null;M.xp+=6;db.xp+=6;sfx.ok();buzz(15);
    if(M.n===M.items.length){matchFinish();return}
    matchView();
  }else{
    M.miss++;M.wrong=[M.sel,i];M.sel=null;sfx.no();buzz([30,40,30]);matchView();
    setTimeout(()=>{if(M&&!M.fin){M.wrong=null;matchView()}},450);
  }
}
function matchFinish(){
  M.fin=true;M.stars=M.miss<=1?3:M.miss<=3?2:1;
  const bonus=M.stars*5;M.xp+=bonus;db.xp+=bonus;
  touchDay();if(M.stars===3)db.flagMatch3=true;
  M.nb=checkBadges();save();confetti();sfx.win();nav('#/match');
}
function matchResult(){
  let st='';for(let i=1;i<=3;i++)st+=star(44,i<=M.stars?'#FFC83D':'#CFE6EA');
  app.innerHTML='<section class="res">'+mascot('cheer',110)+'<p class="eb">'+esc(M.title)+'</p><h1>'+(M.stars===3?'Perfect match!':'All matched!')+'</h1>'
   +'<div class="stars">'+st+'</div><p class="mu">'+M.miss+' mistake'+(M.miss===1?'':'s')+' &middot; +'+M.xp+' XP</p></section>'
   +'<button class="btn sun" data-act="mg" data-t="'+M.tid+'" data-i="'+M.si+'">Play again</button>'
   +'<a class="btn pri" href="#/games">More games</a><a class="btn" href="#/">Home</a>';
}
function route(){
  window.scrollTo(0,0);
  if(!topics.length)return;
  const h=location.hash.replace(/^#\/?/,'').split('/');
  const t=topics.find(x=>x.id===h[1]);
  if(h[0]==='topic'&&t){clearInterval(tick);topicView(t);if(h[2]!==undefined)focusSec(+h[2])}else if(h[0]==='weak'){clearInterval(tick);weakView()}
  else if(h[0]==='quiz'&&S){S.done?resultView():quizView()}
  else if(h[0]==='match'&&M){M.fin?matchResult():matchView()}
  else if(h[0]==='games'){clearInterval(tick);gamesView()}
  else{clearInterval(tick);S=null;M=null;home()}
}
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-pos],[data-act],[data-ml],[data-mr]');if(!b)return;
  if(b.dataset.pos!==undefined){pick(+b.dataset.pos);return}
  if(b.dataset.ml!==undefined){matchTap('l',+b.dataset.ml);return}
  if(b.dataset.mr!==undefined){matchTap('r',+b.dataset.mr);return}
  const a=b.dataset.act;
  if(a==='revise')start(dueSet(),'Revision');
  else if(a==='practice')start(practiceSet(),'Practice');
  else if(a==='speed')startSpeed();
  else if(a==='tq'){const t=topics.find(x=>x.id===b.dataset.t);start(shuffle(withTopic(t)),t.title)}
  else if(a==='mg')startMatch(b.dataset.t,+b.dataset.i);
  else if(a==='exam')startExam();else if(a==='cases')startCases();else if(a==='xgo')examGo(+b.dataset.d);else if(a==='xfin')finish();else if(a==='xjump'){S.i=+b.dataset.i;examView();window.scrollTo(0,0)}else if(a==='xmiss')start(S.missed,'Exam mistakes');else if(a==='xweak'){const tt=topics.find(x=>x.id===b.dataset.t);start(shuffle(withTopic(tt)),tt.title)}else if(a==='wdrill')start(weakSet().slice(0,15),'Weak spots');else if(a==='plan')startPlan(b.dataset.k);else if(a==='xdate'){const el=document.getElementById('xd');db.examDate=el?el.value:'';save();route()}else if(a==='next'){advance()}
  else if(a==='quit'){if(S&&S.mode==='exam'&&!S.done&&!S.arm){S.arm=1;toast('Tap X again to abandon the exam');return}clearInterval(tick);const was=M?'#/games':'#/';S=null;M=null;nav(was)}
  else if(a==='snd'){db.sound=!db.sound;save();b.textContent='Sound: '+(db.sound?'on':'off');if(db.sound)sfx.tap()}
  else if(a==='badge'){const bd=BADGES.find(x=>x.id===b.dataset.b);toast(bd.n+': '+bd.d+(db.badges[bd.id]?' (unlocked)':''))}
  else if(a==='reset'){
    if(b.dataset.sure){db=Object.assign(db,{cards:{},xp:0,streak:0,last:'',today:{d:'',n:0},badges:{},answered:0,best:{speed:0},flagPerfect:false,flagMatch3:false,flagExam:false,exams:[]});save();route()}
    else{b.dataset.sure='1';b.textContent='Tap again to erase everything'}
  }
});
window.addEventListener('hashchange',route);
(async()=>{
  try{
    const ids=await (await fetch('data/index.json')).json();
    topics=await Promise.all(ids.map(async id=>{
      const t=await (await fetch('data/'+id+'.json')).json();
      t.id=id;t.questions.forEach((q,i)=>q.id=id+'-'+i);t.questions=t.questions.filter(q=>!q.x);return t}));
    route();
  }catch(e){app.innerHTML='<p>Could not load content: '+esc(e)+'</p>'}
})();

/* ---------- v3 additions: readiness, cases, weak spots, mock exam ---------- */
function readyCard(a){
  const R=ready(a),rp=Math.round(100*R);
  const ws=topics.map(t=>({t:t,r:ready(t.questions)})).sort((x,y)=>x.r-y.r)[0];
  return '<section class="rdy"><div class="rdy-h"><div><p class="eb">Exam readiness</p><div class="rdy-n">'+rp+'<small>%</small></div></div><div class="rdy-l">'+readyLabel(R)+'</div></div>'
   +'<div class="pbar big"><i style="width:'+rp+'%"></i></div>'
   +(ws?'<p class="note">Focus next: <a href="#/topic/'+ws.t.id+'">'+esc(ws.t.title)+'</a> ('+Math.round(100*ws.r)+'% ready)</p>':'')+'</section>';
}
function examBtn(){
  const ex=db.exams||[],last=ex.length?ex[ex.length-1]:null,n=Math.min(EXAM_N,allQ().length);
  return '<button class="btn coral" data-act="exam"><span>Mock exam<small>'+n+' questions, '+n+' minutes, answers shown at the end'+(last?' &middot; last score '+last.s+'%':'')+'</small></span></button>';
}
function playMore(){
  const nc=allQ().filter(q=>q.c).length,nw=weakSet().length;
  return '<div class="two"><button class="play case" data-act="cases" '+(nc?'':'disabled')+'>'+star(30,'#fff')+'<b>Case scenarios</b><span>'+(nc?nc+' real-life situations to work through.':'Coming soon.')+'</span></button>'
   +'<a class="play weak" href="#/weak">'+flame(30)+'<b>Weak spots</b><span>'+(nw?nw+' to fix. Tap to see them.':'Missed questions land here.')+'</span></a></div>';
}
function secLink(q){const s=secFor(q);return '<a href="#/topic/'+q.topic+(s?'/'+s.i:'')+'">'+(s?'Read why: '+esc(s.h):'Read the topic notes')+'</a>'}
function focusSec(i){
  const d=document.querySelectorAll('details');if(!d[i])return;
  d.forEach(x=>x.removeAttribute('open'));d[i].open=true;d[i].classList.add('hl');
  setTimeout(()=>d[i].scrollIntoView({block:'start'}),60);
}
function stemHTML(q){return q.c?'<div class="stem"><b>Case</b>'+fmt(q.c)+'</div>':''}
function weakView(){
  const w=weakSet();
  const rows=w.map(q=>{const c=card(q.id);return '<details><summary><span class="wk" style="--c:'+col(q.topic)+'">'+esc(q.tt)+'</span>'+fmt(q.q)+'</summary>'+stemHTML(q)
    +'<p class="why"><b>Answer:</b> '+fmt(q.o[0])+'</p><p class="why">'+fmt(q.e)+'</p><p class="note">Missed '+c.m+' time'+(c.m===1?'':'s')+'</p>'+secLink(q)+'</details>'}).join('');
  app.innerHTML='<a class="back" href="#/">&larr; Home</a><h1>Weak spots</h1><p class="mu">Questions you have missed and not yet learned. Fix them and they leave this list.</p>'
   +(w.length?'<button class="btn coral" data-act="wdrill"><span>Drill these<small>Up to 15 questions, most missed first</small></span></button><div class="wlist">'+rows+'</div>'
     :'<section class="res">'+mascot('cheer',110)+'<h2>No weak spots</h2><p class="mu">Questions you miss will appear here so you can fix them.</p></section>');
}
function startCases(){const c=shuffle(allQ().filter(q=>q.c)).slice(0,10);start(c,'Case scenarios')}
const mmss=s=>{s=Math.max(0,s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function startExam(n){
  const qs=examSet(n||EXAM_N);if(!qs.length)return;
  newSession(qs,'Mock exam','exam');
  S.tmax=qs.length*60;S.t=S.tmax;S.t0=Date.now();
  tick=setInterval(()=>{
    if(!S||S.done)return;
    S.t=S.tmax-Math.floor((Date.now()-S.t0)/1000);
    const e=document.getElementById('tm'),b=document.getElementById('tb');
    if(e)e.textContent=mmss(S.t);if(b)b.style.width=Math.max(0,100*S.t/S.tmax)+'%';
    if(S.t<=0)finish();
  },1000);
  nav('#/quiz');
}
function examView(){
  const it=S.items[S.i],q=it.q,n=S.items.length,last=S.i>=n-1,un=S.items.filter(x=>x.pick===null).length;
  const opts=it.opts.map((oi,pos)=>'<button class="opt'+(it.pick===oi?' chosen':'')+'" data-pos="'+pos+'"><span class="k">'+LET[pos]+'</span><span>'+fmt(q.o[oi])+'</span><span class="mk"></span></button>').join('');
  app.innerHTML='<div class="qtop"><button class="x" data-act="quit" aria-label="Exit">&times;</button><div class="qbar time"><i id="tb" style="width:'+Math.max(0,100*S.t/S.tmax)+'%"></i></div><span class="tm" id="tm">'+mmss(S.t)+'</span></div>'
   +'<p class="note" style="text-align:center">Question '+(S.i+1)+' of '+n+' &middot; '+(n-un)+' answered</p>'
   +'<article class="qcard"><span class="pill" style="--c:'+col(q.topic)+'">'+icon(q.topic,20)+esc(q.tt)+'</span>'+stemHTML(q)+'<h2>'+fmt(q.q)+'</h2><div class="opts">'+opts+'</div></article>'
   +'<div class="xnav"><button class="btn" data-act="xgo" data-d="-1" '+(S.i?'':'disabled')+'>Back</button>'
   +(last?'<button class="btn leaf" data-act="xfin">Finish'+(un?' ('+un+' blank)':'')+'</button>':'<button class="btn pri" data-act="xgo" data-d="1">Next</button>')+'</div>'
   +'<div class="dots">'+S.items.map((x,i)=>'<button class="dot'+(x.pick!==null?' on':'')+(i===S.i?' cur':'')+'" data-act="xjump" data-i="'+i+'" aria-label="Question '+(i+1)+'"></button>').join('')+'</div>';
}
function examPick(pos){
  const it=S.items[S.i];if(!it||S.done)return;
  const v=it.opts[pos];it.pick=(it.pick===v)?null:v;sfx.tap();examView();
}
function examGo(d){S.i=Math.max(0,Math.min(S.items.length-1,S.i+d));examView();window.scrollTo(0,0)}
function finishExam(){
  clearInterval(tick);S.done=true;touchDay();
  const rows={};let right=0;S.missed=[];
  S.items.forEach(it=>{
    const q=it.q,r=rows[q.topic]=rows[q.topic]||{t:q.tt,id:q.topic,n:0,r:0};r.n++;
    const ok=it.pick===0;
    if(ok){right++;r.r++}else S.missed.push(q);
    if(it.pick!==null){db.answered++;db.today.n++;rate(q.id,ok)}
  });
  const n=S.items.length,pct=Math.round(100*right/n);
  S.right=right;S.n=n;S.pct=pct;
  S.rows=Object.keys(rows).map(k=>rows[k]).sort((a,b)=>a.r/a.n-b.r/b.n);
  S.used=Math.min(S.tmax,Math.round((Date.now()-S.t0)/1000));
  S.xp=right*2+(pct>=70?20:5);db.xp+=S.xp;
  markPlan('mock');db.exams.push({t:Date.now(),s:pct,n:n});db.exams=db.exams.slice(-20);
  if(pct>=70&&n>=30)db.flagExam=true;
  S.lv1=lvl(db.xp);S.lv0=lvl(S.xp0);S.nb=checkBadges();save();
  nav('#/quiz');window.scrollTo(0,0);
}
function examResult(){
  const good=S.pct>=70,up=S.lv1.l>S.lv0.l,w=S.rows[0];
  const prev=db.exams.slice(0,-1).slice(-5).map(e=>e.s+'%').join(', ');
  const bars=S.rows.map(r=>{const p=Math.round(100*r.r/r.n);return '<div class="xrow"><div class="xr-h"><span>'+esc(r.t)+'</span><b>'+r.r+'/'+r.n+'</b></div><div class="pbar"><i style="width:'+p+'%;background:'+(p>=70?'var(--leaf)':p>=50?'var(--sun-d)':'var(--coral)')+'"></i></div></div>'}).join('');
  const nb=S.nb.map(b=>'<div class="chip" style="min-width:90px">'+badgeSVG(BADGES.indexOf(b),false)+'<span>'+esc(b.n)+'</span></div>').join('');
  app.innerHTML='<section class="res">'+mascot(good?'cheer':'happy',120)+'<p class="eb">Mock exam</p><h1>'+(good?'Strong paper!':S.pct>=50?'Getting there!':'Good start, keep building!')+'</h1>'
   +'<div class="big">'+S.pct+'%</div><p class="mu">'+S.right+' of '+S.n+' right &middot; time used '+mmss(S.used)+'</p>'
   +(prev?'<p class="note">Previous scores: '+prev+'</p>':'')+'</section>'
   +'<div class="stat3"><div class="chip"><b>+'+S.xp+'</b><span>XP earned</span></div><div class="chip"><b>Lv '+S.lv1.l+'</b><span>'+S.lv1.title+'</span></div><div class="chip">'+flame(26)+'<b>'+liveStreak()+'</b><span>day streak</span></div></div>'
   +(up?'<div class="lvup">Level up! You are now a '+esc(S.lv1.title)+'.</div>':'')+(nb?'<div class="newb">'+nb+'</div>':'')
   +'<h2>By topic, weakest first</h2><div class="xbars">'+bars+'</div>'
   +'<p class="note" style="text-align:center">70% is a study target I chose, not the official pass mark.</p>'
   +(S.missed.length?'<button class="btn coral" data-act="xmiss"><span>Review mistakes<small>'+S.missed.length+' questions with explanations</small></span></button>':'')
   +(w&&w.r<w.n?'<button class="btn sun" data-act="xweak" data-t="'+w.id+'"><span>Drill your weakest topic<small>'+esc(w.t)+'</small></span></button>':'')
   +'<a class="btn pri" href="#/">Back home</a>';
  if(good||up){confetti();sfx.win()}
}

/* ---------- v4 additions: daily plan and exam countdown ---------- */
function daysLeft(){
  if(!db.examDate)return null;
  const t=new Date(db.examDate+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);
  const d=Math.round((t-n)/DAY);return isNaN(d)?null:d;
}
function planTasks(){
  const d=daysLeft(),a=allQ(),due=a.filter(isDue).length,nw=weakSet().length;
  const t=[{k:'rev',t:'Revise what is due',s:due?due+' due now':'Nothing due, a practice set instead'},
           {k:'weak',t:'Fix weak spots',s:nw?nw+' missed questions':'Your weakest topic'}];
  if(d!==null&&d>=3&&d<=7)t.push({k:'mock',t:'Mini mock exam',s:'20 questions, 20 minutes'});
  else if(d===null||d<0||d>7)t.push({k:'case',t:'Case scenarios',s:'8 real-life situations'});
  return t;
}
function planDone(){const d=dayKey();return !!db.plan&&db.plan.d===d&&planTasks().every(x=>db.plan.done[x.k])}
function markPlan(k){
  const d=dayKey();if(!db.plan||db.plan.d!==d)db.plan={d:d,done:{}};
  const was=planDone();db.plan.done[k]=1;save();
  if(!was&&planDone())setTimeout(()=>toast('Daily plan complete! Well done.'),1200);
}
function planCard(){
  const d=daysLeft(),tasks=planTasks(),done=(db.plan&&db.plan.d===dayKey())?db.plan.done:{};
  const nd=tasks.filter(x=>done[x.k]).length;
  const head=(d===null||d<0)?"Today's plan":d===0?'Exam day. Breathe, you are ready.':d+' day'+(d===1?'':'s')+' to your exam';
  const note=(d!==null&&d>=1&&d<=2)?'Last stretch: no new topics. Revise, fix weak spots and rest well.':(d!==null&&d>=3&&d<=7)?'Final week: a short mock every day, then fix what it shows.':'';
  const rows=d===0?'':tasks.map(x=>'<button class="ptask'+(done[x.k]?' on':'')+'" data-act="plan" data-k="'+x.k+'"><span class="ck">'+(done[x.k]?'&#10003;':'')+'</span><span><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span></button>').join('');
  return '<section class="plan"><div class="plan-h"><div><p class="eb">Daily plan</p><h2>'+esc(head)+'</h2></div>'+(d===0?'':'<span class="plan-n">'+nd+'/'+tasks.length+'</span>')+'</div>'
   +(note?'<p class="note">'+esc(note)+'</p>':'')+rows
   +'<div class="xdate"><label for="xd">Exam date</label><input id="xd" type="date" value="'+esc(db.examDate||'')+'"><button class="lnk" data-act="xdate">Save</button></div></section>';
}
function startPlan(k){
  if(k==='mock'){startExam(20);if(S)S.plan='mock';return}
  let qs,title;
  if(k==='rev'){qs=dueSet();title='Revision';if(!qs.length){qs=practiceSet();title='Practice'}}
  else if(k==='weak'){
    qs=weakSet().slice(0,12);title='Weak spots';
    if(!qs.length){const w=topics.map(t=>({t:t,r:ready(t.questions)})).sort((x,y)=>x.r-y.r)[0];qs=shuffle(withTopic(w.t)).slice(0,10);title='Focus: '+w.t.title}
  }else{qs=shuffle(allQ().filter(q=>q.c)).slice(0,8);title='Case scenarios'}
  start(qs,title);if(S&&S.title===title)S.plan=k;
}

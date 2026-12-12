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
  const tiles=topics.map(t=>{
    const l=t.questions.filter(q=>card(q.id).b>=3).length,n=t.questions.length;
    return '<a class="tile" style="--c:'+col(t.id)+'" href="#/topic/'+t.id+'">'+icon(t.id,44)+'<b>'+esc(t.title)+'</b><span>'+l+' of '+n+' learned</span><div class="pbar"><i style="width:'+(100*l/n)+'%"></i></div></a>';
  }).join('');
  const troph=BADGES.map((b,i)=>{const got=!!db.badges[b.id];return '<button class="tr" data-act="badge" data-b="'+b.id+'" aria-label="'+esc(b.n)+(got?'':' (locked)')+'">'+badgeSVG(i,!got)+'<span>'+esc(b.n)+'</span></button>'}).join('');
  app.innerHTML=
   '<section class="hero">'+scene()+'<div class="hero-in"><div class="hero-txt"><p class="eb">KRCHN Paper 2</p><h1>'+greeting()+'!</h1><p class="bubble">'+esc(msg)+'</p></div>'+mascot(db.answered?'happy':'cheer',104)+'</div></section>'
  +'<section class="chips" aria-label="Your progress">'
  +'<div class="chip">'+flame(30)+'<b>'+live+'</b><span>day streak</span></div>'
  +'<div class="chip"><b>Lv '+L.l+'</b><span>'+L.title+'</span><div class="lvbar"><i style="width:'+(100*L.cur/L.need)+'%"></i></div></div>'
  +'<div class="chip">'+ringSVG(Math.min(1,today/GOAL))+'<b>'+Math.min(today,GOAL)+'/'+GOAL+'</b><span>today</span></div></section>'
  +'<button class="btn pri" data-act="revise" '+(todo?'':'disabled')+'><span>Revise now<small>'+(todo?todo+(todo===1?' question':' questions')+' today':'Nothing due. Practice anyway below')+'</small></span></button>'
  +'<button class="btn sun" data-act="practice"><span>Practice anyway<small>15 questions, weakest first</small></span></button>'
  +'<h2>Play</h2><div class="two">'
  +'<button class="play speed" data-act="speed">'+bolt(30)+'<b>Speed round</b><span>60 seconds. How many can you get right?</span></button>'
  +'<a class="play match" href="#/games">'+puzzle(30)+'<b>Match pairs</b><span>Link drugs, doses and signs together.</span></a></div>'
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
function quizView(){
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
    ?'<div class="fb '+(ok?'ok':'no')+'" role="status"><div class="fbh">'+mascot(ok?'cheer':'oops',54)+'<span>'+(ok?esc(it.msg):esc(it.msg)+' Answer: '+fmt(q.o[0]))+'</span></div><p>'+fmt(q.e)+'</p><a href="#/topic/'+q.topic+'">Read the topic notes</a></div>'
    :'';
  app.innerHTML='<div class="qtop"><button class="x" data-act="quit" aria-label="Exit">&times;</button>'+top+'</div>'
   +'<article class="qcard"><span class="pill" style="--c:'+col(q.topic)+'">'+icon(q.topic,20)+esc(q.tt)+(it.retry?' &middot; try again':'')+'</span>'
   +(done&&it.gain?'<span class="xpfloat">+'+it.gain+' XP</span>':'')
   +'<h2>'+fmt(q.q)+'</h2><div class="opts">'+opts+'</div></article>'+fb
   +((!speed&&done)?'<button class="btn '+(ok?'leaf':'coral')+'" data-act="next">'+(last?'Finish':'Continue')+'</button>':'');
}
function pick(pos){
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
function finish(){
  if(!S||S.done)return;
  clearInterval(tick);S.done=true;
  const speed=S.mode==='speed';
  if(speed){db.best.speed=Math.max(db.best.speed,S.right)}
  else if(S.first>0){db.xp+=20;S.xp+=20}
  if(!speed&&S.first>=10&&S.right===S.first)db.flagPerfect=true;
  S.lv1=lvl(db.xp);S.lv0=lvl(S.xp0);S.nb=checkBadges();save();
  nav('#/quiz');window.scrollTo(0,0);
}
function resultView(){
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
  if(h[0]==='topic'&&t){clearInterval(tick);topicView(t)}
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
  else if(a==='next'){advance()}
  else if(a==='quit'){clearInterval(tick);const was=M?'#/games':'#/';S=null;M=null;nav(was)}
  else if(a==='snd'){db.sound=!db.sound;save();b.textContent='Sound: '+(db.sound?'on':'off');if(db.sound)sfx.tap()}
  else if(a==='badge'){const bd=BADGES.find(x=>x.id===b.dataset.b);toast(bd.n+': '+bd.d+(db.badges[bd.id]?' (unlocked)':''))}
  else if(a==='reset'){
    if(b.dataset.sure){db=Object.assign(db,{cards:{},xp:0,streak:0,last:'',today:{d:'',n:0},badges:{},answered:0,best:{speed:0},flagPerfect:false,flagMatch3:false});save();route()}
    else{b.dataset.sure='1';b.textContent='Tap again to erase everything'}
  }
});
window.addEventListener('hashchange',route);
(async()=>{
  try{
    const ids=await (await fetch('data/index.json')).json();
    topics=await Promise.all(ids.map(async id=>{
      const t=await (await fetch('data/'+id+'.json')).json();
      t.id=id;t.questions.forEach((q,i)=>q.id=id+'-'+i);return t}));
    route();
  }catch(e){app.innerHTML='<p>Could not load content: '+esc(e)+'</p>'}
})();

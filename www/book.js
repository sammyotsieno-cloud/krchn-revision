'use strict';
/* KRCHN Revision Book: cover, binding, tabs, settings, contents page */
db.set=Object.assign({name:'',theme:'system',idle:5,size:'m'},db.set||{});
const SIZES={s:'93.75%',m:'100%',l:'113%'};
const root=document.documentElement;
const dark=()=>db.set.theme==='dark'||(db.set.theme==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
function applyPrefs(){
  if(db.set.theme==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',db.set.theme);
  root.style.fontSize=SIZES[db.set.size]||'100%';
  let m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark()?'#030D09':'#0B3A2B';
}
applyPrefs();
if(window.matchMedia)try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyPrefs)}catch(e){}

/* ---------- artwork (original) ---------- */
function emblem(size){
  return '<svg class="emb" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" aria-hidden="true">'
  +'<circle cx="50" cy="50" r="46" fill="none" stroke="#D8B867" stroke-width="2.5"/><circle cx="50" cy="50" r="40" fill="none" stroke="#D8B867" stroke-width="1" stroke-dasharray="2 4"/>'
  +'<path d="M50 70c-8-6-20-8-30-6V36c10-2 22 0 30 6 8-6 20-8 30-6v28c-10-2-22 0-30 6z" fill="#F6F1E3"/>'
  +'<path d="M50 42v28" stroke="#0B3A2B" stroke-width="2"/>'
  +'<path d="M50 14v18M41 23h18" stroke="#C65D3E" stroke-width="5" stroke-linecap="round"/>'
  +'<path d="M27 50h14M27 56h12M59 50h14M61 56h12" stroke="#7FA394" stroke-width="2" stroke-linecap="round"/></svg>';
}
function scenes(k){
  const base='<svg viewBox="0 0 200 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  if(k==='rev')return base+'<rect width="200" height="104" fill="#E9F0DD"/><rect y="78" width="200" height="26" fill="#8B5A2E"/><rect x="0" y="74" width="200" height="6" fill="#A87340"/>'
   +'<rect x="132" y="22" width="44" height="34" rx="3" fill="#F6F1E3" stroke="#8B5A2E" stroke-width="3"/><path d="M138 32h32M138 40h24M138 48h28" stroke="#7FA394" stroke-width="3" stroke-linecap="round"/>'
   +'<path d="M30 74V40l16-14" stroke="#0F2F25" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 20l22 8-8 14z" fill="#D9A93E"/><circle cx="52" cy="48" r="20" fill="#D9A93E" opacity=".18"/>'
   +'<path d="M70 74c10-6 24-8 36-4v-14c-12-4-26-2-36 4z" fill="#F6F1E3" stroke="#0B3A2B" stroke-width="2.5"/><path d="M106 70c12-4 26-2 36 4V60c-10-6-24-8-36-4" fill="#FFFCF2" stroke="#0B3A2B" stroke-width="2.5"/>'
   +'<rect x="150" y="62" width="22" height="16" rx="3" fill="#C65D3E"/><path d="M154 62c-2-8 6-8 4-14M162 62c-2-8 6-8 4-14" stroke="#C65D3E" stroke-width="2" fill="none" opacity=".6"/></svg>';
  if(k==='exam')return base+'<rect width="200" height="104" fill="#F3DDD0"/><rect x="48" y="12" width="104" height="86" rx="8" fill="#FFFCF2" stroke="#8B5A2E" stroke-width="4"/><rect x="82" y="6" width="36" height="14" rx="5" fill="#0B3A2B"/>'
   +'<path d="M62 38h12M62 54h12M62 70h12" stroke="#C65D3E" stroke-width="3.5" stroke-linecap="round"/><path d="M82 38h52M82 54h44M82 70h50" stroke="#7FA394" stroke-width="3.5" stroke-linecap="round"/><path d="m60 52 4 4 8-9" stroke="#0B3A2B" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>';
  return base+'<rect width="200" height="104" fill="#DDE8EA"/><rect x="40" y="26" width="52" height="52" rx="8" fill="#FFFCF2" stroke="#4F7280" stroke-width="3.5"/><circle cx="56" cy="42" r="5" fill="#C65D3E"/><circle cx="76" cy="62" r="5" fill="#C65D3E"/><circle cx="76" cy="42" r="5" fill="#0B3A2B"/><circle cx="56" cy="62" r="5" fill="#0B3A2B"/>'
   +'<path d="M112 34h26a8 8 0 0 1 0 16h-6v6a8 8 0 0 1-16 0v-6h-4z" fill="#D9A93E" stroke="#8B5A2E" stroke-width="3" stroke-linejoin="round"/><path d="M134 66l18 14-6-22z" fill="#6F8F98"/></svg>';
}
const TABI={
 c:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
 h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6zM12 6v13"/></svg>',
 g:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M15 6h6M6 15v6"/></svg>',
 w:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 1 2 0-3 1-5 2-8z"/></svg>',
 s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/></svg>'
};
const GEAR=TABI.s;

/* ---------- cover ---------- */
const cover=document.createElement('div');
cover.id='cover';cover.className='cover';cover.setAttribute('role','button');cover.tabIndex=0;cover.setAttribute('aria-label','KRCHN revision book. Tap to open.');
function coverHTML(){
  const n=(db.set.name||'').trim();
  return emblem(96)+'<h1>KRCHN<small>revision book</small></h1><p class="sub">Notes &middot; Quizzes &middot; Memory games</p>'
   +(n?'<p class="sub" style="margin-top:14px">This book belongs to<br><span style="font-family:var(--script);font-size:1.7rem;letter-spacing:0;text-transform:none;color:#D8B867">'+esc(n)+'</span></p>':'')
   +'<p class="tap">TAP TO OPEN</p>';
}
cover.innerHTML=coverHTML();
document.body.appendChild(cover);
let lastAct=Date.now(),isOpen=false;
function openBook(){
  if(isOpen)return;isOpen=true;lastAct=Date.now();
  cover.classList.add('opening');
  setTimeout(()=>{if(isOpen){cover.hidden=true}},980);
  try{if(db.sound&&typeof sfx!=='undefined')sfx.tap()}catch(e){}
}
function closeBook(){
  if(!isOpen)return;isOpen=false;
  cover.innerHTML=coverHTML();
  cover.hidden=false;cover.classList.add('opening','notrans');
  void cover.offsetWidth;cover.classList.remove('notrans');cover.classList.remove('opening');
}
cover.addEventListener('click',openBook);
cover.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBook()}});
['pointerdown','keydown','touchstart','scroll','click'].forEach(ev=>window.addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
function idleCheck(){
  const m=+db.set.idle;if(!isOpen||!m)return;
  if(Date.now()-lastAct>=m*60000)closeBook();
}
setInterval(idleCheck,5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)idleCheck()});

/* ---------- tab bar ---------- */
const tabs=document.createElement('nav');tabs.id='tabs';tabs.setAttribute('aria-label','Book sections');
tabs.innerHTML='<a href="#/" data-k="c">'+TABI.c+'Contents</a><a href="#/chapters" data-k="h">'+TABI.h+'Chapters</a><a href="#/games" data-k="g">'+TABI.g+'Games</a><a href="#/weak" data-k="w">'+TABI.w+'Weak</a><a href="#/settings" data-k="s">'+TABI.s+'Settings</a>';
document.body.appendChild(tabs);
function bookChrome(h){
  const k=h[0];
  const inGame=(k==='quiz'&&S)||(k==='match'&&M);
  tabs.hidden=!!inGame;
  const on=k==='topic'||k==='chapters'?'h':k==='games'?'g':k==='weak'?'w':k==='settings'?'s':(k===''||k==='quiz'||k==='match')?'c':'c';
  tabs.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.k===on));
}

/* ---------- contents (home) ---------- */
function ringSVG(p){
  const r=22,c=2*Math.PI*r;
  return '<svg class="ring" width="52" height="52" viewBox="0 0 56 56" aria-hidden="true"><circle class="rg-bg" cx="28" cy="28" r="'+r+'" fill="none" stroke-width="7"/>'
   +'<circle class="'+(p>=1?'rg-ok':'rg-fg')+'" cx="28" cy="28" r="'+r+'" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-p)).toFixed(1)+'" transform="rotate(-90 28 28)"/>'
   +(p>=1?'<path class="rg-ok" d="m19 28 6 6 12-12" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';
}
function greeting(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
function dateLine(){return new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}).toUpperCase()}
function trow(act,title,sub,right,extra){
  return '<button class="toc" data-act="'+act+'"'+(extra||'')+'><span class="t">'+title+'<i></i></span><span class="r">'+right+'</span><span class="s">'+sub+'</span></button>';
}
function tlink(href,title,sub,right){
  return '<a class="toc" href="'+href+'"><span class="t">'+title+'<i></i></span><span class="r">'+right+'</span><span class="s">'+sub+'</span></a>';
}
function chapRow(t,n){
  const l=t.questions.filter(q=>card(q.id).b>=3).length,p=Math.round(100*ready(t.questions));
  return '<a class="toc ch" style="--c:'+col(t.id)+'" href="#/topic/'+t.id+'"><span class="ticon">'+icon(t.id,38)+'</span><span class="t">'+esc(t.title)+'</span><span class="r">'+p+'%</span><span class="s">Chapter '+n+' &middot; '+l+'/'+t.questions.length+' learned</span><span class="pbar"><i style="width:'+p+'%"></i></span></a>';
}
function home(){
  const a=allQ(),due=a.filter(isDue).length,fresh=a.filter(isNew).length,learned=a.filter(q=>card(q.id).b>=3).length;
  const todo=Math.min(SESSION_MAX,due+Math.min(fresh,NEW_MAX));
  const L=lvl(db.xp),k=dayKey(),today=db.today.d===k?db.today.n:0,live=liveStreak();
  const nc=a.filter(q=>q.c).length,nw=weakSet().length,nm=(db.set.name||'').trim();
  const msg=!db.answered?'Open a chapter or tap Revise now to begin.':today>=GOAL?'Daily goal done. Fancy a bonus round?':due?(due+' question'+(due===1?'':'s')+' ready to review.'):'All caught up. Try a game while you wait.';
  const ex=db.exams||[],last=ex.length?ex[ex.length-1]:null,en=Math.min(typeof EXAM_N!=='undefined'?EXAM_N:40,a.length);
  const room=(act,cls,k,t,s,dis)=>'<button class="room '+cls+'" data-act="'+act+'"'+(dis?' disabled':'')+'>'+scenes(k)+'<span class="cap"><div><b>'+t+'</b><small>'+s+'</small></div><span class="go">&rsaquo;</span></span></button>';
  const tools=
    trow('revise','Revise now',todo?todo+' due today':'nothing due',todo||'-',todo?'':' disabled')
   +trow('practice','Practice anyway','15 questions, weakest first','15')
   +trow('exam','Mock exam',en+' questions, timed'+(last?' &middot; last '+last.s+'%':''),en)
   +trow('speed','Speed round','60 seconds on the clock','60s')
   +tlink('#/games','Match pairs','Link drugs, doses and signs','&rsaquo;')
   +trow('cases','Case scenarios',nc?'Real-life situations':'Coming soon',nc||'-',nc?'':' disabled')
   +tlink('#/weak','Weak spots',nw?nw+' to fix':'Missed questions land here',nw||'-');
  const papers={};topics.forEach(t=>{(papers[t.paper||0]=papers[t.paper||0]||[]).push(t)});
  const keys=Object.keys(papers).sort();let n=0;
  const chapters=keys.map(p=>{
    const hd=p==='0'?(keys.length>1?'Other chapters':'Chapters'):'Paper '+p;
    return '<h2 class="part">'+hd+'</h2>'+papers[p].map(t=>chapRow(t,++n)).join('');
  }).join('');
  const troph=BADGES.map((b,i)=>{const got=!!db.badges[b.id];return '<button class="tr" data-act="badge" data-b="'+b.id+'" aria-label="'+esc(b.n)+(got?'':' (locked)')+'">'+badgeSVG(i,!got)+'<span>'+esc(b.n)+'</span></button>'}).join('');
  app.innerHTML=
   '<header class="pghead">'+emblem(54)+'<div class="pgh-t"><h1>'+greeting()+(nm?', '+esc(nm):'')+'</h1><span class="mono">KRCHN revision book &middot; '+dateLine()+'</span></div><a class="iconbtn" href="#/settings" aria-label="Settings">'+GEAR+'</a></header>'
  +'<hr class="dash"><p class="margin">'+esc(msg)+'</p>'
  +'<section class="chips" aria-label="Your progress">'
  +'<div class="chip">'+flame(28)+'<b>'+live+'</b><span>day streak</span></div>'
  +'<div class="chip"><b>Lv '+L.l+'</b><span>'+L.title+'</span><div class="lvbar"><i style="width:'+(100*L.cur/L.need)+'%"></i></div></div>'
  +'<div class="chip">'+ringSVG(Math.min(1,today/GOAL))+'<b>'+Math.min(today,GOAL)+'/'+GOAL+'</b><span>today</span></div></section>'
  +readyCard(a)+planCard()
  +'<section class="frame" aria-label="Quick ways in">'+room('revise','wide','rev','Revise now',todo?todo+' due today':'nothing due',!todo)+room('exam','','exam','Mock exam',en+' questions')+room('speed','','play','Play','speed round')+'</section>'
  +'<h2 class="part">Contents</h2><div id="tools">'+tools+'</div>'
  +'<div id="chapters">'+chapters+'</div>'
  +'<h2 class="part">Trophies</h2><div class="trophies">'+troph+'</div>'
  +'<p class="note" style="text-align:center">'+learned+' of '+a.length+' questions learned. '+db.xp+' XP earned.</p>';
}

/* ---------- settings ---------- */
function seg(key,opts){return '<div class="seg" role="group">'+opts.map(o=>'<button data-set="'+key+'" data-v="'+o[0]+'" class="'+(String(db.set[key])===String(o[0])?'on':'')+'" aria-pressed="'+(String(db.set[key])===String(o[0]))+'">'+o[1]+'</button>').join('')+'</div>'}
function settingsView(){
  app.innerHTML='<header class="pghead">'+emblem(54)+'<div class="pgh-t"><h1>Settings</h1><span class="mono">Make the book yours</span></div></header><hr class="dash">'
  +'<section class="set"><h2>Your name</h2><p>Shown in the greeting and on the cover.</p><label class="mono" for="nm">Name</label><input id="nm" type="text" maxlength="24" autocomplete="given-name" placeholder="Write your name here" value="'+esc(db.set.name)+'"></section>'
  +'<section class="set"><h2>Appearance</h2><p>System follows your phone.</p>'+seg('theme',[['system','System'],['light','Light'],['dark','Dark']])
   +'<label class="mono">Text size</label>'+seg('size',[['s','Small'],['m','Medium'],['l','Large']])+'</section>'
  +'<section class="set"><h2>Close the book</h2><p>When you stop using the app for this long, the book closes and shows the cover.</p>'+seg('idle',[[0,'Never'],[1,'1 min'],[2,'2 min'],[5,'5 min'],[10,'10 min'],[15,'15 min']])+'</section>'
  +'<section class="set"><h2>Exam date</h2><p>Sets how many days are left on your daily plan.</p><input id="xd" type="date" value="'+esc(db.examDate||'')+'"><button class="btn pri" data-act="xdate">Save date</button></section>'
  +'<section class="set"><h2>Sound and progress</h2><button class="btn" data-act="snd">Sound: '+(db.sound?'on':'off')+'</button><button class="btn" data-act="reset">Reset all progress</button></section>'
  +'<p class="note" style="text-align:center">KRCHN revision book. Draft notes, check them against your lecturers.</p>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-set]');if(!b)return;
  const k=b.dataset.set;db.set[k]=(k==='idle')?+b.dataset.v:b.dataset.v;save();applyPrefs();settingsView();lastAct=Date.now();
});
document.addEventListener('input',e=>{if(e.target.id==='nm'){db.set.name=e.target.value.trim();save()}});

/* ---------- Android back button: confirm before leaving ---------- */
const exitBox=document.createElement('div');exitBox.id='exitbox';exitBox.hidden=true;exitBox.setAttribute('role','dialog');exitBox.setAttribute('aria-modal','true');exitBox.setAttribute('aria-labelledby','exh');
exitBox.innerHTML='<div class="exit"><h2 id="exh">Close the book?</h2><p>Your progress is saved. Do you want to leave the app?</p><div class="exrow"><button class="btn" data-ex="stay">Keep reading</button><button class="btn pri" data-ex="go">Exit</button></div></div>';
document.body.appendChild(exitBox);
function exitApp(){const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.exitApp)A.exitApp();else try{window.close()}catch(e){}}
exitBox.addEventListener('click',e=>{const b=e.target.closest('[data-ex]');if(b){if(b.dataset.ex==='go')exitApp();else exitBox.hidden=true;return}if(e.target===exitBox)exitBox.hidden=true});
function onBack(){
  if(!exitBox.hidden){exitBox.hidden=true;return}
  if(isOpen){
    const q=document.querySelector('[data-act=quit]');
    if(q){q.click();return}
    const h=location.hash.replace(/^#\/?/,'');
    if(h&&h!=='/'){nav('#/');return}
  }
  exitBox.hidden=false;
}
try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.addListener)A.addListener('backButton',onBack)}catch(e){}

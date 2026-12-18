'use strict';
const app=document.getElementById('app');
const KEY='krchn-v2',DAY=864e5,GAP=[0,1,3,7,14,30],NEW_MAX=10,SESSION_MAX=20,GOAL=10,LET=['A','B','C','D','E'];
const TCOL={imm:'#0F8FA0',anc:'#E5484D',pnc:'#E8940C',child:'#7C5CFF',inf:'#178A52',rh:'#D6408A',epi:'#3B82F6',phc:'#0E9F8E',env:'#1E88D8',ncd:'#F06A1D',mgt:'#5B6B7B',ment:'#8B5CF6',nut:'#65A30D',soc:'#0891B2',res:'#B45309',law:'#334155',theatre:'#0D9488',icu:'#1D4ED8',medsurg:'#C2410C',gyn:'#BE185D',couns:'#CA8A04',chn:'#15803D',hbc:'#9A3412',tl:'#4338CA'};
const col=id=>TCOL[id]||'#0F8FA0';
let db={cards:{},xp:0,streak:0,last:'',today:{d:'',n:0},badges:{},answered:0,sound:true,best:{speed:0}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');db=Object.assign(db,r);db.badges=db.badges||{};db.best=db.best||{speed:0};db.exams=db.exams||[];db.today=db.today||{d:'',n:0}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
let topics=[],S=null,M=null,tick=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
const withTopic=t=>t.questions.map(q=>Object.assign({},q,{topic:t.id,tt:t.title}));
const allQ=()=>topics.flatMap(withTopic);
const card=id=>db.cards[id]||{b:0,d:0};
const isDue=q=>{const c=db.cards[q.id];return !!c&&c.d<=Date.now()};
const isNew=q=>!db.cards[q.id];
const dayKey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function touchDay(){
  const k=dayKey();
  if(db.today.d!==k)db.today={d:k,n:0};
  if(db.last!==k){const y=dayKey(new Date(Date.now()-DAY));db.streak=db.last===y?db.streak+1:1;db.last=k}
}
function liveStreak(){const k=dayKey(),y=dayKey(new Date(Date.now()-DAY));return(db.last===k||db.last===y)?db.streak:0}
const TITLES=['Student Nurse','Intern Nurse','Staff Nurse','Senior Nurse','Nursing Officer','Matron'];
function lvl(xp){let l=1,need=120,cur=xp;while(cur>=need){cur-=need;l++;need=120+30*(l-1)}return{l:l,cur:cur,need:need,title:TITLES[Math.min(l-1,TITLES.length-1)]}}
function dueSet(){
  const a=allQ();
  const due=a.filter(isDue).sort((x,y)=>card(x.id).b-card(y.id).b).slice(0,SESSION_MAX);
  const fresh=shuffle(a.filter(isNew)).slice(0,Math.max(0,Math.min(NEW_MAX,SESSION_MAX-due.length)));
  return shuffle(due.concat(fresh));
}
function practiceSet(){
  const a=allQ().sort((x,y)=>card(x.id).b-card(y.id).b);
  return shuffle(a.slice(0,Math.min(40,a.length))).slice(0,15);
}
function rate(id,ok){
  const c=card(id);
  if(ok){c.b=Math.min(5,c.b+1);c.d=Date.now()+GAP[c.b]*DAY}
  else{c.b=1;c.d=Date.now()+10*60*1000;c.m=(c.m||0)+1}
  db.cards[id]=c;
}
const BADGES=[
  {id:'start',n:'First steps',d:'Answer your first question',ok:()=>db.answered>=1},
  {id:'fifty',n:'Fifty strong',d:'Answer 50 questions',ok:()=>db.answered>=50},
  {id:'hundred',n:'Centurion',d:'Answer 100 questions',ok:()=>db.answered>=100},
  {id:'streak3',n:'On a roll',d:'Study 3 days in a row',ok:()=>db.streak>=3},
  {id:'streak7',n:'Week warrior',d:'Study 7 days in a row',ok:()=>db.streak>=7},
  {id:'topic',n:'Topic master',d:'Learn every question in one topic',ok:()=>topics.some(t=>t.questions.length&&t.questions.every(q=>card(q.id).b>=3))},
  {id:'perfect',n:'Flawless',d:'Score 100% in a quiz of 10 or more',ok:()=>!!db.flagPerfect},
  {id:'speed',n:'Speedy',d:'Get 10 right in one speed round',ok:()=>db.best.speed>=10},
  {id:'match',n:'Matchmaker',d:'Win a match game with 3 stars',ok:()=>!!db.flagMatch3},
  {id:'lvl5',n:'Level 5',d:'Reach level 5',ok:()=>lvl(db.xp).l>=5},
  {id:'exam',n:'Exam ready',d:'Score 70% or more in a mock exam',ok:()=>!!db.flagExam},
  {id:'half',n:'Halfway there',d:'Reach 50% exam readiness',ok:()=>topics.length>0&&ready(allQ())>=.5}
];
function checkBadges(){
  const got=[];
  BADGES.forEach(b=>{if(!db.badges[b.id]&&b.ok()){db.badges[b.id]=Date.now();got.push(b)}});
  if(got.length){save();got.forEach((b,i)=>setTimeout(()=>toast('Trophy unlocked: '+b.n),900+i*1900))}
  return got;
}
let ac=null;
function beep(f,d,type,v,delay){
  if(!db.sound)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+(delay||0);
    o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(v||.07,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);
    o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d+.02);
  }catch(e){}
}
const sfx={
  ok(){beep(660,.12);beep(880,.18,'sine',.07,.09)},
  no(){beep(200,.28,'triangle',.09)},
  win(){[523,659,784,1047].forEach((f,i)=>beep(f,.2,'sine',.07,i*.12))},
  tap(){beep(480,.05,'sine',.05)}
};
const buzz=p=>{try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}};
function toast(msg){
  const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);
  setTimeout(()=>t.classList.add('out'),2200);setTimeout(()=>t.remove(),2700);
}
function confetti(){
  try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
  const w=document.createElement('div');w.className='fx';
  const cs=['#FFC83D','#E5484D','#0F8FA0','#2FB170','#7C5CFF','#E8508F'];
  for(let i=0;i<44;i++){const s=document.createElement('i');
    s.style.cssText='left:'+(Math.random()*100)+'%;background:'+cs[i%cs.length]+';animation-delay:'+(Math.random()*.6)+'s;animation-duration:'+(1.8+Math.random()*1.4)+'s;transform:rotate('+(Math.random()*360)+'deg)';
    w.appendChild(s)}
  document.body.appendChild(w);setTimeout(()=>w.remove(),3800);
}
function nav(h){if(location.hash===h)route();else location.hash=h}

/* ---- v3 additions: readiness, weak spots, exam set, note finder ---- */
const RW=[0,.3,.5,.8,.95,1];
function qReady(q){const c=db.cards[q.id];if(!c)return 0;let w=RW[Math.min(5,c.b)];if(c.d<=Date.now()&&c.b>=3)w*=.85;return w}
function ready(qs){return qs.length?qs.reduce((s,q)=>s+qReady(q),0)/qs.length:0}
function readyLabel(p){return p<.25?'Just starting':p<.5?'Building':p<.8?'Getting there':'Exam ready'}
function weakSet(){return allQ().filter(q=>{const c=db.cards[q.id];return c&&c.m>0&&c.b<3}).sort((x,y)=>(card(y.id).m-card(x.id).m)||(card(x.id).b-card(y.id).b))}
const EXAM_N=40;
function examSet(n){
  const per=topics.map(t=>shuffle(withTopic(t))),out=[];let k=0;
  while(out.length<n&&per.some(a=>a.length)){const a=per[k%per.length];if(a.length)out.push(a.pop());k++}
  return shuffle(out);
}
const STOP=new Set('the and for with that this these those from which what when who how not does did can may must should will would have has had than then into over under per after before during between more most less only also any all each both either other such their they them you your are was were its'.split(' '));
const toks=s=>(String(s).toLowerCase().replace(/\*\*/g,' ').match(/[a-z0-9]{3,}/g)||[]).filter(w=>!STOP.has(w));
const secIdx={};
function secIndex(t){
  if(secIdx[t.id])return secIdx[t.id];
  const secs=t.notes.map(n=>{const m=new Map();
    toks([].concat(n.body||[],n.why||[]).join(' ')+' '+(n.case||'')+' '+(n.trap||'')).forEach(x=>m.set(x,1));
    toks(n.h).forEach(x=>m.set(x,2));return m});
  const df=new Map();secs.forEach(m=>m.forEach((_,k)=>df.set(k,(df.get(k)||0)+1)));
  return secIdx[t.id]={secs:secs,df:df,n:secs.length};
}
function secFor(q){
  const t=topics.find(x=>x.id===q.topic);if(!t||!t.notes||!t.notes.length)return null;
  const ix=secIndex(t),qs=new Set(toks(q.q+' '+(q.c||'')+' '+q.o[0]+' '+q.e));
  let best=-1,bs=0;
  ix.secs.forEach((m,i)=>{let s=0;qs.forEach(w=>{if(m.has(w))s+=Math.log(1+ix.n/ix.df.get(w))*m.get(w)});if(s>bs){bs=s;best=i}});
  return bs>=3&&best>=0?{i:best,h:t.notes[best].h}:null;
}

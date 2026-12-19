/* Ground School app shell: today, feed, courses, practice, profile, lesson player, video player.
   Content lives in content/*.js. Figures live in figures.js. Narration lives in audio/. */
(function(){
'use strict';
var GS=window.GS;
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var TOPICS={aero:'Aerospace',ee:'Electrical',me:'Mechanical',sea:'Maritime',ppl:'Private Pilot',comp:'Computer Engineering',fe:'FE Mechanical',chem:'Chemistry & Nano',fin:'Finance',phil:'Philosophy',six:'Six Sigma',lead:'Leadership',int:'Interview Prep',lit:'Books & Ideas',hist:'History',math:'Math',fuel:'Fuel'};
var TYPES={video:'Video',fact:'Fact',story:'Story',quiz:'Quick check',quote:'Passage',word:'Word',eq:'Equation',carousel:'Swipe through',fuel:'Fuel'};
var STACK=12, KEY='groundschool.v1', GAPS=[1,3,7,14,30];
function tc(t){return 'var(--'+(t==='sea'?'sea-t':t)+')'}
function tint(t){return '--tc:'+tc(t)+';--soft:var(--'+t+'-soft)'}

/* ---------- saved state (this browser only) ---------- */
function fresh(){return {done:{},seen:{},saved:{},quiz:{},days:{},xp:0,track:'aero',rev:{},vids:{},newl:{}}}
var S=fresh();
try{var raw=localStorage.getItem(KEY); if(raw){var o=JSON.parse(raw); for(var k in o) S[k]=o[k]}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function dayKey(back){var d=new Date(); d.setDate(d.getDate()-(back||0)); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function streak(){var n=0,i=S.days[dayKey(0)]?0:1; while(S.days[dayKey(i)]){n++;i++} return n}
function addXP(n){S.xp+=n; S.days[dayKey(0)]=(S.days[dayKey(0)]||0)+n; save(); paintStreak()}

/* ---------- content index ---------- */
var LESSONS={}, ORDER=[], QS={};
GS.tracks.forEach(function(t){var n=0; t.units.forEach(function(u){u.lessons.forEach(function(l){l.key=t.id+'/'+l.id; l.track=t; l.unit=u; l.num=++n; if(GS.deep[l.key]){l.cards=l.cards.concat(GS.deep[l.key].map(function(c){c.deep=true; return c}))} var fm=GS.figs&&GS.figs[l.key]; if(fm) l.cards.forEach(function(c,i){var f=fm[i]; if(f&&!c.fig){c.fig=f; if(f.cap&&!c.cap) c.cap=f.cap}}); LESSONS[l.key]=l; ORDER.push(l.key); l.qs.forEach(function(q,i){QS[l.key+'#'+i]={q:q,track:t,lesson:l}})})})});
Object.keys(GS.bank).forEach(function(id){var t=GS.tracks.filter(function(x){return x.id===id})[0]; GS.bank[id].forEach(function(q,i){QS[id+'/bank#'+i]={q:q,track:t}})});
var POSTS={}; GS.posts.forEach(function(p){POSTS[p.id]=p});
function trackOf(id){return GS.tracks.filter(function(x){return x.id===id})[0]}
function nextLesson(trackId){
  var keys=ORDER.filter(function(k){return !trackId||LESSONS[k].track.id===trackId}), i;
  if(!trackId){var pl=nextInPlan(); if(pl) return pl}
  for(i=0;i<keys.length;i++) if(!S.done[keys[i]]) return LESSONS[keys[i]];
  return null;
}
function mins(l){return Math.max(3,Math.round((l.cards.length*28+l.qs.length*32)/60))}
function dueList(){var t=dayKey(0); return Object.keys(S.rev).filter(function(id){return QS[id]&&S.rev[id].due<=t})}
function newToday(){return S.newl.d===dayKey(0)?S.newl.n:0}

/* ---------- text helpers ---------- */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tex(src,display){
  if(window.katex){try{return window.katex.renderToString(src,{displayMode:!!display,throwOnError:false,strict:false})}catch(e){}}
  return '<code class="tex">'+esc(src)+'</code>';
}
function rich(s){
  if(s==null) return '';
  return String(s).split(/(\$[^$]+\$)/).map(function(p){
    if(p.length>2&&p.charAt(0)==='$'&&p.charAt(p.length-1)==='$') return tex(p.slice(1,-1),false);
    return esc(p).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
  }).join('');
}
function plain(s){return String(s||'').replace(/\$[^$]+\$/g,' ').replace(/\*/g,'')}
function clock(s){s=Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
var ICON={
  today:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  feed:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 9h6M9 13h6"/>',
  courses:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
  practice:'<path d="M20 12a8 8 0 1 1-2.8-6.1"/><path d="M20 4v4.5h-4.5"/>',
  you:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.200 1.900 7 5.500"/>',
  search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.6-4.6"/>',
  sun:'<circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.100 2.100M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100"/>',
  save:'<path d="M7 4h10v16l-5-4-5 4z"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  back:'<path d="M14 6l-6 6 6 6"/>', next:'<path d="M10 6l6 6-6 6"/>',
  play:'<path d="M8.500 5.500v13l10.500-6.500z"/>', pause:'<path d="M8 5.500h3v13H8zM13 5.500h3v13h-3z"/>', replay:'<path d="M5 12a7 7 0 1 0 2.300-5.200" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4.500 4v4.500H9" fill="none" stroke="currentColor" stroke-width="2"/>'
};
function ic(n,sz,sw){sz=sz||24; return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>'}
function figHTML(f,cap,ext){return '<div class="fig" data-fig="'+esc(JSON.stringify(f))+'"'+(ext?' data-ext="'+ext+'"':'')+'>'+(cap?'<div class="fig-cap">'+rich(cap)+'</div>':'')+'</div>'}
function defsHTML(d){return d&&d.length?'<dl class="defs">'+d.map(function(x){return '<dt>'+tex(x[0])+'</dt><dd>'+rich(x[1])+'</dd>'}).join('')+'</dl>':''}

/* ---------- figures lifecycle ---------- */
var live={main:[],player:[],sheet:[]};
function mountFigs(root,slot){
  $$('.fig[data-fig]',root).forEach(function(el){
    if(el.dataset.on) return; el.dataset.on='1'; var st=null;
    if(el.dataset.ext){st=el._st={}; applyScene(POSTS[el.dataset.ext],st,0,0)}
    live[slot].push(window.FIG.mount(el,JSON.parse(el.dataset.fig),st));
  });
}
function killFigs(slot){live[slot].forEach(function(h){h&&h.destroy&&h.destroy()}); live[slot]=[]}

/* ---------- video player ---------- */
var V=null;
function vidInfo(p){
  var a=GS.audio[p.id]; if(a&&a.marks.length===p.scenes.length) return a;
  var t=0.3, m=p.scenes.map(function(s){var d=s.say.split(/\s+/).length/2.6+0.4, r=[t,t+d]; t+=d+0.45; return r});
  return {src:null,marks:m,dur:t};
}
function applyScene(p,st,i,u){
  var sc=p.scenes[i].p||{}, e=u<0?0:u>1?1:u; e=e*e*(3-2*e);
  for(var k in sc){var v=sc[k]; st[k]=Array.isArray(v)?v[0]+(v[1]-v[0])*e:v}
}
function videoHTML(p){
  var info=vidInfo(p);
  return '<div class="vid" data-vid="'+p.id+'">'+figHTML(Object.assign({},p.fig,{h:view.clientHeight&&view.clientHeight<600?150:188}),null,p.id)+'<p class="vid-cap" aria-live="off">'+esc(p.body)+'</p><div class="vid-ctl"><button class="play" data-vplay="1" aria-label="Play narrated video">'+ic('play',24)+'</button><div class="vid-bar"><i></i></div><span class="vid-time">'+clock(info.dur)+'</span></div></div>';
}
function stopVideo(reset){
  if(!V) return; cancelAnimationFrame(V.raf); if(V.audio){try{V.audio.pause()}catch(e){}}
  var btn=$('.play',V.root); if(btn){btn.innerHTML=ic(reset?'replay':'play',24); btn.setAttribute('aria-label',reset?'Replay':'Play narrated video')}
  if(reset){$('.vid-time',V.root).textContent=clock(V.info.dur)}
  V=null;
}
function playVideo(root){
  if(V&&V.root===root){
    if(V.playing){V.playing=false; V.at=V.now(); if(V.audio&&!V.silent) V.audio.pause(); cancelAnimationFrame(V.raf); $('.play',root).innerHTML=ic('play',24)}
    else {V.playing=true; V.t0=performance.now()-V.at*1000; if(V.audio&&!V.silent) V.audio.play().catch(function(){V.silent=true}); $('.play',root).innerHTML=ic('pause',24); V.raf=requestAnimationFrame(vframe)}
    return;
  }
  stopVideo();
  var p=POSTS[root.dataset.vid], info=vidInfo(p), fig=$('.fig',root);
  V={root:root,p:p,info:info,st:fig._st||{},playing:true,silent:!info.src,t0:performance.now(),at:0,cap:$('.vid-cap',root),bar:$('.vid-bar i',root),time:$('.vid-time',root),idx:-1};
  V.now=function(){return V.audio&&!V.silent?V.audio.currentTime:(performance.now()-V.t0)/1000};
  if(info.src){
    try{V.audio=new Audio(info.src); V.audio.preload='auto'; var mine=V; V.audio.play().catch(function(){mine.silent=true; mine.t0=performance.now()})}catch(e){V.silent=true}
  }
  $('.play',root).innerHTML=ic('pause',24); $('.play',root).setAttribute('aria-label','Pause');
  V.raf=requestAnimationFrame(vframe);
}
function vframe(){
  if(!V||!V.playing) return;
  var T=V.now(), m=V.info.marks, i=0, j;
  for(j=0;j<m.length;j++) if(T>=m[j][0]-0.05) i=j;
  applyScene(V.p,V.st,i,(T-m[i][0])/Math.max(0.2,m[i][1]-m[i][0]));
  if(i!==V.idx){V.idx=i; V.cap.textContent=V.p.scenes[i].say}
  V.bar.style.width=Math.min(100,T/V.info.dur*100)+'%'; V.time.textContent=clock(V.info.dur-T);
  if(T>=V.info.dur||(V.audio&&!V.silent&&V.audio.ended)){
    var id=V.p.id; V.bar.style.width='100%'; stopVideo(true);
    if(!S.vids[id]){S.vids[id]=dayKey(0); addXP(3)}
    return;
  }
  V.raf=requestAnimationFrame(vframe);
}

/* ---------- shell ---------- */
var view=$('#view'), sub=$('#sub'), tabsEl=$('#tabs'), player=$('#player'), sheet=$('#sheet');
var TABS=[['today','Today'],['feed','Feed'],['courses','Courses'],['practice','Practice'],['you','You']], tab='today';
function paintTabs(){tabsEl.innerHTML=TABS.map(function(t){return '<button data-tab="'+t[0]+'"'+(t[0]===tab?' aria-current="page"':'')+'>'+ic(t[0])+'<span>'+t[1]+'</span></button>'}).join('')}
function paintStreak(){var n=streak(); $('#streak').innerHTML=ic('sun',18)+'<span>'+n+' day'+(n===1?'':'s')+'</span>'}
function go(t,keep){
  tab=t; stopVideo(); killFigs('main'); if(seenIO){seenIO.disconnect(); seenIO=null}
  view.className=t; view.scrollTop=0; paintTabs();
  ({today:renderToday,feed:renderFeed,courses:renderCourses,practice:renderPractice,you:renderYou})[t]();
  if(!keep){try{history.replaceState(null,'','#'+t)}catch(e){}}
}

/* ---------- today ---------- */
/* The plan: every day, one lesson from each of three groups. Within a group, the course that is
   furthest behind (by fraction complete) goes next, so every course advances together and finish together. */
var GROUPS=[
  {id:'core',name:'Core engineering',tracks:['aero','ee','me','comp']},
  {id:'applied',name:'Applied',tracks:['chem','sea','six','int','ppl']},
  {id:'mind',name:'Big picture',tracks:['fin','phil','lead','lit']},
  {id:'fe',name:'FE exam',tracks:['fe']}
];
function perDay(){var n=pace(); return n===1?1:n===3?GROUPS.length:2*GROUPS.length}
function pace(){return S.pace||3}
function pickFrom(group,taken){
  var best=null, bestF=2;
  group.tracks.forEach(function(id){
    var keys=ORDER.filter(function(k){return LESSONS[k].track.id===id}); if(!keys.length) return;
    var left=keys.filter(function(k){return !S.done[k]&&!taken[k]}); if(!left.length) return;
    var f=(keys.length-left.length)/keys.length; if(f<bestF-1e-9){bestF=f; best=left[0]}
  });
  return best;
}
function dealPlan(extra){
  var taken={}, keys=extra&&S.plan?S.plan.keys.slice():[], n=pace(), slots;
  keys.forEach(function(k){taken[k]=1});
  if(n===1) slots=[GROUPS[(S.planN||0)%GROUPS.length]]; else slots=n===3?GROUPS:GROUPS.concat(GROUPS);
  slots.forEach(function(g){var k=pickFrom(g,taken)||pickFrom(GROUPS[0],taken)||pickFrom(GROUPS[1],taken)||pickFrom(GROUPS[2],taken)||pickFrom(GROUPS[3],taken); if(k){taken[k]=1; keys.push(k)}});
  if(!extra) S.planN=(S.planN||0)+1;
  S.plan={d:dayKey(0),keys:keys}; save();
}
function todayPlan(){if(!S.plan||S.plan.d!==dayKey(0)) dealPlan(false); return S.plan.keys.filter(function(k){return LESSONS[k]})}
function groupOf(tid){for(var i=0;i<GROUPS.length;i++) if(GROUPS[i].tracks.indexOf(tid)>=0) return GROUPS[i].name; return ''}
function nextInPlan(){var ks=todayPlan().filter(function(k){return !S.done[k]}); return ks.length?LESSONS[ks[0]]:null}
/* All topics sequentially: one lesson from each course in turn, in the order of the Courses tab, for as long
   as you keep going. S.seq.last is the course the run served last, so it picks up where it stopped.
   A finished course is skipped. A new course in GS.tracks joins the rotation with no change here. */
function seqNext(){
  var ts=GS.tracks, n=ts.length, at=-1, i, l;
  if(S.seq) for(i=0;i<n;i++) if(ts[i].id===S.seq.last) at=i;
  for(i=1;i<=n;i++){l=nextLesson(ts[(at+i+n)%n].id); if(l) return l}
  return null;
}
function seqBoxHTML(){
  var l=seqNext(); if(!l) return '';
  var dots=GS.tracks.map(function(t){return '<i'+(t===l.track?' class="on"':nextLesson(t.id)?'':' class="out"')+' style="background:'+tc(t.id)+'"></i>'}).join('');
  return '<button class="seqbox" data-seq="1" style="'+tint(l.track.id)+'"><strong>All topics sequentially</strong><span class="go">Start</span><small>Next: '+l.track.name+' · '+esc(l.title)+'</small><span class="seq-dots" aria-hidden="true">'+dots+'</span></button>';
}
function fuelOfDay(){var f=GS.posts.filter(function(p){return p.type==='fuel'}), d=new Date(); return f.length?f[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%f.length]:null}
function renderToday(){
  sub.innerHTML='';
  var h=new Date().getHours(), hi=h<5?'Still up':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  var GOAL=20*perDay()+10, xp=S.days[dayKey(0)]||0, pct=Math.min(1,xp/GOAL), C=2*Math.PI*38, due=dueList().length, f=fuelOfDay();
  var plan=todayPlan(), doneN=plan.filter(function(k){return S.done[k]}).length, nx=nextInPlan();
  var left=ORDER.filter(function(k){return !S.done[k]}).length, per=perDay(), days=Math.ceil(left/per), weeks=Math.max(1,Math.round(days/7));
  var vid=GS.posts.filter(function(p){return p.type==='video'&&!S.vids[p.id]})[0]||GS.posts.filter(function(p){return p.type==='video'})[0];
  var wk=''; for(var i=6;i>=0;i--){var d=new Date(); d.setDate(d.getDate()-i); wk+='<span class="'+(S.days[dayKey(i)]?'on':'')+(i===0?' now':'')+'">'+d.toLocaleDateString(undefined,{weekday:'narrow'})+'</span>'}
  var html='<div class="page"><div class="hello"><h1>'+hi+'.</h1><p>'+new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})+'</p></div>'+seqBoxHTML()+
  '<div class="card goal"><div class="ring" role="img" aria-label="'+xp+' of '+GOAL+' XP today"><svg viewBox="0 0 92 92" width="92" height="92"><circle cx="46" cy="46" r="38" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="46" cy="46" r="38" fill="none" stroke="var(--sea)" stroke-width="9" stroke-linecap="round" class="ring-arc" style="--to:'+(C*pct).toFixed(1)+';--c:'+C.toFixed(1)+'" stroke-dasharray="'+(C*pct).toFixed(1)+' '+C.toFixed(1)+'"/></svg><b>'+xp+'</b></div><div><h2>'+(xp>=GOAL?'Goal met':'Today’s goal: '+GOAL+' XP')+'</h2><p>'+(xp>=GOAL?'Anything more is a bonus.':'Today’s session plus a short review gets you there.')+'</p><div class="week7" role="img" aria-label="Days active this week">'+wk+'</div></div></div>';
  html+='<div class="session"><div class="sess-h"><h2>Today’s session</h2><p>'+(plan.length?doneN+' of '+plan.length+' done. One lesson from each group. In each group, the course furthest behind goes next.':'Every lesson in every course is finished.')+'</p></div>'+
    '<div class="list">'+plan.map(function(k){var l=LESSONS[k], dn=!!S.done[k], first=nx&&nx.key===k;
      return '<button class="rowcard sess'+(dn?' done':'')+(first?' first':'')+'" data-lesson="'+k+'" data-from="plan" style="'+tint(l.track.id)+'"><span class="dotc">'+(dn?ic('check',22,2.6):l.num)+'</span><span><small>'+groupOf(l.track.id)+' · '+l.track.name+'</small><strong>'+esc(l.title)+'</strong><small>'+(dn?'Done':mins(l)+' min · level '+l.level)+'</small></span>'+(first?'<span class="go">Start</span>':'')+'</button>'}).join('')+'</div>'+
    (plan.length&&doneN===plan.length&&left?'<button class="btn ghost" data-more="1">Session done. Deal another round</button>':'')+
    '<div class="pace" role="group" aria-label="Lessons per day"><span>Pace</span>'+[[1,'1 a day'],[3,GROUPS.length+' a day'],[6,(2*GROUPS.length)+' a day']].map(function(o){return '<button class="chip" data-pace="'+o[0]+'" aria-pressed="'+(pace()===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'+
    (left?'<p class="finishline">'+left+' lessons to go. At this pace: about '+(days<14?days+' days':weeks+' weeks')+'.</p>':'')+'</div>';
  html+='<div class="duo"><button class="tile" data-review="1"><b>'+due+'</b><strong>Review</strong><small>'+(due?'Questions due back today':'Nothing due. Finish a lesson to fill it.')+'</small></button><button class="tile" data-tab="feed"><b>'+GS.posts.filter(function(p){return !S.seen[p.id]}).length+'</b><strong>Feed</strong><small>Cards you have not seen yet</small></button></div>';
  if(vid) html+='<button class="card watch" data-post="'+vid.id+'" style="'+tint(vid.topic)+'"><span class="play">'+ic('play',24)+'</span><span><small>'+(S.vids[vid.id]?'Watch again':'Today’s video')+' · '+clock(vidInfo(vid).dur)+'</small><strong>'+esc(vid.title)+'</strong></span></button>';
  html+='<h2 class="sec-h">Every course, side by side</h2><div class="card map">'+GROUPS.map(function(g){return '<p class="eyebrow">'+g.name+'</p>'+g.tracks.map(function(id){var t=trackOf(id); if(!t) return ''; var st=trackStats(t); return '<button class="maprow" data-track="'+id+'" style="--tc:'+tc(id)+'"><span>'+t.name+'</span><div class="meter"><i style="width:'+(st.d/st.n*100)+'%"></i></div><small>'+st.d+'/'+st.n+'</small></button>'}).join('')}).join('')+'</div>';
  if(f) html+='<div class="fuelcard"><p>'+esc(f.text)+'</p>'+(f.by?'<small>'+esc(f.by)+'</small>':'')+'</div>';
  view.innerHTML=html+'</div>';
}

/* ---------- feed ---------- */
var filter='all', deal=0, seenIO=null;
function rng(seed){var h=2166136261; for(var i=0;i<seed.length;i++){h^=seed.charCodeAt(i); h=Math.imul(h,16777619)} return function(){h+=0x6D2B79F5; var t=Math.imul(h^h>>>15,1|h); t^=t+Math.imul(t^t>>>7,61|t); return ((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,rand){a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(rand()*(i+1)), x=a[i]; a[i]=a[j]; a[j]=x} return a}
function inFilter(p){return filter==='all'?p.topic!=='fuel':filter==='video'?p.type==='video':p.topic===filter}
function buildStack(){
  var rand=rng(dayKey(0)+filter+deal), pool=GS.posts.filter(inFilter);
  var freshP=shuffle(pool.filter(function(p){return !S.seen[p.id]}),rand), old=shuffle(pool.filter(function(p){return S.seen[p.id]}),rand);
  if(filter==='all'&&!Object.keys(S.seen).length) freshP.sort(function(a,b){return (b.id==='stall-reel')-(a.id==='stall-reel')});
  var list=freshP.concat(old).slice(0,STACK);
  if(filter==='all'){ /* toss two fuel cards into every stack */
    var fuel=GS.posts.filter(function(p){return p.topic==='fuel'}), ff=shuffle(fuel.filter(function(p){return !S.seen[p.id]}),rand).concat(shuffle(fuel.filter(function(p){return S.seen[p.id]}),rand));
    if(ff[0]&&list.length>3) list.splice(3,0,ff[0]); if(ff[1]&&list.length>8) list.splice(8,0,ff[1]); list=list.slice(0,STACK);
  }
  return {list:list,fresh:freshP.length};
}
function postTitle(p){return plain(p.title||p.term||p.q||p.text)}
function slideHTML(s){
  var h='';
  if(s.big) h+='<div class="s-big">'+esc(s.big)+(s.unit?'<span>'+esc(s.unit)+'</span>':'')+'</div>';
  if(s.bands) h+='<div class="bands" role="img" aria-label="Resistor with colored bands"><div>'+s.bands.map(function(c,i){return '<i style="background:'+c+(i===3?';margin-left:14px':'')+'"></i>'}).join('')+'</div></div>';
  if(s.h) h+='<h3>'+rich(s.h)+'</h3>';
  if(s.swatch) h+='<div class="swatches">'+[['#111','0'],['#7B4A22','1'],['#C62828','2'],['#E86A10','3'],['#E9C400','4'],['#2E8B3D','5'],['#1F5FD0','6'],['#7A3FA0','7'],['#8A8F96','8'],['#FFFFFF','9']].map(function(c){return '<span><i style="background:'+c[0]+'"></i>'+c[1]+'</span>'}).join('')+'</div>';
  if(s.t) h+='<p>'+rich(s.t)+'</p>';
  return '<div class="slide">'+h+'</div>';
}
function postHTML(p,pos){
  var m='', c='', kind=TYPES[p.type], dark=p.topic==='fuel'&&(p.type==='fuel'||p.type==='video');
  if(p.type==='video'){m='<div class="media tight'+(dark?' dark':'')+'">'+videoHTML(p)+'</div>'; c='<h2 class="p-title">'+rich(p.title)+'</h2>'; kind='Video · '+clock(vidInfo(p).dur)}
  else if(p.type==='fuel'){m='<div class="media dark"><p class="fuel-text">'+rich(p.text)+'</p>'+(p.by?'<p class="fuel-by">'+esc(p.by)+'</p>':'')+'</div>'; c=p.note?'<p class="p-text">'+rich(p.note)+'</p>':''}
  else if(p.type==='fact'||p.type==='story'){
    if(p.big){m='<div class="media"><div class="p-big">'+esc(p.big)+(p.unit?'<span>'+esc(p.unit)+'</span>':'')+'</div></div>'; c='<h2 class="p-title">'+rich(p.title)+'</h2><p class="p-text">'+rich(p.body)+'</p>'}
    else {m='<div class="media"><h2 class="p-title">'+rich(p.title)+'</h2></div>'; c='<p class="p-text">'+rich(p.body)+'</p>'}
  }
  else if(p.type==='quote'){m='<div class="media"><blockquote class="p-quote">'+rich(p.text)+'</blockquote><p class="p-src">'+rich(p.src)+'</p></div>'; c='<p class="p-text">'+rich(p.body)+'</p>'}
  else if(p.type==='word'){m='<div class="media"><div class="p-term">'+esc(p.term)+'</div>'+(p.origin?'<p class="p-origin">'+rich(p.origin)+'</p>':'')+'</div>'; c='<p class="p-text">'+rich(p.body)+'</p>'}
  else if(p.type==='eq'){m='<div class="media"><div class="p-eq">'+tex(p.eq,true)+'</div>'+defsHTML(p.defs)+'</div>'; c='<h2 class="p-title">'+rich(p.title)+'</h2><p class="p-text">'+rich(p.body)+'</p>'}
  else if(p.type==='quiz'){m='<div class="media"><h2 class="p-title">'+rich(p.q)+'</h2></div>'; c='<div class="opts" data-quiz="'+p.id+'">'+p.opts.map(function(o,i){return '<button class="opt" data-i="'+i+'">'+rich(o)+'</button>'}).join('')+'</div><p class="p-why" hidden>'+rich(p.why)+'</p>'}
  else if(p.type==='carousel'){m='<div class="car" tabindex="0" aria-label="'+esc(p.title)+', '+p.slides.length+' slides">'+p.slides.map(slideHTML).join('')+'</div><div class="car-nav"><button data-car="-1" aria-label="Previous slide">'+ic('back')+'</button><span class="n">1 / '+p.slides.length+'</span><button data-car="1" aria-label="Next slide">'+ic('next')+'</button></div>'; c='<h2 class="p-title">'+rich(p.title)+'</h2>'}
  var L=p.lesson&&LESSONS[p.lesson], sv=!!S.saved[p.id];
  return '<article class="post" data-id="'+p.id+'" style="'+tint(p.topic)+'"><div class="p-top"><span class="pill">'+TOPICS[p.topic]+'</span><span class="p-kind">'+kind+(pos?' · '+pos:'')+'</span></div><div class="p-main">'+m+(c?'<div class="cap">'+c+'</div>':'')+'</div><div class="p-foot"><button class="btn-save" data-save="'+p.id+'" aria-pressed="'+sv+'">'+ic('save',22)+'<span>'+(sv?'Saved':'Save')+'</span></button>'+(L?'<button class="btn-go" data-lesson="'+L.key+'">Lesson: '+esc(L.title)+ic('next',18)+'</button>':'')+'</div></article>';
}
function restoreQuiz(root){$$('[data-quiz]',root).forEach(function(box){var id=box.dataset.quiz; if(S.quiz[id]!=null) showQuiz(box,S.quiz[id])})}
function showQuiz(box,choice){
  var p=POSTS[box.dataset.quiz];
  $$('.opt',box).forEach(function(b,i){b.disabled=true; if(i===p.a) b.classList.add('ok'); else if(i===choice) b.classList.add('no')});
  box.nextElementSibling.hidden=false;
}
function renderFeed(){
  var chips=[['all','Everything'],['video','Videos']].concat(Object.keys(TOPICS).map(function(k){return [k,TOPICS[k]]}));
  sub.innerHTML='<div class="chips" role="group" aria-label="Filter the feed">'+chips.map(function(c){return '<button class="chip" data-filter="'+c[0]+'" aria-pressed="'+(c[0]===filter)+'"'+(TOPICS[c[0]]?' style="--tc:'+tc(c[0])+'"':'')+'>'+(TOPICS[c[0]]&&c[0]!==filter?'<i></i>':'')+c[1]+'</button>'}).join('')+'</div>';
  var st=buildStack(), nl=nextLesson(), where=filter==='all'?'':filter==='video'?' among the videos':' in '+TOPICS[filter];
  var end='<section class="post end"><div class="p-main"><div class="media"><h2 class="p-title">That is the stack.</h2><p class="p-text">'+(st.fresh>STACK?(st.fresh-STACK)+' more you have not seen'+where+'.':'You have seen everything'+where+'. The next stack reshuffles.')+(nl?' Or spend a few minutes on a lesson instead.':'')+'</p>'+(nl?'<button class="btn" data-lesson="'+nl.key+'">Start: '+esc(nl.title)+'</button>':'')+'<button class="btn ghost" data-deal="1">Deal the next '+STACK+'</button></div></div></section>';
  view.innerHTML=st.list.map(function(p,i){return postHTML(p,(i+1)+' of '+st.list.length)}).join('')+end;
  restoreQuiz(view); mountFigs(view,'main');
  seenIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.dataset.id; if(id&&!S.seen[id]){S.seen[id]=dayKey(0); save()}}})},{root:view,threshold:.6});
  $$('.post[data-id]',view).forEach(function(el){seenIO.observe(el)});
}

/* ---------- courses ---------- */
function trackStats(t){var all=ORDER.filter(function(k){return LESSONS[k].track===t}); return {n:all.length,d:all.filter(function(k){return S.done[k]}).length}}
var DX=[0,44,64,44,0,-44,-64,-44];
function renderCourses(){
  var t=trackOf(S.track)||GS.tracks[0], st=trackStats(t), nl=nextLesson(t.id), total=0;
  t.units.forEach(function(u){u.lessons.forEach(function(l){total+=mins(l)})});
  sub.innerHTML='<div class="chips" role="group" aria-label="Choose a course">'+GS.tracks.map(function(x){return '<button class="chip" data-track="'+x.id+'" aria-pressed="'+(x===t)+'" style="--tc:'+tc(x.id)+'">'+(x===t?'':'<i></i>')+x.name+'</button>'}).join('')+'</div>';
  view.innerHTML='<div style="'+tint(t.id)+'"><div class="hero"><h1>'+t.name+'</h1><p>'+esc(t.blurb)+'</p><div class="row"><div class="meter" role="img" aria-label="'+st.d+' of '+st.n+' lessons complete"><i style="width:'+(st.d/st.n*100)+'%"></i></div><span>'+st.d+' of '+st.n+' · about '+(total/60).toFixed(1)+' h</span></div></div>'+
  t.units.map(function(u,ui){var ud=u.lessons.filter(function(l){return S.done[l.key]}).length;
    return '<section class="unit"><div class="unit-h"><div><span class="eyebrow">Unit '+(ui+1)+'</span><h2>'+esc(u.name)+'</h2></div><span>'+ud+' of '+u.lessons.length+'</span></div><ol class="path">'+u.lessons.map(function(l,i){var done=!!S.done[l.key], nx=nl&&nl.key===l.key;
      return '<li><button class="stop'+(done?' done':'')+(nx?' next':'')+'" data-lesson="'+l.key+'" data-from="course" style="--dx:'+DX[(i+ui*3)%8]+'px"><span class="node">'+(done?ic('check',30,2.6):l.num)+'</span><strong>'+esc(l.title)+'</strong><small>'+(nx?'Start · ':'')+mins(l)+' min · level '+l.level+'</small></button></li>'}).join('')+'</ol></section>'}).join('')+'<div class="pad"></div></div>';
}

/* ---------- practice ---------- */
function renderPractice(){
  sub.innerHTML='';
  var due=dueList().length, tracked=Object.keys(S.rev).length, strong=Object.keys(S.rev).filter(function(k){return S.rev[k].b>=4}).length;
  view.innerHTML='<div class="page"><div class="hello"><h1>Practice</h1><p>Questions come back just as you are about to forget them: after 1, 3, 7, 14 and 30 days.</p></div>'+
  '<div class="card upnext" style="--tc:var(--sea);--soft:var(--foam)"><span class="pill" style="background:var(--shell)">Daily review</span><h2>'+(due?due+' question'+(due===1?'':'s')+' due':'Nothing due right now')+'</h2><span class="meta">'+(tracked?tracked+' questions in rotation · '+strong+' well known':'Finish a lesson and its questions enter the rotation.')+'</span>'+(due?'<button class="btn" data-review="1">Start review</button>':'')+'</div>'+
  '<h2 class="sec-h">Drill a subject</h2><div class="list">'+GS.tracks.map(function(t){var n=Object.keys(QS).filter(function(k){return QS[k].track===t}).length;
    return '<button class="rowcard" data-drill="'+t.id+'" style="'+tint(t.id)+'"><span class="dotc">10</span><span><strong>'+(t.practice||t.name+' practice')+'</strong><small>'+t.name+' · ten at random from '+n+' questions</small></span>'+ic('next',20)+'</button>'}).join('')+'</div></div>';
}

/* ---------- lesson, review and drill player ---------- */
var P=null;
function begin(o){
  closeSheet(); stopVideo(); killFigs('player');
  var steps=(o.cards||[]).map(function(c){return {k:'card',c:c}}).concat(o.qids.map(function(id){return {k:'q',q:QS[id].q,id:id}}));
  P={o:o,steps:steps,n:steps.length,i:0,res:{},nc:(o.cards||[]).length};
  player.hidden=false; player.setAttribute('style',tint(o.tint)); player.className=o.serif?'serif':''; paintStep();
}
/* from: where the lesson was opened, so its finish screen keeps going in the same place.
   'seq' = the All topics sequentially box, 'plan' = today's session, 'course' = a course page.
   Anything else (feed, search) counts as today's session if the lesson is in it, otherwise as its course. */
function openLesson(key,from){var L=LESSONS[key]; if(!L) return; if(from!=='seq'&&from!=='plan'&&from!=='course') from=todayPlan().indexOf(key)>=0?'plan':'course'; begin({kind:'lesson',from:from,seq:from==='seq',L:L,title:L.title,tint:L.track.id,serif:L.track.serif,cards:L.cards,qids:L.qs.map(function(q,i){return key+'#'+i})})}
function openSeq(){var l=seqNext(); if(l) openLesson(l.key,'seq')}
function nextInCourse(L){var ks=ORDER.filter(function(k){return LESSONS[k].track===L.track&&!S.done[k]}), i=ORDER.indexOf(L.key), after=ks.filter(function(k){return ORDER.indexOf(k)>i})[0]; return LESSONS[after||ks[0]]||null}
function openReview(){var ids=shuffle(dueList(),rng(dayKey(0)+'r')).slice(0,10); if(!ids.length){go('practice'); return} begin({kind:'review',title:'Daily review',tint:'aero',qids:ids})}
function openDrill(tid){var t=trackOf(tid), ids=shuffle(Object.keys(QS).filter(function(k){return QS[k].track===t}),rng(tid+Date.now())).slice(0,10); begin({kind:'drill',title:t.practice||t.name+' practice',tint:tid,track:t,qids:ids})}
function closeLesson(){killFigs('player'); player.hidden=true; player.innerHTML=''; P=null; if(tab!=='feed') go(tab,true)}
function cardHTML(c){
  var h='', vis='';
  if(c.h) h+='<h2 class="c-h">'+rich(c.h)+'</h2>';
  if(c.fig) vis+=figHTML(c.fig,c.cap);
  if(c.eq) vis+='<div class="c-eq">'+tex(c.eq,true)+'</div>';
  if(vis) h+='<div class="panel">'+vis+'</div>';
  h+=defsHTML(c.defs);
  if(c.t) h+='<p class="c-t">'+rich(c.t)+'</p>';
  if(c.given) h+='<dl class="worked"><dt>Given</dt><dd>'+c.given.map(rich).join('<br>')+'</dd><dt>Find</dt><dd>'+rich(c.find)+'</dd><dt>Steps</dt><dd><ol>'+c.steps.map(function(s){return '<li>'+rich(s)+'</li>'}).join('')+'</ol></dd><dt>So</dt><dd>'+rich(c.so)+'</dd></dl>';
  return h;
}
function paintStep(dir){
  killFigs('player');
  var s=P.steps[P.i], segs='', body='', foot='';
  for(var i=0;i<P.n;i++) segs+='<i'+(i<P.i?' class="on"':'')+'></i>';
  if(s.k==='card'){
    body='<span class="eyebrow">'+(s.c.deep?'Why it works · ':'')+esc(P.o.title)+' · '+(P.i+1)+' of '+P.nc+'</span>'+cardHTML(s.c);
    foot=(P.i>0?'<button class="btn ghost" data-pl="back" aria-label="Previous card">'+ic('back')+'</button>':'')+'<button class="btn" data-pl="next">'+(P.i===P.nc-1?'Start the questions':'Continue')+'</button>';
  } else {
    var q=s.q, from=P.o.kind!=='lesson'&&QS[s.id].lesson?QS[s.id].lesson.title:null;
    body='<span class="eyebrow">'+(s.retry?'One more try':from?'From: '+esc(from):P.o.kind==='lesson'?'Question '+(P.i-P.nc+1)+' of '+(P.n-P.nc):esc(P.o.title))+'</span><h2 class="q-h">'+rich(q.q)+'</h2>';
    if(q.type==='mcq'){
      body+='<div class="opts" id="pl-opts">'+q.opts.map(function(o,i){return '<button class="opt" data-pick="'+i+'" aria-pressed="false">'+rich(o)+'</button>'}).join('')+'</div>';
      foot='<button class="btn" data-pl="check" disabled>Check</button>';
    } else if(q.type==='num'){
      body+='<div class="num"><input id="pl-num" type="text" inputmode="text" autocomplete="off" aria-label="Your answer">'+(q.unit?'<span>'+esc(q.unit)+'</span>':'')+'</div>';
      foot='<button class="btn" data-pl="check" disabled>Check</button>';
    } else {
      var rand=rng(s.id+P.i+Date.now()), left=shuffle(q.pairs.map(function(p,i){return i}),rand), right=shuffle(left,rand);
      body+='<div class="pairs" id="pl-pairs"><div>'+left.map(function(i){return '<button class="opt" data-l="'+i+'" aria-pressed="false">'+rich(q.pairs[i][0])+'</button>'}).join('')+'</div><div>'+right.map(function(i){return '<button class="opt" data-r="'+i+'">'+rich(q.pairs[i][1])+'</button>'}).join('')+'</div></div>';
      foot='<button class="btn" data-pl="check" disabled>Tap a term, then its match</button>';
      s.left=q.pairs.length; s.slips=0;
    }
  }
  player.innerHTML='<div class="pl-top"><button class="pl-x" data-pl="close" aria-label="Close">'+ic('x')+'</button><div class="segs" role="img" aria-label="Step '+Math.min(P.i+1,P.n)+' of '+P.n+'">'+segs+'</div></div><div class="pl-body'+(dir<0?' from-l':'')+'">'+body+'</div><div class="pl-foot">'+foot+'</div>';
  mountFigs(player,'player'); $('.pl-body',player).scrollTop=0;
}
function feedback(ok,why,answer){
  var s=P.steps[P.i];
  if(!s.retry){
    P.res[s.id]=ok;
    if(P.o.kind!=='lesson'){var r=S.rev[s.id]; if(r||P.o.kind==='review'){r=r||{b:1}; r.b=ok?Math.min(5,r.b+1):1; r.due=dayKey(-GAPS[r.b-1]); S.rev[s.id]=r; save()}}
    if(!ok) P.steps.push({k:'q',q:s.q,id:s.id,retry:true});
  }
  var foot=$('.pl-foot',player), fb=document.createElement('div');
  fb.className='fb'+(ok?'':' no'); fb.setAttribute('role','status');
  fb.innerHTML='<strong>'+(ok?'Correct':'Not quite')+'</strong><p>'+(answer&&!ok?'Answer: '+answer+'. ':'')+rich(why)+'</p>';
  player.insertBefore(fb,foot); foot.innerHTML='<button class="btn" data-pl="next">Continue</button>';
  $$('.opt',player).forEach(function(b){b.disabled=true}); var inp=$('#pl-num'); if(inp) inp.disabled=true;
  fb.scrollIntoView({block:'nearest'});
}
function check(){
  var s=P.steps[P.i], q=s.q;
  if(q.type==='mcq'){
    var pick=$('.opt[aria-pressed="true"]',player); if(!pick) return; var i=+pick.dataset.pick;
    $$('.opt',player).forEach(function(b,j){if(j===q.a) b.classList.add('ok'); else if(j===i) b.classList.add('no')});
    feedback(i===q.a,q.why);
  } else if(q.type==='num'){
    var v=parseFloat($('#pl-num').value.replace(/[−–]/g,'-').replace(/,/g,'')); if(isNaN(v)) return;
    var tol=q.tol==null?Math.abs(q.a)*0.011:q.tol;
    feedback(Math.abs(v-q.a)<=tol+1e-9,q.why,String(q.a).replace('-','−')+(q.unit?' '+q.unit:''));
  }
}
function finish(){
  killFigs('player');
  var o=P.o, ids=o.qids, right=ids.filter(function(id){return P.res[id]}).length, gained, title, rows='', btns, line=fuelPick();
  if(o.kind==='lesson'){
    var L=o.L, first=!S.done[L.key]; gained=(first?10:4)+right*(first?5:1);
    if(first){if(S.newl.d!==dayKey(0)) S.newl={d:dayKey(0),n:0}; S.newl.n++}
    S.done[L.key]={d:dayKey(0)};
    ids.forEach(function(id){if(!S.rev[id]){var b=P.res[id]?2:1; S.rev[id]={b:b,due:dayKey(-GAPS[b-1])}}});
    var nx, inPlan=false, from=o.from||'plan', cst;
    if(from==='seq'){S.seq={last:L.track.id}; nx=seqNext()}
    else if(from==='plan'){nx=nextInPlan(); inPlan=!!nx; if(!nx){nx=nextInCourse(L); from='course'}}
    else nx=nextInCourse(L);
    if(from==='course') cst=trackStats(L.track);
    title=L.title; rows='<tr><td>Right on the first try</td><td>'+right+' of '+ids.length+'</td></tr><tr><td>Added to your review rotation</td><td>'+ids.length+' questions</td></tr>'+(o.seq&&nx?'<tr><td>Next course</td><td>'+nx.track.name+'</td></tr>':'')+(cst?'<tr><td>'+L.track.name+'</td><td>'+(cst.d===cst.n?'All '+cst.n+' lessons done':cst.d+' of '+cst.n+' done')+'</td></tr>':'');
    btns=nx?'<button class="btn ghost wide" data-pl="close">Done</button><button class="btn" '+(o.seq?'data-seq="1"':'data-lesson="'+nx.key+'" data-from="'+from+'"')+'>'+(inPlan?'Next today: ':'Next: ')+esc(nx.title)+'</button>':'<button class="btn" data-pl="close">Done</button>';
  } else {
    gained=right*2+(o.kind==='review'?4:2); title=o.title; var left=dueList().length;
    rows='<tr><td>Right on the first try</td><td>'+right+' of '+ids.length+'</td></tr>'+(o.kind==='review'?'<tr><td>Still due today</td><td>'+left+'</td></tr>':'');
    btns='<button class="btn ghost wide" data-pl="close">Done</button>'+(o.kind==='drill'?'<button class="btn" data-drill="'+o.track.id+'">Ten more</button>':left?'<button class="btn" data-review="1">Keep going</button>':'');
  }
  addXP(gained);
  player.innerHTML='<div class="pl-top"><button class="pl-x" data-pl="close" aria-label="Close">'+ic('x')+'</button><div class="segs">'+new Array(P.n+1).join('<i class="on"></i>')+'</div></div><div class="pl-body center"><span class="eyebrow">'+(o.kind==='lesson'?'Lesson complete':'Session complete')+'</span><h2 class="c-h">'+esc(title)+'</h2><div class="done-big">+<b data-count="'+gained+'">'+gained+'</b><span>XP</span></div><table class="ledger">'+rows+'<tr><td>Streak</td><td>'+streak()+' day'+(streak()===1?'':'s')+'</td></tr></table>'+(line?'<p class="quiet">'+esc(line)+'</p>':'')+'</div><div class="pl-foot">'+btns+'</div>';
  countUp(player);
}
function countUp(root){$$('[data-count]',root).forEach(function(el){var n=+el.dataset.count,t0=performance.now(); if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return; (function step(now){var u=Math.min(1,Math.max(0,(now-t0)/700)); el.textContent=Math.round(n*(1-Math.pow(1-u,3))); if(u<1) requestAnimationFrame(step)})(t0)})}
function fuelPick(){var f=GS.posts.filter(function(p){return p.type==='fuel'&&!p.by}); return f.length?f[Math.floor(Math.random()*f.length)].text:''}
function plNext(){P.i++; if(P.i>=P.steps.length) finish(); else paintStep()}

/* ---------- sheets: a single card, or search ---------- */
function openPost(id){
  var p=POSTS[id]; if(!p) return; stopVideo(); killFigs('sheet');
  sheet.hidden=false; sheet.innerHTML='<div class="pl-top"><button class="pl-x" data-sheet="close" aria-label="Close card">'+ic('x')+'</button></div>'+postHTML(p);
  restoreQuiz(sheet); mountFigs(sheet,'sheet'); if(!S.seen[id]){S.seen[id]=dayKey(0); save()}
}
var query='';
function rowPost(p){return '<button class="rowcard" data-post="'+p.id+'" style="'+tint(p.topic)+'"><span class="dotc">'+(p.type==='video'?ic('play',20):TYPES[p.type].charAt(0))+'</span><span><strong>'+esc(postTitle(p))+'</strong><small>'+TOPICS[p.topic]+' · '+TYPES[p.type]+'</small></span></button>'}
function rowLesson(l){return '<button class="rowcard" data-lesson="'+l.key+'" style="'+tint(l.track.id)+'"><span class="dotc">'+l.num+'</span><span><strong>'+esc(l.title)+'</strong><small>'+l.track.name+' · Lesson · '+mins(l)+' min</small></span></button>'}
function hay(o){return JSON.stringify(o,function(k,v){return k==='track'||k==='unit'||k==='fig'||k==='p'?undefined:v}).toLowerCase()}
function searchBody(){
  var q=query.trim().toLowerCase();
  if(!q) return '<p class="empty">Search every lesson and card. Try “drag”, “capacitor”, “fog” or “Hamlet”.</p>';
  var ls=ORDER.map(function(k){return LESSONS[k]}).filter(function(l){return hay(l).indexOf(q)>=0}), ps=GS.posts.filter(function(p){return hay(p).indexOf(q)>=0}), n=ls.length+ps.length;
  return n?'<p class="eyebrow">'+n+' result'+(n===1?'':'s')+'</p>'+ls.map(rowLesson).join('')+ps.map(rowPost).join(''):'<p class="empty">Nothing matches “'+esc(query)+'”. Try a broader word.</p>';
}
function openSearch(){
  stopVideo(); killFigs('sheet'); sheet.hidden=false;
  sheet.innerHTML='<div class="pl-top"><button class="pl-x" data-sheet="close" aria-label="Close search">'+ic('x')+'</button></div><div class="search"><input id="lib-q" type="search" placeholder="Search lessons and cards" aria-label="Search lessons and cards" autocomplete="off"></div><div class="pl-body" id="lib-r" style="padding-top:4px"><div class="list">'+searchBody()+'</div></div>';
  var inp=$('#lib-q'); inp.value=query; inp.focus();
}
function closeSheet(){if(sheet.hidden) return; stopVideo(); killFigs('sheet'); sheet.hidden=true; sheet.innerHTML=''; if(tab==='you'||tab==='today') go(tab,true)}

/* ---------- you ---------- */
var resetArmed=false;
function renderYou(){
  sub.innerHTML='';
  var days=[],mx=1,i; for(i=6;i>=0;i--){var d=new Date(); d.setDate(d.getDate()-i); var v=S.days[dayKey(i)]||0; mx=Math.max(mx,v); days.push([d.toLocaleDateString(undefined,{weekday:'narrow'}),v])}
  var saved=GS.posts.filter(function(p){return S.saved[p.id]}), n=streak();
  view.innerHTML='<div class="page"><div class="hello"><h1>'+n+'-day streak</h1><p>A day counts once you finish a lesson, a review, a video or a quick check.</p></div>'+
  '<div class="card"><div class="bars" role="img" aria-label="XP earned on each of the last seven days">'+days.map(function(x){return '<div'+(x[1]?'':' class="zero"')+'><span>'+(x[1]||'')+'</span><i style="height:'+(x[1]?Math.max(10,x[1]/mx*100):0)+'%"></i><span>'+x[0]+'</span></div>'}).join('')+'</div></div>'+
  '<div class="card"><table class="ledger"><tr><td>Experience</td><td>'+S.xp+' XP</td></tr><tr><td>Lessons finished</td><td>'+Object.keys(S.done).length+' of '+ORDER.length+'</td></tr><tr><td>Videos watched</td><td>'+Object.keys(S.vids).length+' of '+GS.posts.filter(function(p){return p.type==='video'}).length+'</td></tr><tr><td>Feed cards seen</td><td>'+Object.keys(S.seen).length+' of '+GS.posts.length+'</td></tr><tr><td>Questions in review</td><td>'+Object.keys(S.rev).length+'</td></tr></table></div>'+
  '<h2 class="sec-h">Courses</h2><div class="card">'+GS.tracks.map(function(t){var st=trackStats(t); return '<div class="prog" style="--tc:'+tc(t.id)+'"><div>'+t.name+'<span>'+st.d+' of '+st.n+'</span></div><div class="meter"><i style="width:'+(st.d/st.n*100)+'%"></i></div></div>'}).join('')+'</div>'+
  '<h2 class="sec-h">Saved cards</h2><div class="list">'+(saved.length?saved.map(rowPost).join(''):'<p class="empty">Nothing saved yet. Tap Save under any card in the feed and it lands here.</p>')+'</div>'+
  '<button class="linkish" data-reset="1">'+(resetArmed?'Tap again to erase all progress on this device':'Reset progress')+'</button></div>';
}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest('button'); if(!t) return; var d=t.dataset;
  if(d.vplay){playVideo(t.closest('.vid')); return}
  if(d.horn!=null) return;
  if(d.search){openSearch(); return}
  if(d.pace){S.pace=+d.pace; var kept=S.plan&&S.plan.d===dayKey(0)?S.plan.keys.filter(function(k){return S.done[k]}):[]; var n0=S.planN||1; S.plan=null; dealPlan(false); S.planN=n0; S.plan.keys=kept.concat(S.plan.keys.filter(function(k){return kept.indexOf(k)<0})); save(); renderToday(); return}
  if(d.more){dealPlan(true); renderToday(); return}
  if(d.tab){resetArmed=false; closeSheet(); go(d.tab); return}
  if(d.filter){filter=d.filter; deal=0; go('feed'); return}
  if(d.deal){deal++; go('feed'); return}
  if(d.track){S.track=d.track; save(); go('courses'); return}
  if(d.seq){openSeq(); return}
  if(d.lesson){openLesson(d.lesson,d.from); return}
  if(d.review){openReview(); return}
  if(d.drill){openDrill(d.drill); return}
  if(d.post){openPost(d.post); return}
  if(d.sheet){closeSheet(); return}
  if(d.save){if(S.saved[d.save]) delete S.saved[d.save]; else S.saved[d.save]=1; save(); var on=!!S.saved[d.save]; $$('[data-save="'+d.save+'"]').forEach(function(b){b.setAttribute('aria-pressed',on); b.lastChild.textContent=on?'Saved':'Save'; b.classList.remove('pop'); void b.offsetWidth; if(on) b.classList.add('pop')}); return}
  if(d.car){var car=t.parentNode.previousElementSibling; car.scrollBy({left:(+d.car)*car.clientWidth,behavior:'smooth'}); return}
  if(d.reset){if(!resetArmed){resetArmed=true; renderYou()} else {S=fresh(); save(); resetArmed=false; paintStreak(); renderYou()} return}
  if(d.i!=null&&t.parentNode.dataset.quiz){var box=t.parentNode, id=box.dataset.quiz, ch=+d.i; if(S.quiz[id]==null){S.quiz[id]=ch; if(ch===POSTS[id].a) addXP(2); else save()} showQuiz(box,ch); return}
  if(d.pl==='close'){closeLesson(); return}
  if(d.pl==='back'){P.i=Math.max(0,P.i-1); paintStep(-1); return}
  if(d.pl==='next'){plNext(); return}
  if(d.pl==='check'){check(); return}
  if(d.pick!=null){$$('#pl-opts .opt').forEach(function(b){b.setAttribute('aria-pressed',b===t)}); $('[data-pl="check"]',player).disabled=false; return}
  if(d.l!=null){$$('#pl-pairs [data-l]').forEach(function(b){b.setAttribute('aria-pressed',b===t)}); return}
  if(d.r!=null){
    var sel=$('#pl-pairs [data-l][aria-pressed="true"]'), s=P.steps[P.i]; if(!sel) return;
    if(sel.dataset.l===d.r){sel.classList.add('done'); t.classList.add('done'); sel.disabled=t.disabled=true; sel.setAttribute('aria-pressed','false'); s.left--; if(!s.left) feedback(s.slips===0,s.q.why)}
    else {s.slips++; t.classList.add('no'); setTimeout(function(){t.classList.remove('no')},450)}
    return;
  }
});
document.addEventListener('input',function(e){
  if(e.target.id==='pl-num'){$('[data-pl="check"]',player).disabled=!e.target.value.trim()}
  if(e.target.id==='lib-q'){query=e.target.value; $('#lib-r .list').innerHTML=searchBody()}
});
document.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&e.target.id==='pl-num'){e.preventDefault(); check()}
  if(e.target.classList&&e.target.classList.contains('car')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault(); e.target.scrollBy({left:(e.key==='ArrowRight'?1:-1)*e.target.clientWidth,behavior:'smooth'})}
  if(e.key==='Escape'){if(!sheet.hidden) closeSheet(); else if(P) closeLesson()}
});
document.addEventListener('scroll',function(e){
  var c=e.target; if(!c.classList) return;
  if(c.classList.contains('car')){c.nextElementSibling.querySelector('.n').textContent=(Math.round(c.scrollLeft/c.clientWidth)+1)+' / '+c.children.length; return}
  if(c===view&&V&&view.contains(V.root)){var r=V.root.getBoundingClientRect(), vr=view.getBoundingClientRect(); if(r.bottom<vr.top+40||r.top>vr.bottom-40) stopVideo()}
},true);
window.addEventListener('hashchange',function(){var h=location.hash.slice(1); if(h!==tab&&TABS.some(function(t){return t[0]===h})) go(h,true)});

/* ---------- offline support when installed from a real site ---------- */
try{if('serviceWorker' in navigator&&window.top===window&&/^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}

/* ---------- boot ---------- */
paintStreak();
var h0=location.hash.slice(1); go(TABS.some(function(t){return t[0]===h0})?h0:'today',true);
})();

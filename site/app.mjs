import {hub} from './course.mjs';
import {cores,domains} from './content.mjs';
import {browserRepository,newState,parseState,mergeBackup,addEvent,evidence,percent,questions,makeDraft,grade} from './model.mjs';

const views = {
  overview:['Home','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
  lessons:['Lessons','M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14'],
  flashcards:['Cards','M5 7h15v12H5z M2 15V4h15 M9 13h7'],
  practice:['Practice','M6 4h12v17H6z M9 9l2 2 4-4 M9 15h6 M9 18h6'],
  corrections:['Corrections','M4 20h4l12-12-4-4L4 16z M13 7l4 4'],
  revision:['Revision','M3 12a9 9 0 1 1 3 7 M3 5v7h7 M12 7v6l4 2'],
  history:['History','M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5'],
  data:['Study data','M4 5h16v14H4z M4 10h16 M9 10v9']
};
const icon = name => '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="'+views[name][1]+'"/></svg>';
const modes = {quiz:'Quiz',pbq:'PBQ',timed:'Timed assessment'};
const $ = sel => document.querySelector(sel);
const clean = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const when = value => new Date(value).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
const today = () => {
  const now = new Date();
  return new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
};
const action = (name,label,params='',primary=false) => '<button type="button" data-action="'+name+'" '+params+(primary?' class="primary"':'')+'>'+label+'</button>';
const link = (view,label,primary=false) => '<a class="button '+(primary?'primary':'')+'" href="#'+view+'">'+label+'</a>';
const status = text => '<span class="pill">'+text+'</span>';
const empty = text => '<p class="empty">'+text+'</p>';
const card = (content,extra='') => '<article class="card '+extra+'">'+content+'</article>';
const head = (kicker,title,description) => '<header class="page-head"><p class="kicker">'+kicker+'</p><h1>'+title+'</h1><p class="subtitle">'+description+'</p></header>';
const option = (v,l,selected) => '<option value="'+clean(v)+'"'+(v===selected?' selected':'')+'>'+clean(l)+'</option>';
const select = (label,name,options) => '<label>'+label+'<select name="'+name+'">'+options+'</select></label>';
const score = items => percent(items.filter(i=>i.ok).length,items.length);
const pct = value => value===null?'Unverified':value+'%';
const domainName = id => domains.find(d=>d.id===id)?.name??'All domains';
const currentView = () => {
  const key = location.hash.slice(1).split('?')[0];
  return key && Object.hasOwn(views,key)?key:'overview';
};
const selectedDomains = () => domains.filter(d=>d.core===core);
const domainOptions = (selected,all=false) => (all?option('all','All domains',selected):'')+selectedDomains().map(d=>option(d.id,d.name,selected)).join('');

let repository;
let state=newState();
let core='1201', flashId=null, revealed=false, lastAttempt=null, historyFilter='all';
let noticeTimer, activeView=currentView(), lessonOpen=null, flashDomain='all', storageError=false;
try {
  repository=browserRepository(window.localStorage);
  state=repository.load();
  const storedCore=localStorage.getItem('sankofa-aplus-core');
  if(Object.hasOwn(cores,storedCore))core=storedCore;
  if(/^#lessons\?domain=1202-[1-4]$/.test(location.hash))core='1202';
} catch {
  storageError=true;
}
function announce(message,persistent=false) {
  clearTimeout(noticeTimer);
  $('#notice').textContent=message;
  if(!persistent)noticeTimer=setTimeout(()=>{$('#notice').textContent='';},5000);
}
function save(next) {
  try {
    repository.save(next);
    storageError=false;
    state=next;
    return true;
  } catch {
    storageError=true;
    announce('Progress could not be saved. Check browser storage and try again.',true);
    return false;
  }
}
function record(kind,fields) {
  return save(addEvent(state,core,kind,fields));
}

function revisionOrder(m) {
  return [...m.summaries].sort((a,b)=>
    Number(b.open>0)-Number(a.open>0) ||
    ((100-(b.accuracy??0))*b.weight)-((100-(a.accuracy??0))*a.weight) ||
    b.open-a.open);
}
function overview(m) {
  const n=m.summaries.length;
  const done=m.summaries.filter(d=>d.done).length;
  const deck=m.summaries.reduce((a,d)=>a+d.cards.length,0);
  const mastered=m.summaries.reduce((a,d)=>a+d.mastered,0);
  const open=m.corrections.filter(c=>!c.verified).length;
  const next=revisionOrder(m)[0];
  return (core==='1201'?hub('overview',!!state.drafts[core])+'<h2>Exam domain activity</h2>':'<section class="hero"><div class="hero-copy"><p class="kicker">CompTIA A+ V15 · '+cores[core].name+' / 220-'+core+'</p><h1>Sankofa A+ Mastery</h1><p>Work through each exam domain, practise with scored questions, and revisit the mistakes that cost you marks.</p>'+link(state.drafts[core]?'practice':done<n?'lessons':'revision',state.drafts[core]?'Resume attempt':done<n?'Continue studying':'Review priorities',true)+'</div><div class="readiness"><div class="ring" style="--arc:'+(m.readiness??0)+'%">'+(m.readiness===null?'—':m.readiness+'%')+'</div><strong>Study readiness</strong><span>'+(m.readiness===null?'Awaiting activity':m.coverage+'% evidence coverage')+'</span></div></section>')+'<section class="metrics" aria-label="Progress summary">'+[
      ['lessons',done+' / '+n,'Summaries reviewed'],['flashcards',mastered+' / '+deck,'Cards mastered'],
      ['practice',m.attempts.length,'Scored attempts'],['corrections',open,'Open corrections']
    ].map(([key,value,label])=>'<div class="metric">'+icon(key)+'<strong>'+value+'</strong><span>'+label+'</span></div>').join('')+'</section>'+
    '<div class="dashboard"><section class="card pad"><div class="row"><h2>Domain coverage</h2>'+link('revision','View analysis')+'</div>'+
    m.summaries.map(d=>'<div class="entry"><div class="row"><h3>'+d.name+'</h3><span class="meta">'+d.weight+'% of exam</span></div><p>'+(d.coverage?Math.round(d.coverage*100)+'% evidence coverage':'Unverified · awaiting activity')+'</p><progress value="'+d.coverage+'" max="1" aria-label="'+d.name+' evidence coverage"></progress></div>').join('')+
    '</section><div class="stack"><section class="card pad stack"><h2>Next revision priority</h2><div><h3>'+next.name+'</h3><p class="muted">'+(next.open?next.open+' open correction'+(next.open===1?'':'s'):next.accuracy===null?'Build a baseline with a quiz or a PBQ.':'Latest practice accuracy '+next.accuracy+'%.')+'</p></div><div>'+link('revision','Review priorities')+'</div></section>'+
    '<section class="card pad stack"><h2>Recent attempts</h2>'+(m.attempts.length?m.attempts.slice(-3).reverse().map(a=>'<div class="row"><span>'+modes[a.mode]+'</span>'+status(score(a.items)+'%')+'</div>').join(''):empty('Your scored practice will appear here.'))+'<div>'+link('history','Study history')+'</div></section></div></div>';
}
function catalogue(view){return core==='1201'?hub(view):''}
function diagnosticLink(d){
  return core==='1202'?'<a href="/diagnosis/?core=2&amp;domain='+d.number+'">One clue changes →</a>':''
}
function lessons(m) {
  return catalogue('lessons')+head(cores[core].name,'Domain summaries','These quick reviews are tracked separately from workbook practice.')+
    '<div class="stack">'+m.summaries.map((d,i)=>card('<details data-lesson="'+d.id+'" '+((lessonOpen===d.id||(!lessonOpen&&i===0))?'open':'')+'><summary>'+d.number+'.0 · '+d.name+'</summary><div class="stack"><div class="row"><h2>'+d.title+'</h2>'+status(d.done?'Complete':'To study')+'</div><p>'+d.lesson+'</p><p class="muted"><strong>Worked example</strong> · '+d.example+'</p><div class="actions">'+
    diagnosticLink(d)+action('lesson',d.done?'Reopen summary':'Mark summary reviewed','data-id="'+d.id+'"',!d.done)+action('start','Take domain quiz','data-id="'+d.id+'" data-mode="quiz"')+'</div></div></details>')).join('')+'</div>';
}
function flashcards(m) {
  const deck=m.summaries.filter(d=>flashDomain==='all'||d.id===flashDomain)
    .flatMap(d=>d.cards.map(c=>({...c,domain:d.id})));
  const c=deck.find(c=>c.id===flashId)??deck[0];
  const index=deck.indexOf(c);
  const streak=m.cards.get(c.id)??0;
  return catalogue('flashcards')+head(cores[core].name,'Domain flashcards','Recall the answer before revealing it. Two correct self-ratings in a row count as mastery.')+
    '<div class="stack">'+card(select('Filter domain','flash-domain',domainOptions(flashDomain,true)))+
    card('<p class="kicker">'+domainName(c.domain)+'</p><h2>'+c.front+'</h2>'+(revealed?'<p>'+c.back+'</p>':'')+
    '<p class="meta">Card '+(index+1)+' of '+deck.length+' · '+(!m.cards.has(c.id)?'Unreviewed':streak>=2?'Mastered':streak+' of 2 recalls')+'</p>','flash')+
    card('<div class="actions">'+(revealed?action('rate','Try again','data-id="'+c.id+'" data-domain="'+c.domain+'" data-next="'+deck[(index+1)%deck.length].id+'" data-rating="no"')+
    action('rate','I recalled it','data-id="'+c.id+'" data-domain="'+c.domain+'" data-next="'+deck[(index+1)%deck.length].id+'" data-rating="yes"',true):action('reveal','Reveal answer','data-id="'+c.id+'"',true))+
    action('next-card','Previous card','data-id="'+deck[(index+deck.length-1)%deck.length].id+'"')+action('next-card','Next card','data-id="'+deck[(index+1)%deck.length].id+'"')+'</div>')+'</div>';
}
function result(a) {
  return card('<div class="row"><h2>'+modes[a.mode]+' result</h2>'+status(score(a.items)+'%')+'</div>'+
    '<p class="muted">'+domainName(a.domain)+' · '+a.items.filter(i=>i.ok).length+' / '+a.items.length+' correct'+(a.expired?' · Time expired':'')+(a.timed?' · '+a.seconds+' seconds':'')+'</p>'+
    '<details open><summary>Review answers</summary><div>'+a.items.map(i=>'<div class="entry"><h3>'+clean(i.prompt)+'</h3><p class="'+(i.ok?'success':'warning')+'">'+(i.ok?'Correct':'Your answer · '+clean(i.answer))+'</p>'+(!i.ok?'<p>Expected · '+clean(i.correct)+'</p>':'')+'</div>').join('')+'</div></details>'+
    '<div class="actions">'+action('another',state.drafts[core]?'Resume draft':'Choose another activity','',true)+link('corrections','Review corrections')+'</div>','stack');
}
function practice(m) {
  const draft=state.drafts[core];
  const a=m.attempts.find(a=>a.id===lastAttempt);
  if(draft&&!a){
    const qs=questions(core,draft.mode,draft.domain);
    const d=domains.find(d=>d.id===draft.domain);
    return head(cores[core].name,modes[draft.mode],d?.name??'Mixed practice across all exam domains.')+
      '<form id="attempt" class="stack"><div class="card row timer-bar"><strong id="answered">'+Object.keys(draft.answers).length+' / '+qs.length+' answered</strong>'+
      (draft.mode==='timed'?'<span id="clock" class="clock">'+(draft.deadline?'':'Untimed practice')+'</span>':'')+'</div>'+
      (draft.mode==='pbq'?card('<h2>Scenario</h2><p>'+d.scenario+'</p>','stack'):'')+
      qs.map((q,i)=>{
        const scenario=draft.mode==='timed'&&q.id.endsWith('-p0')?'<p class="muted">'+domains.find(d=>d.id===q.domain).scenario+'</p>':'';
        return '<fieldset class="card stack"><legend>'+(i+1)+'. '+q.prompt+'</legend>'+scenario+
          draft.orders[q.id].map(j=>'<label class="option"><input type="radio" name="'+q.id+'" value="'+j+'"'+(draft.answers[q.id]===j?' checked':'')+'>'+q.choices[j]+'</label>').join('')+'</fieldset>';
      }).join('')+card('<div class="actions">'+action('finish','Submit attempt','',true)+action('discard','Discard draft')+'</div>')+'</form>';
  }
  return catalogue('practice')+(core==='1201'?'<a href="/diagnosis/">One clue changes · Six lesson diagnostics →</a>':'')+head(cores[core].name,'Practice','Choose a domain quiz, a scenario-based PBQ or a mixed assessment.')+
    (a?result(a):'<div class="stack">'+card('<h2>Mixed assessment</h2><p class="muted">'+questions(core,'timed',null).length+' questions from all '+m.summaries.length+' domains. Your answers save as you go. Timed sessions submit automatically when time expires.</p><div class="actions">'+
    action('start','Start 10-minute assessment','data-mode="timed" data-seconds="600"',true)+action('start','Start untimed practice','data-mode="timed" data-seconds="0"')+'</div>','stack')+
    m.summaries.map(d=>card('<div class="row"><div><h3>'+d.name+'</h3><p class="meta">2 quiz questions · 3-step PBQ</p></div><div class="actions">'+diagnosticLink(d)+action('start','Take quiz','data-id="'+d.id+'" data-mode="quiz"')+action('start','Try PBQ','data-id="'+d.id+'" data-mode="pbq"')+'</div></div>')).join('')+'</div>');
}

function corrections(m) {
  const rows=m.corrections;
  return head(cores[core].name,'Correction log','Review missed answers and capture mistakes from other study sessions.')+
    '<div class="stack">'+card('<details><summary>Log a correction</summary><div><form data-form="correction" class="form-grid">'+select('Domain','domain',domainOptions())+
    '<label>What went wrong?<input name="title" required maxlength="180"></label><label class="wide">Correct method and retest plan<textarea name="note" required maxlength="900" rows="3"></textarea></label><div><button class="primary">Save correction</button></div></form></div></details>')+
    (rows.length?rows.map(c=>card('<div class="row"><h3>'+clean(c.title)+'</h3>'+status(c.verified?(c.auto?'Verified in practice':'Retest self-reported'):'Awaiting retest')+'</div><p class="meta">'+domainName(c.domain)+' · '+when(c.at)+'</p><p>'+clean(c.note)+'</p>'+
      (c.verified?'<p class="success">'+clean(c.verified.note)+' · '+when(c.verified.at)+'</p>':c.auto?
      '<div>'+action('start','Retest in '+(c.item.includes('-p')?'PBQ':'quiz'),'data-id="'+c.domain+'" data-mode="'+(c.item.includes('-p')?'pbq':'quiz')+'"')+'</div>':
      '<form data-form="verify" class="stack"><input type="hidden" name="target" value="'+clean(c.id)+'"><label>Retest result and evidence<input name="evidence" required maxlength="900"></label><div><button>Record retest</button></div></form>'),'stack')).join(''):empty('No corrections recorded. Missed or unanswered items from scored practice will appear here.'))+'</div>';
}
function revision(m) {
  return head(cores[core].name,'Revision priorities','Practise open corrections first, then review weak or untested domains by exam weight.')+
    '<div class="stack">'+card('<details><summary>How the readiness score works</summary><div class="stack"><p>Each domain combines its reviewed summary (15%), mastered flashcards (15%), latest quiz (25%), latest PBQ (20%) and latest timed assessment (25%). CompTIA’s domain weights combine these into one core score.</p><p>Missing activities contribute zero once you have some evidence. Evidence coverage tracks which types of activity you have tried. Domain accuracy pools the latest quiz, PBQ and timed results and shows the number of scored items. This starter bank samples each domain. The score is a study indicator, separate from CompTIA’s scaled exam score.</p></div></details>')+
    revisionOrder(m).map(d=>card('<div class="row"><h3>'+d.name+'</h3>'+status(d.sample?pct(d.accuracy)+' accuracy':'Unverified')+'</div>'+
    '<p class="meta">'+d.weight+'% exam weight · '+d.sample+' scored items · '+d.open+' open corrections</p><div class="actions">'+status('Quiz '+pct(d.quizScore))+status('PBQ '+pct(d.pbqScore))+status('Timed '+pct(d.timedScore))+'</div>'+
    '<div>'+action('start','Practise domain','data-id="'+d.id+'" data-mode="quiz"')+'</div>','stack')).join('')+
    card('<h2>My revision plan</h2><form data-form="plan" class="form-grid">'+select('Domain','domain',domainOptions())+
    '<label>Target date (optional)<input name="due" type="date"></label><label class="wide">Revision task<input name="title" maxlength="180" required></label><div><button class="primary">Add to plan</button></div></form>'+
    (m.plans.length?m.plans.map(p=>'<div class="entry row"><div><h3>'+clean(p.title)+'</h3><p>'+domainName(p.domain)+(p.due?' · Due '+clean(p.due):'')+' · '+(p.done?'Marked done':p.due&&p.due<today()?'Overdue':'Planned')+'</p></div>'+(!p.done?action('plan-done','Mark done','data-id="'+clean(p.id)+'"'):'')+'</div>').join(''):empty('No personal revision tasks yet.')),'stack')+'</div>';
}
function history(m) {
  const labels={lesson:'Lesson',card:'Flashcard',attempt:'Scored practice',correction:'Manual correction',verify:'Self-reported retest',plan:'Planned task','plan-done':'Plan marked done'};
  const rows=m.rows.filter(e=>historyFilter==='all'||e.kind===historyFilter).reverse();
  return head(cores[core].name,'Study history','A dated record of scored attempts, self-recorded progress and revision plans.')+
    '<div class="stack">'+card(select('Filter activity','history',option('all','All activity',historyFilter)+Object.entries(labels).map(([id,label])=>option(id,label,historyFilter)).join('')))+
    (rows.length?rows.map(e=>{
      if(e.kind==='attempt')return card('<div class="row"><h3>'+modes[e.mode]+' · '+domainName(e.domain)+'</h3>'+status(score(e.items)+'%')+'</div><p class="meta">'+when(e.at)+' · '+e.items.filter(i=>i.ok).length+' / '+e.items.length+' correct'+(e.expired?' · Time expired':'')+'</p>'+
        '<div>'+action('review','Review attempt','data-id="'+clean(e.id)+'"')+'</div>','stack');
      const detail=e.kind==='lesson'?(e.done?'Marked complete':'Reopened'):e.kind==='card'?(e.recalled?'Recalled':'Needs practice'):e.title??e.evidence??'';
      const domain=e.domain?' · '+domainName(e.domain):'';
      return card('<h3>'+labels[e.kind]+clean(domain)+'</h3><p class="meta">'+when(e.at)+'</p>'+(detail?'<p>'+clean(detail)+'</p>':''));
    }).join(''):empty('No matching activity yet.'))+'</div>';
}
function data() {
  return head('Workspace','Study data','Your progress saves in this browser. Use a backup to keep a copy or transfer your records.')+
    '<div class="stack">'+(storageError?card('<p class="warning">Browser storage is unavailable or could not be read.</p>'):'')+
    card('<h2>Move progress</h2><p><a href="/dashboard/?view=move">Transfer both cores, diagnostics and mastery history →</a></p><h3>Study-only backup (excludes diagnostics)</h3><p class="muted">Backups include saved activity and drafts from both cores. Import merges records by ID and keeps this browser’s active draft when both copies have one for the same core.</p><div>'+action('export','Download backup','',true)+'</div><form data-form="import" class="stack"><label>Choose a Sankofa A+ JSON backup<input type="file" name="backup" accept=".json,application/json" required></label><div><button>Import and merge</button></div></form>','stack')+
    card('<h2>Progress and evidence</h2><p>In-app submissions are scored automatically. Lesson completion, flashcard ratings and manually logged retests are self-reported. Revision plans stay outside the readiness score.</p><p class="muted">Previous tracker activity has not been imported. This workspace starts with an empty history.</p>','stack')+
    card('<h2>Future integrations</h2><p class="muted">GitHub source management, Vercel hosting, Supabase storage, sign-in and cross-device sync are planned. Use this Site and its browser storage to study today.</p>','stack')+'</div>';
}

const pages={overview,lessons,flashcards,practice,corrections,revision,history,data};
import {arrange,ready} from './workspace.mjs'
function render({focus=false}={}) {
  const model=evidence(state,core);
  $('#nav').innerHTML=Object.entries(views).map(([key,[label]])=>'<a href="#'+key+'"'+(activeView===key?' aria-current="page"':'')+'>'+icon(key)+label+'</a>').join('');
  const extra=$('#destinations nav')
  extra.replaceChildren(...Array.from($('#nav').children).slice(4))
  extra.insertAdjacentHTML('beforeend','<a href="/dashboard/">Learner dashboard</a>')
  $('#more').classList.toggle('current',!!extra.querySelector('[aria-current]'))
  $('#cores').innerHTML=Object.entries(cores).map(([key,c])=>action('core',c.name+' <small>220-'+key+'</small>','data-id="'+key+'" aria-pressed="'+(core===key)+'"')).join('');
  $('#objectives').href=cores[core].pdf;
  document.body.dataset.view=activeView; $('#nav').classList.remove('expanded');$('#more').setAttribute('aria-expanded','false');$('#content').innerHTML=pages[activeView](model);
  arrange(activeView,core,model);
  updateTimer();
  if(focus)$('#content').focus({preventScroll:true});
}
function navigate(view) {
  if(currentView()!==view)location.hash=view;
  else render();
}
function complete(draft,now=Date.now()) {
  const attempt=grade(draft,now);
  const drafts={...state.drafts};
  delete drafts[draft.core];
  if(!save({...state,drafts,events:[...state.events,attempt]}))return false;
  if(draft.core===core) lastAttempt=attempt.id;
  return true;
}
function updateTimer() {
  const draft=state.drafts[core];
  const clock=$('#clock');
  if(!clock||!draft?.deadline)return;
  const remaining=Math.max(0,Math.ceil((draft.deadline-Date.now())/1000));
  clock.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')+' remaining';
  if(remaining<=60)clock.classList.add('warning');
}
function tick() {
  for(const draft of Object.values(state.drafts)){
    if(draft.deadline&&Date.now()>=draft.deadline&&complete(draft)){
      if(draft.core===core)render({focus:activeView==='practice'});
      announce(cores[draft.core].name+' timed assessment submitted at expiry.');
    }
  }
  updateTimer();
}
function start(mode,id,seconds) {
  if(state.drafts[core]){
    lastAttempt=null;
    announce('Finish or discard your active draft before starting another attempt.');
  } else {
    const draft=makeDraft(core,mode,id??null,seconds);
    if(!save({...state,drafts:{...state.drafts,[core]:draft}}))return;
    lastAttempt=null;
  }
  navigate('practice');
  window.scrollTo(0,0);
  $('#content').focus({preventScroll:true});
}
function exportBackup() {
  const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download='sankofa-aplus-backup-'+today()+'.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
window.addEventListener('hashchange',()=>{
  if(location.hash==='#content')return;
  activeView=currentView();
  window.scrollTo(0,0);
  render({focus:true});
});
window.addEventListener('storage',event=>{
  if(event.key!=='sankofa-aplus-mastery-v1')return;
  try {
    state=repository.load();
    if(!document.activeElement?.closest('form:not(#attempt)'))render();
  } catch {
    announce('A change in another tab could not be loaded.',true);
  }
});
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-action]');
  if(!button)return;
  const {action:op,id,mode,seconds,rating,domain,next}=button.dataset;
  if(op==='core'){
    core=id;
    try {localStorage.setItem('sankofa-aplus-core',core);} catch {}
    flashId=null; revealed=false; lessonOpen=null; flashDomain='all'; lastAttempt=null;
    render();
    document.querySelector('[data-action="core"][data-id="'+id+'"]')?.focus();
  }
  if(op==='lesson'){
    const mark=evidence(state,core).lessons.get(id)!==true;
    if(record('lesson',{domain:id,done:mark})){
      lessonOpen=id;render();
      document.querySelector('[data-action="lesson"][data-id="'+id+'"]')?.focus();
      announce(mark?'Summary reviewed.':'Summary reopened.');
    }
  }
  if(op==='reveal'||op==='next-card'){
    flashId=id;revealed=op==='reveal';render();
    $(revealed?'[data-action="rate"]':'[data-action="reveal"]')?.focus();
  }
  if(op==='rate'&&record('card',{card:id,domain,recalled:rating==='yes'})){
    flashId=next;revealed=false;render();
    $('[data-action="reveal"]')?.focus();
    announce('Flashcard review saved.');
  }
  if(op==='start')start(mode,id,Number(seconds));
  if(op==='finish'){
    const draft=state.drafts[core];
    if(!draft)return;
    const missing=questions(core,draft.mode,draft.domain).length-Object.keys(draft.answers).length;
    if(missing&&(!draft.deadline||Date.now()<draft.deadline)&&!confirm('Submit with '+missing+' unanswered item(s)?'))return;
    if(complete(draft)) {window.scrollTo(0,0);render({focus:true});announce('Scored attempt saved.');}
  }
  if(op==='discard'&&confirm('Discard this draft and its answers?')){
    const drafts={...state.drafts}; delete drafts[core];
    if(save({...state,drafts})){render({focus:true});announce('Draft discarded.');}
  }
  if(op==='review'){lastAttempt=id;navigate('practice');}
  if(op==='another'){lastAttempt=null;render({focus:true});}
  if(op==='plan-done'&&record('plan-done',{target:id})){render();announce('Revision task marked done.');}
  if(op==='export')exportBackup();
});
document.addEventListener('change',event=>{
  const input=event.target;
  if(input.name==='flash-domain'){flashDomain=input.value;flashId=null;revealed=false;render();$('[name="flash-domain"]').focus();}
  if(input.name==='history'){historyFilter=input.value;render();$('[name="history"]').focus();}
  if(input.type!=='radio'||!input.closest('#attempt'))return;
  const draft=state.drafts[core];
  if(!draft)return;
  if(draft.deadline&&Date.now()>=draft.deadline){tick();return;}
  const answers={...draft.answers,[input.name]:Number(input.value)};
  if(save({...state,drafts:{...state.drafts,[core]:{...draft,answers}}})){
    $('#answered').textContent=Object.keys(answers).length+' / '+questions(core,draft.mode,draft.domain).length+' answered';
  } else {
    render();
  }
});
document.addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.target;
  const fd=new FormData(form);
  const value=name=>String(fd.get(name)??'').trim();
  const kind=form.dataset.form;
  if(kind==='import'){
    const file=fd.get('backup');
    if(!file?.size)return;
    try {
      if(file.size>10_000_000)throw Error('Choose a backup under 10 MB.');
      const backup=parseState(await file.text());
      if(save(mergeBackup(state,backup))){render();announce('Study records merged.');tick();}
    }catch(error){announce(error.message);}
    return;
  }
  const fields=kind==='verify'?{target:value('target'),evidence:value('evidence')}:
    kind==='plan'?{domain:value('domain'),title:value('title'),due:value('due')}:
    {domain:value('domain'),title:value('title'),note:value('note')};
  if(!kind)return;
  if(Object.entries(fields).some(([key,text])=>key!=='due'&&!text)){announce('Fill in the required fields.');return;}
  if(record(kind,fields)){render();announce('Study record saved.');}
});
render();
requestAnimationFrame(()=>setTimeout(ready,matchMedia("(prefers-reduced-motion: reduce)").matches||document.body.classList.contains("still")?0:520));
tick();
setInterval(tick,500);
if(storageError)announce('Saved progress could not be loaded. Check Study data for backup options.',true);

addEventListener('pageshow',e=>{if(e.persisted&&['overview','lessons','flashcards'].includes(activeView))render()});

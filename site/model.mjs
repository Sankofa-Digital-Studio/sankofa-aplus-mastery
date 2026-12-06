import {cores,domains,version} from './content.mjs';

const key = 'sankofa-aplus-mastery-v1';
const kinds = ['lesson','card','attempt','correction','verify','plan','plan-done'];
const domainById = Object.fromEntries(domains.map(d=>[d.id,d]));
const object = x => x && typeof x === 'object' && !Array.isArray(x);
const str = (x,max=900) => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
const known = (obj,k) => typeof k === 'string' && Object.hasOwn(obj,k);
const date = x => typeof x === 'string' && Number.isFinite(Date.parse(x));
export const percent = (n,d) => d ? Math.round(100*n/d) : null;
export const newState = () => ({schema:1,events:[],drafts:{}});
const makeId = () => globalThis.crypto.randomUUID();

export function questions(core,mode,domain) {
  const scoped = mode === 'timed' ? domains.filter(d=>d.core===core) : [domainById[domain]];
  return scoped.flatMap(d=>mode==='timed' ? [...d.quiz,d.pbq[0]] : d[mode]);
}

export function makeDraft(core,mode,domain,seconds,now=Date.now()) {
  return {
    id:makeId(),core,mode,domain,version,started:now,
    deadline:mode==='timed' && seconds ? now+seconds*1000 : null,
    orders:Object.fromEntries(questions(core,mode,domain).map(q=>{
      const order=q.choices.map((_,i)=>i);
      for(let i=order.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [order[i],order[j]]=[order[j],order[i]];
      }
      return [q.id,order];
    })),
    answers:{}
  };
}

export function grade(draft,now=Date.now()) {
  return {
    id:draft.id,core:draft.core,kind:'attempt',at:new Date(now).toISOString(),
    mode:draft.mode,domain:draft.domain,version:draft.version,
    seconds:Math.round((Math.min(now,draft.deadline??now)-draft.started)/1000),
    timed:draft.deadline!==null,expired:draft.deadline!==null && now>=draft.deadline,
    items:questions(draft.core,draft.mode,draft.domain).map(q=>{
      const answer=draft.answers[q.id];
      return {id:q.id,domain:q.domain,prompt:q.prompt,answer:q.choices[answer]??'Unanswered',
        correct:q.choices[0],ok:answer===0};
    })
  };
}

function validEvent(e) {
  if (!object(e)||!str(e.id,90)||!known(cores,e.core)||!date(e.at)||!kinds.includes(e.kind)) return false;
  const domain = domainById[e.domain];
  if (e.kind==='attempt') {
    return ['quiz','pbq','timed'].includes(e.mode) && (e.mode==='timed' ? e.domain===null : domain?.core===e.core)
      && str(e.version,80) && typeof e.timed==='boolean' && typeof e.expired==='boolean'
      && Number.isInteger(e.seconds) && e.seconds>=0
      && Array.isArray(e.items) && e.items.length>0 && e.items.length<=100 && e.items.every(i=>
        object(i)&&domainById[i.domain]?.core===e.core&&str(i.id,90)&&str(i.prompt)&&str(i.answer)&&str(i.correct)&&typeof i.ok==='boolean');
  }
  if (e.kind==='verify'||e.kind==='plan-done') return str(e.target,300) && (e.kind==='plan-done'||str(e.evidence));
  if (domain?.core!==e.core) return false;
  if (e.kind==='lesson') return typeof e.done==='boolean';
  if (e.kind==='card') return domain.cards.some(c=>c.id===e.card) && typeof e.recalled==='boolean';
  if (e.kind==='correction') return str(e.title,180)&&str(e.note);
  return str(e.title,180) && (e.due===''||(/^\d{4}-\d\d-\d\d$/.test(e.due)&&date(e.due)));
}

function validDraft(d,core) {
  if(!object(d)||d.core!==core||!str(d.id,90)||d.version!==version||
    !['quiz','pbq','timed'].includes(d.mode)||!Number.isFinite(d.started)||
    !(d.deadline===null||(d.mode==='timed'&&Number.isFinite(d.deadline)&&d.deadline>d.started))||
    !object(d.orders)||!object(d.answers)||
    (d.mode==='timed'?d.domain!==null:domainById[d.domain]?.core!==core))return false;
  return questions(core,d.mode,d.domain).every(q=>{
    const order=d.orders[q.id];
    const option=d.answers[q.id];
    return Array.isArray(order)&&order.length===q.choices.length&&new Set(order).size===q.choices.length&&
      order.every(i=>Number.isInteger(i)&&i>=0&&i<q.choices.length)&&
      (option===undefined||(Number.isInteger(option)&&option>=0&&option<q.choices.length));
  });
}

export function parseState(raw) {
  const value=JSON.parse(raw);
  if(!object(value)||value.schema!==1||!Array.isArray(value.events)||
    !value.events.every(validEvent)||!object(value.drafts)||
    !Object.entries(value.drafts).every(([core,d])=>known(cores,core)&&validDraft(d,core))||
    new Set(value.events.map(e=>e.id)).size!==value.events.length) throw Error('This file is not a valid Sankofa A+ backup.');
  return value;
}

export function browserRepository(storage) {
  return {
    load:()=>{const raw=storage.getItem(key);return raw===null?newState():parseState(raw);},
    save:state=>storage.setItem(key,JSON.stringify(state))
  };
}

export function mergeBackup(state,backup) {
  const events=new Map(backup.events.map(e=>[e.id,e]));
  state.events.forEach(e=>events.set(e.id,e));
  const drafts={...backup.drafts,...state.drafts};
  for(const [core,draft] of Object.entries(drafts)) if(events.has(draft.id)) delete drafts[core];
  return {schema:1,events:[...events.values()].sort((a,b)=>a.at.localeCompare(b.at)),drafts};
}

export function addEvent(state,core,kind,fields) {
  return {...state,events:[...state.events,{...fields,id:makeId(),at:new Date().toISOString(),core,kind}]};
}

export function evidence(state,core) {
  const rows=state.events.filter(e=>e.core===core).sort((a,b)=>a.at.localeCompare(b.at));
  const lessons=new Map(), cards=new Map(), attempts=[], corrections=new Map(), plans=new Map();
  for(const e of rows){
    if(e.kind==='lesson') lessons.set(e.domain,e.done);
    if(e.kind==='card') cards.set(e.card,e.recalled?(cards.get(e.card)??0)+1:0);
    if(e.kind==='attempt'){
      attempts.push(e);
      for(const item of e.items){
        if(!item.ok){
          const id=e.id+'/'+item.id;
          corrections.set(id,{id,domain:item.domain,title:item.prompt,note:item.answer+' → '+item.correct,at:e.at,auto:true,item:item.id,version:e.version});
        } else {
          for(const c of corrections.values()){
            if(c.auto&&c.item===item.id&&c.version===e.version&&!c.verified) c.verified={at:e.at,note:'Correct on a later scored attempt.'};
          }
        }
      }
    }
    if(e.kind==='correction') corrections.set(e.id,e);
    if(e.kind==='verify' && corrections.has(e.target) && !corrections.get(e.target).auto){
      const c=corrections.get(e.target);
      corrections.set(e.target,{...c,verified:{at:e.at,note:e.evidence}});
    }
    if(e.kind==='plan') plans.set(e.id,e);
    if(e.kind==='plan-done' && plans.has(e.target)) plans.set(e.target,{...plans.get(e.target),done:true});
  }
  const summaries=domains.filter(d=>d.core===core).map(d=>{
    const mastered=d.cards.filter(c=>(cards.get(c.id)??0)>=2).length;
    const lastItems=mode=>attempts.findLast(a=>a.mode===mode&&a.version===version
      && (mode!=='timed'||a.timed) && a.items.some(i=>i.domain===d.id))?.items.filter(i=>i.domain===d.id)??[];
    const sets=['quiz','pbq','timed'].map(lastItems);
    const scores=sets.map(items=>percent(items.filter(i=>i.ok).length,items.length));
    const [quiz,pbq,timed]=scores;
    const done=lessons.get(d.id)===true;
    const coverage=(Number(done)+Number(d.cards.some(c=>cards.has(c.id)))+scores.filter(s=>s!==null).length)/5;
    const open=[...corrections.values()].filter(c=>c.domain===d.id&&!c.verified).length;
    const readiness=.15*(done?100:0)+.15*percent(mastered,d.cards.length)+.25*(quiz??0)+.2*(pbq??0)+.25*(timed??0);
    const tested=sets.flat();
    const accuracy=percent(tested.filter(i=>i.ok).length,tested.length);
    return {...d,done,mastered,quizScore:quiz,pbqScore:pbq,timedScore:timed,coverage,readiness,accuracy,open,sample:tested.length};
  });
  const coverage=Math.round(summaries.reduce((n,d)=>n+d.coverage*d.weight,0));
  return {rows,lessons,cards,attempts,corrections:[...corrections.values()].reverse(),
    plans:[...plans.values()].reverse(),summaries,coverage,
    readiness:coverage?Math.round(summaries.reduce((n,d)=>n+d.readiness*d.weight/100,0)):null};
}

import {caseFor} from '../diagnosis/cases.mjs'
import {browserRepository,parseState,mergeBackup} from '../model.mjs'

export const cases=Array.from({length:10},(_,i)=>caseFor(new URLSearchParams(i<6?'lesson='+(i+1):'core=2&domain='+(i-5))))
const byKey=new Map(cases.map(c=>[c.key,c]))
const archive='sankofa.aplus.history.v1'
const studyKey='sankofa-aplus-mastery-v1'
const format='sankofa.aplus.progress'
const json=JSON.stringify
const same=(a,b)=>json(a)===json(b)
const read=(s,k,fallback)=>{const raw=s.getItem(k);return raw===null?fallback:JSON.parse(raw)}
const finished=s=>s.base.length===4||s.deep.length===10
const check=value=>{if(!value)throw Error('Incompatible or incomplete progress file. No records changed.')}
const uuid=id=>typeof id==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)
function clean(key,raw){
 const c=byKey.get(key)
 check(c&&Array.isArray(raw?.base)&&Array.isArray(raw?.deep)&&typeof raw.started==='boolean')
 const saved=c.restore(raw)
 check(saved.base.length===raw.base.length&&saved.deep.length===raw.deep.length&&saved.started===raw.started)
 const row=({answer,confidence})=>({answer,confidence})
 const result={base:saved.base.map(row),deep:saved.deep.map(row),started:saved.started}
 if(raw.id!=null){
  check(uuid(raw.id))
  result.id=raw.id
 }
 if(raw.at!=null){
  check(finished(result)&&result.id&&typeof raw.at==='string'&&Number.isFinite(Date.parse(raw.at))&&new Date(raw.at).toISOString()===raw.at)
  result.at=raw.at
 }
 return result
}
function unique(entries){
 const map=new Map()
 for(const {key,session} of entries){
  const s=clean(key,session)
  check(finished(s))
  const id=key+':'+(s.id||'earlier')+':'+json([s.base,s.deep])
  if(map.has(id))continue
  map.set(id,{key,session:s})
 }
 return [...map.values()].sort((a,b)=>(a.session.at||'').localeCompare(b.session.at||''))
}
export function archiveResult(storage,key,session){
 if(!finished(session))return
 const existing=read(storage,archive,[])
 const next=unique([...existing,{key,session}])
 if(!same(existing,next))storage.setItem(archive,json(next))
}
const practiceKey='sankofa.aplus.adaptive.v1'
function uniquePractice(rows){
 check(Array.isArray(rows))
 const all=new Map()
 for(const {uid,topic,at,id,answer,confidence,offset} of rows){
  check(uuid(uid)&&Number.isInteger(topic)&&cases[topic]&&typeof id==='string'&&
   /^[0-9]-[0-5]$/.test(id)&&Number(id[0])===topic&&Number.isSafeInteger(at)&&at>0&&at<=8640000000000000&&
   [0,1,2].includes(answer)&&[0,1,2].includes(confidence)&&[0,1,3,7,14].includes(offset))
  const event={uid,topic,at,id,answer,confidence,offset}
  if(all.has(uid))check(same(event,all.get(uid)))
  all.set(uid,event)
 }
 return [...all.values()].sort((a,b)=>a.at-b.at)
}
export function savePractice(storage,event){
 const items=uniquePractice([...read(storage,practiceKey,[]),event])
 storage.setItem(practiceKey,json(items))
}
const benchKey='sankofa.aplus.workbench.v1'
function mergeBench(rows){
 check(Array.isArray(rows))
 const existing=new Map()
 for(const {uid,topic,at,answers} of rows){
  check(uuid(uid)&&Number.isInteger(topic)&&cases[topic]&&Array.isArray(answers)&&answers.length>0&&answers.length<=4&&
   answers.every(n=>Number.isInteger(n)&&n>=0&&n<3)&&Number.isSafeInteger(at)&&at>0&&at<=8640000000000000)
  const old=existing.get(uid)
  if(old){
   check(old.topic===topic&&old.answers.slice(0,answers.length).every((n,i)=>answers[i]===n))
   if(old.answers.length>=answers.length)continue
  }
  existing.set(uid,{uid,topic,at,answers})
 }
 return [...existing.values()].sort((a,b)=>a.at-b.at)
}
export function saveBench(storage,row){
 const rows=mergeBench([...read(storage,benchKey,[]),row])
 storage.setItem(benchKey,json(rows))
}

export function snapshot(storage){
 const active={},all=read(storage,archive,[])
 check(Array.isArray(all))
 for(const {key} of cases){
  const raw=read(storage,key,null)
  if(!raw)continue
  const s=clean(key,raw)
  if(!s.base.length)continue
  active[key]=s
  if(finished(s))all.push({key,session:s})
 }
 return {format,version:1,bench:mergeBench(read(storage,benchKey,[])),practice:uniquePractice(read(storage,practiceKey,[])),study:browserRepository(storage).load(),active,history:unique(all)}
}
export function historyRows(history){
 return history.map(({key,session:s})=>{
  const c=byKey.get(key)
  const missed=c.pair.filter((q,i)=>!c.correct(q,s.base[i]))
  const deep=s.deep.length===10
  const levels=deep?c.report(s.deep):[]
  const gaps=deep?levels.flatMap(l=>l.rows.filter(r=>!r.pass).map(r=>r.skill)):missed.map(q=>q.skill)
  const score=deep?levels.reduce((n,l)=>n+l.score,0):null
  const transfer=deep?'Diagnostic '+score+'/10':'Transfer '+(c.correct(c.retry,s.base[3])?'passed':'needs review')
  return {topic:(c.isCoreTwo?'Core 2':'Core 1')+' · '+c.topic,at:s.at,score,total:10,
   summary:'Case '+(3-missed.length)+'/3 · '+transfer,levels:levels.map(l=>({score:l.score,total:l.rows.length})),gaps}
 })
}
function validate(file){
 if(file?.schema===1)return {study:parseState(json(file)),history:[],active:{}}
 check(file?.format===format&&file.version===1&&Array.isArray(file.history)&&file.active&&typeof file.active==='object'&&!Array.isArray(file.active))
 const active={},all=[...file.history]
 for(const [key,raw] of Object.entries(file.active)){
  const s=clean(key,raw)
  check(s.base.length)
  active[key]=s
  if(finished(s))all.push({key,session:s})
 }
 return {bench:mergeBench(file.bench??[]),practice:uniquePractice(file.practice??[]),study:parseState(json(file.study)),active,history:unique(all)}
}
function advances(current,incoming){
 return current.id&&current.id===incoming.id&&current.base.every((r,i)=>same(r,incoming.base[i]))&&
 current.deep.every((r,i)=>same(r,incoming.deep[i]))&&(!current.started||incoming.started)
}
export function planImport(storage,file){
 const incoming=validate(file),local=snapshot(storage)
 const history=unique([...local.history,...incoming.history])
 const study=mergeBackup(local.study,incoming.study)
 const active={}
 let kept=0,updated=0
 for(const [key,next] of Object.entries(incoming.active)){
  const old=local.active[key]
  if(same(next,old))continue
  if(!old||advances(old,next)||(finished(old)&&(!finished(next)||(next.at||'')>(old.at||'')))){
   active[key]=next
   updated++
  }else if(!finished(next))kept++
 }
 const drafts=Object.keys(incoming.study.drafts).filter(k=>local.study.drafts[k]&&!same(local.study.drafts[k],incoming.study.drafts[k])).length
 const practice=uniquePractice([...local.practice,...(incoming.practice||[])])
 const bench=mergeBench([...local.bench,...(incoming.bench||[])])
 const count=history.length-local.history.length
 const summary=count+' new completed sessions · '+(bench.length-local.bench.length)+' new tickets · '+(practice.length-local.practice.length)+' new practice answers · '+updated+' topic updates · '+(study.events.length-local.study.events.length)+' new study records · '+Object.keys(incoming.study.drafts).length+' incoming study drafts. '+(kept+drafts?'Local work takes priority. '+(kept+drafts)+' conflicting incoming drafts will be skipped.':'Duplicate records are skipped.')
 return {summary,before:json(local),active,study,history,practice,bench}
}
export function applyImport(storage,file,preview){
 const plan=planImport(storage,file)
 check(plan.before===preview.before)
 const entries=[[benchKey,plan.bench],[practiceKey,plan.practice],[archive,plan.history],[studyKey,plan.study],...Object.entries(plan.active)]
 const undo=[]
 try{
  for(const [k,v] of entries){
   const previous=storage.getItem(k)
   if(previous===json(v))continue
   storage.setItem(k,json(v))
   undo.push([k,previous])
  }
 }catch{
  for(const [k,old] of undo.reverse())old===null?storage.removeItem(k):storage.setItem(k,old)
  throw Error('Import stopped. Local progress restored. Check device storage.')
 }
 return 'Progress merged. Open Mastery history or return to the dashboard.'
}

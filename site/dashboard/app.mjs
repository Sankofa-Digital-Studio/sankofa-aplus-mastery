import {workbench,workbenchSummary} from './workbench.mjs'
import {review,queue} from './review.mjs'
import {MasteryHistory,ProgressPortability} from '../vendor/learning/progress.mjs'
import {snapshot,historyRows,planImport,applyImport} from './records.mjs'
import {LearnerDashboard} from '../vendor/learning/dashboard.mjs'
import {caseFor,levels} from '../diagnosis/cases.mjs'
import {drills,videos,videosByName} from './drills.mjs'

const view=document.querySelector('#view')
const notice=document.querySelector('#notice')
const guide=[
 'Retrieve the term without looking. Name a similar term and explain the difference.',
 'Explain the cause in your own words. What evidence would contradict it?',
 'Choose one safe action and predict its result before trying it.',
 'Separate what you observed from what you inferred. Change one variable.',
 'Challenge your preferred explanation with a competing cause.',
 'Build a plan with a baseline, one reversible change and a verification step.'
]
function readTopic(i,history){
 const second=i>=6
 const query=second?'core=2&domain='+(i-5):'lesson='+(i+1)
 const c=caseFor(new URLSearchParams(query))
 let raw
 try{raw=JSON.parse(localStorage.getItem(c.key))}
 catch{notice.textContent='Some records could not be read. Results may be incomplete.'}
 const {base,deep}=c.restore(raw)
 if(raw&&(raw.base?.length!==base.length||raw.deep?.length!==deep.length))
  notice.textContent='An incomplete record was found. Resume the case to recover from the last valid answer.'
 const previous=history.findLast(a=>a.key===c.key)?.session
 const lastTest=history.findLast(a=>a.key===c.key&&a.session.deep.length===10)?.session
 const scoredBase=base.length>=3?base:previous?.base||[]
 const scoredDeep=deep.length===10?deep:lastTest?.deep||[]
 const observations=[]
 function add(q,a){
  observations.push({level:q.level,skill:q.skill,prompt:q.prompt,why:q.why,
   pass:c.correct(q,a),confidence:a.confidence,response:[a.answer].flat().map(n=>q.options[n]).join(' → ')})
 }
 if(scoredBase.length>=3)c.pair.forEach((q,j)=>add(q,scoredBase[j]))
 if(scoredDeep.length===10)c.diagnostic.forEach((q,j)=>add(q,scoredDeep[j]))
 const stage=c.nextStep(base)
 const pending=base.length>0&&(stage==='pair'||stage==='retry'||(stage==='diagnostic'&&deep.length<10))
 const status=base.length<3?'Case · '+base.length+'/3 submitted':stage==='diagnostic'?
  'Case passed · Diagnostic '+deep.length+'/10 submitted':base.length===3?
  'Transfer check available':'Transfer check '+(c.correct(c.retry,base[3])?'passed':'needs review')+' · Original result retained'
 return {name:c.topic,group:second?'Core 2':'Core 1',pending,status,observations,
   href:'/diagnosis/?'+query,practice:'?practice='+(i+1),resource:videos[i],resourceLabel:videosByName[i]+' · V15 video'}
}
function practice(i,t){
 const panel=document.createElement('section')
 panel.id='practice'
 panel.innerHTML='<a href="/dashboard/">← Revision path</a><h2></h2><p id="case"></p><p>Think aloud or write your answer before comparing. This ungraded exercise stays in this tab.</p>'
 panel.querySelector('h2').textContent=t.name+' · Three perspectives'
 panel.querySelector('#case').textContent=drills[i][0]
 const video=document.createElement('a')
 video.href=t.resource
 video.target='_blank'
 video.rel='noopener noreferrer'
 video.textContent=t.resourceLabel+' ↗'
 panel.append(video)
 const questions=['Which observation matters most?','What else could explain it?','What safe test would distinguish the explanations?']
 function ask(j){
  const label=document.createElement('label'),input=document.createElement('textarea')
  input.rows=2
  label.textContent=(j+1)+' / 3 · '+questions[j]
  label.append(input)
  const btn=document.createElement('button'),answer=document.createElement('output')
  btn.textContent='Compare reasoning'
  btn.onclick=()=>{
   btn.remove()
   answer.textContent=drills[i][j+1]
   answer.tabIndex=-1
   answer.focus()
   if(j<2)ask(j+1)
   else{
    const link=document.createElement('a')
    link.href='/dashboard/'
    link.textContent='Return to your revision path →'
    panel.append(link)
   }
  }
  panel.append(label,btn,answer)
 }
 ask(0)
 view.replaceChildren(panel)
}
const index=Number(new URLSearchParams(location.search).get('practice'))-1
const mode=new URLSearchParams(location.search).get('view')
document.querySelectorAll('.pages a')[mode==='history'?1:mode==='move'?2:mode==='adaptive'?3:mode==='bench'?4:0].setAttribute('aria-current','page')
function render(){
 notice.textContent=''
 if(mode==='bench'){
  document.querySelector('#note').textContent='Simulated service desk · Choose a ticket. Your first test counts, but you can gather more evidence. No real device settings change.'
  try{workbench(view)}catch{notice.textContent='Cannot load saved tickets. Check browser storage.'}
  return
 }
 if(mode==='history'){
  document.querySelector('#note').textContent='Compare completed sessions by topic. Diagnostic scores compare the last two full tests. Transfer checks stay separate. L1 recall · L2 explain · L3 apply · L4 analyse · L5 evaluate · L6 design.'
  try{view.replaceChildren(MasteryHistory({attempts:historyRows(snapshot(localStorage).history),levels}))}
  catch{notice.textContent='Could not read saved records. Check browser storage. No data was changed.'}
  return
 }
 if(mode==='move'){
  document.querySelector('#note').textContent='Manual transfer between devices or site addresses. No account required. Close other study tabs before importing.'
  view.replaceChildren(ProgressPortability({
   description:'Includes workbench tickets, adaptive answers, retention dates, both cores’ diagnostic sessions, history, study events, notes and quiz drafts. Excludes profile settings and standalone workbook files. This file is not encrypted. Only import your own backups.',
   filename:'sankofa-aplus-'+new Date().toISOString().slice(0,10)+'.json',
   download:()=>snapshot(localStorage),
   preview:file=>planImport(localStorage,file),
   commit:(file,plan)=>applyImport(localStorage,file,plan)
  }))
  return
 }
 let history=[]
 try{history=snapshot(localStorage).history}catch{notice.textContent='History unavailable. Showing current sessions only.'}
 const topics=drills.map((_,i)=>readTopic(i,history))
 try{
  const due=queue(snapshot(localStorage)).filter(r=>r.due).length
  document.querySelector('#adaptive-link').textContent=due?'Review due · '+due:'Adaptive practice'
  if(mode==='adaptive'){
   document.querySelector('#note').textContent='Checks are due 1, 3, 7 and 14 days after your first completed session or adaptive answer. Return here to check what’s due. Missed dates are spaced at least a day apart.'
   return review(view,topics,Number(new URLSearchParams(location.search).get('topic'))-1)
  }
 }catch{notice.textContent='Practice records unavailable. Check browser storage.'}
 if(Number.isInteger(index)&&topics[index])return practice(index,topics[index])
 const interrupted=topics.filter(t=>t.pending&&!t.observations.length)
 if(interrupted.length&&!notice.textContent)notice.textContent='Unfinished cases excluded from scores · '+interrupted.map(t=>t.name).join(', ')
 view.replaceChildren(LearnerDashboard({topics,levels,guide}))
 try{
  const rows=snapshot(localStorage).bench
  if(rows.length)view.prepend(workbenchSummary(rows))
 }catch{notice.textContent='Workbench progress could not be read.'}
}
render()
if(index===-1){
 window.addEventListener('pageshow',e=>{if(e.persisted)render()})
 window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('sankofa.aplus.'))render()})
}

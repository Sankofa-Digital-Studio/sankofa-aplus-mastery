import {TechnicianWorkbench,markTicket} from '../vendor/learning/workbench.mjs'
import {tickets} from './bench-cases.mjs'
import {cases,saveBench,snapshot} from './records.mjs'
const outcomes=[
 'Scanner now sends data to the POS test window.',
 'Intake clear. Temperature monitoring enabled.',
 'Memory replacement complete. Startup check available.',
 'Local boot entry saved. Restart required.',
 'Host negotiates 90 W. Load check available.',
 'Approved DNS settings reapplied. Test by name.',
 'Mapping updated. Sign-in timing pending.',
 'Session containment requested. Verify with the response team.',
 'Suspect add-in isolated. Repeat the print task.',
 'Newer recovery point mounted in the isolated environment.'
]
const name=i=>(i<6?'Core 1':'Core 2')+' · '+cases[i].topic
const stages=['Test','Diagnosis','Repair','Verification']
function node(tag,text){
 const n=document.createElement(tag)
 n.textContent=text
 return n
}
export function workbench(view){
 view.innerHTML='<section class="bench-top"><label for="ticket">Virtual technician workbench</label><select id="ticket"></select><span id="bench-count"></span></section><div id="station"></div><section class="bench-log"><h2>Ticket history</h2><div id="bench-history"></div></section>'
 const picker=view.querySelector('#ticket'),log=view.querySelector('#bench-history')
 function history(){
  const rows=snapshot(localStorage).bench
  const completed=rows.filter(r=>r.answers.length===4)
  const solved=new Set(completed.filter(r=>markTicket(tickets[r.topic],r.answers).score===4).map(r=>r.topic))
  view.querySelector('#bench-count').textContent=solved.size+' / 10 verified · '+completed.length+' attempts'
  log.replaceChildren()
  if(!completed.length)log.append(node('p','Finish a ticket to see your results here.'))
  for(const r of completed.slice().reverse()){
   const {score,steps}=markTicket(tickets[r.topic],r.answers)
   const detail=document.createElement('details')
   detail.append(node('summary',name(r.topic)+' · '+score+'/4'),node('p',new Date(r.at).toLocaleString()))
   const t=tickets[r.topic]
   const choices=[t.tests.map(x=>x.label),t.causes,t.fixes,t.checks]
   steps.forEach((pass,j)=>detail.append(node('p',stages[j]+' · '+(pass?'Correct':'Review')+' — '+choices[j][r.answers[j]])))
   const link=node('a','Practise this topic →')
   link.href='?view=adaptive&topic='+(r.topic+1)
   detail.append(link)
   log.append(detail)
  }
  picker.replaceChildren(...tickets.map((t,i)=>{
   const partial=rows.some(r=>r.topic===i&&r.answers.length<4)
   return new Option(name(i)+(partial?' · Resume':solved.has(i)?' · Verified':''),i,false,i===index)
  }))
  return rows
 }
 const requested=Number(new URLSearchParams(location.search).get('ticket'))-1
 let index=tickets[requested]?requested:0
 function open(){
  const rows=history()
  const active=rows.findLast(r=>r.topic===index&&r.answers.length<4)
  let uid=active?.uid||crypto.randomUUID()
  const save=answers=>{
   saveBench(localStorage,{uid,topic:index,at:Date.now(),answers})
   if(answers.length===4)uid=crypto.randomUUID()
   history()
  }
  view.querySelector('#station').replaceChildren(TechnicianWorkbench({
   reference:'A+ / TICKET '+String(index+1).padStart(2,'0'),ticket:tickets[index],
   initial:active?.answers||[],onChange:save,onComplete:save,outcomes:[outcomes[index]]
  }))
 }
 picker.onchange=()=>{
  index=Number(picker.value)
  window.history.replaceState(null,'','?view=bench&ticket='+(index+1))
  open()
 }
 open()
}
export function workbenchSummary(rows){
 const box=node('div','')
 box.className='bench-summary'
 const done=rows.filter(r=>r.answers.length===4).reverse()
 const unfinished=rows.findLast(r=>r.answers.length<4)
 const solved=new Set(done.filter(r=>markTicket(tickets[r.topic],r.answers).score===4).map(r=>r.topic))
 const missed=done.find(r=>!solved.has(r.topic))
 const target=unfinished??missed
 box.append(node('strong','Workbench · '+solved.size+'/10 verified'))
 if(missed&&!unfinished){
  const step=markTicket(tickets[missed.topic],missed.answers).steps.indexOf(false)
  box.append(node('span',name(missed.topic)+' · Review '+stages[step].toLowerCase()))
 }
 const link=node('a',unfinished?'Resume ticket →':missed?'Revisit ticket →':solved.size===10?'View history →':'Next ticket →')
 const next=target?.topic??cases.findIndex((_,i)=>!solved.has(i))
 link.href=next<0?'?view=bench#bench-history':'?view=bench&ticket='+(next+1)
 box.append(link)
 return box
}

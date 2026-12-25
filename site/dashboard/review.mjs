import {AdaptiveQuestion,RetentionChecks,retentionPlan,chooseQuestion} from '../vendor/learning/adaptive.mjs'
import {practiceBank} from './questions.mjs'
import {cases,snapshot,savePractice} from './records.mjs'
import {levels} from '../diagnosis/cases.mjs'

function el(tag,text){
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 return n
}
function action(text,fn){
 const b=el('button',text)
 b.type='button'
 b.onclick=fn
 return b
}
export function schedule(data,index,now=Date.now()){
 const events=data.practice.filter(e=>e.topic===index).map(e=>({...e,level:Number(e.id.split('-')[1])+1,pass:e.answer===0}))
 const dates=data.history.filter(r=>r.key===cases[index].key&&r.session.at).map(r=>Date.parse(r.session.at))
 const start=Math.min(dates[0]??Infinity,events[0]?.at??Infinity)
 const plan=Number.isFinite(start)?retentionPlan(start,events,now):[]
 return {index,events,plan,due:plan.find(r=>r.status==='due'),next:plan.find(r=>r.status==='waiting')}
}
export function queue(data){
 return cases.map((_,i)=>schedule(data,i)).sort((a,b)=>(a.due?.at??Infinity)-(b.due?.at??Infinity))
}
export function review(view,topics,requested){
 const panel=el('section')
 panel.className='sk-records review-panel'
 view.replaceChildren(panel)
 const picker=el('select')
 picker.setAttribute('aria-label','Practice topic')
 const content=el('div')
 panel.append(picker,content)
 const data=snapshot(localStorage)
 const list=queue(data)
 const initial=list.find(r=>r.due)?.index??topics.findIndex(t=>t.observations.some(o=>!o.pass))
 let index=Number.isInteger(requested)&&topics[requested]?requested:Math.max(initial,0)
 for(const [i,t] of topics.entries()){
  const option=new Option(t.group+' · '+t.name,i,false,i===index)
  picker.add(option)
 }
 picker.onchange=()=>{index=Number(picker.value);draw()}
 function draw(feedback){
  const current=snapshot(localStorage)
  const states=queue(current)
  const {events,plan,due,next}=states.find(s=>s.index===index)
  const topic=topics[index]
  const pending=states.filter(r=>r.due)
  content.replaceChildren()
  for(const option of picker.options){
   const t=topics[option.value]
   option.textContent=t.group+' · '+t.name+(pending.some(r=>r.index===Number(option.value))?' · Due':'')
  }
  document.querySelector('#adaptive-link').textContent=pending.length?'Review due · '+pending.length:'Adaptive practice'
  const later=el('div')
  if(pending.length>0){
   const other=pending.find(r=>r.index!==index)
   content.append(el('p',pending.length+' topics due now'))
   if(other)later.append(action('Check '+topics[other.index].name+' →',()=>{picker.value=other.index;index=other.index;draw()}))
  }
  const heading=el('h2',feedback?'Answer review':due?'Day '+due.offset+' retention check':'Adaptive practice')
  heading.tabIndex=-1
  content.append(heading)
  if(feedback)heading.focus()
  if(plan.length){
   content.append(RetentionChecks({plan}))
   if(!due)content.append(el('p',next?'Next check · '+new Date(next.at).toLocaleString():'All four checks recorded. You can keep practising.'))
  }else content.append(el('p','Your first answer starts checks on days 1, 3, 7 and 14.'))
  if(feedback){
   const {question,record}=feedback
   const label=record.offset?'Day '+record.offset+' · ':'Practice · '
   content.append(el('strong',label+(record.answer===0?'Correct':'Review this decision')),el('p',question.prompt),
    el('p','Your choice — '+question.options[record.answer]))
   if(record.answer!==0)content.append(el('p','Best answer — '+question.options[0]))
   content.append(el('p',record.answer===0?'Try explaining why another answer fails.':'Which clue rules out your first choice? Compare the reasoning before trying again.'))
   const link=el('a','Review a worked scenario')
   link.href='?practice='+(index+1)
   content.append(action('Next question →',()=>draw()),link)
  }else{
   const bank=practiceBank(index)
   const question=chooseQuestion(bank,events,topic.observations,!!due)
   const order=[0,1,2]
   for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
   const label='L'+question.level+' · '+levels[question.level-1]
   content.append(el('strong',label),el('p',due?'Recall first. This answer records today’s check.':events.length?'Difficulty follows your last answer. Early practice leaves your review dates unchanged.':topic.observations.some(o=>!o.pass)?'Starting from a missed level in your assessment.':'Start here and the next question will adapt.'))
   const message=el('p')
   message.setAttribute('role','alert')
   content.append(AdaptiveQuestion({question:{...question,options:order.map(n=>question.options[n])},onAnswer:({answer,confidence})=>{
    try{
     const record={topic:index,uid:crypto.randomUUID(),at:Date.now(),offset:due?.offset||0,id:question.id,confidence,answer:order[answer]}
     const fresh=schedule(snapshot(localStorage),index,record.at)
     if(fresh.events.length!==events.length||fresh.due?.offset!==due?.offset){draw();return}
     savePractice(localStorage,record)
     draw({question,record})
    }catch{message.textContent='Could not save. Check browser storage before trying again.'}
   }}),message)
  }
  if(events.length){
   const log=el('details')
   log.append(el('summary','Answer history · '+events.length))
   for(const r of events.slice().reverse()){
    const q=practiceBank(index)[r.level-1]
    const item=el('article')
    item.append(el('strong',(r.offset?'Day '+r.offset:'Practice')+' · L'+r.level+' · '+(r.pass?'Correct':'Missed')),el('p',new Date(r.at).toLocaleString()),el('p',q.prompt),el('p','Your choice — '+q.options[r.answer]))
    log.append(item)
   }
   content.append(log)
  }
  content.append(later)
 }
 draw()
}

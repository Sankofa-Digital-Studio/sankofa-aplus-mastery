import {archiveResult} from '../dashboard/records.mjs'
import {ConfidenceCheck,OneClueChanges} from '../vendor/learning/index.mjs'
import {key,isCoreTwo,names,topic,lesson,facts,change,levels,pair,retry,diagnostic,correct,nextStep,report,restore} from './cases.mjs'
const task=document.querySelector('#task'),context=document.querySelector('#context')
const reviewUrl=isCoreTwo?'/#lessons?domain=1202-'+lesson:'/core-1/0'+lesson+'/index.html'

const select=document.querySelector('#lesson')
if(isCoreTwo)select.setAttribute("aria-label","Choose Core 2 domain")
names.forEach((name,i)=>select.add(new Option('0'+(i+1)+' · '+name,i+1,false,i+1===lesson)))
select.onchange=()=>location.assign((isCoreTwo?'/diagnosis/?core=2&domain=':'/diagnosis/?lesson=')+select.value)
document.title=topic+' · One clue changes · Sankofa A+'
const empty=()=>({base:[],deep:[],started:false})
let session=empty()
try{
 const saved=JSON.parse(localStorage.getItem(key))
 session=restore(saved)
 if(saved?.id&&typeof saved.id==='string'&&/^[a-f0-9-]{36}$/.test(saved.id))session.id=saved.id
 if(session.id&&saved?.at&&(session.deep.length===10||session.base.length===4))session.at=saved.at
 if(saved&&(saved.base?.length!==session.base.length||saved.deep?.length!==session.deep.length)){
  document.querySelector('#status').textContent='Some saved answers were incomplete. Continue from the first unanswered step.'
 }
}catch{}
function save(){
 try{
  session.id??=crypto.randomUUID()
  if(session.deep.length===10||session.base.length===4)session.at??=new Date().toISOString()
  localStorage.setItem(key,JSON.stringify(session))
  archiveResult(localStorage,key,session)
  document.querySelector('#status').textContent=''
 }
 catch{document.querySelector('#status').textContent='Storage unavailable. Keep this tab open to retain progress.'}
}
function action(label,fn,primary=true){
 const b=document.createElement('button')
 b.type='button'
 b.className=primary?'go':''
 b.textContent=label
 b.onclick=fn
 task.append(b)
 return b
}
function show(tag,title,copy,progress=''){
 context.innerHTML='<small>CORE '+(isCoreTwo?2:1)+' · '+topic+' / '+tag+'</small><h1>'+title+'</h1><p>'+copy+'</p>'+progress
 task.replaceChildren()
 task.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function ask(q,commit){
 const form=document.createElement('form')
 form.innerHTML='<h2 id="prompt">'+q.prompt+'</h2>'
 form.setAttribute('aria-labelledby','prompt')
 task.append(form)
 const order=[]
 const ordered=Array.isArray(q.key)
 const choices=q.options.map((text,i)=>{
  const row=document.createElement(ordered?'button':'label')
  row.className='option'
  if(ordered){
   row.type='button'
   row.onclick=()=>{
    const pos=order.indexOf(i)
    if(pos>=0)order.splice(pos,1)
    else if(order.length<3)order.push(i)
    choices.forEach((el,j)=>{
     el.textContent=(order.includes(j)?(order.indexOf(j)+1)+'. ':'')+q.options[j]
     el.disabled=order.length===3&&!order.includes(j)
    })
    submit.disabled=order.length!==3
   }
  }else{
   const radio=document.createElement('input')
   Object.assign(radio,{type:'radio',required:true,name:'answer',value:i})
   row.append(radio)
  }
  row.append(text)
  form.append(row)
  return row
 })
 if(ordered)form.insertAdjacentHTML('beforeend','<p>Tap a numbered step to remove it.</p>')
 form.append(ConfidenceCheck())
 const submit=document.createElement('button')
 submit.className='go'
 submit.textContent='Lock answer →'
 submit.disabled=ordered
 form.append(submit)
 form.onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(form)
  commit({answer:ordered?order:Number(data.get('answer')),confidence:Number(data.get('confidence'))})
  save()
  render()
 }
}
function describe(q,answer){
 return [answer].flat().map(i=>q.options[i]).join(' → ')
}
function feedback(q,a){
 const ok=q.pass??correct(q,a)
 const note=ok?(a.confidence===0?'Correct despite uncertainty. Explain it in your own words.':'Correct.'):(a.confidence===2?'Review first. You felt very sure.':'Review this step.')
 return '<p><b>'+q.skill+' · '+note+'</b></p><p>'+q.prompt+'</p>'+
  '<p><strong>Your response</strong><br>'+describe(q,a.answer)+'</p>'+
  (ok?'':'<p><strong>Compare with</strong><br>'+describe(q,q.key)+'</p>')+
  '<p>'+q.why+'</p>'
}
function restart(){
 task.insertAdjacentHTML('beforeend','<p><a href="/dashboard/?view=adaptive&topic='+(isCoreTwo?lesson+6:lesson)+'">Adaptive practice →</a></p><p><a href="/dashboard/?view=history">Mastery history →</a></p>')
 action('New session',()=>{
  if(!confirm('Keep this result in mastery history and start a new session?'))return
  try{
   archiveResult(localStorage,key,session)
   const saved=JSON.parse(localStorage.getItem(key))
   if(saved?.id&&saved.id!==session.id)throw Error()
   localStorage.removeItem(key)
  }catch{
   document.querySelector('#status').textContent='Could not safely archive this session. Check other tabs and available storage.'
   return
  }
  session=empty()
  render()
 },false)
}
function render(){
 const {base,deep,started}=session
 const phase=nextStep(base)
 const n=base.length
 if(phase==='pair'){
  show('CASE '+(n+1)+' / 3', ['One clue changes','One clue changes','Explain your decision'][n],'Compare the observations. Confidence guides feedback and never changes your score.')
  context.append(OneClueChanges({facts,change,showChange:n>0,title:n?'Compare the changed clue':'Initial observations'}))
  ask(pair[n],a=>base.push(a))
 }else if(phase==='diagnostic'&&started){
  if(deep.length<10){
   const q=diagnostic[deep.length]
   show('QUESTION '+(deep.length+1)+' / 10','Level '+q.level+' · '+levels[q.level-1],topic+' diagnostic · Results follow the final question.','<progress aria-label="Questions completed" max="10" value="'+deep.length+'"></progress>')
   ask(q,a=>deep.push(a))
  }else{
   const rows=report(deep)
   const gaps=rows.flatMap(r=>r.rows).filter(r=>!r.pass).sort((a,b)=>b.confidence-a.confidence)
   show('DIAGNOSTIC COMPLETE',rows.reduce((s,r)=>s+r.score,0)+' / 10 · '+topic+'','Initial case 100% · Each level samples one or two tasks. This is a snapshot of your skills.')
   task.innerHTML='<h2>Your six levels</h2><p>'+(gaps.length?'Review first — '+gaps[0].skill+'. '+gaps[0].why:'All ten checks passed. Try the same reasoning on a different topic.')+'</p>'+
    rows.map((r,i)=>'<details name="level"><summary>L'+(i+1)+' · '+r.label+' — '+r.score+' / '+r.rows.length+'</summary>'+r.rows.map(q=>feedback(q,q)).join('')+'</details>').join('')
   if(gaps.length)task.querySelectorAll('details')[gaps[0].level-1].open=true
   task.insertAdjacentHTML('beforeend','<p><a href="'+reviewUrl+'" >Open '+(isCoreTwo?'domain summary':'this lesson')+' →</a></p>')
   restart()
  }
 }else if(phase==='diagnostic'){
  show('3 / 3','100% · Case complete','You got both decisions and the explanation right.')
  task.innerHTML='<h2>Where does your reasoning hold up?</h2><p>Ten fresh questions on '+topic+' across six levels, from recall to planning. No retry needed.</p>'
  action('Start 10-question diagnostic →',()=>{session.started=true;save();render()})
 }else{
  const score=pair.filter((q,i)=>correct(q,base[i])).length
  show('ORIGINAL RESULT',score+' / 3 · Case review','The transfer question is recorded separately.')
  context.insertAdjacentHTML('beforeend',pair.map((q,i)=>
   '<details name="case"><summary>'+q.skill+' · '+(correct(q,base[i])?'Correct':'Review')+'</summary>'+feedback(q,base[i])+'</details>').join(''))
  if(phase==='retry')ask(retry,a=>base.push(a))
  else{
   task.innerHTML='<h2>Transfer check</h2>'+feedback(retry,base[3])+'<a href="'+reviewUrl+'" >Review '+(isCoreTwo?'domain summary':'the lesson')+' →</a>'
   restart()
  }
 }
}
render()

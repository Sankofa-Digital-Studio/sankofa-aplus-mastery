(()=>{
const $=id=>document.getElementById(id), key='l6-'+(location.pathname.split('/').pop()||'index.html')
function warn(){$('storage').textContent='Storage unavailable. Print your work before leaving.'}
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{warn();return {}}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{warn()}}
const state=read(key)
if(key==='l6-index.html'){
 const legacy=read('l6-')
 for(const id of ['guess',...Array.from({length:10},(_,i)=>'note'+(i+1))])if(state[id]===undefined&&legacy[id])state[id]=legacy[id]
}
if($('guess6')&&state.guess){
 const prior=document.createElement('p');prior.textContent='Previous printer prediction: '+state.guess;$('guess6').after(prior)
}
for(const i of [1,8])if($('check'+i)){
 const feedback=$('response'+i),answer=$('note'+i)
 $('check'+i).onclick=()=>{
  feedback.textContent=!answer.value.trim()?'Write your own comparison first.':i===1?
   'A local receipt can travel from the desk through the switch to the printer. A remote order must also pass a gateway and the provider. Mark the first point where your paths differ.':
   '128 + 32 + 8 = 168. With the same first three octets, /24 puts both hosts together. A /26 has blocks of 64. The endings 60 and 70 fall in 0–63 and 64–127. A route is needed between them.'
 }
 answer.addEventListener('input',()=>feedback.textContent='')
}
if($('retry6')){
 const guess=read('l6-index.html').guess6
 $('opening').textContent=guess?'Opening prediction: '+guess:'No opening prediction saved. What evidence would suggest a connection problem?'
 const choice=$('decision6'),msg=$('feedback6')
 choice.value=state.choice6||''
 function check(){
  if(!choice.value||!$('reason6').value.trim()){msg.textContent='Explain the evidence and select an action first.';return}
  msg.textContent=choice.value==='format'?'Correct. Confirm the required format, then request acknowledgement of an approved test file. This is separate from your 30 marks.':'Reconsider. The file reached the supplier within the deadline. Which requirement failed after delivery?'
  state.checked6=true;save(key,state)
 }
 function reset(){state.choice6=choice.value;state.checked6=false;msg.textContent='';save(key,state)}
 choice.onchange=reset;$('reason6').addEventListener('input',reset)
 $('retry6').onclick=check
 addEventListener('DOMContentLoaded',()=>{if(state.checked6)check()})
}
for(const t of document.querySelectorAll('textarea')){
 t.value=state[t.id]||''
 t.oninput=()=>{state[t.id]=t.value;if(t.closest('form')&&state.marked){state.marked=false;$('result').textContent='Evidence changed. Mark again for updated feedback.';for(const o of t.closest('form').querySelectorAll('output'))o.hidden=true}save(key,state);document.querySelectorAll('textarea').forEach(x=>x.setCustomValidity(''))}
}
if($('handover6')&&state.handover){
 const prior=document.createElement('p');prior.textContent='Earlier staff-only ordering case · saved handover: '+state.handover;$('handover6').after(prior)
}
const f=document.querySelector('form')
if(f){
 const sets=[...f.querySelectorAll('fieldset')], result=$('result')
 for(const r of f.querySelectorAll('input')){
  r.checked=state[r.name]===r.value
  r.onchange=()=>{state[r.name]=r.value;state.marked=false;save(key,state);result.textContent='Decision changed. Mark again for updated feedback.';for(const o of f.querySelectorAll('output'))o.hidden=true}
 }
 function mark(focus){
  let score=0,total=0,missed=new Set()
  for(const s of sets){
   const pick=s.querySelector(':checked'),o=s.querySelector('output'),w=Number(s.dataset.weight)
   if(!pick)return
   const ok=pick.value==='0'
   if(ok)score+=w;else missed.add(s.dataset.topic)
   total+=w;o.hidden=false;o.textContent=(ok?'Correct. ':'Reconsider. ')+o.dataset.tip
  }
  state.first??=score;state.marked=true;save(key,state)
  result.textContent='Decisions '+score+'/'+total+' · First attempt '+state.first+'/'+total+'. '+(missed.size?'Review the feedback for each missed decision, then retry. ':'All decisions correct. Explain your reasoning to a lecturer. ')+(f.id==='exam'&&score>=27?'90% target met. ':'')
  for(const i of missed){
   const a=document.createElement('a');a.href='index.html#t'+i;a.textContent='Revisit topic '+i;result.append(a,' ')
  }
  if(focus)result.focus()
 }
 f.onsubmit=e=>{
  e.preventDefault()
  for(const t of f.querySelectorAll('textarea'))if(t.value.trim().length<12){t.setCustomValidity('Give a clue and a reason in at least 12 characters.');t.reportValidity();return}
  const seen=new Set()
  for(const t of f.querySelectorAll('textarea')){
   const reason=t.value.toLowerCase().replace(/[^a-z0-9]+/g,'')
   if(seen.has(reason)||new Set(reason).size<3){t.setCustomValidity('Give the specific evidence for this ticket in your own words.');t.reportValidity();return}
   seen.add(reason)
  }
  mark(true)
 }
 if(state.marked)mark(false)
 $('print').onclick=()=>window.print()
}
if($('deck')){
 const cards=JSON.parse($('deck').textContent),records=read('l6-cards'),topic=$('topic')
 topic.value=new URLSearchParams(location.search).get('topic')||'0'
 if(!topic.value)topic.value='0'
 let list=[],i=0,flagged=false
 function display(){
  $('count').textContent=Object.keys(records).length+' of 100 reviewed · '+Object.values(records).filter(x=>x==='again').length+' flagged'
  $('back').hidden=$('rate').hidden=true
  $('show').hidden=$('source').hidden=!list.length
  $('position').textContent=list.length?(flagged?'FLAGGED':'PRACTICE')+' · '+(i+1)+' / '+list.length:'Review queue clear'
  if(!list.length){$('front').textContent='Choose All cards to keep practising.';return}
  const [id,q,a]=cards[list[i]]
  $('front').textContent=q;$('back').textContent=a;$('source').href='index.html#t'+id
 }
 function reset(flag){flagged=flag;i=0;list=cards.map((_,n)=>n).filter(n=>flag?records[n]==='again':topic.value==='0'||cards[n][0]===Number(topic.value));display()}
 $('show').onclick=()=>{$('show').hidden=true;$('back').hidden=$('rate').hidden=false;$('again').focus({preventScroll:true})}
 for(const id of ['again','known'])$(id).onclick=()=>{
  records[list[i]]=id;save('l6-cards',records)
  if(flagged&&id==='known')list.splice(i,1);else i++
  if(i>=list.length)i=0
  display();if(list.length)$('show').focus({preventScroll:true})
 }
 $('queue').onclick=()=>{topic.value='0';reset(true)}
 $('all').onclick=()=>{topic.value='0';reset(false)}
 topic.onchange=()=>reset(false);reset(false)
}
addEventListener('beforeprint',()=>document.querySelectorAll('textarea').forEach(t=>{const p=document.createElement('p');p.className='copy';p.textContent=t.value;t.after(p)}))
addEventListener('afterprint',()=>document.querySelectorAll('.copy').forEach(p=>p.remove()))
if(location.hash==='#case-06a')location.replace('lab-06a.html#case-06a')
})()

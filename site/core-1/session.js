(()=>{
 const root=document.querySelector('main'),reference=document.querySelector('#reference');
 root.prepend(document.querySelector('#lesson-template').content.cloneNode(true));
 // Keep the original prompt visible for work begun before this edition.
 let hasNewFormat=false;
 try{
  const promptKey='prompts-v2-'+location.pathname.replace(/index.html$/,'');
  if(![...reference.querySelectorAll('textarea')].some(n=>n.value.trim()))localStorage.setItem(promptKey,'true');
  hasNewFormat=!!localStorage.getItem(promptKey);
 }catch{}
 reference.querySelectorAll('[data-old]').forEach(el=>{
  const inputs=el.matches('td')?[...el.parentElement.querySelectorAll('textarea')]:[el.nextElementSibling];
  if(inputs.some(t=>t?.value?.trim())&&!hasNewFormat){
   const copy=document.createElement('small');copy.textContent='Earlier prompt: '+el.dataset.old;
   el.append(document.createElement('br'),copy);
  }
 });
 const lessonNo=Number(location.pathname.split('/')[2]);
 const key='guided-v1-'+lessonNo, session=document.querySelector('#session');
 const stages=[...session.querySelectorAll('section')];
 const notes=[...session.querySelectorAll('textarea:not(.extra-answer)')],forms=[...session.querySelectorAll('form')];
 const info=session.querySelector('#progress');
 let saved={step:1,notes:[],scores:{},answers:{}},available=true;
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data&&Array.isArray(data.notes)&&data.scores&&data.answers)saved=data;
 }catch{available=false}
 function refresh(){
  const filled=notes.filter(n=>n.value.trim()).length;
  info.textContent=available?filled+' of '+notes.length+' written responses · saved on this device · ungraded':'Local storage unavailable. Print your notes before leaving.';
  const feedback=session.querySelector('#feedback');
  feedback.replaceChildren();
  forms.forEach((form,i)=>{
   const id=form.dataset.key, score=saved.scores[id], row=document.createElement('p');
   const link=document.createElement('a');
   link.href=i?'#step5':'#step4';
   link.textContent=i?'Assessment':'Practical checks';
   row.append(link,Number.isInteger(score)?' · '+score+'/'+form.querySelectorAll('fieldset').length:' · not yet scored');
   feedback.append(row);
   if(Number.isInteger(score))form.querySelectorAll('fieldset').forEach((f,j)=>{
    if(saved.answers[id]?.[j]===1)return;
    const item=document.createElement('p');
    const anchor=document.createElement('a');anchor.href=i?'#step2':'#step3';
    anchor.textContent=i?'Review the model':'Review the example';
    item.append(f.querySelector('p').textContent+' ',anchor);feedback.append(item);
   });
  });
 }
 function persist(){
  saved.notes=notes.map(n=>n.value);
  if(available)try{localStorage.setItem(key,JSON.stringify(saved))}catch{available=false}
  refresh();
 }
 notes.forEach((el,i)=>{el.value=saved.notes[i]||'';el.addEventListener('input',persist)});
 function mark(form){
  const id=form.dataset.key;
  const parts=[...form.querySelectorAll('fieldset')];
  const correct=parts.map(f=>Number(f.querySelector('input:checked')?.value||0));
  parts.forEach((f,j)=>{
   const p=f.querySelector('p');p.hidden=false;
   p.dataset.ok=String(correct[j]);p.textContent=(correct[j]?'Correct. ':'Revisit. ')+p.dataset.why;
  });
  const score=correct.reduce((a,b)=>a+b,0);
  saved.scores[id]=score;saved.answers[id]=correct;
  form.querySelector('[role=status]').textContent=score+' of '+parts.length+' correct. '+(score===parts.length?'Explain the result in your own words.':'Use the feedback above and try again.');
  persist();
 }
 forms.forEach(form=>{
  const id=form.dataset.key;
  const parts=[...form.querySelectorAll('fieldset')];
  parts.forEach((f,j)=>{
   const p=f.querySelector('p');p.dataset.why=p.textContent;
   const choice=saved[id]?.[j];
   if(Number.isInteger(choice)&&f.querySelectorAll('input')[choice]) f.querySelectorAll('input')[choice].checked=true;
  });
  if(Number.isInteger(saved.scores[id])&&parts.every(f=>f.querySelector(':checked')))mark(form);
  form.addEventListener('change',()=>{
   saved[id]=parts.map(f=>[...f.querySelectorAll('input')].findIndex(i=>i.checked));
   delete saved.scores[id];delete saved.answers[id];
   form.querySelector('[role=status]').textContent='Choices changed. Check again for a new score.';
   parts.forEach(f=>f.querySelector('p').hidden=true);persist();
  });
  form.onsubmit=e=>{e.preventDefault();mark(form)};
 });
 function route(move){
  const ref=/^#(s\d+|apply)$/.test(location.hash);
  reference.hidden=!ref;session.hidden=ref;
  if(ref){requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());return}
  const step=Number(location.hash.match(/^#step([1-6])$/)?.[1])||Math.max(1,Math.min(Number(saved.step)||1,6));
  saved.step=step;
  stages.forEach((stage,i)=>stage.hidden=step!==i+1);
  session.querySelectorAll('.steps a').forEach((el,i)=>{if(i===step-1)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
  persist();
  if(move||location.hash)requestAnimationFrame(()=>{stages[step-1].querySelector('h2').focus({preventScroll:true});session.querySelector('.steps').scrollIntoView()});
 }
 // Keep explanatory examples available after a written attempt, even after reload.
 for(const d of session.querySelectorAll('details')){
  const stage=d.closest('section');
  const response=d.previousElementSibling.querySelector('textarea')||stage.querySelector('textarea');
  if(response.classList.contains('extra-answer')){
   response.value=saved.extra||'';
   response.oninput=()=>{saved.extra=response.value;persist()};
  }
  const summary=d.querySelector('summary'), title=summary.textContent;
  function gate(){
   const ready=!!response.value.trim() && (stage.id!=='step4'||Number.isInteger(saved.scores.bench));
   if(!ready)d.open=false;
   summary.textContent=ready?title:stage.id==='step4'?'Write your first observation and check the three decisions to open the report':'Write your prediction to compare reasoning';
   summary.setAttribute('aria-disabled',String(!ready));
   return ready;
  }
  d.addEventListener('click',e=>{if(!gate())e.preventDefault()});
  response.addEventListener('input',gate);
  stage.addEventListener('submit',gate);
  stage.addEventListener('change',gate);
  gate();
 }
 const box=session.querySelector('#transfer'), action=box.querySelector('button'), message=box.querySelector('p');
 const choices=[...box.querySelectorAll('input')];
 function transfer(){
  const choice=box.querySelector(':checked');
  if(!choice){message.textContent='Choose one response first.';return}
  const ok=choice.value===action.dataset.key;
  saved.transfer={choice:choice.value,ok};
  message.textContent=(ok?'Correct. ':'Try again. ')+message.dataset.reason;
  persist();
 }
 box.addEventListener('change',()=>{delete saved.transfer;message.textContent='Check your revised choice.';persist()});
 action.onclick=transfer;
 if(saved.transfer && choices[saved.transfer.choice]){choices[saved.transfer.choice].checked=true;transfer()}
 addEventListener('hashchange',()=>route(true));route(false);
 session.querySelector('#printnotes').onclick=()=>window.print();
 addEventListener('beforeprint',()=>{if(!session.hidden)stages.forEach(s=>{s.hidden=false;s.querySelectorAll('textarea').forEach(t=>{const p=document.createElement('p');p.className='print-response';p.textContent=t.value||'________________';t.after(p)})})});
 addEventListener('afterprint',()=>{session.querySelectorAll('.print-response').forEach(p=>p.remove());route(false)});
})();

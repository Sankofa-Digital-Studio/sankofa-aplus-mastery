
const fields=[...document.querySelectorAll('textarea')], banner=document.getElementById('save');
const key='sankofa-workbook-v1-'+location.pathname.replace(/index.html$/,'');
function report(){
 if(banner)banner.textContent=fields.filter(f=>f.value.trim()).length+' of '+fields.length+' responses filled · saved on this device · ungraded';
}
if(fields.length){
 try{const notes=JSON.parse(localStorage.getItem(key)||'[]');fields.forEach((f,i)=>{f.value=notes[i]||''});report()}
 catch{if(banner)banner.textContent='Cannot load notes. Print a copy before leaving.'}
 fields.forEach((f,i)=>{
 if(f.previousElementSibling?.matches('p'))f.setAttribute('aria-label',f.previousElementSibling.textContent);
 f.addEventListener('input',()=>{try{localStorage.setItem(key,JSON.stringify(fields.map(x=>x.value)));report()}
 catch{if(banner)banner.textContent='Could not save. Print a copy before leaving.'}});
 });
 addEventListener('beforeprint',()=>fields.forEach(f=>{const a=document.createElement('div');a.className='printed';a.style.whiteSpace='pre-wrap';a.textContent=f.value||'________________';f.after(a)}));
 addEventListener('afterprint',()=>document.querySelectorAll('.printed').forEach(a=>a.remove()));
}

const decision=document.querySelector('form');
if(decision){
 const result=decision.querySelector('[role=status]');
 const parts=[...decision.querySelectorAll('fieldset')];
 decision.onchange=()=>{result.textContent='';parts.forEach(part=>part.querySelector('p').hidden=true)};
 decision.onsubmit=event=>{
  event.preventDefault();
  let score=0;
  parts.forEach(part=>{
   const ok=part.querySelector(':checked').value==='1';
   score+=Number(ok);
   const hint=part.querySelector('p');
   hint.dataset.reason??=hint.textContent;
   hint.textContent=(ok?'Correct. ':'Revisit this step. ')+hint.dataset.reason;
   hint.hidden=false;
  });
  result.textContent=score+'/3 decisions correct. '+(score===3?'Explain the evidence in your written answer and continue to the assessment.':'Review the explanations, revise your plan and retry.');
 };
}

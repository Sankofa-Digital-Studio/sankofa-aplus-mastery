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

const topic=document.querySelector('#topic');
if(topic){
 const filter=document.querySelector('#type');
 const articles=[...document.querySelectorAll('article')];
 const tags=['usb motherboard sata audio connector support interview triage ticket','ram cooling psu storage raid drives cable history timeline dvi display','diagnosis ram cpu display board psu rails power cooling memory ecc','startup bios uefi boot','laptop display mobile usb switching cabling ethernet network wireless dock poe fibre fiber coax switch cat6 cable','network internet modem router tcp ip ipv4 prefix dns dhcp dsl cellular satellite fibre fiber firewall subnet'];
 function findResources(){
  const query=topic.value.toLowerCase().trim();
  let count=0;
  articles.forEach((el,i)=>{
   const matches=(el.textContent.toLowerCase()+' '+(tags[i]||'')).includes(query);
   const actions=[...el.querySelectorAll('nav a')];
   for(const a of actions){
    const target=a.getAttribute('href');
    const type=(target.includes('signal-trace')||target.includes('skills.html'))?'lab':/[.](docx|png)$/i.test(target)?'word|diagram':(target.includes('?cards=')||target.includes('cards.html'))?'cards':/assessment|quiz/i.test(target)?'assessment|quiz':/lab/i.test(target)?'lab':'study';
    a.hidden=!!filter.value&&(target.startsWith('/field/')?!['lab','assessment|quiz','cards'].includes(filter.value):filter.value!==type);
   }
   el.hidden=!matches||!actions.some(a=>!a.hidden);
   if(!el.hidden)count++;
  });
  document.querySelector('#matches').textContent=count?count+' of '+articles.length+' workbooks and cases':'No matches. Change the activity or try another topic.';
 }
 topic.addEventListener('input',findResources);
 filter.addEventListener('change',findResources);
 findResources();
}

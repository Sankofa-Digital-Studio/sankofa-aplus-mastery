// Topic checks are formative. Keep them separate from the mock exam and workbook.
(()=>{
 const cards=[...document.querySelectorAll('.bench-card')];
 const controls=document.querySelector('#topic-list');
 const status=document.querySelector('#topic-count');

 const cache={};
 const read=id=>{
  try{return JSON.parse(localStorage.getItem('aplus-topic-1-'+id))||{}}catch{return {}}
 };
 function save(id,record){
  try{localStorage.setItem('aplus-topic-1-'+id,JSON.stringify(record));return true}
  catch{return false}
 }
 function display(){
  let passed=0,attempts=0;
  for(const card of cards){
   const item=cache[card.id];
   const el=controls.querySelector('[href="#'+card.id+'"]');
   el.removeAttribute('data-result');
   if(item.checked){
    attempts++;
    if(item.pass)passed++;
    el.dataset.result=item.pass?'Correct':'Retry';
   }
  }
  status.textContent=passed+' of '+cards.length+' correct · '+(attempts-passed)+' to retry · '+(cards.length-attempts)+' unattempted';
 }
 for(const card of cards){
  const id=card.id;
  const item=cache[id]=read(id);
  const box=card.querySelector('textarea');
  const form=card.querySelector('form');
  const message=card.querySelector('output');
  const notice=card.querySelector('.saved');
  const inputs=[...form.querySelectorAll('input')];
  const show=()=>{
   const result=item.checked?(item.pass?'Correct. ':'Review this decision. ')+card.dataset.reason:'';
   message.textContent=result;
   message.hidden=!result;
   message.className=item.pass?'good':'retry';
  };
  const store=()=>{notice.textContent=save(id,item)?'Saved in this browser':'Could not save. Copy your work before leaving.'};
  box.value=item.note||'';
  box.oninput=()=>{item.note=box.value;store()};
  for(const input of inputs){
   if(input.value===item.pick)input.checked=true;
   input.onchange=()=>{item.pick=input.value;item.checked=false;item.pass=false;store();show();display()};
  }
  form.onsubmit=e=>{
   e.preventDefault();
   item.checked=true;
   item.pass=form.querySelector(':checked').dataset.correct==='yes';
   store();show();display();
  };
  show();
 }
 function openCard(){
  const listOnly=location.hash==='#topic-list';
  const current=cards.find(card=>'#'+card.id===location.hash)||cards[0];
  cards.forEach(card=>{card.hidden=listOnly||card!==current});
  for(const a of controls.querySelectorAll('a')){
   if(!listOnly&&a.hash==='#'+current.id)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
  }
  if(listOnly){controls.scrollIntoView();return}
  if(location.hash){current.querySelector('h2').focus({preventScroll:true});current.scrollIntoView()}
 }
 controls.addEventListener('click',e=>{if(e.target.closest('a')?.hash===location.hash)openCard()});
 addEventListener('hashchange',openCard);
 const retry=document.getElementById('retry');
 retry.onclick=()=>{
  const choice=cards.find(c=>cache[c.id].checked&&!cache[c.id].pass)||cards.find(c=>!cache[c.id].checked);
  if(choice){location.hash=choice.id;openCard()}else status.textContent='All checks correct. Review your written work with a lecturer.';
 };
 display();openCard();
})();

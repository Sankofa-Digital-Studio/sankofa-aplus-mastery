// Store only section numbers and case decisions. Free text stays in the workbook.
const lesson=Number(location.pathname.split('/')[2]);
const sections=Array.from(document.querySelectorAll('#reference>section[id^=s]'));
if(lesson && sections.length===10){
 const saveLocal=(name,value)=>{try{localStorage.setItem(name,JSON.stringify(value))}catch{}};
 const readLocal=name=>{try{return JSON.parse(localStorage.getItem(name))}catch{return null}};
 const mark='case-v1-'+lesson;
 const bar=document.createElement('div');
 bar.className='guidebar';
 bar.innerHTML='<a href="../../index.html#lessons" aria-label="All lessons">← Lessons</a><select aria-label="Workbook section">'+sections.map((s,i)=>'<option value="'+(i+1)+'">'+s.querySelector('h2').textContent+'</option>').join('')+'</select><a class="next-step" href="#s2">Next →</a><progress max="10" value="1" aria-label="Current section"></progress>';
 const picker=bar.querySelector('select'), nextStep=bar.querySelector('.next-step');
 document.getElementById('save').before(bar);
 picker.onchange=()=>{location.hash='s'+picker.value;sections[Number(picker.value)-1].scrollIntoView()};
 let current=0;
 function track(){if(document.querySelector('#reference').hidden)return;
  const index=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.38).length;
  if(index===current)return;
  current=index;
  picker.value=String(index||1);
  bar.querySelector('progress').value=index;
  nextStep.href=index===10?'#apply':'#s'+(index+1);
  nextStep.textContent=index===10?'Lab →':index?'Next →':'Begin →';
  if(index)saveLocal('section-v1-'+lesson,index);
 }
 sections[9].nextElementSibling.id='apply';
 addEventListener('scroll',track,{passive:true});track();
 saveLocal('recent-v1',lesson);
 const form=sections[7].querySelector('form'),panel=document.createElement('aside');
 form.before(panel);
 const tips=[
 ['Front vs rear USB','Isolation before service','SATA data and power'],
 ['Stability before upgrades','Cooling under load','Memory pressure'],
 ['Video signal path','Board diagnostics','Controlled substitution'],
 ['Physical drive detection','Storage connections','Boot entries'],
 ['Dock display support','Power delivery','Handover tests']
 ];
 function show(data){
  panel.replaceChildren();
  if(!Array.isArray(data?.missed)){panel.hidden=true;return}
  panel.hidden=false;
  const h=document.createElement('strong');h.textContent='Last attempt · '+data.score+'/3';panel.append(h);
  for(const i of data.missed){
   const p=document.createElement('p');
   p.textContent=tips[lesson-1][i]+' — '+form.querySelectorAll('fieldset p')[i].textContent.replace(/^(Correct|Revisit this step)\. /,'');
   panel.append(p);
  }
  const a=document.createElement('a');a.href=data.score===3?'#s9':'#s7';
  a.textContent=data.score===3?'Explain your reasoning in writing →':'Rework your notes before retrying →';panel.append(a);
 }
 show(readLocal(mark));
 form.addEventListener('submit',()=>{
  const missed=Array.from(form.querySelectorAll('fieldset')).flatMap((el,i)=>el.querySelector(':checked')?.value==='1'?[]:[i]);
  const data={score:3-missed.length,missed,when:Date.now()};saveLocal(mark,data);show(data);
 });
}


document.querySelectorAll('table').forEach(table=>{
 const headers=Array.from(table.querySelectorAll('th'),th=>th.textContent);
 for(const row of table.rows)Array.from(row.cells).forEach((cell,i)=>cell.dataset.label=headers[i]||'');
});

const root=document.querySelector('#root'),levels=['Elementary','Foundation','Functional','CompTIA practice','Advanced','Elite · beyond exam scope'],minutes=[5,8,10,10,9,13]
const notes=['Explain the key term to a friend using your own example.','Record your map or table as labelled lines. Explain one link.','Which clue rules out a tempting alternative?','Write a proposed action, its risk and a way to verify success.','Which new fact changed your decision? What remains uncertain?','Submit your independent handover. Include your evidence, a rejected option, a stop condition and a measurable retest.']
const hints=['Match the job to the term in the opening explanation.','Separate what you observed from what you assumed.','Compare the working path with the failing one. Start with the smallest safe check.','Check the constraints before acting. Eliminate changes that risk data or exceed authority.','Identify which earlier assumption the new evidence contradicts.','State what would make you stop or reverse the plan.']
const key=id=>'field.v1.'+id
function warning(){document.querySelector('#status').textContent='Storage unavailable. Print your work before leaving.'}
function load(id){
 try{
  const x=JSON.parse(localStorage.getItem(key(id)))
  if(!x)return fresh()
  if(!Number.isInteger(x.n)||x.n<0||x.n>6||!Array.isArray(x.w)||!x.w.every(v=>typeof v==='string')||x.w.length<x.n||!Array.isArray(x.settings)||['pass','first'].some(k=>!x[k]||typeof x[k]!=='object'))throw Error()
  return x
 }catch{document.querySelector('#status').textContent='This record could not be read. The original has been preserved. Use a different browser for new work.';return {...fresh(),readOnly:true}}
}
function fresh(){return {n:0,w:[],first:{},pass:{},settings:[]}}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function draw(){
 const d=cases.find(c=>c[0]===location.hash.slice(1))
 if(!d){root.innerHTML='<header><small>FIELD PRACTICE / A+ V15</small><h1>From first clue to handover</h1>Start with 01. Plan 55 minutes per case. Record your prediction, solve the checks and submit a handover. The lecturer judges the evidence. Use 07B–07E as separate networking workshops. Core 1 networking has four parts. W07 and W08 follow the Core 2 workbook.</header><div id=grid>'+cases.map(([id,title,tag])=>'<a href="#'+id+'"><em>'+tag+'</em><h2>'+id+' · '+title+'</h2>'+Math.min(load(id).n,6)+' / 6 stages submitted</a>').join('')+'</div>';return}
 const [id,title,tag]=d,x=load(id)
 if(x.readOnly){root.innerHTML='<main><h1>Saved record needs review</h1><a href="review.html">Open ungraded practice</a></main>';return}
 const save=()=>{if(x.readOnly)return;try{localStorage.setItem(key(id),JSON.stringify(x))}catch{warning()}}
 function refresh(){paint();scrollTo(0,0);root.querySelector('h1').focus()}
function resources(){
 const links=topics.map(([route,title],n)=>route===id?'<p><a href="review.html#t'+(n+1)+'">'+esc(title)+'</a></p>':'').join('')
 return '<details><summary>Need a worked example? Open the skill clinic</summary>'+links+'</details>'
}
const station=stations.find(r=>r[0]===id)
 x.proof??={};x.notes??={};x.round??=0;x.misses??={}
 function stationTask(i){
 const a=station,j=x.round%2?9:6
 const prompt=[a[3],a[15],a[4],a[5],a[j]+' Explain which assumption needs checking and name a safe test.',a[12]][i]
 const box=document.createElement('section')
 box.innerHTML='<h3>Practice record · '+(i+1)+'/6</h3><p>'+esc(a[1])+'</p>'+(i===0?'<p>'+esc(a[2])+'</p>':'')+(i===1?'<p>'+esc(a[13])+'</p><aside>Worked example · '+esc(a[14])+'</aside>':'')+'<label for=observation>'+esc(prompt)+'</label><textarea id=observation placeholder="Which facts support your explanation?"></textarea><div id=extra></div><p role=status id=tip></p><button id=record class=go>Record reasoning and continue</button>'
 document.querySelector('main').append(box)
 const input=box.querySelector('textarea'),tip=box.querySelector('#tip'),extra=box.querySelector('#extra')
 input.value=x.notes[i]||'';input.oninput=()=>{x.notes[i]=input.value;save()}
 if(i===2)extra.innerHTML='<label for=calc>'+esc(a[16])+'</label><input id=calc autocomplete=off>'
 if(i===3||i===4){
 const answers=i===3?[a[20],a[19]]:[a[j+1],a[j+2]]
 if((id.charCodeAt(id.length-1)+i+x.round)%2)answers.reverse()
 extra.innerHTML='<fieldset><legend>'+(i===3?'Which action preserves useful evidence?':'Which decision fits the new report?')+'</legend>'+answers.map(v=>'<label><input type=radio name=pick value="'+esc(v)+'"> '+esc(v)+'</label>').join('')+'</fieldset>'
 }
 if(i===5)extra.innerHTML='<label for=reflect>Which belief did you revise, and what would you do differently tomorrow?</label><textarea id=reflect></textarea>'
 const free=extra.querySelector('#calc,#reflect')
 if(free){free.value=x.notes['d'+i]||'';free.oninput=()=>{x.notes['d'+i]=free.value;save()}}
 box.querySelector('#record').onclick=()=>{
 const v=input.value.trim(),prior=[...Object.values(x.proof),...x.w,prompt,a[1],a[13],a[14]]
 if(!independent(v,prior)){tip.textContent='Record a new observation in your own words. Use at least five distinct words.';return}
 const choice=free?.value.trim()||extra.querySelector(':checked')?.value||''
 if(i>=2&&!choice){tip.textContent='Complete the additional check before you continue.';return}
 if(i===5&&!independent(choice,[...prior,v])){tip.textContent='Explain the change in your thinking separately.';return}
 const ok=i===2?a[17].split(',').includes(choice.toLowerCase().replace(/\s/g,'')):i===3?choice===a[20]:i===4?choice===a[j+1]:true
 if(!ok){x.misses[i]??=choice;save();tip.textContent='Review '+a[21]+'. '+(i===2?a[18]:i===3?'Prefer the smallest authorised step that preserves evidence.':'Compare the new observation with the original. Which path still works?');return}
 x.proof[i]=prompt+'\n'+v+(choice?'\n'+(i===2?a[16]:i===5?'Reflection':'Selected action')+' · '+choice:'');save();paint();root.querySelector('main').scrollIntoView()
 }
 }
 function independent(v,prior){
 const clean=t=>t.toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()
 const tok=new Set(clean(v).split(' ').filter(w=>w.length>1))
 return tok.size>=5&&[...tok].filter(v=>/\p{L}/u.test(v)).length>=4&&!prior.filter(Boolean).some(t=>t.split('\n').some(l=>{const set=new Set(clean(l).split(' '));return clean(l)===clean(v)||[...tok].filter(w=>set.has(w)).length/Math.max(tok.size,set.size)>.84}))
 }

function cards(){
 return '<article><h2>Retrieval cards</h2>Answer aloud before you reveal each explanation.'+[21,23,25].map(k=>'<details><summary>'+esc(d[k])+'</summary><p>'+esc(d[k+1])+'</p></details>').join('')+'</article>'
 }
 function paint(){
 const i=x.n, q=[5,0,9,13,17,0][i], ready=!q||x.pass[i],score=[0,2,3,4].filter(j=>x.first[j]===true&&x.choices?.[j]===d[({0:6,2:10,3:14,4:18})[j]]).length
 root.innerHTML='<header><small>'+tag+'</small><h1 tabindex="-1">'+id+' · '+title+'</h1>'+(i<6?'Step '+(i+1)+' of 6 · '+minutes[i]+' min suggested':'Portfolio · first decisions '+score+'/4')+'</header><progress value="'+i+'" max=6></progress>'
 const history=x.w.slice(0,i).map((v,j)=>levels[j]+'\n'+esc(x.proof[j]||'Earlier version · no practice record')+'\n'+[d[3],d[4]+' '+d[27],d[9],d[13],d[17],d[20]][j]+(x.choices?.[j]?'\nFirst choice · '+esc(x.choices[j]):'')+'\n'+esc(v)+(x.first[j]===false?'\nCorrected after feedback.':'')).join('\n\n')
 root.insertAdjacentHTML('beforeend',resources())
 if(i===6){
 const gaps=levels.filter((v,j)=>x.first[j]===false)
 root.innerHTML+='<main><h2>Lecturer review pending</h2><p>Practice only. Local records can be changed. Your lecturer must observe a fresh case before awarding a verified mark.</p><aside>'+(Object.keys(x.misses).length?'Review '+esc(station[21])+'. Revisit these responses · '+esc(Object.values(x.misses).join(' / ')):'Explain your solution to a second person.')+' '+(Object.keys(x.proof).length<6?'This record includes earlier work. Repeat for the new checks.':'Six practice records submitted.')+'</aside><p>'+ (gaps.length?'Revisit '+gaps.join(', ')+'. '+hints[levels.indexOf(gaps[0])]:'Try explaining your solution without looking at the notes.')+'</p><p>First decisions earn up to 40 marks. Your lecturer awards up to 60 for evidence, alternatives, safety and verification. Mastery requires 90/100 and a safe plan. A retry does not replace your original score.</p><button class=go id=print>Print or save PDF</button><button id=repeat>Practise again · retain first decisions</button><pre>'+history+'</pre><a href="index.html">Choose another case</a></main>'
 root.insertAdjacentHTML('beforeend',cards());document.querySelector('#print').onclick=()=>print()
 document.querySelector('#repeat').onclick=()=>{
 if(!confirm('Save a PDF if needed. Your last portfolio will stay available below the new attempt. First decisions remain scored.'))return
 x.previous=history.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');x.n=0;x.proof={};x.notes={};x.round++;x.w=[];x.pass={};x.settings=[];save();refresh()
 };if(x.previous)root.insertAdjacentHTML('beforeend','<details><summary>Previous portfolio</summary><pre>' +esc(x.previous)+'</pre></details>');return}
 root.innerHTML+='<main><h2>'+levels[i]+'</h2><p>'+[d[3],d[4],d[9],d[13],d[17],d[20]][i]+'</p>'+(i===0?'<p>Use fictional data. A wrong prediction is a clue. Pause, check the evidence and try again. Written work stays in this browser, outside dashboard transfers.</p>':'<details><summary>Review the brief and your earlier work</summary><pre>'+history+'</pre></details>')+'<div id=quiz></div><div role=status id=feedback></div><div id=task></div></main>'
 if(x.previous)root.insertAdjacentHTML('beforeend','<details><summary>Previous portfolio</summary><pre>'+esc(x.previous)+'</pre></details>');if(i===1){root.querySelector('main').insertAdjacentHTML('beforeend','<aside><h3>Connect the ideas</h3>'+esc(d[27])+'</aside>');root.insertAdjacentHTML('beforeend',cards())}
 if(!x.proof[i]){stationTask(i);return}
 document.querySelector('#quiz').insertAdjacentHTML('beforebegin','<details><summary>Recorded reasoning</summary><pre>'+esc(x.proof[i])+'</pre></details>')
 const quiz=document.querySelector('#quiz'),task=document.querySelector('#task'),feedback=document.querySelector('#feedback')
 if(q&&!ready){
 if(!i)quiz.innerHTML='<h3>'+d[q]+'</h3>'
 const opts=d.slice(q+1,q+(i===4?3:4))
 for(const v of opts.sort(()=>Math.random()-.5)){
 const b=document.createElement('button');b.textContent=v;b.onclick=()=>{
 const ok=v===d[q+1];x.choices??={};x.choices[i]??=v;x.first[i]??=ok;x.pass[i]=ok;save()
 if(ok)paint();else{feedback.innerHTML='<aside>Reconsider “'+esc(v)+'”. '+hints[i]+'</aside>';feedback.scrollIntoView({block:'nearest'})}
 };quiz.append(b)}
 return}
 if(q)feedback.innerHTML='<aside>Supported by the evidence · '+d[q+1]+'</aside>'
 const router=id==='06'&&i===1
 if(router)task.innerHTML='<h3>Simulated router</h3>Policy requires ClassLab, WPA3-Personal, automatic addressing and a valid /26 client. Both clients support WPA3.'+[['Network','Guest','ClassLab'],['Security','WPA3-Personal','Open'],['Addressing','Manual','DHCP'],['Client A','192.168.5.63','192.168.5.12']].map(([l,...o],k)=>'<label>'+l+' <select><option value="">Choose</option>'+o.map(v=>'<option '+(x.settings[k]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')
 task.insertAdjacentHTML('beforeend','<label for=work>'+notes[i]+'</label><textarea id=work></textarea><p role=status id=msg></p><button class=go id=next>'+(i===5?'Prepare portfolio':'Save and continue')+'</button>')
 const w=task.querySelector('textarea'),msg=task.querySelector('#msg')
 w.value=x.w[i]||'';w.oninput=()=>{x.w[i]=w.value;save()}
 task.querySelectorAll('select').forEach((el,k)=>el.onchange=()=>{x.settings[k]=el.value;save()})
 task.querySelector('#next').onclick=()=>{
 if(router&&x.settings.join()!=='ClassLab,WPA3-Personal,DHCP,192.168.5.12'){msg.textContent='Check the policy and host range. The last address is reserved for broadcast.';return}
 const t=w.value.trim()
 if(!independent(t,[...Object.values(x.proof),...x.w.slice(0,i),d[3],d[4],d[9],d[13],d[17],d[20],station[13]])||new Set(t.toLowerCase().match(/[\p{L}\d-]{2,}/gu)||[]).size<(i===5?12:5)||x.w.slice(0,i).some(v=>v.trim().toLowerCase().replace(/[^a-z0-9]/g,'')===t.toLowerCase().replace(/[^a-z0-9]/g,''))){msg.textContent='Write a distinct response using at least '+(i===5?12:5)+' different words. Your lecturer checks the reasoning.';return}
 x.w[i]=(router?x.settings.join(' / ')+'\n':'')+t;x.n++;save();refresh()}
 }
 paint()
}
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw()

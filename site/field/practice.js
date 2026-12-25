const root=document.querySelector('#root'),levels=['Elementary','Foundation','Functional','CompTIA practice','Advanced','Elite · beyond exam scope'],minutes=[5,8,10,10,9,13]
const notes=['Explain the key term to a friend using your own example.','Record your map or table as labelled lines. Explain one link.','Which clue rules out a tempting alternative?','Write a proposed action, its risk and a way to verify success.','Which new fact changed your decision? What remains uncertain?','Submit your independent handover. Include your evidence, a rejected option, a stop condition and a measurable retest.']
const hints=['Match the job to the term in the opening explanation.','Separate what you observed from what you assumed.','Compare the working path with the failing one. Start with the smallest safe check.','Check the constraints before acting. Eliminate changes that risk data or exceed authority.','Identify which earlier assumption the new evidence contradicts.','State what would make you stop or reverse the plan.']
const key=id=>'field.v1.'+id
function warning(){document.querySelector('#status').textContent='Storage unavailable. Print your work before leaving.'}
function load(id){try{return JSON.parse(localStorage.getItem(key(id)))||fresh()}catch{warning();return fresh()}}
function fresh(){return {n:0,w:[],first:{},pass:{},settings:[]}}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function draw(){
 const d=cases.find(c=>c[0]===location.hash.slice(1))
 if(!d){root.innerHTML='<header><small>FIELD PRACTICE / A+ V15</small><h1>From first clue to handover</h1>Start with 01. Each case takes an estimated 55 minutes across six levels. Core 1 networking has four parts. W07 and W08 follow the Core 2 workbook.</header><div id=grid>'+cases.map(([id,title,tag])=>'<a href="#'+id+'"><em>'+tag+'</em><h2>'+id+' · '+title+'</h2>'+Math.min(load(id).n,6)+' / 6 stages submitted</a>').join('')+'</div>';return}
 const [id,title,tag]=d,x=load(id)
 const save=()=>{try{localStorage.setItem(key(id),JSON.stringify(x))}catch{warning()}}
 function refresh(){paint();scrollTo(0,0);root.querySelector('h1').focus()}
 function cards(){
 return '<article><h2>Retrieval cards</h2>Answer aloud before you reveal each explanation.'+[21,23,25].map(k=>'<details><summary>'+esc(d[k])+'</summary><p>'+esc(d[k+1])+'</p></details>').join('')+'</article>'
 }
 function paint(){
 const i=x.n, q=[5,0,9,13,17,0][i], ready=!q||x.pass[i],score=Object.values(x.first).filter(Boolean).length
 root.innerHTML='<header><small>'+tag+'</small><h1 tabindex="-1">'+id+' · '+title+'</h1>'+(i<6?'Step '+(i+1)+' of 6 · '+minutes[i]+' min suggested':'Portfolio · first decisions '+score+'/4')+'</header><progress value="'+i+'" max=6></progress>'
 const history=x.w.slice(0,i).map((v,j)=>levels[j]+'\n'+[d[3],d[4]+' '+d[27],d[9],d[13],d[17],d[20]][j]+(x.choices?.[j]?'\nFirst choice · '+esc(x.choices[j]):'')+'\n'+esc(v)+(x.first[j]===false?'\nCorrected after feedback.':'')).join('\n\n')
 if(i===6){
 const gaps=levels.filter((v,j)=>x.first[j]===false)
 root.innerHTML+='<main><h2>Lecturer review pending</h2><p>'+ (gaps.length?'Revisit '+gaps.join(', ')+'. '+hints[levels.indexOf(gaps[0])]:'Try explaining your solution without looking at the notes.')+'</p><p>First decisions earn up to 40 marks. Your lecturer awards up to 60 for evidence, alternatives, safety and verification. Mastery requires 90/100 and a safe plan. A retry does not replace your original score.</p><button class=go id=print>Print or save PDF</button><button id=repeat>Practise again · retain first decisions</button><pre>'+history+'</pre><a href="index.html">Choose another case</a></main>'
 root.insertAdjacentHTML('beforeend',cards());document.querySelector('#print').onclick=()=>print()
 document.querySelector('#repeat').onclick=()=>{
 if(!confirm('Save a PDF if needed. Your last portfolio will stay available below the new attempt. First decisions remain scored.'))return
 x.previous=history.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');x.n=0;x.w=[];x.pass={};x.settings=[];save();refresh()
 };if(x.previous)root.insertAdjacentHTML('beforeend','<details><summary>Previous portfolio</summary><pre>' +esc(x.previous)+'</pre></details>');return}
 root.innerHTML+='<main><h2>'+levels[i]+'</h2><p>'+[d[3],d[4],d[9],d[13],d[17],d[20]][i]+'</p>'+(i===0?'<p>Use fictional data. A wrong prediction is a clue. Pause, check the evidence and try again. Written work stays in this browser, outside dashboard transfers.</p>':'<details><summary>Review the brief and your earlier work</summary><pre>'+history+'</pre></details>')+'<div id=quiz></div><div role=status id=feedback></div><div id=task></div></main>'
 if(x.previous)root.insertAdjacentHTML('beforeend','<details><summary>Previous portfolio</summary><pre>'+esc(x.previous)+'</pre></details>');if(i===1){root.querySelector('main').insertAdjacentHTML('beforeend','<aside><h3>Connect the ideas</h3>'+esc(d[27])+'</aside>');root.insertAdjacentHTML('beforeend',cards())}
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
 if(new Set(t.toLowerCase().match(/[\p{L}\d-]{2,}/gu)||[]).size<(i===5?12:5)||x.w.slice(0,i).some(v=>v.trim().toLowerCase().replace(/[^a-z0-9]/g,'')===t.toLowerCase().replace(/[^a-z0-9]/g,''))){msg.textContent='Write a distinct response using at least '+(i===5?12:5)+' different words. Your lecturer checks the reasoning.';return}
 x.w[i]=(router?x.settings.join(' / ')+'\n':'')+t;x.n++;save();refresh()}
 }
 paint()
}
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw()

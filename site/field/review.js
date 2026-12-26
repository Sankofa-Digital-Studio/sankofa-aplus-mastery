const by=id=>document.getElementById(id)
const search=by('search'),list=by('list'),lesson=by('lesson')
const position=()=>Math.max(0,topics.findIndex((_,i)=>location.hash==='#t'+(i+1)))
function filter(){
 list.replaceChildren()
 topics.forEach(([id,title,concept,task],i)=>{
 if(![id,title,concept,task].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return
 const a=document.createElement('a');a.href='#t'+(i+1);a.textContent=id+' · '+title
 if(i===position())a.setAttribute('aria-current','page')
 list.append(a)
 })
 by('count').textContent=list.children.length+' topics'+(!list.children.length?' · try another term':'')
}
function show(){
 const i=position(),[id,title,concept,task,answer]=topics[i],key='clinic.v1.'+id+'.'+title
 let draft={}
 try{draft=JSON.parse(localStorage.getItem(key))||{}}catch{}
 lesson.innerHTML='<small>CASE '+id+' / '+(i+1)+' OF '+topics.length+'</small><h2 tabindex="-1">'+title+'</h2><p>'+concept+'</p><aside><h3>Try it yourself</h3>'+task+'</aside><label for="work">Which clue matters? Explain the check or calculation.</label><textarea id="work"></textarea><div>Use fictional details. Notes stay in this browser.</div><p id="msg" role="status"></p><button id="check">Compare my reasoning</button><div id="compare" hidden><h3>Worked comparison</h3><p>'+answer+'</p><details><summary>Your first explanation</summary><pre id="original"></pre></details><label for="reflection">What would change your conclusion?</label><textarea id="reflection"></textarea><p>This is ungraded practice. Ask your lecturer to check your reasoning.</p></div><p><a href="index.html#'+id+'">Return to practical '+id+' →</a></p>'
 function save(){try{localStorage.setItem(key,JSON.stringify(draft))}catch{by('msg').textContent='Storage unavailable. Print before leaving.'}}
 by('work').value=draft.work||'';by('reflection').value=draft.reflection||''
 by('work').oninput=e=>{draft.work=e.target.value;save()}
 by('reflection').oninput=e=>{draft.reflection=e.target.value;save()}
 const reveal=()=>{by('compare').hidden=false;by('original').textContent=draft.first;by('check').hidden=true}
 if(draft.first)reveal()
 by('check').onclick=()=>{
 const t=by('work').value.trim()
 if(new Set(t.toLowerCase().match(/[\p{L}\d]+/gu)).size<5||[concept,task,answer].some(x=>x.toLowerCase().includes(t.toLowerCase()))){by('msg').textContent='Give your own explanation using at least five distinct words.';return}
 by('msg').textContent='';draft.first??=t;save();reveal();by('compare').scrollIntoView({block:'nearest'})
 }
 filter()
 if(innerWidth<=680&&location.hash)by('browse').open=false
}
search.oninput=()=>{filter();by('browse').open=true}
addEventListener('hashchange',()=>{show();lesson.querySelector('h2').focus()});show()

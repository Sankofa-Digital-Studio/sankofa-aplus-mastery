import {accordion,carousel,walkthrough} from './sankofa.mjs'
const one=s=>document.querySelector(s)
const dialog=one('#sheet')
const content=one('#content')
const settings='sankofa-aplus-preferences'
function read(key){
  try{return localStorage.getItem(key)}catch{return null}
}
function save(key,value){
  try{localStorage.setItem(key,value);return true}catch{return false}
}
let prefs={}
try{prefs=JSON.parse(read(settings))||{}}catch{}
function apply(){
  one('#settings').textContent=prefs.name||'Profile'
  one('#settings').setAttribute('aria-label',(prefs.name||'Profile')+' · Local profile')
  document.body.classList.toggle('large',!!prefs.large)
  document.body.classList.toggle('still',!!prefs.still)
}
apply()
function guide(){
  dialog.setAttribute('aria-label','Study guide')
  walkthrough(dialog,[
    ['Choose a core','Use Core 1 for hardware and networking or Core 2 for software. Start with the first open section. A glowing dot means you have saved activity.'],
    ['Explore one lesson','Select Next to browse topics. Open a lesson and predict what you would check first. Use the arrows below a section to move between sections.'],
    ['Test your memory','Open Flashcards. Say your answer before revealing it. Rate your recall honestly to decide what to practise again.'],
    ['Learn from a miss','Take a quiz in Practice. Open Corrections, find the missed decision and try it again. A mistake tells you where to focus.'],
    ['Keep your place','Your work stays in this browser. Open the bell to change reading settings. Open Release notes in the footer whenever you want to review an update.']
  ])
}
one('#settings').onclick=()=>{
  dialog.setAttribute('aria-label','Local profile')
  dialog.replaceChildren(one('#profile-view').content.cloneNode(true))
  one('#dismiss').onclick=()=>dialog.close()
  dialog.showModal()
  one('#storage').textContent=one('.rail-foot').textContent.trim()
  one('#updates').textContent='Release notes · '+one('#alerts b').textContent+' unread'
  const form=one('#prefs')
  form.nickname.value=prefs.name||''
  form.large.checked=!!prefs.large
  form.still.checked=!!prefs.still
  one('#tour').onclick=guide
  one('#reset').onclick=()=>{form.nickname.value='';form.large.checked=form.still.checked=false;form.requestSubmit()}
  form.onsubmit=e=>{
    e.preventDefault()
    const next={name:form.nickname.value.trim(),large:form.large.checked,still:form.still.checked}
    if(!save(settings,JSON.stringify(next))){form.querySelector('p').textContent='Browser storage is unavailable.';return}
    prefs=next
    apply()
    dialog.close()
  }
}
const release=window.release
function hasWorkbook(){
  try{return Object.keys(localStorage).some(k=>/^(sankofa-workbook|case-v1|recent-v1|sankofa-core1)/.test(k))}catch{return false}
}
const returning=hasWorkbook()||read('aplus-visited')||read('sankofa-aplus-core')||read('sankofa-aplus-mastery-v1')||read('sankofa-core1-l01-l05-mock-v1-cards')

save('aplus-visited','yes')
const seen=new Set()
let pending
const drawer=one('#destinations')
const more=one('#more')
one('.top').after(one('#sidebar'))
one('#sidebar').prepend(one('#nav'))
more.onclick=()=>{drawer.showModal();more.setAttribute('aria-expanded','true')}
drawer.onclose=()=>more.setAttribute('aria-expanded','false')
drawer.onclick=e=>{
  if(e.target.closest('a,button')||e.clientY<drawer.getBoundingClientRect().top)drawer.close()
}
let touch
drawer.onpointerdown=e=>{touch=[e.clientX,e.clientY];if(!e.target.closest("a,button"))drawer.setPointerCapture(e.pointerId)}
drawer.onpointercancel=()=>touch=null
drawer.onpointerup=e=>{
  if(touch&&e.clientY-touch[1]>55&&e.clientY-touch[1]>Math.abs(e.clientX-touch[0])){
    drawer.close()
    touch=null
  }
  touch=null
}
one('#guide').onclick=guide
one('#more-guide').onclick=()=>{drawer.close();guide()}
one('#more-profile').onclick=()=>{drawer.close();one('#settings').click()}
one('#alerts').onclick=e=>{e.preventDefault();one('#settings').click()}
one('#alerts').setAttribute('aria-haspopup','dialog')
one('#guide-link').onclick=e=>{e.preventDefault();guide()}
if(location.hash==='#guide')setTimeout(guide,650)
const update=one('#update')
function promptRelease(){
  const version=pending||release
  const unread=!read('aplus-seen-'+version.id)
  const alerts=one('#alerts')
  alerts.querySelector('b').textContent=Number(unread)
  alerts.setAttribute('aria-label','Local profile and notifications, '+Number(unread)+' unread. Release notes')

  if(document.hidden||dialog.open||one('#attempt')||one('#splash')||!unread||seen.has(version.id)||read('aplus-later-'+version.id)||(!pending&&!returning)){
    update.hidden=true
    return
  }
  update.innerHTML='<a href="/release-notes/">New release</a><button class="primary">Refresh now</button><button>Later</button>'
  update.hidden=false
  update.lastChild.onclick=()=>{seen.add(version.id);save('aplus-later-'+version.id,'yes');update.hidden=true}
  update.querySelector('button').onclick=()=>{
    save('aplus-later-'+version.id,'yes')
    if(!pending||pending.worker.state==='activated')return location.reload()
    const worker=pending.worker
    worker.onstatechange=()=>{if(worker.state==='activated')location.reload()}
    worker.postMessage('activate')
  }
}
addEventListener('pageshow',promptRelease)
addEventListener('storage',promptRelease)
dialog.addEventListener('close',()=>{if(pending)promptRelease()})
document.addEventListener('visibilitychange',promptRelease)
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('message',e=>{
    if(e.data?.type==='release'&&e.data.id!==release.id){
      pending={...e.data,worker:e.source}
      promptRelease()
    }
  })
  navigator.serviceWorker.ready.then(reg=>{
    if(!reg)return
    const check=()=>{if(reg.waiting&&reg.active)reg.waiting.postMessage('version')}
    check()
    const watch=()=>reg.installing?.addEventListener('statechange',check)
    watch()
    reg.addEventListener('updatefound',watch)
    addEventListener('focus',()=>reg.update().catch(()=>{}))
  }).catch(()=>{})
}
export function ready(){
  const splash=one('#splash')
  document.querySelector('.layout').inert=false
  splash?.remove()
  promptRelease()
}
let previous=''
export function arrange(view,core,m){
  const key=view+core
  const same=key===previous
  previous=key
  if(one('#attempt')){update.hidden=true;return}
  queueMicrotask(promptRelease)
  if(view==='practice'&&one('#content>article.card')){
    one('.course')?.remove()
    return
  }
  if(view==='overview'){
    home(core,m)
    return
  }
  const groups=[]
  const add=(title,body,activity=false)=>groups.push({title,body,activity})
  const tracks=one('.tracks'),tools=one('.tools')
  const header=one('.page-head')
  const stack=one('#content>.stack')
  const intro=one('.feature,.hero')
  if(tracks){
    const heading=tracks.querySelector('h1,h2')
    const box=document.createElement('div')
    carousel(box,[...tracks.querySelectorAll('.track')],heading.textContent)
    tracks.append(box)
    add(heading.textContent,[tracks],!!tracks.querySelector('[data-saved]'))
    heading.className='visually-hidden'
  }
  if(tools){
    tools.querySelector('h2').className='visually-hidden'
    add('Practice studio',[tools],!!tools.querySelector('progress[value]:not([value="0"])')||!!m.attempts.length||tools.hasAttribute('data-saved'))
  }
  if(view==='flashcards'){
    add('Domain flashcards',[stack],m.cards.size)
  }else if(stack){
    const cards=[...stack.children]
    if(view==='history'){
      if(cards.length<2)return
      header.append(cards.shift())
    }
    for(const [i,node] of cards.entries()){
      const details=node.querySelector('details')
      const h=node.querySelector('summary,h2,h3')
      if(!h){groups.at(-1)?.body.push(node);continue}
      const title=h.textContent
      if(details)details.replaceWith(...details.children)
      h?.remove()
      const domain=m.summaries.find(d=>title.includes(d.name))
      add(title,[node],view==='history'||(view==='corrections'&&i>0&&m.corrections.length)||domain?.coverage||(title==='My revision plan'&&m.plans.length))
    }
  }else return
  const root=document.createElement('div')
  root.id='study-sections'
  content.replaceChildren(...[intro,header,root].filter(Boolean))
  const requested=new URLSearchParams(location.hash.split('?')[1]).get('domain')
  const target=view==='lessons'&&requested?m.summaries.findIndex(d=>d.id===requested):-1
  const saved=Number(content.dataset.panel)
  accordion(root,groups,!same&&target>=0?target:same&&saved<groups.length?saved:0)
  content.dataset.panel=String(same&&saved<groups.length?saved:0)
  root.addEventListener('toggle',e=>{
    if(e.target.open)content.dataset.panel=String([...root.children].indexOf(e.target))
  },true)
}
function home(core,m){
  const hardware=core==='1201'
  const intro=one('.feature,.hero')
  const path=document.createElement('section')
  path.className='home-path'
  path.innerHTML='<a style="display:block;padding:14px;background:#103139;color:#ccffe9;border-radius:12px;text-align:center" href="/field/index.html">Lessons 01–08 · Six levels of field practice →</a><div class="row"><h2>Learning path</h2><a href="'+(hardware?'core-1/index.html':'#lessons')+'">Resources ↗</a></div>'
  const slides=hardware?[...content.querySelectorAll('.track')]:m.summaries.map((d,i)=>{
    const row=document.createElement('div')
    row.className='track'
    row.innerHTML='<a href="#lessons"><span class="subject">PC</span><span><strong><b>0'+(i+1)+'</b><span>'+d.name+'</span></strong><small>Domain summary · Quiz</small></span></a>'
    row.querySelector('a').href='#lessons?domain='+encodeURIComponent(d.id)
    return row
  })
  const box=document.createElement('div')
  const facts=hardware?['Front USB ports often use a separate cable.','Poor airflow can cause thermal shutdowns.','A powered monitor can still lack a video signal.','Firmware runs before the operating system.','USB-C connectors can have different capabilities.','DNS translates hostnames to IP addresses.']:['Startup apps can slow down sign-in.','A sender name alone cannot verify an email.','One frozen app can leave the system responsive.','Separate observations from assumptions in a ticket.']
  const studio=document.createElement('section')
  studio.className='home-studio'
  studio.innerHTML='<h2>Practice studio</h2><div><a href="#flashcards">Flashcards</a><a href="#practice">Practice</a></div><p class="hint"></p>'
  if(!hardware){
    intro.className='feature'
    intro.querySelector('.readiness')?.remove()
    intro.querySelector('a').className=''
    intro.querySelector('h1').textContent='Ready for Core 2?'
    intro.querySelector('p:not(.kicker)').textContent='Explore software, security and troubleshooting.'
  }
  for(const [i,a] of [...studio.querySelectorAll('a')].entries()){
    a.prepend(one('#nav').children[i+2].querySelector('svg').cloneNode(true))
  }
  if(hardware)studio.querySelector('div').insertAdjacentHTML('afterend','<a href="/diagnosis/" style="margin-top:8px;background:#103139;color:white">One clue changes · USB →</a>')
  if(!hardware)studio.querySelector('div').insertAdjacentHTML('afterend','<a href="/diagnosis/?core=2&domain=1" style="margin-top:8px;background:#103139;color:white;text-align:center">One clue changes · Operating Systems →</a>')
  const side=document.createElement('section')
  side.className='home-links'
  side.innerHTML='<h2>My study tools</h2><a href="/dashboard/">Learner dashboard <span>Both cores ›</span></a>'
  for(const a of one('#destinations nav').children){
    if(a.pathname==='/dashboard/')continue
    const copy=a.cloneNode(true)
    const number=copy.hash==='#corrections'?m.corrections.filter(x=>!x.verified).length:0
    const end=document.createElement('span')
    end.textContent=number?number+' open ›':'›'
    copy.append(end)
    side.append(copy)
  }
  for(const row of slides){
    const link=row.querySelector('a')
    link.querySelector('.subject').after(link.querySelector('b'))
    row.querySelector(':scope>span')?.remove()
  }
  box.addEventListener('slidechange',e=>{
    const link=studio.querySelector(':scope > a')
    if(!hardware){
      const domain=m.summaries[e.detail]
      link.href='/diagnosis/?core=2&domain='+domain.number
      link.textContent='One clue changes · '+domain.name+' →'
    }else{
      link.href=e.detail?'/diagnosis/?lesson='+(e.detail+1):'/diagnosis/'
      link.textContent='One clue changes · '+['USB','Cooling','Components','Startup','Mobile','Networking'][e.detail]+' →'
    }
    studio.querySelector('.hint').textContent=facts[e.detail]||facts[0]
  })
  carousel(box,slides,'Study topics')
  path.append(box)
  const metrics=one('.metrics')
  const dashboard=one('.dashboard')
  const progress=document.createElement('details')
  progress.className='home-progress'
  progress.innerHTML='<summary>View progress</summary>'
  progress.append(metrics,dashboard)
  content.replaceChildren(intro,studio,path,side,progress)
}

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
    ['Keep your place','Your work stays in this browser. Use Profile to change reading settings. Open Release notes in the footer whenever you want to review an update.']
  ])
}
one('#settings').onclick=()=>{
  dialog.setAttribute('aria-label','Local profile')
  dialog.replaceChildren(one('#profile-view').content.cloneNode(true))
  one('#dismiss').onclick=()=>dialog.close()
  dialog.showModal()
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
const menu=one('#menu')
function navigation(open){
  document.body.classList.toggle('wide',!open)
  menu.setAttribute('aria-expanded',String(open))
}
navigation(read('aplus-rail')!=='closed')
menu.onclick=()=>{
  const open=menu.getAttribute('aria-expanded')!=='true'
  navigation(open)
  save('aplus-rail',open?'open':'closed')
}
one('#guide-link').onclick=e=>{e.preventDefault();guide()}
if(location.hash==='#guide')setTimeout(guide,650)
const update=one('#update')
function promptRelease(){
  const version=pending||release
  const unread=!read('aplus-seen-'+version.id)
  const alerts=one('#alerts')
  alerts.querySelector('b').textContent=Number(unread)
  alerts.setAttribute('aria-label','Notifications, '+Number(unread)+' unread. Release notes')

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
  if(view==='overview'){
    add('Exam domain activity',[one('.metrics')],m.rows.length)
    const [coverage,priority,recent]=document.querySelectorAll('.dashboard section')
    for(const [i,node] of [coverage,priority,recent].entries()){
      const h=node.querySelector('h2')
      add(h.textContent,[node],i===0?m.summaries.some(d=>d.coverage):m.attempts.length)
      h.className='visually-hidden'
    }
  }else if(view==='flashcards'){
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
  const saved=Number(content.dataset.panel)
  accordion(root,groups,same&&saved<groups.length?saved:0)
  content.dataset.panel=String(same&&saved<groups.length?saved:0)
  root.addEventListener('toggle',e=>{
    if(e.target.open)content.dataset.panel=String([...root.children].indexOf(e.target))
  },true)
}
// Reserve the remaining landing space ahead of the next complete section.
function fitLanding(){
 const first=one('#study-sections>.sk-panel')
 if(!first)return
 first.style.removeProperty('margin-top')
 first.style.removeProperty('--slide-height')
 first.style.removeProperty('--fold-pad')
 if(!matchMedia('(max-width:710px)').matches||!first.open||!first.nextElementSibling)return
 const edge=one('#nav').getBoundingClientRect().top
 const gap=edge-first.getBoundingClientRect().bottom-scrollY
 if(gap<0&&one('.feature,.hero')&&first.getBoundingClientRect().top+scrollY<edge){
   first.style.marginTop=(edge-first.getBoundingClientRect().top-scrollY+24)+'px'
 }
 if(gap>0){
   const rows=[...first.parentElement.children].slice(1)
   const fits=rows.filter(r=>r.getBoundingClientRect().bottom+scrollY<=edge-8)
   const last=fits.at(-1)||first
   const extra=edge-last.getBoundingClientRect().bottom-scrollY
   if(fits.length<rows.length){
     const slide=first.querySelector('.sk-slider>div')
     if(slide)first.style.setProperty('--slide-height',slide.offsetHeight+Math.max(0,extra-8)+'px')
     else first.style.setProperty('--fold-pad',Math.max(0,extra-8)+'px')
   }
 }
}
const watchSize=new ResizeObserver(fitLanding)
watchSize.observe(one('.top'))
watchSize.observe(one('.rail'))
watchSize.observe(update)
new MutationObserver(()=>requestAnimationFrame(fitLanding)).observe(content,{childList:true})
addEventListener('resize',fitLanding)
content.addEventListener('toggle',fitLanding,true)

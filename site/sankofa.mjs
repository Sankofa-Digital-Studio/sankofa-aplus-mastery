// Framework-free controls. The caller owns content and persistence.
export function accordion(root, sections, initial=0) {
  const panels=sections.map(({title,body,activity},i)=>{
    const panel=document.createElement('details')
    panel.className='sk-panel'
    panel.name='sk-'+root.id
    const label=document.createElement('summary')
    label.textContent=title
    if(activity){
      const dot=document.createElement('i')
      dot.role='img'
      dot.title=dot.ariaLabel='Saved activity'
      label.append(dot)
    }
    panel.append(label,...body)
    panel.open=i===initial
    return panel
  })
  function select(index){
    panels.forEach((p,i)=>p.open=i===index)
    const label=panels[index].firstChild
    label.focus({preventScroll:true})
    label.scrollIntoView({block:'start'})
  }
  panels.forEach((panel,i)=>{
    panel.firstChild.onclick=e=>{
      e.preventDefault()
      if(panel.open)panel.open=false
      else select(i)
    }
    if(panels.length>1&&!panel.querySelector('.sk-slider')) panel.append(pager(i,panels.length,select))
  })
  root.append(...panels)
}
function pager(index,count,select){
  const bar=document.createElement('div')
  bar.className='sk-pager'
  const position=document.createElement('span')
  position.setAttribute('aria-live','polite')
  position.textContent='Page '+(index+1)+' of '+count
  const button=(title,to)=>{
    const b=document.createElement('button')
    b.type='button'
    b.textContent=to<index?'←':'→'
    b.setAttribute('aria-label',title)
    b.disabled=to<0||to>=count
    b.onclick=()=>select(to)
    return b
  }
  bar.append(button('← Previous',index-1),position,button('Next →',index+1))
  return bar
}
export function carousel(root,slides,label){
  root.classList.add('sk-slider')
  root.setAttribute('role','region')
  root.setAttribute('aria-label',label)
  root.setAttribute('aria-roledescription','carousel')
  const stage=document.createElement('div')
  stage.append(...slides)
  root.replaceChildren(stage)
  let current=0, start
  stage.style.touchAction='pan-y pinch-zoom'
  stage.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]})
  stage.addEventListener('pointercancel',()=>start=null)
  stage.addEventListener('pointerup',e=>{
    if(!start)return
    const dx=e.clientX-start[0],dy=e.clientY-start[1]
    start=null
    if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.4)return
    const stop=ev=>{ev.preventDefault();ev.stopPropagation()}
    stage.addEventListener('click',stop,true)
    setTimeout(()=>stage.removeEventListener('click',stop,true),350)
    const next=current+(dx<0?1:-1)
    if(next>=0&&next<slides.length)show(next)
  })
  function show(index){
    current=index
    slides.forEach((slide,i)=>slide.inert=i!==index)
    const bar=pager(index,slides.length,show)
    if(root.lastChild===stage)root.append(bar)
    else {
      const forward=document.activeElement===root.lastChild.lastChild
      root.lastChild.replaceWith(bar)
      const target=forward?bar.lastChild:bar.firstChild
      ;(target.disabled?(forward?bar.firstChild:bar.lastChild):target).focus({preventScroll:true})
    }
    root.dispatchEvent(new CustomEvent('slidechange',{detail:index}))
    slides[index].setAttribute('aria-label',label+' '+(index+1)+' of '+slides.length)
  }
  show(0)
}
export function walkthrough(dialog,steps){
  const region=document.createElement('div')
  const close=document.createElement('button')
  close.textContent='Close guide'
  close.onclick=()=>dialog.close()
  dialog.replaceChildren(region,close)
  carousel(region,steps.map(([title,text])=>{
    const article=document.createElement('article')
    const h=document.createElement('h2'),p=document.createElement('p')
    h.textContent=title
    p.textContent=text
    article.append(h,p)
    return article
  }),'Walkthrough')
  dialog.showModal()
}
export function footer(host,brand,description,controls){
  host.classList.add('sk-footer')
  const identity=document.createElement('div'),name=document.createElement('strong')
  name.textContent=brand
  identity.append(name,description)
  const actions=document.createElement('div')
  actions.append(...controls)
  host.replaceChildren(identity,actions)
}

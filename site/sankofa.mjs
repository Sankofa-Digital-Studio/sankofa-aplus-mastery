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
  position.textContent=(index+1)+' / '+count
  const button=(title,to)=>{
    const b=document.createElement('button')
    b.type='button'
    b.textContent=title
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
  function show(index){
    slides.forEach((slide,i)=>slide.inert=i!==index)
    const bar=pager(index,slides.length,show)
    if(root.lastChild===stage)root.append(bar)
    else {
      const forward=document.activeElement===root.lastChild.lastChild
      root.lastChild.replaceWith(bar)
      const target=forward?bar.lastChild:bar.firstChild
      ;(target.disabled?(forward?bar.firstChild:bar.lastChild):target).focus({preventScroll:true})
    }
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

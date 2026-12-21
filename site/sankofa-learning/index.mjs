// Framework-independent DOM controls. The host owns answers, grading and storage.
function element(tag,text){
  const el=document.createElement(tag)
  if(text!=null)el.textContent=text
  return el
}
export function ConfidenceCheck({name='confidence',labels=['Unsure','Somewhat sure','Very sure'],value,onChange}={}){
  const group=element('fieldset')
  group.className='sk-confidence'
  group.append(element('legend','Confidence check'))
  labels.forEach((label,i)=>{
    const option=element('label'),radio=element('input')
    radio.type='radio'
    radio.required=true
    radio.name=name
    radio.value=i
    radio.checked=value===i
    radio.onchange=()=>onChange?.(i)
    option.append(radio,label)
    group.append(option)
  })
  return group
}
export function OneClueChanges({facts,change,showChange=false,title='One clue changes'}){
  if(!Object.hasOwn(facts,change.key)||facts[change.key]===change.value)throw Error('Supply one changed fact')
  const panel=element('section')
  panel.className='sk-clue'
  panel.append(element('h2',showChange?title:'Initial observations'))
  for(const [key,val] of Object.entries(facts)){
    const row=element('p')
    row.append(element('strong',key))
    if(showChange&&key===change.key)row.append(element('mark',val+' → '+change.value))
    else row.append(element('span',val))
    panel.append(row)
  }
  return panel
}

import {banks} from './banks.mjs'
import {coreTwo} from './core-two.mjs'
export function caseFor(params){
  let facts={'Device':'Same wired USB mouse','Front port':'Fails','Rear port':'Works'}
  let change={key:'Rear port',value:'Fails'}
  const levels=['Recall','Explain','Apply','Analyse','Evaluate','Design']
  function item(level,skill,prompt,options,key,why){
    return {level,skill,prompt,options,key,why}
  }
  const tests=['Investigate the front port and its connection','Try a known working mouse on both ports','Replace the motherboard']
  let pair=[
   item(3,'Localise a fault','What should you investigate first?',tests,0,'The mouse works at the rear. Start with the front connection before replacing anything.'),
   item(4,'Reconsider a diagnosis','Which next step gives the most useful evidence?',tests,1,'Both ports failed with one mouse. A second mouse helps separate device trouble from host trouble.'),
   item(2,'Explain the difference','Why does the rear result matter?',['It proves the first mouse is broken','The front port failed twice, so nothing changes','A fault confined to the front no longer explains both results'],2,'A front-only fault cannot by itself explain a rear failure.')
  ]
  let retry=item(3,'Transfer','A USB headset fails on two laptops. A spare works on both. Which part should you investigate first?',['Both laptops','The original headset or its cable','The laptop screens'],1,'The failure follows the original headset across computers.')
  let diagnostic=[
   item(1,'Identify the connection','Which part connects a typical desktop case’s front USB cable to the motherboard?',['Rear I/O shield','Internal USB header','SATA data socket'],1,'A header is the internal connection for the front cable.'),
   item(2,'Interpret power','A phone charges from USB. What does this establish?',['Power is present. Data still needs testing','The data link works','The driver is healthy'],0,'Power and data can fail independently.'),
   item(3,'Control variables','A keyboard fails on a hub. How can you isolate the hub path?',['Try another keyboard on another computer','Reinstall the OS','Connect that keyboard directly to the same host port'],2,'Bypass the hub while keeping the keyboard and host port fixed.'),
   item(3,'Select a reference','A phone charges but never appears for file transfer. Which cable test is most informative?',['Use a known data cable with the same phone, port and transfer mode','Change the cable and computer together','Try a wall charger'],0,'Change one variable with a known data-capable substitute.'),
   item(4,'Find a shared cause','Two front sockets fail with three devices. All work at the rear. Both sockets share a cable. Where is the strongest lead?',['Three failed devices','The shared front assembly or cable','The display adapter'],1,'The common front path explains the pattern with the fewest assumptions.'),
   item(4,'Trace an intermittent fault','A drive disconnects through a dock only during large transfers. Direct transfers work. What remains unresolved?',['The drive is definitely broken','The dock is definitely underpowered','Whether dock power, cable or the dock itself is responsible'],2,'Bypassing the whole dock path does not isolate any one part.'),
   item(5,'Challenge a conclusion','A technician replaced a cable and updated a driver together. The printer works. Can they credit the driver?',['Yes, because the print job finished','No, the cable also changed','Yes, because the printer has power'],1,'A simultaneous cable change prevents confident attribution.'),
   item(5,'Verify a repair','A scanner disconnected midway through long jobs. Which evidence best supports closing the ticket?',['Several complete long scans on the original port without a disconnect','The power light is on','One small preview succeeded'],0,'Reproduce the original workload and check repeatability.'),
   item(6,'Design a test','Build a three-step plan for a webcam that fails through a hub. Select the steps in order.',['Compare the results and document which path failed','Reproduce the failure through the hub','Replace the camera and hub together','Bypass only the hub and retest on the same port'],[1,3,0],'Establish a baseline, change one variable, then interpret the comparison.'),
   item(6,'Design a handover','A USB label printer drops out after 20 labels. Build a three-step cable test and handover in order.',['Repeat the batch with only a known good cable substituted','Report the results and any remaining uncertainty','Record the original batch and failure point','Mark the issue fixed after one label'],[2,0,1],'Record the baseline, repeat the workload with one substitution and hand over the evidence.')
  ]
  const correct=(q,a)=>JSON.stringify(q.key)===JSON.stringify(a?.answer)
  function nextStep(answers){
   if(answers.length<3)return 'pair'
   if(pair.every((q,i)=>correct(q,answers[i])))return 'diagnostic'
   return answers.length===3?'retry':'review'
  }
  function report(answers){
   return levels.map((label,i)=>{
    const rows=diagnostic.flatMap((q,j)=>q.level===i+1?[{...q,answer:answers[j]?.answer,pass:correct(q,answers[j]),confidence:answers[j]?.confidence}]:[])
    return {label,rows,score:rows.filter(r=>r.pass).length}
   })
  }

  function valid(q,row){
   if(!row||![0,1,2].includes(row.confidence))return false
   const a=row.answer
   const inside=i=>Number.isInteger(i)&&i>=0&&i<q.options.length
   return Array.isArray(q.key)
    ? Array.isArray(a)&&a.length===q.key.length&&new Set(a).size===a.length&&a.every(inside)
    : inside(a)
  }
  function restore(saved){
   const base=[],deep=[]
   for(const q of pair){
    const row=saved?.base?.[base.length]
    if(!valid(q,row))break
    base.push(row)
   }
   const phase=nextStep(base)
   if(phase==='retry'&&valid(retry,saved.base[3]))base.push(saved.base[3])
   const started=phase==='diagnostic'&&saved.started===true
   if(started)for(const q of diagnostic){
    const row=saved.deep?.[deep.length]
    if(!valid(q,row))break
    deep.push(row)
   }
   return {base,started,deep}
  }

  const isCoreTwo=params.get('core')==='2'
  const names=isCoreTwo?coreTwo.map(b=>b.name):['USB',...banks.map(b=>b.name)]
  const requested=Number(params.get(isCoreTwo?'domain':'lesson'))
  const lesson=Number.isInteger(requested)&&names[requested-1]?requested:1
  const topic=names[lesson-1]
  if(isCoreTwo||lesson>1){
   const b=isCoreTwo?coreTwo[lesson-1]:banks[lesson-2]
   facts={Symptom:b.device,[b.clue]:b.before}
   change={key:b.clue,value:b.after}
   const actions=[b.first,b.second,b.other??'Replace the whole system immediately']
   const rotate=(values,n)=>values.slice(n).concat(values.slice(0,n))
   const pick=(level,skill,prompt,options,answer,index,why)=>{
    const mixed=rotate(options,(index+lesson)%options.length)
    return item(level,skill,prompt,mixed,mixed.indexOf(answer),why)
   }
   pair=[
    pick(3,'Localise the fault','What should you do first?',actions,b.first,0,b.before+' — '+b.first+'.'),
    pick(4,'Reconsider the evidence','What should you do given the new observation?',actions,b.second,0,b.after+' — '+b.second+'.'),
    pick(2,'Explain the change','What changes your decision?',[b.reason,'The first observation still applies unchanged.',isCoreTwo?'The original symptom alone proves the cause.':'Both results prove the entire system needs replacement.'],b.reason,2,b.reason)
   ]
   retry=pick(3,'Transfer',b.retry,[b.safe,...(b.alternatives??['Replace every component before testing','Ignore the symptom until it happens again'])],b.safe,3,b.safe+'.')
   diagnostic=b.rows.map((row,i)=>{
    const [skill,prompt,...options]=row.split('|')
    const level=[1,2,3,3,4,4,5,5,6,6][i]
    if(level<6)return pick(level,skill,prompt,options,options[0],isCoreTwo?[2,0,1,0,2,1,1,2][i]:i*i+Math.floor(i/2),options[0]+'.')
    const mixed=rotate([options[2],options[0],options[3],options[1]],(lesson+i)%4)
    return item(6,skill,prompt+' Select three steps in order.',mixed,options.slice(0,3).map(x=>mixed.indexOf(x)),isCoreTwo?'Prepare first, act within scope, then confirm and record the outcome.':'Establish a baseline, make one controlled change, then verify the outcome.')
   })
  }
  const key=isCoreTwo?'sankofa.aplus.1202.diagnostic.'+lesson+'.v1':lesson===1?'sankofa.aplus.usb.v1':'sankofa.aplus.diagnostic.'+lesson+'.v1'
  return {facts,change,levels,pair,retry,diagnostic,correct,nextStep,report,restore,isCoreTwo,names,lesson,topic,key}
}
export const {facts,change,levels,pair,retry,diagnostic,correct,nextStep,report,restore,isCoreTwo,names,lesson,topic,key}=caseFor(new URLSearchParams(globalThis.location?.search))

const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const base=process.argv[2]||'http://127.0.0.1:4197/'
 const p=await b.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 await p.goto(base)
 await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:60000})
 await p.context().setOffline(true)
 await p.goto(base+'core-1/index.html')
 assert.equal(await p.locator('article').count(),12)
 for(const term of ['LDAP','malware','profiles','jitter','mailbox','sensors']){
 await p.fill('#topic',term);assert.ok(await p.locator('article:visible').count()>0,term)
 }
 await p.fill('#topic','')
 await p.locator('a[href="/field/index.html"]').first().click()
 await p.waitForSelector('#grid a')
 assert.equal(await p.locator('#grid a').count(),12)
 for(const width of [390,1366,320]){
 await p.setViewportSize({width,height:830})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 if(width!==320)await p.screenshot({path:'../field-'+width+'.png'})
 }
 for(const [j,d] of (await p.evaluate(()=>cases)).entries()){
 const id=d[0]
 await p.setViewportSize({width:[320,390,1366][j%3],height:830})
 await p.locator('a[href="#'+id+'"]').click()
 await p.waitForSelector('#observation')
 await p.evaluate(d=>{
 const click=(sel)=>document.querySelector(sel).click()
 const pick=v=>[...document.querySelectorAll('#quiz button')].find(b=>b.textContent===v).click()
 const check=(v,m)=>{if(!v)throw Error(d[0]+m)}
 for(let i=0;i<6;i++){
 const a=stations.find(row=>row[0]===d[0])
 const el=sel=>document.querySelector(sel)
 const fill=(sel,t)=>{el(sel).value=t;el(sel).oninput()}
 const tick=v=>[...document.querySelectorAll('input[name=pick]')].find(r=>r.value===v).click()
 const responses=['Record an initial user report without assuming the cause','Draw a labelled route between devices and mark dependencies','Compare two results under controlled conditions and calculate differences','Log a single reversible intervention with owner approval','Update the diagnosis after the newest observation and check remaining assumptions','Hand over a safe plan including escalation triggers and acceptance criteria']
 click('#record');check(el('#tip').textContent,'empty record passed')
 fill('#observation',responses[i])
 if(i===2){fill('#calc','incorrect');click('#record');check(el('#tip').textContent.includes('Review'),'calculation');fill('#calc',a[17].split(',')[0])}
 if(i===3||i===4){tick(i===3?a[19]:a[8]);click('#record');check(el('#tip').textContent.includes('Review'),'alternatives');tick(i===3?a[20]:a[7])}
 if(i===5)fill('#reflect','My initial prediction changed because the evidence was stronger than a guess')
 click('#record')
 const q=[5,0,9,13,17,0][i]
 if(q){
 if(i===4&&d[0]!=='01'){pick(d[q+2]);check(document.querySelector('#feedback aside'),'no coaching')}
 pick(d[q+1])
 }
 check(document.documentElement.scrollWidth<=innerWidth+1,' overflow '+i)
 const w=document.querySelector('#work')
 click('#next');check(document.querySelector('#msg').textContent,'blank passed')
 if(document.querySelector('select')){
 document.querySelectorAll('select').forEach((el,k)=>{el.value=['ClassLab','WPA3-Personal','DHCP','192.168.5.12'][k];el.onchange()})
 }
 w.value=responses[i];w.oninput();click('#next');check(document.querySelector('#msg').textContent,'repeated response passed')
 w.value=['The basic idea matters because it explains the symptom','The most important relationship connects the first and second stages','I ruled out a tempting alternative by testing a working control','My proposed action avoids data loss and provides rollback','I would revise my decision based on new information from staff','Final independent handover includes an approved next step a measured test and one unresolved risk'][i]+' stage '+i
 w.oninput();click('#next')
 }
 },d)
 await p.reload()
 await p.waitForSelector('#print')
 assert.match(await p.innerText('header'),j===0?/4\/4/:/3\/4/)
 assert.match(await p.innerText('pre'),/stage 5/)
 assert.equal(await p.locator('article details').count(),3)
 await p.evaluate(()=>{window.confirm=()=>true})
 await p.click('#repeat');await p.reload()
 assert.match(await p.locator('details pre').filter({hasText:'stage 5'}).first().textContent(),/stage 5/)
 await p.evaluate(id=>{
 const k='field.v1.'+id,x=JSON.parse(localStorage.getItem(k))
 if(x.round!==1)throw Error('Retry did not rotate')
 x.n=4;x.w=['a','b','c','d'];localStorage.setItem(k,JSON.stringify(x))
 },id)
 await p.reload()
 await p.evaluate(id=>{
 const a=stations.find(r=>r[0]===id)
 if(!document.querySelector('section').textContent.includes(a[9]))throw Error('Old evidence on retry')
 const w=document.querySelector('#observation')
 w.value='A new observation forces another explanation before proceeding';w.oninput()
 const select=v=>[...document.querySelectorAll('[name=pick]')].find(r=>r.value===v).click()
 select(a[11]);document.querySelector('#record').click()
 if(!document.querySelector('#tip').textContent.includes('Review'))throw Error('Wrong retry accepted')
 select(a[10]);document.querySelector('#record').click()
 if(!document.querySelector('#quiz button'))throw Error('Retry blocked')
 },id)
 await p.click('nav a[href="index.html"]')
 console.log(id,'passed')
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()

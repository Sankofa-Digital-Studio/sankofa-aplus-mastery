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
 await p.waitForSelector('#quiz')
 await p.evaluate(d=>{
 const click=(sel)=>document.querySelector(sel).click()
 const pick=v=>[...document.querySelectorAll('#quiz button')].find(b=>b.textContent===v).click()
 const check=(v,m)=>{if(!v)throw Error(d[0]+m)}
 for(let i=0;i<6;i++){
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
 w.value='Synthetic test fixture to confirm saved response handling and changed facts for the assigned stage '+i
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
 assert.match(await p.innerText('details pre').catch(()=>'' )||await p.textContent('details pre'),/stage 5/)
 await p.click('nav a:last-child')
 console.log(id,'passed')
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()

const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage(),base=process.argv[2]||'http://127.0.0.1:4378/',errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(35000)
 await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:120000})
 await p.context().setOffline(true)
 await p.goto(base+'field/index.html')
 await p.click('a[href="review.html"]')
 const rows=await p.evaluate(()=>topics)
 assert.equal(rows.length,47);assert.equal(new Set(rows.map(r=>r[3])).size,47)
 for(const w of [390,1366,320]){
 await p.setViewportSize({width:w,height:900})
 await p.goto(base+'field/review.html#t1');await p.waitForSelector('#work')
 if(w!==320)await p.screenshot({path:'../audit196/clinic'+w+'.png'})
 await p.evaluate(()=>{
 for(let i=0;i<topics.length;i++){
 location.hash='t'+(i+1);show()
 if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Overflow '+i)
 if(document.querySelector('h2').textContent!==topics[i][1])throw Error('Wrong topic')
 if(!document.querySelector('#compare').hidden)continue
 by('check').click()
 if(!by('compare').hidden)throw Error('Empty passed')
 by('work').value=topics[i][3];by('check').click()
 if(!by('compare').hidden)throw Error('Copy passed')
 by('work').value='My controlled comparison changes the observed evidence for station '+i;by('work').oninput({target:by('work')});by('check').click()
 if(by('compare').hidden)throw Error('Could not recover')
 if(by('lesson').querySelector('a').getAttribute('href')!=='index.html#'+topics[i][0])throw Error('Route')
 }
 })
 await p.reload();await p.waitForSelector('#compare:not([hidden])')
 console.log(w,'all 47 topics passed')
 }
 await p.fill('#search','DHCP');assert(await p.locator('#list a').count()>0)
 await p.evaluate(()=>localStorage.setItem('field.v1.02','{broken'))
 await p.goto(base+'field/index.html#02');await p.waitForSelector('h1')
 assert.match(await p.innerText('main'),/Saved record needs review/)
 assert.equal(await p.evaluate(()=>localStorage.getItem('field.v1.02')),'{broken')
 await p.evaluate(()=>localStorage.setItem('field.v1.03',JSON.stringify({n:6,w:['a','b','c','d','e','f'],first:{0:true,2:true,3:true,4:true,5:true},pass:{},settings:[]})))
 await p.goto(base+'field/index.html#03');await p.waitForSelector('#print')
 assert.match(await p.innerText('header'),/0\/4/)
 assert.match(await p.innerText('main'),/Lecturer review pending/)
 assert.deepEqual(errors,[])
 console.log('Damaged record retained. Unsupported decisions rejected. No page errors.')
 }finally{await b.close()}
})()

const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,1366]){
 const p=await browser.newPage({viewport:{width,height:width===390?844:900}})
 p.setDefaultTimeout(18000)
 p.on('pageerror',e=>console.error(e.message))
 await p.goto(process.argv[2]||'http://localhost:4198/')
 console.log(p.url(),await p.title(),(await p.innerText('body')).slice(0,100));await p.locator('.home-studio a[href="/diagnosis/"]').click()
 const snap=async name=>{
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:'../usb-'+width+name+'.png',fullPage:true})
 }
 async function answer(n){
 for(const i of [].concat(n))await p.locator('.option').nth(i).click()
 await p.locator('.sk-confidence label').last().click()
 await p.locator('button.go').click()
 }
 await p.locator('button.go').click()
 assert(await p.locator('input:invalid').count()>0)
 await answer(0)
 await snap('case')
 await answer(1);await answer(2)
 await p.getByText('Start 10-question diagnostic').click()
 const keys=[1,0,2,0,1,2,1,0,[1,3,0],[2,0,1]]
 for(const [i,k] of keys.entries()){
 if(i===4){
  await p.evaluate(()=>{
   const key='sankofa.aplus.usb.v1',saved=JSON.parse(localStorage.getItem(key))
   saved.deep.push(null)
   localStorage.setItem(key,JSON.stringify(saved))
  })
  await p.reload()
  await p.getByText(/QUESTION 5 .*10/).waitFor()
 }
 if(i===8)await snap('plan')
 await answer(width===390&&i===6?0:k)
 }
 await p.getByText('Your six levels').waitFor()
 assert((await p.innerText('aside')).includes((width===390?'9':'10')+' / 10'))
 if(width===390){
  await p.getByText('Compare with',{exact:true}).waitFor()
  assert((await p.innerText('details[open]')).includes('The cable also changed')|| (await p.innerText('details[open]')).includes('the cable also changed'))
 }else await p.locator('summary').nth(4).click()
 assert.equal(await p.innerText('#status'),'')
 await snap('result')
 await p.evaluate(()=>localStorage.removeItem('sankofa.aplus.usb.v1'))
 await p.reload()
 for(const k of [0,0,0,1])await answer(k)
 await p.getByText('Transfer check').waitFor()
 console.log(width,'passed')
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


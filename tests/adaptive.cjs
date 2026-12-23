const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,1366]){
 const p=await b.newPage({viewport:{width,height:width===390?844:900}})
 p.setDefaultTimeout(15000)
 p.on('pageerror',e=>console.error(e.message))
 await p.goto(process.argv[2])
 await p.locator('.home-links a[href="/dashboard/"]').click()
 await p.locator('#adaptive-link').click()
 await p.locator('.sk-adapt').waitFor()
 const start=Date.now()
 const clock=n=>p.clock.setFixedTime(new Date(start+n*86400000))
 await clock(0)
 const select=p.locator('.review-panel select')
 const choose=async(i,correct=true)=>{
  const q=await p.evaluate(async i=>{
   const {practiceBank}=await import('/dashboard/questions.mjs')
   const bank=practiceBank(i)
   if(bank.length!==6)throw Error('Incomplete bank')
   const prompt=document.querySelector('.sk-adapt legend').textContent
   return bank.find(x=>x.prompt===prompt)
  },i)
  const answers=p.locator('.sk-adapt fieldset:first-child label')
  await answers.filter({hasText:q.options[correct?0:1]}).first().click()
  await p.locator('.sk-confidence label').last().click()
  await p.getByText('Check answer →').click()
  await p.getByText('Answer review').waitFor()
  return q.level
 }
 for(let i=0;i<10;i++){
  await select.selectOption(String(i))
  assert.equal(await choose(i),3)
 }
 await p.getByText('Next question').click()
 assert.equal(await choose(9,false),4)
 await p.getByText('Next question').click()
 assert.match(await p.innerText('.review-panel'),/L3 · Apply/)
 for(const d of [1,3,7,14]){
  await clock(d)
  await p.reload()
  await select.waitFor()
  for(const i of [0,6]){
   await select.selectOption(String(i))
   await p.getByText('Day '+d+' retention check').waitFor()
   if(d===3&&i===6){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await p.screenshot({path:'../adaptive-'+width+'.png',fullPage:true})
   }
   assert.equal(await p.locator('#adaptive-link').innerText(),'Review due · '+(i===0?10:9))
   await choose(i,d!==1)
   assert.equal(await p.locator('#adaptive-link').innerText(),'Review due · '+(i===0?9:8))
   assert.equal(await p.locator('.sk-retention .done').count(),[1,3,7,14].indexOf(d)+1)
  }
 }
 const result=await p.evaluate(async()=>{
  const m=await import('/dashboard/records.mjs')
  const copy=JSON.parse(JSON.stringify(m.snapshot(localStorage)))
  sessionStorage.clear()
  m.applyImport(sessionStorage,copy,m.planImport(sessionStorage,copy))
  m.applyImport(sessionStorage,copy,m.planImport(sessionStorage,copy))
  return m.snapshot(sessionStorage).practice.length
 })
 assert.equal(result,19)
 console.log(width,'passed all 10 topics, adaptive steps, four due dates in both cores, duplicate-safe transfer')
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

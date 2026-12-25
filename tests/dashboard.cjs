const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,1366]){
  const p=await b.newPage({viewport:{width,height:width===390?844:900}})
  p.setDefaultTimeout(16000)
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(process.argv[2])
  await p.locator('.home-links a[href="/dashboard/"]').click()
  await p.locator('.sk-plan').waitFor()
  assert.equal(await p.locator('.sk-miss').count(),0)
  assert.equal(await p.locator('details[name=sk-topics]').count(),10)
  await p.locator('.sk-plan details[open] .sk-go').click()
  await p.locator('.sk-confidence').waitFor()
  for(const k of [0,1,2]){
   await p.locator('.option').nth(k).click()
   await p.locator('.sk-confidence label').first().click()
   await p.locator('button.go').click()
  }
  await p.getByText('Start 10-question diagnostic').waitFor()
  await p.getByText('Dashboard',{exact:true}).click()
  await p.getByText(/1 of 10 topics/).waitFor()
  const seed=await p.evaluate(async()=>{
   const {caseFor}=await import('/diagnosis/cases.mjs')
   const good=q=>({answer:q.key,confidence:1})
   for(const [params,n,conf] of [['lesson=1',3,0],['core=2&domain=2',6,2],['lesson=3',2,1]]){
    const c=caseFor(new URLSearchParams(params))
    const deep=c.diagnostic.map(good)
    deep[n]={answer:(deep[n].answer+1)%3,confidence:conf}
    if(params==='lesson=3')deep.length=4
    localStorage.setItem(c.key,JSON.stringify({started:true,base:c.pair.map(good),deep}))
   }
   return JSON.stringify(localStorage)
  })
  await p.reload()
  await p.getByText(/3 of 10 topics attempted · 2 missed/).waitFor()
  assert.match(await p.innerText('.sk-plan details[open]'),/Security.*confident miss/)
  assert.equal(await p.locator('details[name=sk-topics] .sk-miss').count(),2)
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.screenshot({path:'../dashboard-'+width+'.png'})
  await p.getByRole('button',{name:'Core 1'}).click()
  assert.equal(await p.locator('details[name=sk-topics]').count(),6)
  assert.match(await p.innerText('.sk-plan details[open]'),/USB/)
  await p.getByRole('button',{name:'Core 2'}).click()
  assert.equal(await p.locator('details[name=sk-topics]').count(),4)
  await p.getByText('Practise reasoning').first().click()
  for(let i=0;i<3;i++)await p.getByText('Compare reasoning').click()
  await p.getByText('Return to your revision path').click()
  await p.locator('.sk-plan').waitFor()
  assert.equal(await p.evaluate(()=>JSON.stringify(localStorage)),seed)
  console.log(width,'passed')
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

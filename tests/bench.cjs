const {chromium}=require('playwright')
const assert=require('node:assert/strict')

async function exercise(browser,width,url){
 const mobile=width===390
 const p=await browser.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile})
 p.setDefaultTimeout(18000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const press=async selector=>{
  const control=p.locator(selector)
  if(mobile)await control.tap()
  else await control.click()
 }
 const checkWidth=async where=>{
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  assert(overflow<=1,width+'px '+where+' overflowed by '+overflow+'px')
 }
 await p.goto(url)
 await press('.home-links a[href="/dashboard/"]')
 await press('#bench-link')
 const select=p.locator('select#ticket')
 await select.waitFor()
 const keys=await p.evaluate(async()=>{
  const {tickets}=await import('/dashboard/bench-cases.mjs')
  return tickets.map(t=>t.key)
 })
 assert.equal(keys.length,10)
 assert.equal(await select.locator('option').count(),10)
 async function run(i,mistake=false){
  assert.equal(await select.inputValue(),String(i))
  assert.equal(keys[i].length,4)
  for(const [step,correct] of keys[i].entries()){
   const choice=mistake&&step===3?(correct+1)%3:correct
   const selector='button[data-choice="'+choice+'"]'
   await p.locator(selector).waitFor()
   await checkWidth('ticket '+i+' step '+step)
   if(i===0&&step===1&&mistake)await p.screenshot({path:'../bench-'+width+'.png',fullPage:true})
   if(i===0&&step===1&&mistake){
    await press('.sk-terminal summary')
    await p.locator('.sk-terminal button').first().click()
    await p.reload()
    await p.locator(selector).waitFor()
   }
   await press(selector)
   await press('#advance')
  }
  const score=await p.innerText('#bench-result')
  assert.match(score,mistake?/3\s*\/\s*4/:/4\s*\/\s*4/,'Unexpected score on ticket '+i+': '+score)
  await checkWidth('result '+i)
 }
 await select.selectOption('0')
 await run(0,true)
 await press('#retry')
 await run(0)
 for(let i=1;i<keys.length;i++){
  await select.selectOption(String(i))
  await run(i)
 }
 await p.reload()
 const history=await p.textContent('#bench-history')
 assert.match(history,/3\s*\/\s*4/,'Original attempt missing after retry')
 assert.match(history,/4\s*\/\s*4/,'Successful attempt missing after reload')
 await checkWidth('history')
 const count=await p.evaluate(async()=>{
  const m=await import('/dashboard/records.mjs')
  const backup=JSON.parse(JSON.stringify(m.snapshot(localStorage)))
  sessionStorage.clear()
  for(let i=0;i<2;i++)m.applyImport(sessionStorage,backup,m.planImport(sessionStorage,backup))
  return m.snapshot(sessionStorage).bench.length
 })
 assert.equal(count,11)
 await press('.pages a:first-child')
 await p.locator('.bench-summary').waitFor()
 assert.match(await p.innerText('.bench-summary'),/10\/10 verified/)
 assert.deepEqual(errors,[])
 console.log(width,'passed 10 tickets, incorrect verification, retry, score persistence and horizontal layout')
 await p.close()
}

;(async()=>{
 assert(process.argv[2],'Usage: node tests/bench.cjs <site-url>')
 const browser=await chromium.launch({channel:'msedge'})
 try{
  for(const width of [390,1366])await exercise(browser,width,process.argv[2])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

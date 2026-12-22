const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,1366]){
 const p=await browser.newPage({viewport:{width,height:width===390?844:900}})
 p.setDefaultTimeout(15000)
 await p.goto(process.argv[2])
 await p.locator('.home-studio a[href="/diagnosis/"]').click()
 const base=new URL(p.url()).origin
 for(let i=1;i<=6;i++){
  await p.goto(base+'/core-1/0'+i+'/index.html')
  await p.locator('a[href="/diagnosis/?lesson='+i+'"]').first().click()
  await p.locator('.sk-confidence').waitFor()
  assert.equal(await p.locator('#lesson').inputValue(),String(i))
  const keys=await p.evaluate(async()=>{
   const m=await import('/diagnosis/cases.mjs')
   return [...m.pair,...m.diagnostic].map(q=>q.key)
  })
  assert.equal(keys.length,13)
  assert.notEqual(keys[0],keys[1])
  for(const [j,k] of keys.entries()){
   if(j===1&&i===6)await p.screenshot({path:'../network-'+width+'.png',fullPage:true})
   if(j===3)await p.getByText('Start 10-question diagnostic').click()
   await p.evaluate(k=>{
    for(const n of [].concat(k))document.querySelectorAll('.option')[n].click()
    document.querySelector('.sk-confidence label').click()
    document.querySelector('button.go').click()
   },k)
  }
  assert((await p.innerText('aside')).includes('10 / 10'),p.url())
  assert.equal(await p.locator('summary').count(),6)
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  console.log(width,i,'passed')
 }
 await p.selectOption('#lesson','1')
 await p.waitForURL('**/?lesson=1')
 await p.getByText('Your six levels').waitFor()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

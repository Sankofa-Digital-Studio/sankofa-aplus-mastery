const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const domains=['Operating Systems','Security','Software Troubleshooting','Operational Procedures']
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,1366]){
  const p=await browser.newPage({viewport:{width,height:width===390?844:900}})
  p.setDefaultTimeout(12000)
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(process.argv[2])
  await p.locator('#cores [data-id="1202"]').click()
  const url=i=>'/diagnosis/?core=2&domain='+i
  const base=new URL(p.url()).origin
  for(let i=1;i<=4;i++){
   const link=p.locator('.home-studio > a')
   await link.waitFor()
   assert.equal(await link.getAttribute('href'),url(i))
   if(i<4)await p.locator('.home-path button').last().click()
  }
  await p.goto(base+'/#lessons')
  const answer=async k=>{
   await p.evaluate(k=>{
    for(const i of [].concat(k))document.querySelectorAll('.option')[i].click()
    document.querySelector('.sk-confidence label:last-child').click()
    document.querySelector('button.go').click()
   },k)
  }
  for(let i=1;i<=4;i++){
   const panel=p.locator('#study-sections details').nth(i-1)
   await panel.waitFor()
   if(!await panel.evaluate(el=>el.open))await panel.locator('summary').click()
   await panel.locator('a[href="'+url(i)+'"]').click()
   await p.locator('.sk-confidence').waitFor()
   assert.equal(await p.locator('#lesson').inputValue(),String(i))
   assert((await p.innerText('aside')).includes(domains[i-1]))
   const keys=await p.evaluate(async()=>{
    const m=await import('/diagnosis/cases.mjs')
    return [...m.pair,...m.diagnostic].map(q=>q.key)
   })
   assert.equal(keys.length,13)
   assert.notEqual(keys[0],keys[1])
   for(const [j,k] of keys.entries()){
    if(j===1&&i===2)await p.screenshot({path:'../core2-'+width+'.png',fullPage:true})
    if(j===3)await p.getByText('Start 10-question diagnostic').click()
    if(j===5){await p.reload();await p.locator('.sk-confidence').waitFor()}
    await answer(j===7&&i===3?(k+1)%3:k)
   }
   assert((await p.innerText('aside')).includes((i===3?'9':'10')+' / 10'))
   assert.equal(await p.locator('summary').count(),6)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await p.getByText('Open domain summary').click()
   await p.locator('#study-sections details[open]').waitFor()
   assert((await p.innerText('#study-sections details[open] summary')).includes(domains[i-1]))
   console.log(width,i,'passed')
  }
  await p.goto(base+'/#practice')
  await p.locator('#study-sections').waitFor()
  assert.equal(await p.locator('a[href*="/diagnosis/?core=2"]').count(),4)
  await p.goto(base+url(1))
  await p.getByText('Your six levels').waitFor()
  await p.selectOption('#lesson','2')
  await p.waitForURL('**/diagnosis/?core=2&domain=2')
  await p.getByText('Your six levels').waitFor()
  p.once('dialog',d=>d.accept())
  await p.getByText('New session').click()
  await p.locator('.sk-confidence').waitFor()
  for(let j=0;j<4;j++)await answer(0)
  await p.getByText('Transfer check').waitFor()
  await p.goto(base+'/diagnosis/?lesson=2')
  await p.locator('.sk-confidence').waitFor()
  assert((await p.innerText('aside')).includes('CORE 1'))
  console.log('retry and isolation passed')
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

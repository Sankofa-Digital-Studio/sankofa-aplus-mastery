const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:360,height:800}})
  const base=process.argv[2]||'http://127.0.0.1:4191/'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(25000)
  const at=s=>page.locator(s)
  const click=s=>at(s).click()
  const height=s=>at(s).evaluate(e=>e.offsetHeight)
  const overflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url())
  await page.goto(base)
  await at('#splash').waitFor({state:'detached'})
  for(const width of [320,390,768,1280]){
   await page.setViewportSize({width,height:800})
   await page.reload()
   await at('#splash').waitFor({state:'detached'})
   const h=await height('.sk-slider')
   for(let i=0;i<6;i++){
    await overflow()
    assert.equal(await height('.sk-slider'),h)
    if(i<5)await click('.sk-slider .sk-pager button:last-child')
   }
   if(width===390&&process.env.REVIEW_SCREENSHOT)await page.screenshot({path:process.env.REVIEW_SCREENSHOT})
  }
  await page.setViewportSize({width:320,height:740})
  for(const tab of ['overview','lessons','flashcards','practice','corrections','revision','history','data']){
   await page.goto(base+'#'+tab)
   await at('body[data-view='+tab+']').waitFor()
   await overflow()
   const panels=at('.sk-panel')
   for(let i=0;i<await panels.count();i++){
    if(i)await panels.nth(i).locator('summary').first().click()
    assert.equal(await at('.sk-panel[open]').count(),1)
    await overflow()
   }
   if(tab==='flashcards'){
    const h=await height('.sk-panel[open]')
    await click('[data-action=reveal]')
    assert.equal(await height('.sk-panel[open]'),h)
    await click('[data-action=rate][data-rating=yes]')
   }
  }
  await page.goto(base+'#practice')
  await at('.sk-panel').filter({has:at('[data-mode=quiz]')}).first().locator('summary').click()
  await click('.sk-panel[open] [data-mode=quiz]')
  for(const q of await at('#attempt fieldset').all())await q.locator('input').first().check()
  await click('[data-action=finish]')
  await at('article.card details[open]').waitFor()
  assert.match(await at('article.card h2').innerText(),/result/)
  await click('[data-action=another]')
  await click('#alerts')
  await at('[name=nickname]').fill('Alex')
  await click('#prefs [data-variant=primary]')
  await page.reload()
  await at('#splash').waitFor({state:'detached'})
  assert.equal(await at('#settings').innerText(),'Alex')
  await click('#guide-link')
  const h=await height('#sheet')
  for(let i=0;i<4;i++){
    await click('#sheet .sk-pager button:last-child')
    assert.equal(await height('#sheet'),h)
  }
  await page.keyboard.press('Escape')
  await page.evaluate(()=>{localStorage.removeItem('aplus-first-release');localStorage.removeItem('aplus-seen-10-dev')})
  await page.reload()
  await click('#update button:last-child')
  await page.reload()
  await at('#splash').waitFor({state:'detached'})
  assert.equal(await at('dialog[open]').count(),0)
  await page.goto(base+'core-1/practice/index.html?cards=1')
  const face=await height('.deck')
  await click('#flip')
  assert.equal(await height('.deck'),face)
  await click('#card-next')
  assert.equal(await height('.deck'),face)
  assert.deepEqual(errors,[])
  console.log('Workspace checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const ctx=await b.newContext(),p=await ctx.newPage(),base=process.argv[2]||'http://127.0.0.1:4197/',root=base+'core-1/06/'
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000)
 await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:60000})
 await ctx.setOffline(true)
 await p.goto(base+'core-1/index.html');await p.fill('#topic','dhcp');await p.click('[href="06/index.html"]')
 assert.equal(await p.locator('section').count(),10)
 await p.fill('#guess6','Original clue');await p.reload();assert.equal(await p.inputValue('#guess6'),'Original clue')
 for(const page of ['index','lab','assessment','cards','quiz','lab-06a']){
  await p.goto(root+page+'.html')
  await p.waitForSelector('h1')
  for(const width of [320,390,768,1366]){
   await p.setViewportSize({width,height:810})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page+width)
  }
 }
 for(const page of ['lab','assessment']){
  await p.goto(root+page+'.html')
  const sets=await p.locator('fieldset').all()
  await p.click('form button');assert.equal(await p.innerText('#result'),'')
  for(const s of sets){
   if(page==='lab')await s.locator('textarea').fill('Because the evidence changed.')
   await s.locator('[value="1"]').check()
  }
  if(page==='lab'){
   await p.click('form button');assert.doesNotMatch(await p.innerText('#result'),/Decisions [0-9]/);assert.ok(await p.locator('textarea:invalid').count()>0)
   for(const [i,s] of sets.entries())await s.locator('textarea').fill('Ticket evidence '+['upload time','same subnet','different ranges','failed lookup','matching deny'][i])
  }
  await p.click('form button');assert.match(await p.innerText('#result'),/Decisions 0\//)
  assert.ok(await p.locator('#result a').count()>0)
  for(const s of sets)await s.locator('[value="0"]').check()
  await p.click('form button');await p.reload()
  assert.match(await p.innerText('#result'),page==='lab'?/10\/10 · First attempt 0/:/30\/30 · First attempt 0/)
  if(page==='lab')assert.match(await p.inputValue('#why0'),/evidence/)
  console.log(page,'skip, error, recovery and reload passed')
 }
 for(const width of [390,1366]){
  await p.setViewportSize({width,height:820})
  await p.goto(root+'index.html')
  for(const i of [1,8]){
   const topic=p.locator('details[name=network-topics]').nth(i-1)
   if(!await topic.evaluate(e=>e.open))await topic.locator('summary').click()
   await p.fill('#note'+i,'');await p.click('#check'+i)
   assert.match(await p.innerText('#response'+i),/first/)
   await p.fill('#note'+i,'Compare the two routes');await p.click('#check'+i)
   assert.match(await p.innerText('#response'+i),i===1?/gateway/:/168/)
  }
  await p.goto(root+'assessment.html')
  assert.match(await p.innerText('#opening'),/Original clue/)
  await p.fill('#reason6','The supplier received the file')
  for(const action of ['speed','format']){
   await p.selectOption('#decision6',action);await p.click('#retry6')
   assert.match(await p.innerText('#feedback6'),action==='speed'?/Reconsider/:/Correct/)
  }
  await p.reload();assert.match(await p.innerText('#feedback6'),/Correct/)
  assert.match(await p.innerText('#result'),/30\/30 · First attempt 0/)
  console.log(width,'transfer passed')
 }
 await p.goto(root+'cards.html')
 const unique=await p.evaluate(()=>{
 const fronts=new Set()
 for(let i=0;i<100;i++){
 fronts.add(document.querySelector('#front').textContent);document.querySelector('#show').click()
 if(!document.querySelector('#back').textContent)throw Error('missing answer')
 document.querySelector(i?'#known':'#again').click()
 }
 return fronts.size})
 assert.equal(unique,100);await p.reload();await p.click('#queue');await p.click('#show');await p.click('#known');assert.match(await p.innerText('#count'),/100 of 100 reviewed · 0 flagged/)
 await p.goto(base+'#flashcards');await p.waitForSelector('.sk-slider');for(let i=0;i<5;i++)await p.click('.sk-slider button:last-child');await p.waitForSelector('[href="core-1/06/cards.html"]');await p.locator('summary').filter({hasText:'Practice studio'}).click();assert.match(await p.innerText('.tools'),/100 of 600/)
 await p.goto(root+'index.html#case-06a');await p.waitForSelector('#case-06a')
 assert.deepEqual(errors,[]);console.log('Offline layouts, 100 cards, progress, old link passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

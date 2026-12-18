const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
 const context=await browser.newContext(),p=await context.newPage(),base=process.argv[2]||'http://127.0.0.1:4197/';
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000);
 await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await context.setOffline(true);
 const prompts=new Set();
 for(let i=1;i<=5;i++){
  const prefix=base+'core-1/0'+i+'/';
  await p.goto(prefix+'index.html#step3');
  await p.click('.field-check a');await p.waitForSelector('.bench-card:visible');
  const urls=await p.locator('#topic-list a').evaluateAll(list=>list.map(a=>a.href));
  await p.goto(prefix+'skills.html#topic-list');await p.reload();
  assert.equal(await p.locator('.bench-card:visible').count(),0);
  for(const url of urls){
   await p.goto(url);const card=p.locator(url.slice(url.indexOf('#')));await card.waitFor();
   prompts.add(await card.locator('legend').innerText());
   for(const width of [320,390,768,1366]){
    await p.setViewportSize({width,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url+' '+width);

   }
   await card.locator('textarea').fill('test '+url);
   for(const correct of ['no','yes']){
    await card.locator('[data-correct="'+correct+'"]').first().check();
    await card.locator('button').click();
    assert.ok((await card.locator('output').innerText()).startsWith(correct==='yes'?'Correct':'Review'));
   }
   await p.reload();await card.waitFor();assert.equal(await card.locator('textarea').inputValue(),'test '+url);assert.match(await card.locator('output').innerText(),/Correct/);
  }
  assert.match(await p.innerText('#topic-count'),new RegExp(urls.length+' of '+urls.length+' correct'));
  console.log(i,urls.length,'offline checks passed');
 }
 assert.equal(prompts.size,27);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

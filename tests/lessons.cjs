const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});try{
const ctx=await b.newContext(),p=await ctx.newPage(), base=process.argv[2]||'http://127.0.0.1:4197/';
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000);
await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller);
console.log('cached',await p.evaluate(async()=> (await (await caches.open((await caches.keys())[0])).keys()).length));
await ctx.setOffline(true);
for(let i=1;i<=5;i++){
 const url=base+'core-1/0'+i+'/index.html';
 await p.goto(url);await p.waitForSelector('#step1');assert.equal(await p.locator('#session section').count(),6);
 for(let width of [320,390,768,1366]){
 await p.setViewportSize({width,height:820});
 for(let k=1;k<=6;k++){
 await p.evaluate(k=>location.hash='step'+k,k);await p.waitForSelector('#step'+k);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,i+' '+k+' '+width);
 if(i===1&&width===390&&k===4)await p.screenshot({path:'practical.png'});
 }}
 await p.goto(url+'#step1');await p.fill('#step1 textarea','Synthetic prediction '+i);await p.reload();assert.equal(await p.inputValue('#step1 textarea'),'Synthetic prediction '+i);
 for(const [step,n] of [[4,3],[5,4]]){
 await p.goto(url+'#step'+step);let form=p.locator('#step'+step+' form');
 for(const v of [0,1]){
 await form.locator('input[value="'+v+'"]').evaluateAll(list=>list.forEach(x=>x.click()));await form.locator('button').click();
 assert.ok((await form.locator('[role=status]').innerText()).startsWith(v*n+' of '+n));}}
 await p.goto(url+'#step6');await p.reload();await p.waitForSelector('#feedback');assert.match(await p.innerText('#feedback'),/3\/3/);assert.match(await p.innerText('#feedback'),/4\/4/);
 await p.goto(url+'#s7');await p.locator('#s7 textarea').first().fill('Legacy '+i);await p.reload();assert.equal(await p.locator('#s7 textarea').first().inputValue(),'Legacy '+i);
 await p.goto(url+'#step1');assert.equal(await p.inputValue('#step1 textarea'),'Synthetic prediction '+i);
 console.log('Passed lesson',i);
}
await p.goto(base+'core-1/01/signal-trace.html');await p.waitForSelector('#trace-interactive');
await p.goto(base+'core-1/practice/index.html?cards=1');await p.waitForSelector('#flip');assert.equal(await p.evaluate(()=>new Set(bank.cards.map(c=>c.front)).size),500);
await p.goto(base);await p.waitForSelector('.feature');console.log('dashboard',await p.innerText('.feature'));assert.deepEqual(errors,[]);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

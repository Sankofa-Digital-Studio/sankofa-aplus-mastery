const {chromium}=require('playwright'),assert=require('node:assert');
(async()=>{const browser=await chromium.launch(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {channel:'msedge'});try{
const ctx=await browser.newContext(),p=await ctx.newPage(),base=process.argv[2]||'http://127.0.0.1:4191/';
p.setDefaultTimeout(25000);let errors=[];p.on('pageerror',e=>errors.push(e.message));
const resize=width=>p.setViewportSize({width,height:820});
async function go(path){await p.goto(base+path);await p.waitForSelector('h1:visible');await p.waitForTimeout(80);await measure(path)}
async function measure(path){const diff=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(diff>1)errors.push([path,p.viewportSize().width,diff]);}
await resize(390);await go('');await p.waitForFunction(()=>navigator.serviceWorker.controller!==null);
console.log('cached',await p.evaluate(async()=> (await(await caches.open((await caches.keys())[0])).keys()).length));
await p.click('#more');await p.click('#destinations a[href="#history"]');await p.waitForSelector('body[data-view=history]');
await go('core-1/03/index.html#s8');await p.locator('#s7 textarea').first().fill('synthetic');
await p.locator('#s8 input[value="0"]').evaluateAll(es=>es.forEach(e=>e.click()));await p.click('#s8 form button');await go('');assert.match(await p.innerText('.feature'),/Retry case/);await p.click('.feature a');await p.waitForSelector('#s8 form');assert.match(p.url(),/03.*#s8/);assert.match(await p.innerText('#s8'),/Last attempt/);assert.equal(await p.locator('#s7 textarea').first().inputValue(),'synthetic');
await p.locator('#s8 input[value="1"]').evaluateAll(es=>es.forEach(e=>e.click()));await p.click('#s8 form button');await go('');await go('#lessons');await p.locator('summary').filter({hasText:'Practice studio'}).click();assert.match(await p.innerText('.tools'),/1 of 5/);
console.log('retry case passed');await ctx.setOffline(true);
for(const path of ['core-1/index.html','core-1/01/index.html','core-1/practice/index.html?cards=5','core-1/practice/index.html?exam=1','core-1/06/index.html','']){
await go(path);if(path.includes('cards')){await p.click('#flip');await p.click('#got')}if(path.includes('exam'))console.log('exam',await p.innerText('h1'))}
await go('#lessons');await p.locator('summary').filter({hasText:'Practice studio'}).click();assert.match(await p.innerText('.tools'),/1 of 600/);console.log('offline passed');
for(const width of [320,390,768,1024,1440]){
 await resize(width);for(const url of ['','#lessons','#flashcards','#practice','core-1/index.html','core-1/02/index.html#s8','core-1/practice/index.html?cards=3']){
 await go(url);}
}
await resize(390);await go('core-1/index.html');await p.fill('#topic','RAID');assert.equal(await p.locator('article:visible').count(),1);await p.selectOption('#type','lab');assert.equal(await p.locator('article:visible nav a:visible').count(),2);
await go('core-1/practice/index.html?exam=1');
await p.evaluate(()=>{const answers=Object.fromEntries(bank.exam.slice(1).map(q=>[q.id,q.key]));localStorage.setItem(key,JSON.stringify({finished:true,section:4,item:0,answers,flags:{},ends:{}}))});
await p.reload();await p.click('#repair');await p.locator('#redo input').first().check();await p.click('#redo button');await p.click('#redo button');await p.click('#return-result');assert.match(await p.innerText('main'),/98\/100/);console.log('search + retest passed');await go('');await p.click('[data-action=core][data-id="1202"]');await p.waitForSelector('body[data-view=overview] .feature');assert.equal(await p.locator('.course').count(),0);console.log('core switch passed',errors);assert.deepEqual(errors,[]);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})

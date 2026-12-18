const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});try{
for(const width of [390,1366]){
const p=await b.newPage({viewport:{width,height:820},isMobile:width===390,hasTouch:width===390});p.setDefaultTimeout(15000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
for(let i=1;i<=5;i++){
 await p.goto(process.argv[2]+'core-1/0'+i+'/index.html#step3');
 const d=p.locator('#step3 details').first();await d.locator('summary').click();assert.equal(await d.getAttribute('open'),null);
 await p.fill('#step3 textarea:not(.extra-answer)','My first prediction');await d.locator('summary').click();assert.ok(await d.evaluate(el=>el.open));
 const extra=p.locator('.extra-answer');
 if(await extra.count()){
 const second=p.locator('#step3 details').nth(1);await second.locator('summary').click();assert.equal(await second.getAttribute('open'),null);
 await extra.fill('Independent response');await second.locator('summary').click();assert.ok(await second.evaluate(el=>el.open))}
 await p.click('.steps a[href="#step6"]');const box=p.locator('#transfer');const k=[1,0,2,1,0][i-1];
 for(const a of [(k+1)%3,k]){await box.locator('input').nth(a).check();await box.locator('button').click();assert.ok((await box.innerText()).includes(a===k?'Correct.':'Try again.'))}
 await p.reload();await p.waitForSelector('#transfer');assert.match(await box.innerText(),/Correct\./);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);console.log(width,i,'passed')
}assert.deepEqual(errors,[]);await p.close()}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

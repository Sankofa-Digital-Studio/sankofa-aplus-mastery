const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs/promises')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const source=await browser.newPage({viewport:{width:1366,height:900}})
 const dest=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
 for(const p of [source,dest]){
  p.setDefaultTimeout(18000)
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(p===source?process.argv[2]:process.argv[3]||process.argv[2])
  await p.locator('.home-links a[href="/dashboard/"]').click()
  await p.locator('.sk-plan').waitFor()
 }
 const root=new URL(source.url()).origin
 await source.goto(root+'/diagnosis/')
 async function answer(i){
  await source.locator('.option').first().waitFor()
  await source.evaluate(i=>{
   for(const n of [].concat(i))document.querySelectorAll('.option')[n].click()
   document.querySelector('.sk-confidence label').click()
   document.querySelector('button.go').click()
  },i)
 }
 for(let attempt=0;attempt<2;attempt++){
  for(const i of [0,1,2])await answer(i)
  await source.getByText('Start 10-question diagnostic').click()
  for(const k of [1,0,2,0,1,2,attempt,0,[1,3,0],[2,0,1]])await answer(k)
  await source.getByText('Your six levels').waitFor()
  if(!attempt){
   source.once('dialog',d=>d.accept())
   await source.getByText('New session').click()
  }
 }
 await source.goto(root+'/diagnosis/?core=2&domain=2')
 await answer(0)
 await source.getByText('Dashboard',{exact:true}).click()
 const history=async(p,width)=>{
  await p.locator('.pages').getByText('Mastery history').click()
  await p.getByText(/Diagnostic 9 → 10/).first().click()
  assert.equal(await p.locator('.sk-records article').count(),2)
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.screenshot({path:'../mastery-history-'+width+'.png',fullPage:true})
 }
 await history(source,1366)
 await source.locator('.pages').getByText('Move progress').click()
 const [dl]=await Promise.all([source.waitForEvent('download'),source.getByText('Download progress').click()])
 const buf=await fs.readFile(await dl.path())
 const data=JSON.parse(buf)
 assert.equal(data.history.length,2)
 console.log('export passed')
 await dest.locator('.pages').getByText('Move progress').click()
 const input=dest.locator('input[type=file]')
 const load=buffer=>input.setInputFiles({name:'backup.json',mimeType:'application/json',buffer})
 await load(Buffer.from('{"format":"wrong"}'))
 await dest.getByText(/Incompatible/).waitFor()
 await load(buf)
 await dest.getByText(/2 new completed/).waitFor()
 await dest.screenshot({path:'../progress-transfer-390.png',fullPage:true})
 await dest.getByText('Cancel').click()
 assert.equal(await dest.evaluate(()=>localStorage.getItem('sankofa.aplus.history.v1')),null)
 for(const n of [2,0]){
  await load(buf)
  await dest.getByText(new RegExp(n+' new completed')).waitFor()
  await dest.getByText('Merge progress').click()
  await dest.getByText(/Progress merged/).waitFor()
 }
 await history(dest,390)
 await dest.goto(new URL(dest.url()).origin+'/diagnosis/?core=2&domain=2')
 await dest.getByText(/CASE 2/).waitFor()
 console.log('import, cancellation, duplicate, history and recovery passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

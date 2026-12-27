const {chromium}=require('playwright'),fs=require('fs'),http=require('http')
const srv=http.createServer((r,s)=>{let f='site'+r.url.split('?')[0];if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)||f.includes('..'))return s.writeHead(404).end();s.setHeader('Content-Type',f.endsWith('js')?'text/javascript':f.endsWith('css')?'text/css':f.endsWith('svg')?'image/svg+xml':'text/html');s.end(fs.readFileSync(f))})
srv.listen(0,'127.0.0.1',async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({serviceWorkers:'block'})
const root=process.argv[3]||'http://127.0.0.1:'+srv.address().port+'/'
await p.goto(root)
const origin=new URL(p.url()).origin
for(const [route,sel] of [['/diagnosis/?core=2&domain=3','#lesson'],['/dashboard/?view=bench&ticket=9','#ticket'],['/dashboard/?view=adaptive&topic=9','.review-panel select'],['/#history','main'],['/','#content']]){
 await p.goto(origin+route,{waitUntil:'domcontentloaded'});console.log(route)
 await p.waitForSelector(sel,{timeout:12000})
 await p.waitForTimeout(600)
 for(const width of [320,360,390,768,1366]){
 await p.setViewportSize({width,height:width<700?844:900})
 const issues=await p.evaluate(()=>{
 const errors=[]
 if(document.documentElement.scrollWidth>innerWidth)errors.push('overflow')
 for(const e of document.querySelectorAll('select,.pages a,.sk-confidence label,nav a,.home-studio a,button:not(.option)')){
 if(!e.offsetWidth)continue
 const style=getComputedStyle(e)
 const ctx=document.createElement('canvas').getContext('2d');ctx.font=style.font
 if(e.tagName==='SELECT'){
 const max=Math.max(...Array.from(e.options,o=>ctx.measureText(o.text).width))
 const spare=e.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-max
 if(spare< -1||parseFloat(style.paddingRight)<32)errors.push([e.id||e.name,Math.round(spare),style.paddingRight])
 }else{
 if(e.matches('.pages a,.sk-confidence label')&&style.whiteSpace!=='nowrap')errors.push('wrapped '+e.innerText);const range=document.createRange();range.selectNodeContents(e)
 if(e.scrollWidth>e.clientWidth+1||Array.from(range.getClientRects()).filter(r=>r.width>1).some(r=>r.height>parseFloat(style.fontSize)*1.9&&r.width>50)||e.innerText.includes('\n')&&e.classList.contains('pages'))errors.push(e.innerText.slice(0,40))
 }
 }
 return errors
 })
 if(issues.length)throw Error(JSON.stringify({width,route,issues}))
 if([390,1366].includes(width)&&route.includes('domain=3'))await p.screenshot({path:'../'+process.argv[2]+width+'.png'})
 if(width===390&&route.includes('ticket='))await p.screenshot({path:'../'+process.argv[2]+'ticket.png'})
 }
}
}finally{await b.close();srv.closeAllConnections();srv.close()}
})

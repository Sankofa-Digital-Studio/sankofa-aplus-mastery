const fs=require('fs'),path=require('path'),esbuild=require('esbuild')
const lib=path.resolve(process.argv[2],'src/library').replaceAll('\\','/')
const build=esbuild.buildSync({stdin:{contents:`
import React from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {SiteFooter} from '${lib}/navigation/SiteFooter.jsx'
import {ActionGroup, Button} from '${lib}/foundations/Button.jsx'
const groups=[{label:'Study',links:[{label:'Study guide',href:'/#guide',id:'guide-link'},{label:'Exam objectives',href:'https://www.comptia.org/en-us/certifications/a/',id:'objectives'}]},{label:'Support',links:[{label:'Release notes',href:'/release-notes/'},{label:'Contact us',href:'mailto:sankofa.digital.studios@gmail.com'}]}]
const legalLinks=['Terms of use','Privacy & POPIA','Cookies & storage','Access to records (PAIA)','Accessibility'].map((label,i)=>({label,href:'/policies/#'+['terms','privacy','storage','paia','accessibility'][i]}))
export const footer=render(<SiteFooter groups={groups} legalLinks={legalLinks} copyright="© 2026 Sankofa Digital Studio. All rights reserved. Third-party rights remain with their owners."><div><strong>Sankofa Digital Studio</strong><p>A+ Mastery · Independent study resources</p></div></SiteFooter>)
export const profile=render(<form id="prefs" className="stack"><h2>Local profile</h2><label>Display name<input name="nickname" maxLength="24" placeholder="Optional"/></label><label><input type="checkbox" name="large"/> Larger study text</label><label><input type="checkbox" name="still"/> Reduce motion</label><p>Saved in this browser. Everyone using it shares study records.</p><p role="status"></p><ActionGroup utility={<Button variant="ghost" id="tour">Study guide</Button>} reset={<Button variant="reset" id="reset">Reset profile</Button>} secondary={<Button variant="secondary" id="dismiss">Close</Button>} primary={<Button variant="primary" type="submit">Save settings</Button>}/></form>)
`,resolveDir:__dirname,loader:'jsx'},bundle:true,platform:'node',packages:'external',write:false})
const generated={exports:{}}
new Function('module','require',build.outputFiles[0].text)(generated,require)
const {footer,profile}=generated.exports
const file='site/index.html'
let s=fs.readFileSync(file,'utf8').replace(/<footer[\s\S]*?<\/footer>/,footer).replace(/<template id="profile-view">.*?<\/template>/,'').replace('</body>','<template id="profile-view">'+profile+'</template></body>')
fs.writeFileSync(file,s)
for(const name of ['release-notes','policies']){
const dir='site/'+name
fs.mkdirSync(dir,{recursive:true})
const title=name==='policies'?'Policies and accessibility':'Release notes'
fs.writeFileSync(dir+'/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' | Sankofa A+</title><link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/shared.css"><script src="/release.js"></script></head><body class="paper"><main><a href="/">← Study workspace</a><h1>'+title+'</h1>'+fs.readFileSync('tools/'+name+'.html','utf8')+'</main>'+footer+'</body></html>')
}

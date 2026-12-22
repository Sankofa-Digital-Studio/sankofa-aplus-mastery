const revision='358b9557ca4077f15e126bba449fdb40f18c3bd2'
const files={"index.mjs": "ca3a20e050a2f46884e22a59307a6b58877030fab44a8dda260346e945c057f5", "controls.css": "a4c7e021626b93c87d30ba9ef1f712165008ce201df6df3fc636c7937488bcc8", "dashboard.mjs": "598bc36da9a85c6ea76992b9c6a2947eb070fdd75e56a774261a072b09c01129", "dashboard.css": "f16ba7de55d9bf53343b56074cf095eee5368f811aa162ece9aed7c06f425829"}
import {mkdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const dir=new URL('../site/vendor/learning/',import.meta.url)
await mkdir(dir,{recursive:true})
for(const [name,digest] of Object.entries(files)){
 const r=await fetch('https://raw.githubusercontent.com/Sankofa-Digital-Studio/sankofa-visual-template-library/'+revision+'/public/learning/'+name)
 if(!r.ok)throw Error(name+' '+r.status)
 const bytes=Buffer.from(await r.arrayBuffer())
 if(createHash('sha256').update(bytes).digest('hex')!==digest)throw Error('Library digest mismatch '+name)
 await writeFile(new URL(name,dir),bytes)
}

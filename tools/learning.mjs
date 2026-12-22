const revision='89b010033a436e298174a4e50c608ffc7cfee0e0'
const files={"index.mjs": "ca3a20e050a2f46884e22a59307a6b58877030fab44a8dda260346e945c057f5", "controls.css": "a4c7e021626b93c87d30ba9ef1f712165008ce201df6df3fc636c7937488bcc8"}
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

const revision='120009ca68ca868d2cef34b4d83acfc371c182dc'
const files={"index.mjs": "ca3a20e050a2f46884e22a59307a6b58877030fab44a8dda260346e945c057f5", "controls.css": "a4c7e021626b93c87d30ba9ef1f712165008ce201df6df3fc636c7937488bcc8", "dashboard.mjs": "598bc36da9a85c6ea76992b9c6a2947eb070fdd75e56a774261a072b09c01129", "dashboard.css": "f16ba7de55d9bf53343b56074cf095eee5368f811aa162ece9aed7c06f425829", "progress.mjs": "b7f3cac40aaca408a6aed0a2c33241e180089d31718ee5baaa0889d842a0e298", "progress.css": "94ca2b386c3e9d6719b5a146e5ad0ca091ad955c10b1068a10bf8a2897d9b0c8", "adaptive.mjs": "7c3a762699fe48bd635c1de63d980a74d8158da86de16f3d0d7f616730344107", "adaptive.css": "a28d61d812eb336cd2f1fde6ddc115b58b070aca01695cfa20bb0421a587fade", "workbench.mjs": "87e064dc6acc93283dd71150afb9c1aeb99b1f46780df2b2c7349f15cde49971", "workbench.css": "c4b450a2d0e66c0176907425ed4fc171721dab0d80877bf455e3dc19e1382241"}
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

import assert from 'node:assert/strict'
import {cases,snapshot,planImport,applyImport,archiveResult,historyRows} from '../site/dashboard/records.mjs'
import {newState,addEvent} from '../site/model.mjs'
class Store extends Map{
 getItem(k){return this.get(k)??null}
 setItem(k,v){if(k===this.fail)throw Error('quota');this.set(k,v)}
 removeItem(k){this.delete(k)}
}
const src=new Store(),dest=new Store()
const row=q=>({answer:q.key,confidence:2})
for(const c of cases){
 const session={base:c.pair.map(row),deep:c.diagnostic.map(row),started:true}
 src.setItem(c.key,JSON.stringify(session))
 archiveResult(src,c.key,session)
}
const file=snapshot(src)
assert.equal(file.history.length,10)
assert(historyRows(file.history).every(x=>x.score===10))
const first=cases[0].key,partial=JSON.stringify({started:false,base:[{answer:0,confidence:0}],deep:[]})
dest.setItem(first,partial)
const merge=f=>applyImport(dest,f,planImport(dest,f))
const bad=structuredClone(file)
bad.active[first].base[0].answer=400
assert.throws(()=>merge(bad))
assert.equal(dest.size,1)
dest.fail=cases[4].key
assert.throws(()=>merge(file),/restored/)
assert.deepEqual([...dest],[[first,partial]])
delete dest.fail
merge(file);merge(file)
assert.equal(snapshot(dest).history.length,10)
assert.equal(dest.getItem(first),partial)
const oldPlan=planImport(dest,file)
dest.delete(first)
assert.throws(()=>applyImport(dest,file,oldPlan))
const legacy=addEvent(newState(),'1201','lesson',{domain:'1201-1',done:true})
merge(legacy)
assert.equal(snapshot(dest).study.events.length,1)
console.log('All ten topics, legacy backup, invalid answer, partial conflict, stale preview and rollback passed')

# 2026-12-30 04:53 Asia/Baku — «Два ключа», обратная ориентация

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual fetched engine, dispatcher and kernel executed in isolated V8. Complement of Dec 29 x<y census: x>y, all active/inactive geometries, opened {1,a}. {"cases":307200,"eligible":44250,"actions":101400,"mismatch":0}. No new full deals, seeds (exhaustive), strategies or hidden worlds; no win/pips/length/block/regret metrics. Conditional immediate −20 only, not frequency or strategy advantage. Abstract states may be unreachable. Native gates not executed; block allocation and loneZero unresolved. Recent 5000 full rounds unchanged, all-time unreconciled. Next: stratify retention by initial double count on fresh matched deals; test extra opened numbers. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(e,d){let z={cases:0,eligible:0,actions:0,mismatch:0};for(let a=0;a<7;a++)for(let x=0;x<7;x++)for(let y=0;y<x;y++){if(a===x||a===y||x===1||y===1)continue;let h=[e.canonicalTile(a,x),[x,x],[y,y]];for(let k=0;k<4096;k++){let ends=Array.from({length:4},(_,i)=>(k>>3*i)&7);let active=e.SIDES.filter((s,i)=>ends[i]!==7);let b=e.createBranchState([1,1],active);active.forEach(s=>b.branches[s].end=ends[e.SIDES.indexOf(s)]);let o=e.createOpeningState([...new Set([1,a])]);let opts=d.mixedFinishActions(b,o,h);let expected=ends.includes(a)&&ends.includes(y);z.cases++;z.eligible+=+expected;z.mismatch+=+((opts.length>0)!==expected);for(let opt of opts){let t=d.applyTurn(b,o,h,[],opt);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error("bad");z.actions++}}}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```

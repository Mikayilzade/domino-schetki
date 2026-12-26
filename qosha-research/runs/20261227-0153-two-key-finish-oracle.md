# 2026-12-27 01:53 Asia/Baku — «Последний ключ»: геометрия −20

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched engine, turn-kernel and dispatcher executed in isolated V8 CommonJS loader. All four branches active, only 1 opened. For distinct x,y in {0,2,3,4,5,6}, hand {1-x,x-x,y-y}: immediate mixed −20 iff ends contain both 1 and y. Place 1-x on 1 and finish both doubles in the same turn. No opponent response intervenes. If y is missing, this particular immediate finish is unavailable; do not infer that a preparation move is safe. Alternative placements on equivalent 1 ends also work. No hidden hand dependence for the immediate finish under this model; reachable-position frequency unknown. Abstract geometries may be unreachable. No claim across branch models or inactive sides.

Actual output: {"cases":72030,"eligible":13020,"actions":30480,"mismatch":0}. Every emitted mixed action applied and checked for empty hand and −20. Exhaustive, no seeds, strategies or new deals; 0 full rounds/hidden worlds. Cumulative gameplay unchanged, all-time total unreconciled; historical 180,000 separate. No win/pips/length/block/regret metrics. Native gates remain unexecuted; block allocation and loneZero unresolved. Next: extend to inactive branches and arbitrary opened sets with legal source direction, then test reachable preparation positions on matched hidden worlds. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');
let z={cases:0,eligible:0,actions:0,mismatch:0};
for(let x of [0,2,3,4,5,6])for(let y of [0,2,3,4,5,6])if(x!==y)for(let k=0;k<2401;k++){
 let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7),b=e.createBranchState([1,1]);
 e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);
 let o=e.createOpeningState([1]),h=[[Math.min(1,x),Math.max(1,x)],[x,x],[y,y]];
 let expected=ends.includes(1)&&ends.includes(y);
 let a=d.actionsForHand(b,o,h).filter(a=>a.type==="mixed-finish");
 z.cases++;z.eligible+=+expected;z.mismatch+=+(expected!==!!a.length);
 for(let t of a){let q=d.applyTurn(b,o,h,[],t);if(q.hand.length||e.finishMinus(q.finishDoubles)!==-20)throw Error("bad finish");z.actions++}
}
console.log(z);
```

# Constructive −40 search — 2026-12-14 21:53 Asia/Baku

Engine qosha-research-0.5.3 / qosa-1.0.0. Later-round 3×9, seed start 62140000, maximum 30000. Cooperative endpoint targeting, not a strategy or frequency estimate. Global-ever-open provisional; block scoring and loneZero not used. V8 connector module execution, native gates not run. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

Result:
```json
{
  "eligible": 6633,
  "positions": 29200,
  "best": 4,
  "found": false
}
```

Reproduction (from simulator directory):
```js
function search(require,start=62140000,count=30000){const e=require('./engine'),i=require('./initializer'),d=require('./turn-dispatcher'),rd=require('./round-driver');let eligible=0,positions=0,best=0;for(let seed=start;seed<start+count;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let p=s.hands.findIndex(h=>h.filter(t=>t[0]===t[1]).length>=4);if(p<0)continue;eligible++;let target=s.hands[p].filter(t=>t[0]===t[1]).map(t=>t[0]);if(target.length!==4)continue;let trace=[],z=e.mixSeed32(seed)||1;while(!s.outcome&&s.turns<100){positions++;let seat=s.currentPlayer,opts=d.turnOptions(s.branchState,s.openingState,s.hands[seat],s.stock),a=null;let ends=e.SIDES.map(k=>s.branchState.branches[k].end);best=Math.max(best,new Set(ends.filter(n=>target.includes(n))).size);if(seat===p){let hit=opts.actions.find(a=>a.numbers?.length===4&&a.tiles.length===s.hands[p].length);if(hit){let n=rd.stepRound(s,()=>hit);if(n.outcome?.minus!==-40)throw Error('bad');return {seed,p,target,eligible,positions,best,trace,hit,outcome:n.outcome,initial:e.dealThreeByNine(seed)}}}if(opts.actions.length){let pool=opts.actions.filter(a=>!(seat===p&&a.numbers?.some(n=>target.includes(n))));if(!pool.length)break;let scored=pool.map(a=>{let next=rd.stepRound(s,()=>a);let ends=e.SIDES.map(k=>next.branchState.branches[k].end);let coverage=new Set(ends.filter(n=>target.includes(n))).size;z^=z<<13;z^=z>>>17;z^=z<<5;return {a,v:coverage*3+(seat===p?0:next.outcome? -100:0)+(z>>>0)/4294967296*5}});scored.sort((a,b)=>b.v-a.v);a=scored[0].a}trace.push(a);s=rd.stepRound(s,()=>a)}}return {eligible,positions,best,found:false}}
console.log(JSON.stringify(search(require)));
```

Next: independently replay any witness, check branch permutations and local model; if absent use bounded backtracking. No historical samples pooled.

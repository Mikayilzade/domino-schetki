# 2026-12-15 19:55 Asia/Baku — terminal minus attribution audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read README, RULES, EXPERIMENTS, RESULTS and STATUS via GitHub; inspected simulator tree and fetched engine, turn-kernel, turn-dispatcher and score-minus-regression. Executed actual fetched CommonJS sources in isolated V8 adapter (not native Node gate). Existing score-minus-regression passed 18 assertions (8 minus cases, 4 floor cases, terminal fixtures). Additional exhaustive terminal attribution check passed 882 seat-perspective checks: 3 finishers × 98 distinct nonempty subsets of 1–4 doubles × 3 observers. These are synthetic terminal records, not reachable-game proofs. No branch model or block allocation assumption used; loneZero remains unresolved.

Reproduction (from simulator directory):
```js
const d=require('./turn-dispatcher');
const assert=require('node:assert/strict');
let checks=0;
for(let p=0;p<3;p++)for(let mask=1;mask<128;mask++){
 const ds=Array.from({length:7},(_,i)=>[i,i]).filter((_,i)=>mask&(1<<i));
 if(ds.length>4)continue;
 const hands=[[[0,1]],[[2,3]],[[4,5]]]; hands[p]=[];
 const o=d.roundOutcome({hands,stock:[],consecutivePasses:0,lastPlayerIndex:p,lastTurnResult:{passed:false,finishDoubles:ds},players:3});
 for(let q=0;q<3;q++){
  const own=o.kind==='finish'&&o.playerIndex===q&&o.minus<0;
  const opp=o.kind==='finish'&&o.playerIndex!==q&&o.minus<0;
  assert.equal(own,p===q);assert.equal(opp,p!==q);assert.equal(o.minus,-10*ds.length);checks++;
 }
}
console.log(checks);
```

New deals 0, seeds none, strategies none, rollouts 0. No new win, pip, length, block, double or regret statistics. Previous conversation series subtotal 560 deals not increased; historical 180,000 separate. Confidence high for narrow terminal attribution contract, not for full engine or corrected Monte Carlo strategy. Next: apply these explicit owner predicates to both branch models in matched hidden-world holdout, including block and zero-minus negative controls; native gates still pending. No live PWA or Actions changes.

# 2026-12-13 21:49 Asia/Baku — connected double retention pilot

Engine qosa-research-0.5.3 / recovered qosa-1.0.0, provisional global-ever-open. 300 subsequent-round deals, seeds 48100000..48100299, previousWinnerIndex=seed%3. Each focal seat compared against two min-hand-pips opponents on the same initialized deal. 900 paired seat comparisons, 1800 completed rollout calls. Actual GitHub CommonJS dependency closure executed in isolated V8, not native validation gates. No hidden worlds. Block winner not assigned, loneZero unresolved. Starting doubles measured after initializer (1-1 already played). Groups overlap and are observational, not isolated causal effects of individual doubles. Policy changes both double retention and finish prioritization/tie-break; cannot attribute gain solely to retention. No confidence intervals, median, length or regret recorded in this pilot. Historical 180000 separate; prior reported strategic subtotal 20616 not independently reconciled with repository ledger; 1800 additional rollout calls this run.

Columns n, first finishes, minus finishes (any), sum focal remaining pips, blocks:
|group|baseline|hold|
|---|---|---|
|all|900,284,46,3601,48|900,369,90,2988,42|
|0|300,153,43,682,16|300,163,60,630,10|
|2|300,129,18,920,16|300,154,43,755,19|
|3|300,117,12,1112,16|300,149,35,835,11|
|4|300,117,19,1086,16|300,142,33,845,19|
|5|300,112,17,1073,16|300,147,28,842,16|
|6|300,102,24,1182,16|300,143,37,868,13|

Overall first finish 31.56% -> 41%; minus 5.11% -> 10%; mean remainder 4.00 -> 3.32. Largest descriptive gain among starting-double groups is 6-6 (+13.67 pp), smallest 0-0 (+3.33 pp). Next: matched ablation with identical finish priority and tie-break, vary penalty only for one double at a time, cluster by deal, record full metrics and repeat under alternative branch model. Native gates still not established.

Reproduction from simulator directory:
```js
const e=require('./engine'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner');
let z={};for(let seed=48100000;seed<48100300;seed++){let base=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let seat=0;seat<3;seat++){let ds=base.hands[seat].filter(t=>t[0]===t[1]).map(t=>t[0]);for(let mode of ["baseline","hold"]){let out=rr.runRound(base,(opts,s)=>{if(s.currentPlayer!==seat||mode==="baseline")return st.chooseBy("min-hand-pips",opts);let a=opts.actions;let score=x=>{let ts=x.type==="single"?[x.tile]:x.tiles;return ts.length===opts.hand.length?1000+ts.length:e.pipSum(ts)-ts.filter(t=>t[0]===t[1]).reduce((v,t)=>v+(opts.hand.some(u=>u[0]!==u[1]&&u.includes(t[0]))?12:0),0)};return [...a].sort((x,y)=>score(y)-score(x)||st.canonicalRandomKey(x).localeCompare(st.canonicalRandomKey(y)))[0]}, {maxTurns:200});for(let d of ["all",...ds]){let k=d+":"+mode,m=z[k]??={n:0,w:0,minus:0,pips:0,blocks:0};m.n++;m.w+=+(out.outcome.kind==="finish"&&out.outcome.playerIndex===seat);m.minus+=+(out.outcome.playerIndex===seat&&out.outcome.minus<0);m.pips+=e.pipSum(out.hands[seat]);m.blocks+=+(out.outcome.kind==="block");}}}}console.log(z);
```

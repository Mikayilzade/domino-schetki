# 2026-12-21 03:46 Asia/Baku — two-lock preparation response holdout

Engine 0.5.3 / qosa-1.0.0; source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6"}. Isolated V8 CommonJS adapter, not native gates. Later-round initializer, provisional global opening. 1000 new seeds 62104000..62104999; baseline highest pips removed, stable dispatcher order ties. At four-tile multi-choice positions compare first ordinary move retaining connector + two doubles against baseline, same actual deal and continuation policy. Ready means mixed finish available on next own turn after two opponents; no hidden-world resampling or pass conditioning. Positions clustered by deal, exploratory; no block allocation, match rank, median, or regret measured. Arrays [baseline, preparation]:

```json
{"deals":1000,"positions":23112,"eligible":48,"changed":22,"ready":[0,2],"wins":[19,19],"minus20":[0,2],"pips":[14,15],"blocks":[0,0],"rollouts":44}
```

Next: test public-information selection among preparation candidates, pass-consistent hidden allocations and disjoint seeds. Native gates pending. No live files or Actions changed. Prior 2300 deals separate; adds 1000 deal prefixes and 44 continuations.

Reproduce in simulator directory:
```js
function experiment(e,d,rd,init){
let z={deals:1000,positions:0,eligible:0,changed:0,ready:[0,0],wins:[0,0],minus20:[0,0],pips:[0,0],blocks:[0,0],rollouts:0};
const base=x=>x.actions.slice().sort((a,b)=>e.pipSum(b.tiles||[b.tile])-e.pipSum(a.tiles||[a.tile]))[0];
const shape=h=>{let ds=h.filter(t=>t[0]===t[1]).map(t=>t[0]),t=h.find(t=>t[0]!==t[1]);return h.length===3&&ds.length===2&&t.filter(n=>ds.includes(n)).length===1};
for(let seed=62104000;seed<62105000;seed++){let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!s.outcome&&s.turns<200){z.positions++;let p=s.currentPlayer,h=s.hands[p],opts=d.turnOptions(s.branchState,s.openingState,h,s.stock);if(h.length===4&&opts.actions.length>1){let candidates=opts.actions.filter(a=>a.type==="single"&&shape(h.filter((_,i)=>i!==a.handIndex)));if(candidates.length){z.eligible++;let b=base(opts),a=candidates[0];if(a!==b){z.changed++;for(let [i,c] of [b,a].entries()){let n=rd.stepRound(s,()=>c);let ready=false;while(!n.outcome&&n.turns<200){if(n.currentPlayer===p&&n.turns===s.turns+3)ready=d.mixedFinishActions(n.branchState,n.openingState,n.hands[p]).length>0;n=rd.stepRound(n,base)}z.ready[i]+=+ready;z.wins[i]+=+(n.outcome?.playerIndex===p);z.minus20[i]+=+(n.outcome?.playerIndex===p&&n.outcome.minus===-20);z.pips[i]+=e.pipSum(n.hands[p]);z.blocks[i]+=+(n.outcome?.kind==="block");z.rollouts++}}}}s=rd.stepRound(s,base)}if(!s.outcome)throw Error("limit")}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer')));
```

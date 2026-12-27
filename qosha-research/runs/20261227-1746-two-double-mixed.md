# 2026-12-27 17:46 Asia/Baku — Два замка, reachable holdout

Reference engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched six CommonJS modules executed in isolated V8, not native validation. 1000 subsequent-round deals, seeds 71200000..71200999, all seats moderate-double-hold, previous winner seed%3. 30 acting snapshots with exactly two doubles and one ordinary tile; 5 had immediate mixed finish, all 5 executed with empty hand and −20, zero failures. Counts are positions, not independent deals or calibrated minus probability. Example seed 71200113: hand 0-0,2-2,0-4; active ends 4,0,2,2; opened 1,5,3,4,6. Play 4→0 and immediately both doubles. Opponents have no intervening turn. If either required double end is missing or source locked, do not assume finish. Other legal placements must be checked separately. No alternative policy comparison yet. Native gates, block allocation and loneZero unresolved. No aggregate win/pips/length/regret measured. 1000 trajectory rounds added, cumulative all-time count unreconciled; legacy 180000 separate. Next: compare preparatory moves on matched hidden allocations for the 25 non-finishing snapshots. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),rd=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner');
let z={deals:0,positions:0,finish:0,fail:0};
for(let seed=71200000;seed<71201000;seed++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});
if(s.kind!=='ready')continue;z.deals++;
while(!s.outcome&&s.turns<200){
let h=s.hands[s.currentPlayer],ds=h.filter(t=>t[0]===t[1]),ns=h.filter(t=>t[0]!==t[1]);
if(ds.length===2&&ns.length===1){z.positions++;let m=d.actionsForHand(s.branchState,s.openingState,h).find(x=>x.type==='mixed-finish');
if(m){z.finish++;let t=d.applyTurn(s.branchState,s.openingState,h,s.stock,m);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)z.fail++;}}
s=rd.stepRound(s,(o,v)=>st.chooseBy('moderate-double-hold',o,{seed,state:v}));
}}
console.log(z);
```

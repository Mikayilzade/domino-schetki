'use strict';
// Executable research regression; 2026-12-06 10:54 Asia/Baku.
function regression(e,init,r,s){
const sides=['up','left','right','down'];
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
const signature=x=>JSON.stringify([x.currentPlayer,x.turns,x.consecutivePasses,x.outcome,x.hands.map(h=>h.map(e.tileKey).sort()),x.stock.map(e.tileKey).sort(),[...x.openingState.openedNumbers].sort(),Object.values(x.branchState.branches).map(b=>JSON.stringify([b.active,b.end])).sort()]);
let comparisons=0,rollouts=0,decisions=0;
for(let seed=37500000;seed<37500040;seed++){
const base=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});
let reference;
for(const p of perms(sides))for(const reverse of [false,true]){
let x=r.cloneRoundState(base);x.branchState.branches=Object.fromEntries(sides.map((k,i)=>[k,x.branchState.branches[p[i]]]));if(reverse)x.hands.forEach(h=>h.reverse());
const trace=[signature(x)];
while(!x.outcome&&x.turns<200){x=r.stepRound(x,(opts,state)=>{decisions++;return s.chooseBy('random-legal-orbit-weighted-v1',opts,{seed,state,rotation:0});});trace.push(signature(x));}
if(!x.outcome)throw Error('turn cap');
const t=JSON.stringify(trace);if(reference===undefined)reference=t;else{comparisons++;if(t!==reference)throw Error('symmetry mismatch seed '+seed);}
rollouts++;
}}
return {deals:40,rollouts,comparisons,decisions};
}
const result=regression(require('./engine'),require('./initializer'),require('./round-driver'),require('./strategy-runner'));
console.log(JSON.stringify(result));
// Isolated V8 execution: {"deals":40,"rollouts":1920,"comparisons":1880,"decisions":41952}
// qosha-research-0.5.3 / qosa-1.0.0; seeds 37500000..37500039; all seats orbit-weighted.
// Native gates not executed; branch unlock, block allocation, loneZero provisional.
// No new strategy cohort; 15216 prior strategy rollouts, legacy 180000 separate.
// Next: native execution and deal-clustered paired comparisons. No PWA changes.

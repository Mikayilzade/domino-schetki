'use strict';
const e=require('./engine'),init=require('./initializer'),r=require('./round-driver'),s=require('./strategy-runner');
const sides=['up','left','right','down'];
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
const signature=x=>JSON.stringify([x.currentPlayer,x.turns,x.consecutivePasses,x.outcome,x.hands.map(h=>h.map(e.tileKey).sort()),x.stock.map(e.tileKey).sort(),[...x.openingState.openedNumbers].sort(),Object.values(x.branchState.branches).map(b=>JSON.stringify([b.active,b.end])).sort()]);
function run(start=37900000,count=30){
const result={start,count,policies:{}};
for(const name of ['min-hand-pips','fast-doubles','moderate-double-hold','closed-branch-control']){
const m=result.policies[name]={rollouts:0,comparisons:0,decisions:0,blocks:0,minus:{},pips:[],turns:0};
for(let seed=start;seed<start+count;seed++){
const base=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let reference;
for(const p of perms(sides))for(const reverse of [false,true]){
let x=r.cloneRoundState(base);x.branchState.branches=Object.fromEntries(sides.map((k,i)=>[k,x.branchState.branches[p[i]]]));if(reverse)x.hands.forEach(h=>h.reverse());
const trace=[signature(x)];
while(!x.outcome&&x.turns<200){x=r.stepRound(x,(opts,state)=>{m.decisions++;return s.chooseBy(name+'-orbit-v1',opts,{seed,state,rotation:0});});trace.push(signature(x));}
if(!x.outcome)throw Error('turn cap');
const t=JSON.stringify(trace);if(reference===undefined){reference=t;m.blocks+=+(x.outcome.kind==='block');if(x.outcome.kind==='finish'){const k=x.outcome.minus||0;m.minus[k]=(m.minus[k]||0)+1;}m.pips.push(...x.hands.map(e.pipSum));m.turns+=x.turns;}else{m.comparisons++;if(t!==reference)throw Error(name+' symmetry mismatch seed '+seed);}
m.rollouts++;
}}
m.pips.sort((a,b)=>a-b);m.meanPips=m.pips.reduce((a,b)=>a+b,0)/m.pips.length;m.medianPips=(m.pips[Math.floor((m.pips.length-1)/2)]+m.pips[Math.floor(m.pips.length/2)])/2;delete m.pips;m.meanTurns=m.turns/count;
}return result;
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run()));

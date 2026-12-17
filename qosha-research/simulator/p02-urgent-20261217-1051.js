'use strict';
// 2026-12-16 12:46 Asia/Baku; engine qosha-research-0.5.3 / recovered qosa-1.0.0.
// P02 first eligible position per deal, only if hidden seat previously passed. Uniform snapshot rejection
// using current hand + later same-seat plays; opening pass checks non-double 1 connector separately.
// No choice likelihood; provisional global-ever-open model, no block scoring or match rank.
// Actual fetched modules executed in V8 adapter; native gates not run. Seeds 61518300..61518499.
// Prior P02 series 14738 continuations; separate exact 12870 allocations. Next: exact support or larger
// independent pass-conditioned holdout, compare changed decisions and opponent-minus risk.
function experiment(req){
const e=req("./engine"),r=req("./round-driver"),st=req("./strategy-runner"),i=req("./initializer"),d=req("./turn-dispatcher");
let z={deals:0,eligible:0,positions:0,changed:0,worlds:0,attempts:0,rejected:0,rollouts:0,arms:{gain:{},baseline:{},defense:{}},paired:[]};
for(let seed=61530900;seed<61533900;seed++){
z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[];
if(s.openingPassed)hist.push({p:s.starter,b:s.branchState,o:s.openingState,tiles:[],pass:true,opening:true});
const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),base=o.actions.length?policy(o,s,p):null;
let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]),cov=xs=>ds.filter(x=>xs.includes(x)).length;
let ends=Object.values(s.branchState.branches).filter(x=>x.active).map(x=>x.end);
let gain=ds.length>=2&&o.hand.length>=3&&!s.stock.length&&cov(ends)===1&&!o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length)?o.actions.filter(a=>a.type==="single"&&cov(Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===cov(ends)+1).sort((a,b)=>st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0]:null;
if(gain&&Math.min(s.hands[(p+1)%3].length,s.hands[(p+2)%3].length)<=2){z.eligible++;if(true){
z.positions++;z.changed+=+(st.orbitKey(gain,s)!==st.orbitKey(base,s));
let q=(p+1)%3,v=(p+2)%3,pool=[...s.hands[q],...s.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));
let constraints=hist.flatMap((h,j)=>h.pass&&h.p!==p?[{...h,later:hist.slice(j+1).filter(k=>k.p===h.p).flatMap(k=>k.tiles)}]:[]);
function valid(hands){return constraints.every(h=>{let hand=[...hands[h.p],...h.later];return h.opening?!hand.some(t=>t[0]!==t[1]&&t.includes(1)):d.actionsForHand(h.b,h.o,hand).length===0;});}
if(!valid(s.hands))throw Error("true world rejected");
const defense=o.actions.slice().sort((a,b)=>risk(a)-risk(b)||st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0];
function risk(a){let t=r.stepRound(s,()=>a);if(t.outcome)return -1;let ends=new Set(Object.values(t.branchState.branches).filter(x=>x.active).map(x=>x.end));return pool.filter(x=>x.some(v=>ends.has(v))).length;}
let rng=(seed^0xabc123)>>>0,row=[seed,0,0,0,0,0,0,0,0,0],n=0;
for(let attempt=0;attempt<4096&&n<12;attempt++){
z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}
let world=r.cloneRoundState(s);world.hands[q]=h.slice(0,s.hands[q].length);world.hands[v]=h.slice(s.hands[q].length);
if(!valid(world.hands)){z.rejected++;continue;}n++;z.worlds++;let idx=2;
for(const [name,a] of [["gain",gain],["baseline",base],["defense",defense]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=z.arms[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]),risk=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0;m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.risk=(m.risk||0)+ +risk;m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx]=(row[idx]||0)+ +win;idx++;row[idx]=(row[idx]||0)+minus;idx++;row[idx]=(row[idx]||0)+pips;idx++;row[idx]=(row[idx]||0)+ +risk;idx++;z.rollouts++;}
}row[1]=n;z.paired.push(row);
break;} }
hist.push({p,b:s.branchState,o:s.openingState,pass:!base,tiles:base?(base.tiles||[base.tile]):[]});s=r.stepRound(s,()=>base);
}}
return z;
}



console.log(JSON.stringify(experiment(require),null,2));
// 2026-12-17 10:51 Asia/Baku; defense minimizes unknown tiles touching active ends (public pool), not exact finish risk. Provisional branch model; no native gate. Actual output: {"deals":3000,"eligible":5,"positions":5,"changed":2,"worlds":60,"attempts":410,"rejected":350,"rollouts":180,"arms":{"gain":{"n":60,"wins":3,"pips":421,"blocks":0,"turns":1342,"unresolved":0,"risk":0,"minus":{"0":3}},"baseline":{"n":60,"wins":4,"pips":322,"blocks":0,"turns":1394,"unresolved":0,"risk":0,"minus":{"0":4}},"defense":{"n":60,"wins":17,"pips":297,"blocks":0,"turns":1459,"unresolved":0,"risk":0,"minus":{"0":17}}},"paired":[[61532285,12,0,0,96,0,0,0,96,0,0,0,108,0],[61532652,12,1,0,132,0,4,0,40,0,4,0,40,0],[61533307,12,0,0,84,0,0,0,84,0,12,0,0,0],[61533331,12,0,0,63,0,0,0,63,0,1,0,49,0],[61533581,12,2,0,46,0,0,0,39,0,0,0,100,0]]}
// Prior P-series 19922 continuations; new 180; cumulative 20102. Next: compare exact immediate finish risk using pass-consistent allocations; expand distinct urgent positions. No block scoring.

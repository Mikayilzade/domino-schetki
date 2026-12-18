# Last-stone defense holdout — 2026-12-18 12:46 Asia/Baku

Engine 0.5.3 / qosa-1.0.0. Provisional global-ever-open; no native gates, block allocation or choice likelihood. First eligible position per deal, next seat one tile, stock empty, no immediate own finish. Exact pass-consistent support for next-seat finish risk; ties baseline. Matched 12 sampled worlds per position, with replacement. V8 execution of fetched modules. Seeds 61812000–61812099. Baseline and safe only; unused gain arm. This is a separate cohort, not pooled with historical results. Next: add own mobility tie-break and compare block rate on disjoint deals. No live files changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Actual output:
```json
{"deals":100,"eligible":65,"positions":65,"changed":11,"worlds":780,"attempts":944,"rejected":164,"rollouts":1560,"arms":{"gain":{},"baseline":{"n":780,"wins":68,"pips":4016,"blocks":0,"turns":19347,"unresolved":0,"risk":27,"minus":{"0":68}},"safe":{"n":780,"wins":92,"pips":4066,"blocks":0,"turns":19495,"unresolved":0,"risk":27,"minus":{"0":92}}},"paired":[[61812000,12,0,0,84,0,0,0,84,0],[61812001,12,3,0,18,0,3,0,18,0],[61812002,12,0,0,60,0,0,0,60,0],[61812004,12,0,0,60,0,0,0,60,0],[61812005,12,0,0,103,0,0,0,103,0],[61812006,12,0,0,60,0,0,0,60,0],[61812010,12,0,0,24,0,0,0,24,0],[61812011,12,0,0,114,0,0,0,112,0],[61812013,12,3,0,9,0,3,0,9,0],[61812016,12,3,0,36,0,3,0,36,0],[61812017,12,0,0,138,0,0,0,138,0],[61812019,12,0,0,12,0,0,0,12,0],[61812021,12,0,0,72,0,0,0,72,0],[61812022,12,12,0,0,0,12,0,0,0],[61812023,12,0,0,24,0,0,0,24,0],[61812024,12,0,0,48,0,0,0,48,0],[61812026,12,2,0,10,0,2,0,10,0],[61812027,12,0,0,12,0,0,0,12,0],[61812028,12,0,0,60,0,0,0,60,0],[61812030,12,3,0,45,0,3,0,45,0],[61812032,12,0,0,114,0,0,0,114,0],[61812033,12,0,0,24,0,0,0,24,0],[61812036,12,0,0,12,0,0,0,12,0],[61812039,12,0,0,172,0,0,0,172,0],[61812041,12,0,0,48,0,0,0,48,0],[61812043,12,0,0,120,0,0,0,120,0],[61812046,12,2,0,30,0,2,0,30,0],[61812047,12,0,0,96,0,0,0,83,0],[61812049,12,0,0,28,4,0,0,28,4],[61812050,12,0,0,36,0,0,0,36,0],[61812051,12,0,0,12,0,0,0,12,0],[61812052,12,0,0,240,7,0,0,240,7],[61812055,12,0,0,48,0,0,0,48,0],[61812056,12,5,0,42,0,5,0,42,0],[61812057,12,0,0,132,0,0,0,132,0],[61812058,12,0,0,60,0,0,0,60,0],[61812060,12,0,0,72,0,0,0,72,0],[61812061,12,12,0,0,0,12,0,0,0],[61812063,12,0,0,36,0,0,0,36,0],[61812064,12,0,0,72,0,0,0,84,0],[61812066,12,0,0,156,0,0,0,192,0],[61812068,12,0,0,68,0,0,0,98,0],[61812069,12,0,0,24,0,6,0,24,0],[61812070,12,4,0,48,0,4,0,48,0],[61812071,12,4,0,16,0,8,0,20,0],[61812072,12,0,0,60,0,0,0,60,0],[61812074,12,0,0,12,0,4,0,24,0],[61812075,12,0,0,84,0,0,0,84,0],[61812076,12,0,0,64,0,0,0,64,0],[61812077,12,0,0,84,0,0,0,84,0],[61812078,12,0,0,60,0,0,0,60,0],[61812079,12,0,0,120,9,0,0,120,9],[61812081,12,0,0,24,0,10,0,8,0],[61812082,12,0,0,192,0,0,0,192,0],[61812084,12,0,0,84,0,0,0,84,0],[61812085,12,0,0,36,3,0,0,36,3],[61812086,12,9,0,9,0,9,0,9,0],[61812088,12,0,0,36,0,0,0,36,0],[61812089,12,0,0,84,0,0,0,84,0],[61812090,12,0,0,24,4,0,0,24,4],[61812093,12,0,0,84,0,0,0,71,0],[61812095,12,0,0,144,0,0,0,144,0],[61812096,12,0,0,48,0,0,0,48,0],[61812097,12,4,0,32,0,4,0,32,0],[61812099,12,2,0,40,0,2,0,40,0]]}
```

Reproduction from simulator directory:
```js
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
let z={deals:0,eligible:0,positions:0,changed:0,worlds:0,attempts:0,rejected:0,rollouts:0,arms:{gain:{},baseline:{},safe:{}},paired:[]};
for(let seed=61812000;seed<61812100;seed++){
z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[];
if(s.openingPassed)hist.push({p:s.starter,b:s.branchState,o:s.openingState,tiles:[],pass:true,opening:true});
const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),base=o.actions.length?policy(o,s,p):null;
let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]),cov=xs=>ds.filter(x=>xs.includes(x)).length;
let ends=Object.values(s.branchState.branches).filter(x=>x.active).map(x=>x.end);
let gain=ds.length>=2&&o.hand.length>=3&&!s.stock.length&&cov(ends)===1&&!o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length)?o.actions.filter(a=>a.type==="single"&&cov(Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0]:null;
if(base&&o.actions.length>1&&!s.stock.length&&s.hands[(p+1)%3].length===1&&!o.actions.some(a=>(a.tiles||[a.tile]).length===o.hand.length)){z.eligible++;if(true){
z.positions++;gain=base;
let q=(p+1)%3,v=(p+2)%3,pool=[...s.hands[q],...s.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));
let constraints=hist.flatMap((h,j)=>h.pass&&h.p!==p?[{...h,later:hist.slice(j+1).filter(k=>k.p===h.p).flatMap(k=>k.tiles)}]:[]);
function valid(hands){return constraints.every(h=>{let hand=[...hands[h.p],...h.later];return h.opening?!hand.some(t=>t[0]!==t[1]&&t.includes(1)):d.actionsForHand(h.b,h.o,hand).length===0;});}
if(!valid(s.hands))throw Error("true world rejected");
const candidates=o.actions.map(a=>({a,risk:0,n:0}));function subsets(pool,k,cb,h=[],start=0){if(h.length===k){cb(h);return;}for(let j=start;j<=pool.length-k+h.length;j++)subsets(pool,k,cb,[...h,pool[j]],j+1)}
subsets(pool,s.hands[q].length,h=>{let w=r.cloneRoundState(s);w.hands[q]=h;w.hands[v]=pool.filter(t=>!h.includes(t));if(!valid(w.hands))return;for(const c of candidates){let next=r.stepRound(w,()=>c.a);c.n++;if(!next.outcome){let hand=next.hands[q];c.risk+=+d.actionsForHand(next.branchState,next.openingState,hand).some(a=>(a.tiles||[a.tile]).length===hand.length);}}});candidates.sort((a,b)=>a.risk-b.risk||+(st.orbitKey(b.a,s)===st.orbitKey(base,s))- +(st.orbitKey(a.a,s)===st.orbitKey(base,s)));let safe=candidates[0].a;z.changed+=+(st.orbitKey(safe,s)!==st.orbitKey(base,s));
let rng=(seed^0xabc123)>>>0,row=[seed,0,0,0,0,0,0,0,0,0],n=0;
for(let attempt=0;attempt<4096&&n<12;attempt++){
z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}
let world=r.cloneRoundState(s);world.hands[q]=h.slice(0,s.hands[q].length);world.hands[v]=h.slice(s.hands[q].length);
if(!valid(world.hands)){z.rejected++;continue;}n++;z.worlds++;let idx=2;
for(const [name,a] of [["baseline",base],["safe",safe]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=z.arms[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]),risk=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0;m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.risk=(m.risk||0)+ +risk;m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx]=(row[idx]||0);row[idx++]+=+win;row[idx]=(row[idx]||0);row[idx++]+=minus;row[idx]=(row[idx]||0);row[idx++]+=pips;row[idx]=(row[idx]||0);row[idx++]+=+risk;z.rollouts++;}
}row[1]=n;z.paired.push(row);
break;} }
hist.push({p,b:s.branchState,o:s.openingState,pass:!base,tiles:base?(base.tiles||[base.tile]):[]});s=r.stepRound(s,()=>base);
}}
return z;
}



console.log(JSON.stringify(experiment(require)));
```

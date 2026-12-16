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
let z={deals:0,eligible:0,positions:0,changed:0,worlds:0,attempts:0,rejected:0,rollouts:0,arms:{gain:{},baseline:{}},paired:[]};
for(let seed=61518300;seed<61518500;seed++){
z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[];
if(s.openingPassed)hist.push({p:s.starter,b:s.branchState,o:s.openingState,tiles:[],pass:true,opening:true});
const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),base=o.actions.length?policy(o,s,p):null;
let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]),cov=xs=>ds.filter(x=>xs.includes(x)).length;
let ends=Object.values(s.branchState.branches).filter(x=>x.active).map(x=>x.end);
let gain=ds.length===2&&o.hand.length>=3&&!s.stock.length&&cov(ends)===1&&!o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length)?o.actions.filter(a=>a.type==="single"&&cov(Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0]:null;
if(gain){z.eligible++;if(hist.some(h=>h.pass&&h.p!==p)){
z.positions++;z.changed+=+(st.orbitKey(gain,s)!==st.orbitKey(base,s));
let q=(p+1)%3,v=(p+2)%3,pool=[...s.hands[q],...s.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));
let constraints=hist.flatMap((h,j)=>h.pass&&h.p!==p?[{...h,later:hist.slice(j+1).filter(k=>k.p===h.p).flatMap(k=>k.tiles)}]:[]);
function valid(hands){return constraints.every(h=>{let hand=[...hands[h.p],...h.later];return h.opening?!hand.some(t=>t[0]!==t[1]&&t.includes(1)):d.actionsForHand(h.b,h.o,hand).length===0;});}
if(!valid(s.hands))throw Error("true world rejected");
let rng=(seed^0xabc123)>>>0,row=[seed,0,0,0,0,0,0,0,0,0],n=0;
for(let attempt=0;attempt<4096&&n<24;attempt++){
z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}
let world=r.cloneRoundState(s);world.hands[q]=h.slice(0,s.hands[q].length);world.hands[v]=h.slice(s.hands[q].length);
if(!valid(world.hands)){z.rejected++;continue;}n++;z.worlds++;let idx=2;
for(const [name,a] of [["gain",gain],["baseline",base]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=z.arms[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]),risk=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0;m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.risk=(m.risk||0)+ +risk;m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx++]+=+win;row[idx++]+=minus;row[idx++]+=pips;row[idx++]+=+risk;z.rollouts++;}
}row[1]=n;z.paired.push(row);
}break;}
hist.push({p,b:s.branchState,o:s.openingState,pass:!base,tiles:base?(base.tiles||[base.tile]):[]});s=r.stepRound(s,()=>base);
}}
return z;
}
console.log(JSON.stringify(experiment(require),null,2));
// Observed result: {"deals":200,"eligible":93,"positions":16,"changed":15,"worlds":384,"attempts":4125,"rejected":3741,"rollouts":768,"arms":{"gain":{"n":384,"wins":237,"pips":928,"blocks":1,"turns":9709,"unresolved":0,"risk":31,"minus":{"0":225,"-10":12}},"baseline":{"n":384,"wins":200,"pips":741,"blocks":0,"turns":9843,"unresolved":0,"risk":19,"minus":{"0":170,"-10":30}}},"paired":[[61518320,24,12,0,56,1,16,-60,20,0],[61518350,24,20,0,11,4,3,0,59,4],[61518368,24,10,0,72,4,18,0,29,3],[61518372,24,14,-50,54,1,20,-120,16,0],[61518388,24,23,0,8,0,19,-30,42,0],[61518402,24,19,0,55,3,14,0,49,1],[61518408,24,16,0,32,0,12,0,41,0],[61518423,24,15,-20,27,0,8,-30,42,0],[61518446,24,24,0,0,0,22,0,10,0],[61518447,24,15,0,36,1,13,0,47,3],[61518449,24,11,0,120,4,5,0,81,2],[61518461,24,10,0,106,5,10,-10,73,0],[61518469,24,13,-20,78,4,8,-10,26,1],[61518480,24,10,-30,98,2,10,-30,98,2],[61518486,24,19,0,28,0,21,-10,12,0],[61518498,24,6,0,147,2,1,0,96,3]]}

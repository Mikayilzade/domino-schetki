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
for(let seed=61524900;seed<61527900;seed++){
z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[];
if(s.openingPassed)hist.push({p:s.starter,b:s.branchState,o:s.openingState,tiles:[],pass:true,opening:true});
const policy=(o,t,p)=>st.chooseBy(["closed-branch-control","moderate-double-hold","fast-doubles"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),base=o.actions.length?policy(o,s,p):null;
let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]),cov=xs=>ds.filter(x=>xs.includes(x)).length;
let ends=Object.values(s.branchState.branches).filter(x=>x.active).map(x=>x.end);
let gain=ds.length===2&&o.hand.length>=3&&!s.stock.length&&cov(ends)===1&&!o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length)?o.actions.filter(a=>a.type==="single"&&cov(Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0]:null;
if(gain&&Math.min(s.hands[(p+1)%3].length,s.hands[(p+2)%3].length)<=2){z.eligible++;if(true){
z.positions++;z.changed+=+(st.orbitKey(gain,s)!==st.orbitKey(base,s));
let q=(p+1)%3,v=(p+2)%3,pool=[...s.hands[q],...s.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));
let constraints=hist.flatMap((h,j)=>h.pass&&h.p!==p?[{...h,later:hist.slice(j+1).filter(k=>k.p===h.p).flatMap(k=>k.tiles)}]:[]);
function valid(hands){return constraints.every(h=>{let hand=[...hands[h.p],...h.later];return h.opening?!hand.some(t=>t[0]!==t[1]&&t.includes(1)):d.actionsForHand(h.b,h.o,hand).length===0;});}
if(!valid(s.hands))throw Error("true world rejected");
let rng=(seed^0xabc123)>>>0,row=[seed,0,0,0,0,0,0,0,0,0],n=0;
for(let attempt=0;attempt<4096&&n<12;attempt++){
z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}
let world=r.cloneRoundState(s);world.hands[q]=h.slice(0,s.hands[q].length);world.hands[v]=h.slice(s.hands[q].length);
if(!valid(world.hands)){z.rejected++;continue;}n++;z.worlds++;let idx=2;
for(const [name,a] of [["gain",gain],["baseline",base]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=z.arms[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]),risk=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0;m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.risk=(m.risk||0)+ +risk;m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx++]+=+win;row[idx++]+=minus;row[idx++]+=pips;row[idx++]+=+risk;z.rollouts++;}
}row[1]=n;z.paired.push(row);
break;} }
hist.push({p,b:s.branchState,o:s.openingState,pass:!base,tiles:base?(base.tiles||[base.tile]):[]});s=r.stepRound(s,()=>base);
}}
return z;
}


console.log(JSON.stringify(experiment(require),null,2));
// 2026-12-17 07:49 Asia/Baku; actual V8 result; native gates not run.
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","p02-urgent-20261217-0552":"0e3a0790c5e240e366f0c97354f7c96052f2ba0d"}
// {"deals":3000,"eligible":8,"positions":8,"changed":4,"worlds":96,"attempts":96,"rejected":0,"rollouts":192,"arms":{"gain":{"n":96,"wins":45,"pips":453,"blocks":1,"turns":2978,"unresolved":0,"risk":0,"minus":{"0":7,"-10":38}},"baseline":{"n":96,"wins":45,"pips":453,"blocks":1,"turns":2978,"unresolved":0,"risk":0,"minus":{"0":7,"-10":38}}},"paired":[[61525052,12,0,0,168,0,0,0,168,0],[61525493,12,5,-20,49,0,5,-20,49,0],[61525860,12,11,-110,9,0,11,-110,9,0],[61525873,12,0,0,108,0,0,0,108,0],[61526271,12,4,-40,64,0,4,-40,64,0],[61527678,12,12,-120,0,0,12,-120,0,0],[61527727,12,4,0,46,0,4,0,46,0],[61527772,12,9,-90,9,0,9,-90,9,0]]}
// P-series previous 19634 + 192 = 19826 continuations. Separate from legacy. No explicit defense arm yet. Next: broaden candidate to any increase in accessible doubles, report separately from strict P02; compare defense on matched worlds. Provisional branch semantics, pass-only snapshot prior, no block scoring.

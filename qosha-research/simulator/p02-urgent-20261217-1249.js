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
for(let seed=61533900;seed<61536900;seed++){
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
// 2026-12-17 12:49 Asia/Baku; independent defense holdout, seeds 61533900..61536899. Same policies and eligibility as 1051. V8 adapter, no native gates; global-ever-open provisional; no block scoring. Snapshot uniform pass-filtered worlds, repeated allocations possible. Defense uses public unknown tile count, not exact finish risk.
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","p02-urgent-20261217-1051":"7d1b10ebca91c4b68feadc59d1f696bb4976e388"}
// Actual output: {"deals":3000,"eligible":14,"positions":14,"changed":3,"worlds":168,"attempts":251,"rejected":83,"rollouts":504,"arms":{"gain":{"n":168,"wins":32,"pips":1148,"blocks":0,"turns":4173,"unresolved":0,"risk":0,"minus":{"0":20,"-20":12}},"baseline":{"n":168,"wins":29,"pips":1156,"blocks":0,"turns":4152,"unresolved":0,"risk":0,"minus":{"0":17,"-20":12}},"defense":{"n":168,"wins":22,"pips":1217,"blocks":0,"turns":4213,"unresolved":0,"risk":0,"minus":{"0":6,"-10":16}}},"paired":[[61534260,12,0,0,84,0,0,0,84,0,0,0,63,0],[61534811,12,0,0,85,0,0,0,85,0,0,0,85,0],[61535009,12,3,0,70,0,0,0,72,0,0,0,72,0],[61535354,12,9,0,19,0,9,0,19,0,6,0,16,0],[61535362,12,0,0,162,0,0,0,168,0,0,0,168,0],[61535408,12,3,0,30,0,3,0,30,0,0,0,87,0],[61535986,12,2,0,80,0,2,0,80,0,0,0,144,0],[61536064,12,0,0,59,0,0,0,59,0,0,0,50,0],[61536073,12,0,0,172,0,0,0,172,0,5,-50,110,0],[61536246,12,12,-240,0,0,12,-240,0,0,11,-110,1,0],[61536367,12,0,0,36,0,0,0,36,0,0,0,54,0],[61536431,12,0,0,192,0,0,0,192,0,0,0,190,0],[61536563,12,3,0,15,0,3,0,15,0,0,0,37,0],[61536869,12,0,0,144,0,0,0,144,0,0,0,140,0]]}
// Prior pattern series 20102; cumulative 20606. Next: exact immediate finish risk vs public count, broaden eligibility to all urgent multi-action positions.

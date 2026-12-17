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
for(let seed=61550000;seed<61551000;seed++){
z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[];
if(s.openingPassed)hist.push({p:s.starter,b:s.branchState,o:s.openingState,tiles:[],pass:true,opening:true});
const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),base=o.actions.length?policy(o,s,p):null;
let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]),cov=xs=>ds.filter(x=>xs.includes(x)).length;
let ends=Object.values(s.branchState.branches).filter(x=>x.active).map(x=>x.end);
let gain=ds.length>=2&&o.hand.length>=3&&!s.stock.length&&cov(ends)===1&&!o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length)?o.actions.filter(a=>a.type==="single"&&cov(Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,s).localeCompare(st.orbitKey(b,s)))[0]:null;
if(gain&&Math.min(s.hands[(p+1)%3].length,s.hands[(p+2)%3].length)<=2){z.eligible++;if(true){
z.positions++;z.changed+=+(st.orbitKey(gain,s)!==st.orbitKey(base,s));
let q=(p+1)%3,v=(p+2)%3,pool=[...s.hands[q],...s.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));
let constraints=hist.flatMap((h,j)=>h.pass&&h.p!==p?[{...h,later:hist.slice(j+1).filter(k=>k.p===h.p).flatMap(k=>k.tiles)}]:[]);
function valid(hands){return constraints.every(h=>{let hand=[...hands[h.p],...h.later];return h.opening?!hand.some(t=>t[0]!==t[1]&&t.includes(1)):d.actionsForHand(h.b,h.o,hand).length===0;});}
if(!valid(s.hands))throw Error("true world rejected");
const candidates=o.actions.map(a=>({a,risk:0,n:0}));function subsets(pool,k,cb,h=[],start=0){if(h.length===k){cb(h);return;}for(let j=start;j<=pool.length-k+h.length;j++)subsets(pool,k,cb,[...h,pool[j]],j+1)}
subsets(pool,s.hands[q].length,h=>{let w=r.cloneRoundState(s);w.hands[q]=h;w.hands[v]=pool.filter(t=>!h.includes(t));if(!valid(w.hands))return;for(const c of candidates){let next=r.stepRound(w,()=>c.a);c.n++;if(!next.outcome){let hand=next.hands[q];c.risk+=+d.actionsForHand(next.branchState,next.openingState,hand).some(a=>(a.tiles||[a.tile]).length===hand.length);}}});candidates.sort((a,b)=>a.risk-b.risk||+(st.orbitKey(b.a,s)===st.orbitKey(base,s))- +(st.orbitKey(a.a,s)===st.orbitKey(base,s)));let safe=candidates[0].a;
let rng=(seed^0xabc123)>>>0,row=[seed,0,0,0,0,0,0,0,0,0],n=0;
for(let attempt=0;attempt<4096&&n<12;attempt++){
z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}
let world=r.cloneRoundState(s);world.hands[q]=h.slice(0,s.hands[q].length);world.hands[v]=h.slice(s.hands[q].length);
if(!valid(world.hands)){z.rejected++;continue;}n++;z.worlds++;let idx=2;
for(const [name,a] of [["gain",gain],["baseline",base],["safe",safe]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=z.arms[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]),risk=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0;m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.risk=(m.risk||0)+ +risk;m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx]=(row[idx]||0);row[idx++]+=+win;row[idx]=(row[idx]||0);row[idx++]+=minus;row[idx]=(row[idx]||0);row[idx++]+=pips;row[idx]=(row[idx]||0);row[idx++]+=+risk;z.rollouts++;}
}row[1]=n;z.paired.push(row);
break;} }
hist.push({p,b:s.branchState,o:s.openingState,pass:!base,tiles:base?(base.tiles||[base.tile]):[]});s=r.stepRound(s,()=>base);
}}
return z;
}


console.log(JSON.stringify(experiment(require),null,2));
// 2026-12-17 14:50 Asia/Baku. Exact pass-consistent snapshot support for next-seat immediate finish risk; ties baseline. Provisional global-ever-open; no choice likelihood or native gates. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}
// Actual output: {"deals":1000,"eligible":1,"positions":1,"changed":0,"worlds":12,"attempts":12,"rejected":0,"rollouts":36,"arms":{"gain":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}},"baseline":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}},"safe":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}}},"paired":[[61550267,12,1,0,49,0,1,0,49,0,1,0,49,0]]}
// Next: compare two-seat risk and broaden urgent positions independent of P02. Prior P-series 20606; new subtotal 20642.

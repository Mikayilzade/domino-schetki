# 2026-12-14 16:45 Asia/Baku — pass evidence decision comparison

Engine qosha-research-0.5.3, recovered qosa-1.0.0, 3×9. Seeds 48120000–48120299, 300 subsequent-round deals. Latest position per deal with >=2 actions, all hands <=4, prior hidden-seat pass. Global unlock only, provisional. Exact labeled allocations, uniform prior versus hard pass filtering; no choice likelihood. Same min-hand-pips-orbit-v1 continuation, maximize finish probability then minimize remainder. Actual deal outcome is a separate paired check, not an independent test set. Block winner unassigned; no loneZero or match scoring. Isolated V8 CommonJS, native gates not run. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

Results (gain sums across positions; divide by positions for mean):
```json
{
  "deals": 300,
  "positions": 177,
  "worlds": 837,
  "supported": 634,
  "rollouts": 2290,
  "changed": 4,
  "winGain": 0,
  "pipGain": 11,
  "minusRiskGain": 0,
  "actualWinGain": 0,
  "actualPipGain": 11,
  "actualWorldMissing": 0,
  "changedSeeds": [
    48120077,
    48120086,
    48120210,
    48120212
  ]
}
```

Next: repeat on disjoint seeds and current-all branch model, compare paired deal-level uncertainty. Historical 180000 rounds separate; no all-time subtotal asserted. Reproduce with fetched modules:
```js
function experiment(require,start=48120000,count=300){
const e=require("./engine"),d=require("./turn-dispatcher"),r=require("./round-driver"),i=require("./initializer"),st=require("./strategy-runner");
const policy=(o,s)=>st.chooseBy("min-hand-pips-orbit-v1",o,{state:s});
let z={deals:count,positions:0,worlds:0,supported:0,rollouts:0,changed:0,winGain:0,pipGain:0,minusRiskGain:0,actualWinGain:0,actualPipGain:0,actualWorldMissing:0,changedSeeds:[]};
for(let seed=start;seed<start+count;seed++){
let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),history=[],snap=null;
while(!s.outcome&&s.turns<200){
let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);
if(o.actions.length>=2&&!s.stock.length&&s.hands.every(h=>h.length<=4)&&history.some(h=>h.pass&&h.p!==p))snap={s,history:history.slice(),actions:o.actions};
let next=r.stepRound(s,policy);let removed=s.hands[p].filter(t=>!next.hands[p].some(u=>e.tileKey(t)===e.tileKey(u)));
history.push({p,pass:!o.actions.length,branch:s.branchState,opening:s.openingState,removed});s=next;
}
if(!snap)continue;let {s:q,history:h,actions}=snap,p=q.currentPlayer,others=[0,1,2].filter(x=>x!==p),[u,v]=others,pool=[...q.hands[u],...q.hands[v]],worlds=[];
for(let mask=0;mask<1<<pool.length;mask++){let x=pool.filter((_,j)=>mask>>j&1);if(x.length!==q.hands[u].length)continue;let y=pool.filter((_,j)=>!(mask>>j&1)),hands=q.hands.map(t=>t.slice());hands[u]=x;hands[v]=y;
let ok=h.every((ev,j)=>!ev.pass||ev.p===p||!d.actionsForHand(ev.branch,ev.opening,[...hands[ev.p],...h.slice(j+1).filter(k=>k.p===ev.p).flatMap(k=>k.removed)]).length);
worlds.push({hands,ok,actual:x.every(t=>q.hands[u].some(k=>e.tileKey(k)===e.tileKey(t)))});
}
let good=worlds.filter(w=>w.ok);if(!good.some(w=>w.actual)){z.actualWorldMissing++;continue;}z.positions++;z.worlds+=worlds.length;z.supported+=good.length;
let vals=actions.map(action=>{let all=[0,0,0],post=[0,0,0],actual;for(let w of worlds){let end=r.runRound(r.stepRound({...q,hands:w.hands},()=>action),policy);if(end.outcome.kind==="unresolved")throw Error("unresolved");let o=end.outcome,t=[+(o.kind==="finish"&&o.playerIndex===p),o.remainders[p],+(o.kind==="finish"&&o.playerIndex!==p&&o.minus<0)];z.rollouts++;for(let j=0;j<3;j++){all[j]+=t[j]/worlds.length;if(w.ok)post[j]+=t[j]/good.length;}if(w.actual)actual=t;}return{all,post,actual};});
let pick=k=>vals.reduce((best,x,j)=>x[k][0]>vals[best][k][0]+1e-10||Math.abs(x[k][0]-vals[best][k][0])<1e-10&&x[k][1]<vals[best][k][1]-1e-10?j:best,0),a=pick("all"),b=pick("post");z.changed+=+(a!==b);if(a!==b)z.changedSeeds.push(seed);z.winGain+=vals[b].post[0]-vals[a].post[0];z.pipGain+=vals[a].post[1]-vals[b].post[1];z.minusRiskGain+=vals[a].post[2]-vals[b].post[2];z.actualWinGain+=vals[b].actual[0]-vals[a].actual[0];z.actualPipGain+=vals[a].actual[1]-vals[b].actual[1];
}return z;}
console.log(experiment(require));
```

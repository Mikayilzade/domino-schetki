# 2026-12-14 10:47 Asia/Baku — common-action hidden-world pilot

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; 3×9. Seeds 1629000–1629039, three seat rotations. Policies min-hand-pips, fast-doubles, closed-branch-control. First legal-set divergence only; require at least two common actions. Uniform opponent reallocations conditional on current focal hand, remaining tile pool and opponent hand sizes; no pass-history conditioning, hence provisional. Eight seeded draws per eligible state, deduplicated by opponent allocation. Same world and continuation policies for all candidates and both models. Global-ever-open versus persistent current-side unlock. Block winner not assigned; no loneZero or match scoring. V8 CommonJS adapter, in-memory optional forced-action callback in currentStep; native gates not executed. Exact repeat passed. Candidate-world aggregate metrics are not strategy win rates. No independent all-time total; historical 180,000 rounds separate.

Results:
```json
{
  "deals": 40,
  "prefixes": 120,
  "eligible": 71,
  "worlds": 557,
  "rollouts": 3748,
  "commonBest": 67,
  "globalWins": 606,
  "currentWins": 5,
  "globalPips": 9087,
  "currentPips": 35871,
  "globalBlocks": 64,
  "currentBlocks": 1808,
  "globalMinus": -1120,
  "currentMinus": -10,
  "distinctWorlds": 0
}
```

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

Next: condition worlds on public pass history separately by model, and compare per-state regret with deal-cluster uncertainty. No tactic promoted from this small pilot.

Reproduction (add optional fourth argument force to currentStep and replace its policy choice with force?force(opts):original choice):
```js
const e=require('../simulator/engine'),d=require('../simulator/turn-dispatcher'),rr=require('../simulator/round-driver'),init=require('../simulator/initializer'),st=require('../simulator/strategy-runner'),c=require('../simulator/branch-current-full-round');
function experiment(start,count){
const key=a=>[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':');
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
const z={deals:count,prefixes:0,eligible:0,worlds:0,rollouts:0,commonBest:0,globalWins:0,currentWins:0,globalPips:0,currentPips:0,globalBlocks:0,currentBlocks:0,globalMinus:0,currentMinus:0,distinctWorlds:0};
function clone(l){return {...l,branchState:e.cloneBranchState(l.branchState),hands:l.hands.map(h=>h.map(t=>[...t])),stock:l.stock.map(t=>[...t]),openBySide:Object.fromEntries(e.SIDES.map(k=>[k,new Set(l.openBySide[k])])),usedNumbers:new Set(l.usedNumbers),counters:{...l.counters}}}
for(let seed=start;seed<start+count;seed++)for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const policy=p=>policies[(p+rotation)%3],ctx={seed,rotation,salt:1};
while(!s.outcome&&s.turns<200){
const p=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=c.actions(l,l.hands[p]),ak=new Set(a.map(key)),gk=new Set(g.actions.map(key));
if(gk.size!==ak.size||[...gk].some(k=>!ak.has(k))){
const common=g.actions.filter(x=>ak.has(key(x)));if(common.length<2)break;z.eligible++;
const others=[(p+1)%3,(p+2)%3],pool=others.flatMap(i=>s.hands[i]),n=s.hands[others[0]].length,seen=new Set(),scores=common.map(()=>[0,0]);
for(let w=0;w<8;w++){let q=pool.slice(),rng=(Math.imul(seed+1,2654435761)^Math.imul(w+1,2246822519)^rotation)>>>0;for(let j=q.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=rng%(j+1);[q[j],q[k]]=[q[k],q[j]]}let id=q.slice(0,n).map(e.tileKey).sort().join(',');if(seen.has(id))continue;seen.add(id);z.worlds++;
for(let i=0;i<common.length;i++){let k=key(common[i]),gs=rr.cloneRoundState(s),ls=clone(l);for(const x of [gs,ls]){x.hands[others[0]]=q.slice(0,n);x.hands[others[1]]=q.slice(n)}
gs=rr.stepRound(gs,o=>o.actions.find(x=>key(x)===k));c.currentStep(ls,policy(p),ctx,o=>o.actions.find(x=>key(x)===k));
gs=rr.runRound(gs,(o,t)=>st.chooseBy(policy(t.currentPlayer),o,{...ctx,turns:t.turns,player:t.currentPlayer}));while(!ls.outcome&&ls.turns<200)c.currentStep(ls,policy(ls.currentPlayer),ctx);
if(!ls.outcome||gs.outcome.kind==="unresolved")throw Error("unresolved");
for(const [j,t] of [[0,gs],[1,ls]]){let win=+(t.outcome.kind==="finish"&&t.outcome.playerIndex===p),prefix=j?"current":"global";scores[i][j]+=win;z[prefix+"Wins"]+=win;z[prefix+"Pips"]+=e.pipSum(t.hands[p]);z[prefix+"Blocks"]+=+(t.outcome.kind==="block");z[prefix+"Minus"]+=win*t.outcome.minus;z.rollouts++}
}}
z.commonBest+=+scores.some(x=>x[0]===Math.max(...scores.map(y=>y[0]))&&x[1]===Math.max(...scores.map(y=>y[1])));break;
}
const ga=g.actions.length?st.chooseBy(policy(p),g,{...ctx,turns:s.turns,player:p}):null;s=rr.stepRound(s,()=>ga);c.currentStep(l,policy(p),ctx);
}}
return z}
console.log(experiment(1629000,40));
```

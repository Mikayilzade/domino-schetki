# First-divergence continuation audit — 2026-12-13 09:52 Asia/Baku

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Reuses diagnostic seeds 1626000–1626199, 200 deals, three rotations; not independent of previous prefix audit. Global-ever-open vs current-all persistent side unlock. At first differing action set, select cases where both policies choose a move but choices differ. Compare both choices under global continuation, and local choice under current-all continuation. Deterministic min-hand-pips, fast-doubles, closed-branch-control; same context and seed. No hidden-world sampling; no block winner, loneZero or match score inference. Pips are raw remainder. Cluster SE is conditional on eligible decisions, clustered by deal. Not exhaustive regret, not causal physical-rule evidence. Isolated V8 execution, exact repeat; native gates not run. No new strategic tournament cohort (15216 subtotal; legacy 180000 separate). Next: enumerate all common legal actions and compare model-specific regret on disjoint seeds.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}

```json
{
  "deals": 200,
  "prefixes": 600,
  "divergences": 594,
  "eligible": 344,
  "forcedPairs": 344,
  "changedChoice": 465,
  "globalOnlyChoice": 465,
  "pass": 121,
  "globalPreferredWins": 125,
  "commonPreferredWins": 126,
  "globalPreferredPips": 1574,
  "commonPreferredPips": 1594,
  "globalPreferredMinus": -290,
  "commonPreferredMinus": -240,
  "globalBlocks": 13,
  "commonBlocks": 11,
  "commonLocalBlocks": 324,
  "commonLocalWins": 12,
  "commonLocalPips": 5381,
  "commonLocalMinus": -10,
  "clusters": 181,
  "clusterMeanPipDelta": 0.05813953488372093,
  "clusterSE": 0.23004129183894764
}
```

Reproduce in simulator directory:
```js
function experiment(require,start=1626000,count=200){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
let z={deals:count,prefixes:0,divergences:0,eligible:0,forcedPairs:0,changedChoice:0,globalOnlyChoice:0,pass:0,globalPreferredWins:0,commonPreferredWins:0,globalPreferredPips:0,commonPreferredPips:0,globalPreferredMinus:0,commonPreferredMinus:0,globalBlocks:0,commonBlocks:0,commonLocalBlocks:0,commonLocalWins:0,commonLocalPips:0,commonLocalMinus:0,clusters:0,clusterMeanPipDelta:0,clusterSE:0};let cluster=[];
for(let seed=start;seed<start+count;seed++){let deltas=[];for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const pol=p=>policies[(p+rotation)%3],ctx={seed,rotation,salt:1};
const choose=(opts,state)=>st.chooseBy(pol(state.currentPlayer),opts,{...ctx,turns:state.turns,player:state.currentPlayer});
while(!s.outcome&&s.turns<200){
const seat=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[seat],s.stock),a=c.actions(l,l.hands[seat]);const ak=new Set(a.map(key)),gk=new Set(g.actions.map(key));const diff=[...gk].some(k=>!ak.has(k))||[...ak].some(k=>!gk.has(k));const ga=g.actions.length?choose(g,s):null,la=a.length?choose({...g,actions:a},s):null;
if(diff){z.divergences++;if(key(ga)!==key(la))z.changedChoice++;if(ga&&!ak.has(key(ga)))z.globalOnlyChoice++;if(!la){z.pass++;break}if(!gk.has(key(la)))throw Error('local choice not global legal');if(key(ga)===key(la))break;z.eligible++;
const finish=action=>rr.runRound(rr.stepRound(s,()=>action),choose);
const x=finish(ga),y=finish(la);c.currentStep(l,pol(seat),ctx);while(!l.outcome&&l.turns<200)c.currentStep(l,pol(l.currentPlayer),ctx);
if(!l.outcome||[x,y,l].some(v=>v.outcome.kind==='unresolved'))throw Error('unresolved');
const win=v=>+(v.outcome.kind==='finish'&&v.outcome.playerIndex===seat),pip=v=>e.pipSum(v.hands[seat]),minus=v=>win(v)?v.outcome.minus:0,block=v=>+(v.outcome.kind==='block');
z.forcedPairs++;z.globalPreferredWins+=win(x);z.commonPreferredWins+=win(y);z.globalPreferredPips+=pip(x);z.commonPreferredPips+=pip(y);z.globalPreferredMinus+=minus(x);z.commonPreferredMinus+=minus(y);z.globalBlocks+=block(x);z.commonBlocks+=block(y);z.commonLocalBlocks+=block(l);z.commonLocalWins+=win(l);z.commonLocalPips+=pip(l);z.commonLocalMinus+=minus(l);deltas.push(pip(y)-pip(x));break;}
if(key(ga)!==key(la))throw Error('prefix choice mismatch');s=rr.stepRound(s,()=>ga);c.currentStep(l,pol(seat),ctx);
}
}if(deltas.length)cluster.push(deltas)}
const n=z.forcedPairs,mean=(z.commonPreferredPips-z.globalPreferredPips)/n;z.clusters=cluster.length;z.clusterMeanPipDelta=mean;z.clusterSE=Math.sqrt(cluster.length/(cluster.length-1)*cluster.reduce((a,b)=>a+(b.reduce((s,x)=>s+x-mean,0))**2,0))/n;return z}
console.log(experiment(require));
```

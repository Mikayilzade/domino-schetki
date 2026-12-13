# Hidden-world common-action pilot — 2026-12-13 11:49 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3×9. Deal seeds 1628000–1628029, three rotations, 16 hidden worlds per eligible first divergence, world seeds 200000000 + deal offset × 48 + rotation × 16 + world index. Same worlds and deterministic continuation policies in both provisional branch models. Known played tiles derived by complement of remaining allocation (public tile set), focal hand and seat counts fixed. Uniform remaining allocation ignores historical passes and choice likelihood; may sample worlds inconsistent with earlier moves, so diagnostic only. First eight worlds select minimum mean raw pips (lexicographic tie break), last eight evaluate holdout regret against best action on that same holdout (optimistic oracle). Opponent minus risk counts opponent negative finishes; block winner, loneZero and match scoring not assigned. Action-weighted totals, not independent deals. Exact deterministic repeat in isolated V8; native gates not executed. No new strategic tournament cohort; subtotal 15216, legacy 180000 separate. Next: filter sampled worlds by replayed public pass/legality history, increase world count and compare split stability. Source modules same as previous run plus hidden-world.js and decision-regret.js.

```json
{
  "deals": 30,
  "prefixes": 90,
  "eligible": 55,
  "worlds": 880,
  "rollouts": 6912,
  "splitDisjoint": 0,
  "modelDisjoint": 29,
  "globalPips": 16036,
  "localPips": 61226,
  "globalWins": 1237,
  "localWins": 48,
  "globalBlocks": 142,
  "localBlocks": 3339,
  "globalMinus": 304,
  "localMinus": 4,
  "globalHoldoutRegret": 46.375,
  "localHoldoutRegret": 24.625,
  "globalSplitDisjoint": 29,
  "localSplitDisjoint": 13
}
```

Reproduce from simulator directory:
```js
function experiment(require,start=1628000,count=30,W=16){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round'),h=require('./hidden-world');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
let z={deals:count,prefixes:0,eligible:0,worlds:0,rollouts:0,splitDisjoint:0,modelDisjoint:0,globalPips:0,localPips:0,globalWins:0,localWins:0,globalBlocks:0,localBlocks:0,globalMinus:0,localMinus:0,globalHoldoutRegret:0,localHoldoutRegret:0,globalSplitDisjoint:0,localSplitDisjoint:0};
for(let seed=start;seed<start+count;seed++)for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const pol=p=>policies[(p+rotation)%3],ctx={seed,rotation,salt:1};
const choose=(opts,state)=>st.chooseBy(pol(state.currentPlayer),opts,{...ctx,turns:state.turns,player:state.currentPlayer});
while(!s.outcome&&s.turns<200){
const seat=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[seat],s.stock),a=c.actions(l,l.hands[seat]);
if(s.stock.length||JSON.stringify(s.hands)!==JSON.stringify(l.hands))throw Error('prefix mismatch');
const gm=new Map(g.actions.map(x=>[key(x),x])),am=new Map(a.map(x=>[key(x),x]));
const diff=[...gm.keys()].some(k=>!am.has(k))||[...am.keys()].some(k=>!gm.has(k));
const ga=g.actions.length?choose(g,s):null,la=a.length?choose({...g,actions:a},s):null;
if(diff){
const common=[...am.keys()].filter(k=>gm.has(k)).sort();if(common.length<2)break;z.eligible++;
const remaining=new Set(s.hands.flat().map(e.tileKey)),knownTiles=h.allTiles().filter(t=>!remaining.has(e.tileKey(t)));
const spec={visibleState:s,focalPlayer:seat,focalHand:s.hands[seat],knownTiles,hiddenHandSizes:s.hands.map(x=>x.length),stockSize:0};
const vals=common.map(k=>({k,g:[0,0],l:[0,0]}));
for(let w=0;w<W;w++){
const ws=200000000+(seed-start)*3*W+rotation*W+w,world=h.sampleWorld(spec,ws);z.worlds++;
const half=+(w>=W/2);
for(const v of vals){
const x=rr.runRound(rr.stepRound(world,(o)=>o.actions.find(a=>key(a)===v.k)),choose);
const y={...l,branchState:e.cloneBranchState(l.branchState),hands:world.hands.map(h=>h.map(t=>[...t])),stock:[],usedNumbers:new Set(l.usedNumbers),openBySide:Object.fromEntries(Object.entries(l.openBySide).map(([k,v])=>[k,new Set(v)])),counters:{...l.counters}};
const original=st.chooseBy;try{st.chooseBy=(p,o)=>o.actions.find(a=>key(a)===v.k);c.currentStep(y,pol(seat),ctx)}finally{st.chooseBy=original}
while(!y.outcome&&y.turns<200)c.currentStep(y,pol(y.currentPlayer),ctx);
for(const [p,t,arr] of [['global',x,v.g],['local',y,v.l]]){if(!t.outcome||!['finish','block'].includes(t.outcome.kind))throw Error('unresolved');const pip=e.pipSum(t.hands[seat]);arr[half]+=pip;z[p+'Pips']+=pip;z[p+'Wins']+=+(t.outcome.kind==='finish'&&t.outcome.playerIndex===seat);z[p+'Blocks']+=+(t.outcome.kind==='block');z[p+'Minus']+=+(t.outcome.kind==='finish'&&t.outcome.playerIndex!==seat&&t.outcome.minus<0);z.rollouts++}
}}
const best=(p,j)=>Math.min(...vals.map(v=>v[p][j]));
for(const [p,n] of [['g','global'],['l','local']]){z[n+'SplitDisjoint']+=+!vals.some(v=>v[p][0]===best(p,0)&&v[p][1]===best(p,1));const selected=vals.find(v=>v[p][0]===best(p,0));z[n+'HoldoutRegret']+=(selected[p][1]-best(p,1))/(W/2)}
z.modelDisjoint+=+!vals.some(v=>v.g[0]+v.g[1]===Math.min(...vals.map(t=>t.g[0]+t.g[1]))&&v.l[0]+v.l[1]===Math.min(...vals.map(t=>t.l[0]+t.l[1])));break;
}
if(key(ga)!==key(la))throw Error('prefix choice');s=rr.stepRound(s,()=>ga);c.currentStep(l,pol(seat),ctx);
}}
return z}
console.log(experiment(require));
```

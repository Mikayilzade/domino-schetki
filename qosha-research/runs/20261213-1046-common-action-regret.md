# Common-action regret audit — 2026-12-13 10:46 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; 3×9, seeds 1627000–1627199, three rotations, disjoint from previous 1626000 cohort. First divergence only, at least two common legal labeled actions; all common actions forced under both global-ever-open and current-all persistent side unlock, then identical deterministic continuation policies. Regret is selected common policy action's raw terminal pips minus best common action's raw pips, and separately first-finisher indicator regret. Perfect-information retrospective oracle, not implementable advice or hidden-world MC. Action-level aggregates weight positions by number of actions; rotations clustered by deal for regret difference SE. No block winner, loneZero or match scoring. Isolated V8 CommonJS execution, exact repeat; native gates not executed. Branch rules provisional. No new strategic tournament cohort (15216 subtotal; legacy 180000 separate). Next: compare common-action ranking stability across sampled hidden worlds, with branch model held fixed, and test branch permutation sensitivity.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}

```json
{
  "deals": 200,
  "prefixes": 600,
  "divergences": 598,
  "eligible": 362,
  "actions": 1331,
  "rollouts": 2662,
  "globalRegret": 668,
  "localRegret": 849,
  "globalWinRegret": 78,
  "localWinRegret": 8,
  "bestSetsDisjoint": 109,
  "globalBlocks": 49,
  "localBlocks": 1271,
  "globalMinus": {
    "0": 1069,
    "-10": 207,
    "-20": 6
  },
  "localMinus": {
    "0": 55,
    "-10": 5
  },
  "globalPips": 6748,
  "localPips": 24599,
  "globalTurns": 33088,
  "localTurns": 28772,
  "globalWins": 421,
  "localWins": 19,
  "byPolicy": {
    "min-hand-pips": {
      "n": 142,
      "globalRegret": 294,
      "localRegret": 305
    },
    "fast-doubles": {
      "n": 99,
      "globalRegret": 180,
      "localRegret": 253
    },
    "closed-branch-control": {
      "n": 121,
      "globalRegret": 194,
      "localRegret": 291
    }
  },
  "clusterCount": 183,
  "clusterSE": 0.28413872612939434
}
```

Reproduce in simulator directory:
```js
function experiment(require,start=1627000,count=200){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
const clone=l=>({...l,branchState:e.cloneBranchState(l.branchState),hands:l.hands.map(h=>h.map(t=>[...t])),stock:l.stock.map(t=>[...t]),usedNumbers:new Set(l.usedNumbers),openBySide:Object.fromEntries(Object.entries(l.openBySide).map(([k,v])=>[k,new Set(v)])),counters:{...l.counters}});
let z={deals:count,prefixes:0,divergences:0,eligible:0,actions:0,rollouts:0,globalRegret:0,localRegret:0,globalWinRegret:0,localWinRegret:0,bestSetsDisjoint:0,globalBlocks:0,localBlocks:0,globalMinus:{},localMinus:{},globalPips:0,localPips:0,globalTurns:0,localTurns:0,globalWins:0,localWins:0,byPolicy:{}};let clusters=[];
for(let seed=start;seed<start+count;seed++){let deltas=[];for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const pol=p=>policies[(p+rotation)%3],ctx={seed,rotation,salt:1};
const choose=(opts,state)=>st.chooseBy(pol(state.currentPlayer),opts,{...ctx,turns:state.turns,player:state.currentPlayer});
while(!s.outcome&&s.turns<200){
const seat=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[seat],s.stock),a=c.actions(l,l.hands[seat]);if(s.stock.length||JSON.stringify(s.hands)!==JSON.stringify(l.hands))throw Error('prefix');
const gm=new Map(g.actions.map(x=>[key(x),x])),am=new Map(a.map(x=>[key(x),x]));if(gm.size!==g.actions.length||am.size!==a.length)throw Error('duplicate key');
const diff=[...gm.keys()].some(k=>!am.has(k))||[...am.keys()].some(k=>!gm.has(k));
const ga=g.actions.length?choose(g,s):null,la=a.length?choose({...g,actions:a},s):null;
if(diff){z.divergences++;const common=[...am.keys()].filter(k=>gm.has(k));if(common.length<2)break;z.eligible++;z.actions+=common.length;
let vals=[];for(const k of common){
const x=rr.runRound(rr.stepRound(s,()=>gm.get(k)),choose),y=clone(l);const original=st.chooseBy;
try{st.chooseBy=(p,o,ct)=>{const match=o.actions.find(v=>key(v)===k);if(!match)throw Error('forced unavailable');return match};const tr=c.currentStep(y,pol(seat),ctx);if(key(tr.action)!==k)throw Error('wrong forced action')}finally{st.chooseBy=original}
while(!y.outcome&&y.turns<200)c.currentStep(y,pol(y.currentPlayer),ctx);
if(!y.outcome||[x,y].some(v=>!['finish','block'].includes(v.outcome.kind)))throw Error('unresolved');
const metric=v=>({pip:e.pipSum(v.hands[seat]),win:+(v.outcome.kind==='finish'&&v.outcome.playerIndex===seat),block:+(v.outcome.kind==='block'),minus:v.outcome.kind==='finish'?v.outcome.minus:null,turns:v.turns});
const gx=metric(x),ly=metric(y);vals.push({k,gx,ly});z.rollouts+=2;
for(const [prefix,m] of [['global',gx],['local',ly]]){z[prefix+'Blocks']+=m.block;z[prefix+'Pips']+=m.pip;z[prefix+'Turns']+=m.turns;z[prefix+'Wins']+=m.win;if(m.minus!==null)z[prefix+'Minus'][m.minus]=(z[prefix+'Minus'][m.minus]||0)+1}
}
const selected=vals.find(v=>v.k===key(la));if(!selected)throw Error('selected not common');
const bg=Math.min(...vals.map(v=>v.gx.pip)),bl=Math.min(...vals.map(v=>v.ly.pip));const rg=selected.gx.pip-bg,rl=selected.ly.pip-bl;
z.globalRegret+=rg;z.localRegret+=rl;z.globalWinRegret+=Math.max(...vals.map(v=>v.gx.win))-selected.gx.win;z.localWinRegret+=Math.max(...vals.map(v=>v.ly.win))-selected.ly.win;
z.bestSetsDisjoint+=+!vals.some(v=>v.gx.pip===bg&&v.ly.pip===bl);deltas.push(rl-rg);
const b=z.byPolicy[pol(seat)]||(z.byPolicy[pol(seat)]={n:0,globalRegret:0,localRegret:0});b.n++;b.globalRegret+=rg;b.localRegret+=rl;break;
}
if(key(ga)!==key(la))throw Error('prefix choice');s=rr.stepRound(s,()=>ga);c.currentStep(l,pol(seat),ctx);
}
}if(deltas.length)clusters.push(deltas)}
let mean=(z.localRegret-z.globalRegret)/z.eligible;z.clusterCount=clusters.length;z.clusterSE=Math.sqrt(clusters.length/(clusters.length-1)*clusters.reduce((a,b)=>a+b.reduce((s,x)=>s+x-mean,0)**2,0))/z.eligible;return z
}
console.log(experiment(require));
```

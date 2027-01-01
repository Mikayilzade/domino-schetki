# 2027-01-01 22:51 Asia/Baku — three-double retention by zero presence

Engine 0.5.3 / qosa-1.0.0. Actual six fetched modules executed in isolated V8 adapter; native gates pending. Provisional global-ever-open, block allocation and loneZero unresolved. Seeds 65400000..65400499, subsequent rounds, previous winner seed%3. Select seats with exactly three doubles after opening; matched moderate-double-hold baseline vs prioritizing ordinary singles while >=3 doubles, except finish actions; both opponents fast-doubles. Exploratory strata by 0-0 presence, seat observations clustered by deal; no match ranking or regret. Historical cumulative unreconciled. Results:

```json
{
  "deals": 500,
  "eligible": 334,
  "groups": {
    "with-zero": {
      "n": 165,
      "base": {
        "wins": 114,
        "pips": 210,
        "minus": {
          "0": 76,
          "-10": 38
        },
        "blocks": 3,
        "turns": 3906
      },
      "hold": {
        "wins": 128,
        "pips": 176,
        "minus": {
          "0": 85,
          "-10": 43
        },
        "blocks": 4,
        "turns": 3849
      },
      "gain": 23,
      "loss": 9
    },
    "without-zero": {
      "n": 169,
      "base": {
        "wins": 108,
        "pips": 313,
        "minus": {
          "0": 106,
          "-10": 2
        },
        "blocks": 9,
        "turns": 4050
      },
      "hold": {
        "wins": 135,
        "pips": 183,
        "minus": {
          "0": 129,
          "-10": 6
        },
        "blocks": 3,
        "turns": 3848
      },
      "gain": 33,
      "loss": 6
    }
  },
  "rounds": 668
}
```

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Next: disjoint holdout stratified by number of own connectors to retained doubles, with deal-cluster uncertainty. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:500,eligible:0,groups:{},rounds:0};for(let seed=65400000;seed<65400500;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let p=0;p<3;p++){let ds=b.hands[p].filter(t=>t[0]===t[1]);if(ds.length!==3)continue;z.eligible++;let group=ds.some(t=>t[0]===0)?'with-zero':'without-zero';let g=z.groups[group]??={n:0,base:{wins:0,pips:0,minus:{},blocks:0,turns:0},hold:{wins:0,pips:0,minus:{},blocks:0,turns:0},gain:0,loss:0};g.n++;let wins=[];for(let mode of ['base','hold']){let out=r.runRound(b,(o,s)=>{let policy=s.currentPlayer===p?'moderate-double-hold':'fast-doubles';if(mode==='hold'&&s.currentPlayer===p&&o.hand.filter(t=>t[0]===t[1]).length>=3){let a=o.actions.filter(a=>a.type==='single'&&a.tile[0]!==a.tile[1]);if(a.length&&!o.actions.some(a=>a.type==='mixed-finish'||(a.tiles||[]).length===o.hand.length))return st.chooseBy(policy,{...o,actions:a},{seed,state:s})}return st.chooseBy(policy,o,{seed,state:s})});let m=g[mode],w=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;wins.push(w);m.wins+=+w;m.pips+=e.pipSum(out.hands[p]);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(w)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;z.rounds++}g.gain+=+(!wins[0]&&wins[1]);g.loss+=+(wins[0]&&!wins[1])}}return z}
console.log(experiment(require));
```

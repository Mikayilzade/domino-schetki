# 2027-01-02 05:50 Asia/Baku — three doubles vs fast-doubles opponents

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, block allocation and loneZero unresolved. Six fetched source modules executed in isolated V8 CommonJS adapter, not native validation gates. Subsequent-round 3x9, seeds 65400000..65400499, previous winner seed%3, focal seat (seed+1)%3, exactly three doubles after initialization. Both opponents fast-doubles; matched focal min-hand-pips vs moderate-double-hold. First finish only, blocks not wins. Results (pips and turns are sums):

```json
{
  "raw": 500,
  "eligible": 119,
  "arms": {
    "min-hand-pips": {
      "wins": 72,
      "pips": 175,
      "turns": 2843,
      "blocks": 3,
      "minus": {
        "0": 103,
        "-10": 16
      },
      "ownMinus": {
        "0": 58,
        "-10": 14
      },
      "median": 0
    },
    "moderate-double-hold": {
      "wins": 79,
      "pips": 178,
      "turns": 2859,
      "blocks": 4,
      "minus": {
        "0": 104,
        "-10": 15
      },
      "ownMinus": {
        "0": 66,
        "-10": 13
      },
      "median": 0
    }
  },
  "paired": {
    "holdOnly": 12,
    "baseOnly": 5
  }
}
```

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Conditional policy comparison, not calibrated hidden-world probability; one opponent profile, no decision regret, no match scoring, cumulative historical totals unreconciled. No live files or Actions changed. Next: independent seed holdout and stratification by connector coverage, native validation still pending.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={raw:0,eligible:0,arms:{},paired:{holdOnly:0,baseOnly:0}};for(let seed=65400000;seed<65400500;seed++){z.raw++;let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let p=(seed+1)%3;if(s.hands[p].filter(t=>t[0]===t[1]).length!==3)continue;z.eligible++;let wins=[];for(let policy of ['min-hand-pips','moderate-double-hold']){let a=z.arms[policy]??={wins:0,pips:0,remainders:[],turns:0,blocks:0,minus:{},ownMinus:{}};let t=r.runRound(s,(o,state)=>st.chooseBy(state.currentPlayer===p?policy:'fast-doubles',o,{seed,state,turns:state.turns,player:state.currentPlayer}));let w=t.outcome.playerIndex===p;wins.push(w);a.wins+=+w;let pip=e.pipSum(t.hands[p]);a.pips+=pip;a.remainders.push(pip);a.turns+=t.turns;a.blocks+=+(t.outcome.kind==='block');let m=t.outcome.minus;a.minus[m]=(a.minus[m]||0)+1;if(w)a.ownMinus[m]=(a.ownMinus[m]||0)+1}z.paired.holdOnly+=+(!wins[0]&&wins[1]);z.paired.baseOnly+=+(wins[0]&&!wins[1])}for(let a of Object.values(z.arms)){a.remainders.sort((x,y)=>x-y);a.median=(a.remainders[Math.floor((z.eligible-1)/2)]+a.remainders[Math.floor(z.eligible/2)])/2;delete a.remainders}return z}
console.log(experiment(require));
```

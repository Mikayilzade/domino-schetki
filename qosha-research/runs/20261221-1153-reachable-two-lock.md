# 2026-12-21 11:53 Asia/Baku — reachable two-lock audit

Engine qosha-research-0.5.3 / qosa-1.0.0. Actual fetched modules executed in isolated V8, not native gates. 500 subsequent-round deals, seeds 62115300..62115799, all seats moderate-double-hold-orbit-v1. Count playable decision positions with exactly one ordinary tile and two doubles, and mixed finishes. No hidden-world resampling or alternative strategy; no match win, median, regret or block allocation measured. Branch semantics provisional. No live files changed. Cumulative new cohort +500; all-time total not reconciled.

{
  "deals": 500,
  "positions": 11,
  "eligibleDeals": 1,
  "finishes": 1,
  "missed": 0,
  "minus": {
    "0": 409,
    "-10": 89,
    "-20": 2
  },
  "examples": [
    {
      "seed": 62115752,
      "turn": 12,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          3
        ],
        [
          2,
          2
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 0
        },
        "left": {
          "active": true,
          "end": 0
        },
        "right": {
          "active": true,
          "end": 3
        },
        "down": {
          "active": true,
          "end": 2
        }
      },
      "opened": [
        1,
        6,
        3,
        4,
        5
      ],
      "move": [
        0,
        3
      ],
      "side": "right"
    }
  ]
}

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Next: compare preparatory moves on matched pass-consistent hidden worlds; distinguish forced finish from policy choice. Reproduce from simulator directory:

```js
function experiment(req,start=62115300,count=500){const e=req("./engine"),d=req("./turn-dispatcher"),r=req("./round-driver"),i=req("./initializer"),st=req("./strategy-runner");let z={deals:count,positions:0,eligibleDeals:0,finishes:0,missed:0,minus:{},examples:[]};for(let seed=start;seed<start+count;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hit=false;while(!s.outcome&&s.turns<200){let p=s.currentPlayer;s=r.stepRound(s,(o,t)=>{let base=st.chooseBy("moderate-double-hold-orbit-v1",o,{seed,turns:t.turns,player:p,state:t});let ds=o.hand.filter(x=>x[0]===x[1]),ns=o.hand.filter(x=>x[0]!==x[1]);if(ds.length===2&&ns.length===1){z.positions++;let a=o.actions.filter(x=>x.type==="mixed-finish");if(a.length){hit=true;z.finishes++;if(base.type!=="mixed-finish")z.missed++;if(z.examples.length<8)z.examples.push({seed,turn:t.turns,hand:o.hand,ends:t.branchState.branches,opened:[...t.openingState.openedNumbers],move:a[0].tile,side:a[0].side});}}return base});}z.eligibleDeals+=+hit;let m=s.outcome?.minus??"unresolved";z.minus[m]=(z.minus[m]||0)+1;}return z}
console.log(experiment(require));
```

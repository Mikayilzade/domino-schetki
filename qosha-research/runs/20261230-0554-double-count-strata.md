# 2026-12-30 05:54 Asia/Baku — double-count stratification

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, block winner unassigned, loneZero unresolved. Actual fetched modules executed in isolated V8, not native validation. 300 subsequent-round seeds 62000000..62000299, three focal seats, two policies, 1800 rollouts. Count doubles in post-initializer hand (not raw nine-tile hand). Opponents min-hand-pips. Rows n matched seat-deals; w finish wins, p sum terminal pips, b blocks, m minus wins. Exploratory, correlated seats, no significance claim; cumulative all-time unreconciled. Historical 180000 separate. Next: independent seed holdout and raw-hand vs post-opening distinction; native gates still required.

```json
{
  "0": {
    "n": 58,
    "base": {
      "w": 10,
      "p": 343,
      "b": 2,
      "m": 0
    },
    "hold": {
      "w": 10,
      "p": 343,
      "b": 2,
      "m": 0
    }
  },
  "1": {
    "n": 249,
    "base": {
      "w": 37,
      "p": 1368,
      "b": 15,
      "m": 5
    },
    "hold": {
      "w": 40,
      "p": 1282,
      "b": 12,
      "m": 5
    }
  },
  "2": {
    "n": 314,
    "base": {
      "w": 85,
      "p": 1281,
      "b": 13,
      "m": 15
    },
    "hold": {
      "w": 94,
      "p": 1240,
      "b": 13,
      "m": 17
    }
  },
  "3": {
    "n": 205,
    "base": {
      "w": 100,
      "p": 598,
      "b": 11,
      "m": 19
    },
    "hold": {
      "w": 106,
      "p": 554,
      "b": 9,
      "m": 24
    }
  },
  "4": {
    "n": 63,
    "base": {
      "w": 45,
      "p": 79,
      "b": 4,
      "m": 9
    },
    "hold": {
      "w": 54,
      "p": 49,
      "b": 0,
      "m": 11
    }
  },
  "5": {
    "n": 10,
    "base": {
      "w": 7,
      "p": 32,
      "b": 0,
      "m": 4
    },
    "hold": {
      "w": 8,
      "p": 14,
      "b": 0,
      "m": 3
    }
  },
  "6": {
    "n": 1,
    "base": {
      "w": 1,
      "p": 0,
      "b": 0,
      "m": 0
    },
    "hold": {
      "w": 1,
      "p": 0,
      "b": 0,
      "m": 0
    }
  }
}
```

Reproduce from simulator directory:
```js
function experiment(req){const r=req("round-driver"),i=req("initializer"),st=req("strategy-runner");let rows={};for(let seed=62000000;seed<62000300;seed++){let q=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let focal=0;focal<3;focal++){let k=q.hands[focal].filter(t=>t[0]===t[1]).length;let a=rows[k]??={n:0,base:{w:0,p:0,b:0,m:0},hold:{w:0,p:0,b:0,m:0}};a.n++;for(let [key,policy] of [["base","min-hand-pips"],["hold","moderate-double-hold"]]){let o=r.runRound(q,(opts,state)=>st.chooseBy(state.currentPlayer===focal?policy:"min-hand-pips",opts,{seed,state})).outcome;if(!["finish","block"].includes(o.kind))throw Error("unresolved");let w=+(o.kind==="finish"&&o.playerIndex===focal);a[key].w+=w;a[key].p+=o.remainders[focal];a[key].b+=+(o.kind==="block");a[key].m+=+(w&&o.minus<0)}}}return rows}
console.log(experiment(n=>require('./'+n)));
```

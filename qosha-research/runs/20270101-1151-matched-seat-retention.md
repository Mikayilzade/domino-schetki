# 2027-01-01 11:51 Asia/Baku — matched seat retention audit

Engine 0.5.3 / qosa-1.0.0. 300 fresh seeds 65400000..65400299, three focal seats, two arms, 1800 rounds. Baseline min-hand-pips-orbit-v1; opponents moderate-double-hold-orbit-v1. Intervention: at 4–6 tiles with at least two doubles and a connector, replace a double sequence with best ordinary single only if pip sacrifice <=3; never replace mixed finish. New explicit policy, not assumed identical to prior retention experiments. Same initialized deal per pair. Finish-first, not 101 match win; block winner unassigned. Global-ever-open, block allocation, loneZero provisional. Native gates pending; actual modules executed in isolated V8. Seat cohorts share seeds, not independent. No hidden-world regret or per-double effect measured. Historical totals unreconciled. Next: independently replicate this exact policy and stratify by actual intervention, then native gates. No live files or Actions changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Results (arms baseline/intervention):
```json
[
  {
    "seat": 0,
    "n": 300,
    "arms": [
      {
        "wins": 96,
        "turns": 7204,
        "blocks": 0,
        "minus": {
          "0": 69,
          "-10": 27
        },
        "startDoubles": 605,
        "endDoubles": 3,
        "meanPips": 4.51,
        "medianPips": 3
      },
      {
        "wins": 102,
        "turns": 7195,
        "blocks": 0,
        "minus": {
          "0": 75,
          "-10": 27
        },
        "startDoubles": 605,
        "endDoubles": 3,
        "meanPips": 4.363333333333333,
        "medianPips": 3
      }
    ],
    "gain": 7,
    "loss": 1,
    "changed": 22
  },
  {
    "seat": 1,
    "n": 300,
    "arms": [
      {
        "wins": 94,
        "turns": 7213,
        "blocks": 1,
        "minus": {
          "0": 81,
          "-10": 13
        },
        "startDoubles": 563,
        "endDoubles": 4,
        "meanPips": 5.523333333333333,
        "medianPips": 4
      },
      {
        "wins": 96,
        "turns": 7205,
        "blocks": 1,
        "minus": {
          "0": 83,
          "-10": 13
        },
        "startDoubles": 563,
        "endDoubles": 4,
        "meanPips": 5.496666666666667,
        "medianPips": 4
      }
    ],
    "gain": 3,
    "loss": 1,
    "changed": 9
  },
  {
    "seat": 2,
    "n": 300,
    "arms": [
      {
        "wins": 90,
        "turns": 7238,
        "blocks": 0,
        "minus": {
          "0": 75,
          "-10": 13,
          "-20": 2
        },
        "startDoubles": 632,
        "endDoubles": 8,
        "meanPips": 4.49,
        "medianPips": 3
      },
      {
        "wins": 92,
        "turns": 7228,
        "blocks": 0,
        "minus": {
          "0": 80,
          "-10": 11,
          "-20": 1
        },
        "startDoubles": 632,
        "endDoubles": 8,
        "meanPips": 4.413333333333333,
        "medianPips": 3
      }
    ],
    "gain": 3,
    "loss": 1,
    "changed": 21
  }
]
```

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let result=[];for(let seat=0;seat<3;seat++){let z={seat,n:0,arms:[{wins:0,pips:[],turns:0,blocks:0,minus:{},startDoubles:0,endDoubles:0},{wins:0,pips:[],turns:0,blocks:0,minus:{},startDoubles:0,endDoubles:0}],gain:0,loss:0,changed:0};for(let seed=65400000;seed<65400300;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let wins=[];for(let arm=0;arm<2;arm++){let m=z.arms[arm];let out=r.runRound(b,(o,s)=>{let base=st.chooseBy('min-hand-pips-orbit-v1',o,{seed,state:s});if(s.currentPlayer!==seat)return st.chooseBy('moderate-double-hold-orbit-v1',o,{seed,state:s});if(!arm||o.hand.length<4||o.hand.length>6||base.type==='mixed-finish')return base;let ds=o.hand.filter(t=>t[0]===t[1]),ss=o.hand.filter(t=>t[0]!==t[1]);if(ds.length<2||!ss.some(t=>ds.some(d=>t.includes(d[0]))))return base;let candidates=o.actions.filter(a=>a.type==='single');if(base.type!=='double-sequence'||!candidates.length)return base;let best=st.chooseBy('min-hand-pips-orbit-v1',{...o,actions:candidates},{seed,state:s});if(e.pipSum(base.tiles)-e.pipSum([best.tile])>3)return base;z.changed++;return best});if(out.outcome.kind==='unresolved')throw Error('unresolved');let win=out.outcome.kind==='finish'&&out.outcome.playerIndex===seat;wins.push(+win);m.wins+=+win;m.pips.push(e.pipSum(out.hands[seat]));m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;m.startDoubles+=b.hands[seat].filter(t=>t[0]===t[1]).length;m.endDoubles+=out.hands[seat].filter(t=>t[0]===t[1]).length}z.n++;z.gain+=+(wins[1]>wins[0]);z.loss+=+(wins[1]<wins[0])}for(let m of z.arms){m.meanPips=m.pips.reduce((a,b)=>a+b,0)/z.n;m.pips.sort((a,b)=>a-b);m.medianPips=(m.pips[149]+m.pips[150])/2;delete m.pips}result.push(z)}return result}
console.log(JSON.stringify(experiment(require),null,2));
```

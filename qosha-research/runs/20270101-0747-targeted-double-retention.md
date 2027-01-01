# 2027-01-01 07:47 Asia/Baku — targeted double retention pilot

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open; native gates pending. 300 subsequent-round 3x9 seeds 65400000..65400299, same focal seat seed%3, 1200 matched continuations across two opponent policies. Retain only when hand has 4–6 tiles, exactly two doubles and a connector touching exactly one, baseline chooses double sequence and a single is legal. No hidden information used. Baseline moderate-double-hold. Block allocation and loneZero unresolved; wins are empty-hand finishes, not match first place. No regret or full double/branch metrics; pilot only. Historical cumulative unreconciled. Next: independent holdout and isolate connector preservation from double retention; no promotion without evidence.

Results: {
  "deals": 300,
  "rows": {
    "moderate-double-hold": {
      "baseline": {
        "wins": 100,
        "turns": 7260,
        "blocks": 6,
        "minus": {
          "0": 76,
          "-10": 24
        },
        "changed": 0,
        "median": 3,
        "mean": 4.13
      },
      "retain": {
        "wins": 106,
        "turns": 7243,
        "blocks": 6,
        "minus": {
          "0": 81,
          "-10": 25
        },
        "changed": 13,
        "median": 3,
        "mean": 4.023333333333333
      }
    },
    "fast-doubles": {
      "baseline": {
        "wins": 143,
        "turns": 7289,
        "blocks": 16,
        "minus": {
          "0": 121,
          "-10": 22
        },
        "changed": 0,
        "median": 1,
        "mean": 2.1666666666666665
      },
      "retain": {
        "wins": 153,
        "turns": 7248,
        "blocks": 14,
        "minus": {
          "0": 130,
          "-10": 22,
          "-20": 1
        },
        "changed": 42,
        "median": 0,
        "mean": 2.06
      }
    }
  },
  "paired": {
    "moderate-double-hold": {
      "better": 6,
      "worse": 0
    },
    "fast-doubles": {
      "better": 11,
      "worse": 1
    }
  }
}

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Actual fetched modules executed in V8 CommonJS adapter, not native Node. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:0,rows:{},paired:{}};for(let opp of ['moderate-double-hold','fast-doubles']){let rows={};for(let policy of ['baseline','retain'])rows[policy]={wins:0,pips:[],turns:0,blocks:0,minus:{},changed:0};let better=0,worse=0;for(let seed=65400000;seed<65400300;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),f=seed%3, wins=[];for(let policy of ['baseline','retain']){let m=rows[policy];let out=r.runRound(s,(o,t)=>{let p=t.currentPlayer,a=st.chooseBy(p===f?'moderate-double-hold':opp,o,{seed,state:t});if(p!==f||policy==='baseline'||o.hand.length<4||o.hand.length>6||a.type!=='double-sequence')return a;let ds=o.hand.filter(v=>v[0]===v[1]);if(ds.length!==2)return a;let singles=o.hand.filter(v=>v[0]!==v[1]),shape=singles.some(v=>v.includes(ds[0][0])!==v.includes(ds[1][0]));if(!shape)return a;let alt=o.actions.filter(x=>x.type==='single');if(!alt.length)return a;m.changed++;return st.chooseBy('moderate-double-hold',{...o,actions:alt},{seed,state:t})});let win=out.outcome.kind==='finish'&&out.outcome.playerIndex===f;wins.push(win);m.wins+=+win;m.pips.push(e.pipSum(out.hands[f]));m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}better+=+(!wins[0]&&wins[1]);worse+=+(wins[0]&&!wins[1]);}for(let m of Object.values(rows)){m.pips.sort((a,b)=>a-b);m.median=(m.pips[149]+m.pips[150])/2;m.mean=m.pips.reduce((a,b)=>a+b,0)/300;delete m.pips}z.rows[opp]=rows;z.paired[opp]={better,worse};}z.deals=300;return z}
console.log(experiment(require));
```

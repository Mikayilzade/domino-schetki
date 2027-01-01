# 2027-01-01 23:47 Asia/Baku — three-double connector strata

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual fetched modules in V8 CommonJS adapter, native gates pending. 500 new seed deals 67900000..67900499, exactly three doubles after mandatory opening, all eligible focal seats. Baseline moderate-double-hold-orbit-v1 versus prefer ordinary singles while at least two doubles remain; immediate finish prioritized. Both opponents fast-doubles-orbit-v1. Connector count is ordinary tiles touching any initial own double, split at four (exploratory threshold). Matched seat outcomes, raw pips, median, turns, blocks, minus and discordant wins below. Seats within deal correlated; no calibrated probabilities or match scoring/regret. Block allocation and loneZero unresolved. Historical total unreconciled; this cohort 720 continuations. Next: independent holdout with mixed opponents and stratify by distinct double coverage rather than connector count. No live files or Actions changed.

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

```json
{
  "deals": 500,
  "eligible": 360,
  "rows": {
    "4+/baseline": {
      "n": 287,
      "wins": 188,
      "pips": 471,
      "turns": 6855,
      "blocks": 0,
      "minus": {
        "0": 152,
        "-10": 35,
        "-20": 1
      },
      "median": 0
    },
    "4+/hold": {
      "n": 287,
      "wins": 225,
      "pips": 349,
      "turns": 6674,
      "blocks": 5,
      "minus": {
        "0": 169,
        "-10": 53,
        "-20": 3
      },
      "gains": 51,
      "losses": 14,
      "median": 0
    },
    "0-3/baseline": {
      "n": 73,
      "wins": 57,
      "pips": 79,
      "turns": 1702,
      "blocks": 0,
      "minus": {
        "0": 46,
        "-10": 11
      },
      "median": 0
    },
    "0-3/hold": {
      "n": 73,
      "wins": 63,
      "pips": 52,
      "turns": 1650,
      "blocks": 0,
      "minus": {
        "0": 46,
        "-10": 16,
        "-30": 1
      },
      "gains": 8,
      "losses": 2,
      "median": 0
    }
  }
}
```

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');const z={deals:500,eligible:0,rows:{}};for(let seed=67900000;seed<67900500;seed++){const s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let p=0;p<3;p++){const ds=s.hands[p].filter(t=>t[0]===t[1]);if(ds.length!==3)continue;z.eligible++;const links=s.hands[p].filter(t=>t[0]!==t[1]&&t.some(n=>ds.some(d=>d[0]===n))).length;const group=links>=4?'4+':'0-3';const wins=[];for(const mode of ['baseline','hold']){const out=r.runRound(s,(o,t)=>{const base=st.chooseBy(t.currentPlayer===p?'moderate-double-hold-orbit-v1':'fast-doubles-orbit-v1',o,{seed,state:t});if(t.currentPlayer!==p||mode==='baseline')return base;const fin=o.actions.find(a=>(a.type==='single'?[a.tile]:a.tiles).length===o.hand.length);if(fin)return fin;if(o.hand.filter(x=>x[0]===x[1]).length<2)return base;const singles=o.actions.filter(a=>a.type==='single');return singles.length?st.chooseBy('moderate-double-hold-orbit-v1',{...o,actions:singles},{seed,state:t}):base;});const k=group+'/'+mode,m=z.rows[k]??={n:0,wins:0,pips:0,remainders:[],turns:0,blocks:0,minus:{}};const win=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;wins.push(+win);m.n++;m.wins+=+win;const pip=e.pipSum(out.hands[p]);m.pips+=pip;m.remainders.push(pip);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}const m=z.rows[group+'/hold'];m.gains=(m.gains||0)+ +(wins[1]>wins[0]);m.losses=(m.losses||0)+ +(wins[1]<wins[0]);}}for(const m of Object.values(z.rows)){m.remainders.sort((a,b)=>a-b);m.median=(m.remainders[Math.floor((m.n-1)/2)]+m.remainders[Math.floor(m.n/2)])/2;delete m.remainders;}return z}
console.log(experiment(require));
```

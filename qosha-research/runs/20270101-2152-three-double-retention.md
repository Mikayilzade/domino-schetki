# 2027-01-01 21:52 Asia/Baku — targeted three-double retention

Engine 0.5.3 / qosa-1.0.0. Actual six fetched modules executed in isolated V8 CommonJS adapter; native gates pending. Global-ever-open provisional; block allocation and loneZero unresolved. 300 subsequent-round seeds 66100000..66100299; focal seats selected by at least three doubles after mandatory opening. Matched baseline moderate-double-hold versus hold3 (prefer singles while holding >=3 doubles, immediate mixed or full double finish first); both opponents fast-doubles; orbit tie breaks. No hidden opponent information used. Pips and turns are sums, wins are first finishes only. Clustered exploratory cohort; no match ranking or regret. Cumulative historical total unreconciled. Next: compare coverage-aware retention on independent seeds, stratify by available target ends. No live files or Actions changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Results:
```json
{
  "deals": 300,
  "eligible": 280,
  "rows": {
    "baseline": {
      "n": 280,
      "wins": 207,
      "pips": 399,
      "turns": 6568,
      "blocks": 1,
      "minus": {
        "0": 176,
        "-10": 28,
        "-20": 3
      },
      "threeDouble": 0,
      "unresolved": 0,
      "median": 0
    },
    "hold3": {
      "n": 280,
      "wins": 222,
      "pips": 341,
      "turns": 6359,
      "blocks": 3,
      "minus": {
        "0": 171,
        "-10": 47,
        "-20": 4
      },
      "threeDouble": 0,
      "unresolved": 0,
      "median": 0
    }
  },
  "paired": {
    "gain": 30,
    "loss": 15
  }
}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),i=req('./initializer'),st=req('./strategy-runner');let z={deals:0,eligible:0,rows:{},paired:{gain:0,loss:0}};for(let mode of ['baseline','hold3'])z.rows[mode]={n:0,wins:0,pips:0,remainders:[],turns:0,blocks:0,minus:{},threeDouble:0,unresolved:0};for(let seed=66100000;seed<66100300;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});z.deals++;for(let p=0;p<3;p++){if(s.hands[p].filter(t=>t[0]===t[1]).length<3)continue;z.eligible++;let wins=[];for(let mode of ['baseline','hold3']){let m=z.rows[mode],seen=false;let out=r.runRound(s,(o,t)=>{let own=t.currentPlayer===p;let base=()=>st.chooseBy(own?'moderate-double-hold-orbit-v1':'fast-doubles-orbit-v1',o,{seed,state:t});if(!own)return base();let ds=o.hand.filter(v=>v[0]===v[1]);if(o.hand.length===3&&ds.length===3)seen=true;if(mode==='hold3'&&ds.length>=3){let finish=o.actions.find(a=>a.type==='mixed-finish'||(a.type==='double-sequence'&&a.tiles.length===o.hand.length));if(finish)return finish;let singles=o.actions.filter(a=>a.type==='single');if(singles.length)return st.chooseBy('moderate-double-hold-orbit-v1',{...o,actions:singles},{seed,state:t});}return base()});let w=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;wins.push(w);m.n++;m.wins+=+w;let pip=e.pipSum(out.hands[p]);m.pips+=pip;m.remainders.push(pip);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');m.unresolved+=+(out.outcome.kind==='unresolved');m.threeDouble+=+seen;if(w)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}z.paired.gain+=+(!wins[0]&&wins[1]);z.paired.loss+=+(wins[0]&&!wins[1]);}}for(let m of Object.values(z.rows)){m.remainders.sort((a,b)=>a-b);m.median=(m.remainders[Math.floor((m.n-1)/2)]+m.remainders[Math.floor(m.n/2)])/2;delete m.remainders;}return z}
console.log(experiment(require));
```

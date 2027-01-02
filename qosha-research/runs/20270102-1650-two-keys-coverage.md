# 2027-01-02 16:50 Asia/Baku — Two keys end coverage pilot

Engine 0.5.3 / qosa-1.0.0. Actual six fetched modules executed in isolated V8, not native gates. 500 subsequent-round seeds 66400000..66400499; focal seed%3, exactly two doubles and connector after opening. Arms 0 min-hand-pips, 1 retain doubles by discarding ordinary first, 2 same but with <=5 tiles maximize distinct own double numbers on active ends after ordinary placement, then min-hand-pips. Mixed finish priority inherited. Exploratory; global-ever-open provisional, block allocation/loneZero unresolved. Wins empty-hand only; pips/turns sums; shape counts decision visits, not independent deals. No match rank or regret. Cumulative unreconciled. Next: verify branch active property and compare coverage policy on independent seeds with paired contrasts; native gates remain pending. No live files or Actions changed.

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Results:
```json
{
  "deals": 500,
  "accepted": 195,
  "rows": {
    "fast-doubles": [
      {
        "n": 195,
        "wins": 72,
        "pips": 567,
        "turns": 4741,
        "blocks": 11,
        "minus": {
          "0": 58,
          "-10": 14
        },
        "shape": 0,
        "eligible": 0,
        "near": 0,
        "median": 2
      },
      {
        "n": 195,
        "wins": 113,
        "pips": 402,
        "turns": 4752,
        "blocks": 12,
        "minus": {
          "0": 108,
          "-10": 5
        },
        "shape": 10,
        "eligible": 0,
        "near": 0,
        "median": 0
      },
      {
        "n": 195,
        "wins": 113,
        "pips": 402,
        "turns": 4752,
        "blocks": 12,
        "minus": {
          "0": 108,
          "-10": 5
        },
        "shape": 9,
        "eligible": 0,
        "near": 0,
        "median": 0
      }
    ],
    "min-hand-pips": [
      {
        "n": 195,
        "wins": 62,
        "pips": 863,
        "turns": 4694,
        "blocks": 9,
        "minus": {
          "0": 48,
          "-10": 14
        },
        "shape": 1,
        "eligible": 0,
        "near": 0,
        "median": 3
      },
      {
        "n": 195,
        "wins": 95,
        "pips": 600,
        "turns": 4777,
        "blocks": 8,
        "minus": {
          "0": 89,
          "-10": 6
        },
        "shape": 8,
        "eligible": 0,
        "near": 0,
        "median": 1
      },
      {
        "n": 195,
        "wins": 95,
        "pips": 600,
        "turns": 4777,
        "blocks": 8,
        "minus": {
          "0": 89,
          "-10": 6
        },
        "shape": 7,
        "eligible": 0,
        "near": 0,
        "median": 1
      }
    ]
  },
  "witnesses": []
}
```

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:500,accepted:0,rows:{},witnesses:[]};for(let opp of ['fast-doubles','min-hand-pips']){let rows=z.rows[opp]=[0,1,2].map(()=>({n:0,wins:0,pips:0,turns:0,blocks:0,minus:{},rem:[],shape:0,eligible:0,near:0}));for(let seed=66400000;seed<66400500;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),p=seed%3,h=b.hands[p],ds=h.filter(t=>t[0]===t[1]);if(ds.length!==2||!h.some(t=>t[0]!==t[1]&&ds.some(d=>t.includes(d[0]))))continue;if(opp==='fast-doubles')z.accepted++;for(let mode=0;mode<3;mode++){let m=rows[mode],last;let out=r.runRound(b,(o,s)=>{let ctx={seed,state:s,player:s.currentPlayer,turns:s.turns};let a=st.chooseBy(s.currentPlayer===p?'min-hand-pips':opp,o,ctx);if(s.currentPlayer!==p)return a;let d=o.hand.filter(t=>t[0]===t[1]).map(t=>t[0]);let mixed=o.actions.find(x=>x.type==='mixed-finish');if(d.length===2&&o.hand.length===3){m.shape++;m.eligible+=+!!mixed}if(mode&&d.length===2&&!mixed){let choices=o.actions.filter(x=>x.type==='single'&&x.tile[0]!==x.tile[1]);if(choices.length){if(mode===2&&o.hand.length<=5){let score=x=>{let ends=Object.values(s.branchState.branches).filter(b=>b.active).map(b=>b.end);let j=ends.indexOf(x.from);if(j>=0)ends[j]=x.tile[0]===x.from?x.tile[1]:x.tile[0];return d.filter(v=>ends.includes(v)).length};let best=Math.max(...choices.map(score));choices=choices.filter(x=>score(x)===best)}a=st.chooseBy('min-hand-pips',{...o,actions:choices},ctx)}}last=JSON.parse(JSON.stringify({hand:o.hand,branches:s.branchState.branches,opened:[...s.openingState.openedNumbers],action:a}));return a});m.n++;let win=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;m.wins+=+win;let v=e.pipSum(out.hands[p]);m.pips+=v;m.rem.push(v);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win){m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;if(out.outcome.minus===-20)z.witnesses.push({seed,opp,mode,last})}}}for(let m of rows){m.rem.sort((a,b)=>a-b);m.median=(m.rem[Math.floor((m.n-1)/2)]+m.rem[Math.floor(m.n/2)])/2;delete m.rem}}return z}
console.log(experiment(require));
```

# 2026-12-29 10:46 Asia/Baku — reachable two-key finish

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual fetched modules in isolated V8 adapter, native gates not run. 400 matched subsequent-round seeds 62910000..62910399, previousWinnerIndex=seed%3, two all-seat policies. Count reachable decision snapshots (not independent observations) with hand {1-x,x-x,y-y}; test immediate mixed finish on actual dispatcher, without changing baseline trajectory. Not a causal retention comparison. No match scoring, block allocation, loneZero or regret inference. Historical 180000 separate; all-time total unreconciled. Next: matched intervention at earlier four-tile positions, compare retention and disposal. No live files or Actions changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Results:
```json
{
  "deals": 400,
  "positions": 0,
  "eligible": 0,
  "finish": 0,
  "examples": [],
  "byPolicy": {
    "moderate-double-hold": {
      "positions": 2,
      "eligible": 0,
      "finish": 0
    },
    "fast-doubles": {
      "positions": 1,
      "eligible": 0,
      "finish": 0
    }
  }
}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),i=req('./initializer'),st=req('./strategy-runner');let z={deals:0,positions:0,eligible:0,finish:0,examples:[],byPolicy:{}};for(const policy of ['moderate-double-hold','fast-doubles']){let m=z.byPolicy[policy]={positions:0,eligible:0,finish:0};for(let seed=62910000;seed<62910400;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!s.outcome&&s.turns<200){let p=s.currentPlayer,h=s.hands[p],ds=h.filter(d.isDouble),nd=h.filter(t=>!d.isDouble(t));if(h.length===3&&ds.length===2&&nd.length===1&&nd[0].includes(1)&&nd[0].some(x=>x!==1&&ds.some(t=>t[0]===x))){m.positions++;let a=d.actionsForHand(s.branchState,s.openingState,h).find(a=>a.type==='mixed-finish');if(a){m.eligible++;let q=r.stepRound(s,()=>a);if(q.outcome?.minus!==-20)throw Error('bad finish');m.finish++;if(z.examples.length<4)z.examples.push({seed,policy,p,hand:h,ends:s.branchState.branches,opened:[...s.openingState.openedNumbers]})}}s=r.stepRound(s,(o,t)=>st.chooseBy(policy,o,{seed,turns:t.turns,player:p,state:t}));}}}z.deals=400;return z}
console.log(experiment(require));
```

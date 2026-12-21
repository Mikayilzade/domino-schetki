# 2026-12-21 20:48 Asia/Baku — three-lock preparation pilot

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched modules in V8 adapter. 1000 subsequent-round seeds 62120000..62120999, previous winner seat 0, moderate-double-hold all seats. Scan reachable prefixes, evaluate each ordinary preparation move with three doubles and two singles; universally branch over both opponents' legal replies with actual fixed hands, require immediate mixed −30 on return. Perfect-information certificate only, not public guarantee. No native gates, match ranking or block allocation. No aggregate cumulative total reconciled. Results:

```json
{"deals":1000,"positions":1,"immediate":1,"prep":24,"actions":4,"robust":0,"examples":[]}
```

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Next: condition hidden worlds on observed passes and compare preparation choices on matched worlds. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),d=req('./turn-dispatcher'),i=req('./initializer'),st=req('./strategy-runner');let z={deals:0,positions:0,immediate:0,prep:0,actions:0,robust:0,examples:[]};for(let seed=62120000;seed<62121000;seed++){let s=i.initializeThreePlayerRoundFromDeal({...e.dealThreeByNine(seed),previousWinnerIndex:0});if(!s.branchState) {if(s.state)s=s.state;else throw Error(JSON.stringify(s).slice(0,300))}z.deals++;let choose=(o,t)=>st.chooseBy('moderate-double-hold',o,{seed,turns:t.turns,player:t.currentPlayer});while(!s.outcome){let p=s.currentPlayer,h=s.hands[p],o=d.turnOptions(s.branchState,s.openingState,h,s.stock);if(h.length===4&&h.filter(t=>t[0]===t[1]).length===3){z.positions++;z.immediate+=+o.actions.some(a=>a.type==='mixed-finish'||a.type==='double-sequence'&&a.numbers.length===3)}if(h.length===5&&h.filter(t=>t[0]===t[1]).length===3){z.prep++;for(let a of o.actions.filter(a=>a.type==='single')){z.actions++;let q=r.stepRound(s,()=>a);function good(t){if(t.outcome)return false;if(t.currentPlayer===p)return d.turnOptions(t.branchState,t.openingState,t.hands[p],t.stock).actions.some(x=>x.type==='mixed-finish'&&x.numbers.length===3);let opts=d.turnOptions(t.branchState,t.openingState,t.hands[t.currentPlayer],t.stock);return (opts.actions.length?opts.actions:[null]).every(x=>good(r.stepRound(t,()=>x)))}if(good(q)){z.robust++;if(z.examples.length<3)z.examples.push({seed,p,hand:h,ends:e.SIDES.map(k=>s.branchState.branches[k].end),action:a})}}}s=r.stepRound(s,choose)}}return z}
console.log(experiment(require));
```

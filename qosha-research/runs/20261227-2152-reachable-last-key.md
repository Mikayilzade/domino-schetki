# 2026-12-27 21:52 Asia/Baku — reachable last-key incidence

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in V8 CommonJS adapter. 1000 matched new seeds 62640000..62640999, subsequent-round initializer, homogeneous min-hand-pips versus moderate-double-hold. Count actual decision turns with mixed finish available, whether selected; no hidden information required for detection. Native gates not executed; no match ranking, calibrated probabilities, regret or pip metrics. Historical cumulative total unreconciled. No live files or Actions changed. Next: examine missed immediate finishes if any, otherwise compare preparation from two ordinary tiles on matched hidden allocations.

Results: `{"deals":1000,"rows":{"min-hand-pips":{"rounds":1000,"eligible":[0,183,3,0,0],"chosen":[0,183,3,0,0],"missed":[0,0,0,0,0],"blocks":34,"turns":23967,"examples":[]},"moderate-double-hold":{"rounds":1000,"eligible":[0,173,6,0,0],"chosen":[0,173,6,0,0],"missed":[0,0,0,0,0],"blocks":27,"turns":24340,"examples":[]}}}`.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:1000,rows:{}};for(let policy of ['min-hand-pips','moderate-double-hold']){let m=z.rows[policy]={rounds:0,eligible:[0,0,0,0,0],chosen:[0,0,0,0,0],missed:[0,0,0,0,0],blocks:0,turns:0,examples:[]};for(let seed=62640000;seed<62641000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){q=r.stepRound(q,(opts,state)=>{let a=st.chooseBy(policy,opts,{seed,state});let fs=opts.actions.filter(x=>x.type==='mixed-finish');if(fs.length){let n=fs[0].numbers.length;m.eligible[n]++;if(a?.type==='mixed-finish')m.chosen[n]++;else{m.missed[n]++;if(m.examples.length<4)m.examples.push({seed,hand:opts.hand,ends:e.SIDES.map(s=>state.branchState.branches[s].end),chosen:a,finish:fs[0]})}}return a});}m.rounds++;m.blocks+=+(q.outcome?.kind==='block');m.turns+=q.turns;}}return z}
console.log(experiment(require));
```

# 2026-12-21 05:48 Asia/Baku — mixed finish opportunity holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open; 3×9. Fixed seat policies moderate hold / fast doubles / closed branch control, orbit-v1. New seeds 621054800–621055799. Count acting positions with a legal full double or mixed finish, grouped by maximum number of doubles. Not a matched strategy comparison; seat effects confounded. Native gates, block allocation and loneZero unresolved; raw pips only. No hidden worlds or regret. Next: compare immediate maximum-minus selection against baseline on identical deals, and record missed opportunities by action type. No live files or Actions changed.

Actual V8 adapter output:
```json
{"deals":1000,"positions":21888,"opportunities":{"1":178,"2":5},"wins":{"0":331,"1":198,"2":464},"minus":{"0":810,"-10":178,"-20":5},"pips":{"0":4836,"1":6278,"2":2956},"turns":{"total":25165},"blocks":{"finish":993,"block":7},"rounds":1000}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req("./engine"),d=req("./turn-dispatcher"),r=req("./round-driver"),i=req("./initializer"),st=req("./strategy-runner");let z={deals:1000,positions:0,opportunities:{},wins:{},minus:{},pips:{},turns:{},blocks:{},rounds:0};for(let seed=621054800;seed<621055800;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!s.outcome){s=r.stepRound(s,(o,t)=>{z.positions++;let a=o.actions.filter(a=>a.type==="mixed-finish"||a.type==="double-sequence"&&a.tiles.length===o.hand.length);if(a.length){let k=Math.max(...a.map(x=>x.numbers.length));z.opportunities[k]=(z.opportunities[k]||0)+1;}return st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][t.currentPlayer]+"-orbit-v1",o,{seed,state:t,turns:t.turns,player:t.currentPlayer});});}z.rounds++;let out=s.outcome;z.blocks[out.kind]=(z.blocks[out.kind]||0)+1;if(out.kind==="finish"){z.wins[out.playerIndex]=(z.wins[out.playerIndex]||0)+1;z.minus[out.minus]=(z.minus[out.minus]||0)+1;}for(let p=0;p<3;p++)z.pips[p]=(z.pips[p]||0)+e.pipSum(s.hands[p]);z.turns.total=(z.turns.total||0)+s.turns;}return z}
console.log(experiment(require));
```

# 2026-12-29 12:46 Asia/Baku — two-key retention pilot

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed via isolated V8 CommonJS adapter. Native validation gates not run. 1000 matched subsequent-round seeds 62912000..62912999, 2000 rounds, hero next clockwise after starter, previous winner seed%3. Baseline moderate-double-hold for all; intervention protects two or more complete {1-x,x-x} pairs if another legal action exists, except immediate mixed finish. Opening followup default. Results (pips and turns are sums; win is empty-hand finish, block winner unresolved):

```json
[
  {
    "deals": 1000,
    "win": 322,
    "pips": 4152,
    "turns": 24332,
    "block": 32,
    "minus": {
      "0": 249,
      "-10": 72,
      "-20": 1
    },
    "late": 4,
    "lateFinish": 0,
    "overrides": 0,
    "median": 3
  },
  {
    "deals": 1000,
    "win": 323,
    "pips": 4162,
    "turns": 24298,
    "block": 34,
    "minus": {
      "0": 252,
      "-10": 70,
      "-20": 1
    },
    "late": 4,
    "lateFinish": 0,
    "overrides": 96,
    "median": 3
  }
]
```

Exploratory only; no calibrated hidden-world probabilities, full validation, starting/ending double breakdown or decision regret. Historical 180000 separate; all-time total unreconciled. Next: compare a less restrictive policy protecting only doubles, and stratify paired outcomes on actual overrides. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(e,d,r,i,s){
const out=[];for(const retain of [false,true]){let z={deals:1000,win:0,pips:0,turns:0,block:0,minus:{},late:0,lateFinish:0,overrides:0};let ps=[];
for(let seed=62912000;seed<62913000;seed++){let st=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let hero=(st.starter+1)%3;
while(!st.outcome&&st.turns<200){st=r.stepRound(st,(o,q)=>{let a=s.chooseBy("moderate-double-hold",o,{seed,turns:q.turns,player:q.currentPlayer,state:q});if(q.currentPlayer!==hero)return a;let h=o.hand;let keys=h.filter(t=>t[0]===t[1]&&t[0]!==1&&h.some(u=>u[0]!==u[1]&&u.includes(1)&&u.includes(t[0]))).map(t=>t[0]);if(h.length===3&&h.filter(d.isDouble).length===2&&h.some(t=>!d.isDouble(t)&&t.includes(1))){z.late++;if(o.actions.some(t=>t.type==="mixed-finish"))z.lateFinish++}
if(retain&&keys.length>=2&&a.type!=="mixed-finish"){let protectedTile=t=>keys.some(x=>t.includes(x)&&(d.isDouble(t)||t.includes(1)));let safe=o.actions.filter(b=>!(b.tiles||[b.tile]).some(protectedTile));if(safe.length&&(a.tiles||[a.tile]).some(protectedTile)){z.overrides++;a=s.chooseBy("moderate-double-hold",{...o,actions:safe},{seed,turns:q.turns,player:q.currentPlayer,state:q})}}return a})}
if(!st.outcome)throw Error("limit");let p=e.pipSum(st.hands[hero]);ps.push(p);z.pips+=p;z.turns+=st.turns;z.block+=+(st.outcome.kind==="block");if(st.outcome.playerIndex===hero){z.win++;let k=st.outcome.minus;z.minus[k]=(z.minus[k]||0)+1}}
ps.sort((a,b)=>a-b);z.median=(ps[499]+ps[500])/2;out.push(z)}return out}
console.log(experiment(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'),require('./strategy-runner')));
```

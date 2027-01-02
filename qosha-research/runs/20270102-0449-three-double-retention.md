# 2027-01-02 04:49 Asia/Baku — three-double retention, fixed seat

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in isolated V8 CommonJS adapter, not native validation. 500 subsequent-round deals, seeds 42000000..42000499, previousWinnerIndex=seed%3. Accept exactly three doubles in seat 0 AFTER initialization (103 deals); both arms same initialized state. All seats min-hand-pips, treatment seat 0 prioritizes finish, otherwise singles when holding >=3 doubles and a single is legal. 206 full rounds. Baseline 45/103 wins, treatment 65/103; total seat-0 remaining pips 330 vs 178 (mean 3.20 vs 1.73); turns 2473 vs 2410; blocks 3 vs 2; seat-0 minus -10 11 vs 13, -20/-30/-40 zero in both. Paired neither/treatment-only/base-only/both = 29/29/9/36. Exploratory, fixed seat and one opponent policy, not match first place. No hidden worlds or regret; median not measured. Native gates not run; block allocation and loneZero unresolved. Historical total unreconciled. Practical candidate: with three doubles, prefer legal ordinary stone unless immediate finish; no evidence of -30 benefit yet. Next: independent seed holdout and rotate seat, compare against fast-doubles opponents; validate gates before promotion. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),i=require('./initializer'),rdriver=require('./round-driver'),s=require('./strategy-runner');
let z={deals:0,accepted:0,base:{},hold:{},paired:[0,0,0,0]};
for(let seed=42000000;seed<42000500;seed++){
let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});if(b.kind!=='ready')continue;z.deals++;
if(b.hands[0].filter(t=>t[0]===t[1]).length!==3)continue;z.accepted++;let wins=[];
for(let mode of ['base','hold']){let q=z[mode];let out=rdriver.runRound(b,(o,state)=>{
let opts=o;if(mode==='hold'&&state.currentPlayer===0){let f=o.actions.filter(a=>a.type==='mixed-finish'||(a.tiles||[a.tile]).length===o.hand.length);let singles=o.actions.filter(a=>a.type==='single');if(f.length)opts={...o,actions:f};else if(singles.length&&o.hand.filter(t=>t[0]===t[1]).length>=3)opts={...o,actions:singles}}
return s.chooseBy('min-hand-pips',opts,{seed,state,turns:state.turns,player:state.currentPlayer})});
let w=out.outcome.playerIndex===0;wins.push(+w);q.wins=(q.wins||0)+ +w;q.pips=(q.pips||0)+out.outcome.remainders[0];q.turns=(q.turns||0)+out.turns;q.blocks=(q.blocks||0)+ +(out.outcome.kind==='block');if(w)q[out.outcome.minus]=(q[out.outcome.minus]||0)+1;}
z.paired[2*wins[0]+wins[1]]++}
console.log(z);
```

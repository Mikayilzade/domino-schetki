# 2026-12-23 00:48 Asia/Baku — P01 opponent-policy sensitivity

Engine 0.5.3 / qosa-1.0.0; actual fetched modules in V8 CommonJS adapter. Native gates pending; opening models provisional, blocks unscored. Systematic lexicographic subsample indices 0,13,...12857 (990 of 12870 snapshot allocations), seeds 62122000+index, not independent random deals. 17,820 matched continuations (3 opponent policies × 3 models × 2 own policies × 990). Includes certified worlds; no choice conditioning. Empty-hand finish, not match win. No new full deals; all-time total unreconciled.

Rows below: base/rescue wins, blocks, total remaining pips, total turns, median pips, paired gains/losses. Minus -40 = 240 in every cell; -20/-30 absent. -10 counts listed separately.

| Opponent | Model | Wins | Blocks | Pips | Turns | Median | Gain/loss | -10 |
|---|---|---|---|---|---|---|---|---|
| fast-doubles and min-hand-pips (identical aggregates, each separately executed) | current |371/388|619/602|6670/5179|17563/18424|7/6|81/64|41/44|
| same | first |279/370|711/620|11108/7509|14480/16758|13/6|95/4|35/35|
| same | last |287/378|703/612|10967/7227|14764/17131|13/6|98/7|35/35|
| random-legal | current |386/416|603/574|5482/5703|17132/17709|7/6|85/55|45/40|
| random-legal | first |282/320|708/670|8486/7731|15439/16610|11/6|41/3|31/31|
| random-legal | last |301/347|689/643|8045/7290|15854/17013|7/6|49/3|31/31|

Finding: rescue improves finish rate in all tested cells, but current-model random opponents increase mean remainder (5.54 to 5.76); current-model fast/min-pips improvement only 1.72 percentage points, much smaller than previous closed-branch-control exhaustive comparison. Do not claim universal advantage. Systematic sample may be biased; no sampling CI. Next: exhaustive opponent-policy comparison, stratify certificate failures, then evaluate public pass-conditioned rescue and pip-aware tie-break. No live files or Actions changed.

Reproduction: from simulator directory, run following function for each opponent string fast-doubles, min-hand-pips, random-legal. Source unchanged from previous RESULTS checkpoint.

```js
for(const opponent of ["fast-doubles","min-hand-pips","random-legal"]){console.log(opponent, (function(){

const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),st=require('./strategy-runner'),l=require('./branch-side-full-round'),c=require('./branch-current-full-round');
const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!['1-1','1-4','1-5'].includes(e.tileKey(t)));
function experiment(){let z={worlds:0,rows:{}};const models=["current","first","last"];let orig=st.chooseBy,selected;st.chooseBy=(...a)=>selected(...a);
function run(h,model,rescue,seed){let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h,pool.filter(t=>!h.includes(t))],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};s=model==="current"?c.currentInit(s):l.localInit(s);let k=0,plan=["0-1","0-6","1-6","1-2","1-3"];while(!s.outcome&&s.turns<200){selected=(name,o,ctx)=>{if(s.currentPlayer===0){if(k<plan.length){let x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);if(x){k++;return x}k=plan.length}if(rescue){let f=o.actions.find(x=>x.type==="mixed-finish"||(x.type==="double-sequence"&&x.tiles.length===s.hands[0].length));if(f)return f;let ds=new Set(s.hands[0].filter(x=>x[0]===x[1]).map(x=>x[0]));let ss=o.actions.filter(x=>x.type==="single");if(ss.length&&ds.size>=2){let score=x=>new Set(e.SIDES.filter(side=>s.branchState.branches[side].active).map(side=>side===x.side?x.to:s.branchState.branches[side].end).filter(n=>ds.has(n))).size;return ss.slice().sort((x,y)=>score(y)-score(x))[0]}}}return orig(s.currentPlayer===0?"moderate-double-hold":opponent,o,ctx)};if(model==="current")c.currentStep(s,"fast-doubles",{seed,rotation:0});else l.localStep(s,"fast-doubles",model,{seed,rotation:0});}if(!s.outcome)throw Error("unresolved");return {win:+(s.outcome.kind==="finish"&&s.outcome.playerIndex===0),minus:s.outcome.minus,block:+(s.outcome.kind==="block"),pips:e.pipSum(s.hands[0]),turns:s.turns}}
for(let m of models)z.rows[m]={base:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},rescue:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},gain:0,loss:0};try{for(let idx=0;idx<allocations.length;idx+=13){let seed=62122000+idx,h=allocations[idx];z.worlds++;for(let m of models){let a=run(h.slice(0,8),m,false,seed),b=run(h.slice(0,8),m,true,seed),q=z.rows[m];q.gain+=+(b.win&&!a.win);q.loss+=+(a.win&&!b.win);for(let [key,x] of [["base",a],["rescue",b]]){let t=q[key];t.wins+=x.win;t.blocks+=x.block;t.pips+=x.pips;t.turns+=x.turns;t.rem.push(x.pips);if(x.win)t.minus[x.minus]=(t.minus[x.minus]||0)+1}}}}finally{st.chooseBy=orig}for(let q of Object.values(z.rows))for(let t of [q.base,q.rescue]){t.rem.sort((a,b)=>a-b);t.median=(t.rem[Math.floor((t.rem.length-1)/2)]+t.rem[Math.floor(t.rem.length/2)])/2;delete t.rem}return z}
const allocations=[];function walk(i,h){if(h.length===8){allocations.push([...h,...pool.filter(t=>!h.includes(t))]);return}for(let j=i;j<=pool.length-8+h.length;j++)walk(j+1,[...h,pool[j]])}walk(0,[]);return experiment();


})());}
```

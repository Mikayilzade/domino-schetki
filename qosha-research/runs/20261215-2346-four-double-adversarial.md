# 2026-12-15 23:46 Asia/Baku — adversarial four-double witness
Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9, global-ever-open provisional. One existing constructed deal seed 61513005, opening fixed to 1-4. Actual fetched modules executed in isolated V8 CommonJS adapter. Perfect-information existential seat 0 vs universal coalition of seats 1/2; no probabilistic policy. Exact AND/OR search with short circuit, memoization, no heuristic pruning except loss of required four doubles. All three initial opponent choices permit seat 0 to force −40: 1-5 on left/right/down. 39 nonterminal states, 39 subsequent edges, 3 terminal evaluations (root edges excluded). No new random deals, no probability or general strategy estimate. Previous constructed cohort 6 deals/8023 beam states and 33 replays remains separate. Native gates not run; block allocation and loneZero unused. Fixed opening and global rule assumption are essential; perfect information is not a real-game policy. Next: test every legal opening follow-up and extract a public-information strategy certificate; compare branch alternatives. No live PWA or Actions changes.

Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; initializer 2fad29e516454580ec9a06115354e9866f3096e6; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203.

Reproduction (run from simulator directory):
```js
const e=require('./engine'),d=require('./turn-dispatcher'),i=require('./initializer'),r=require('./round-driver');
const hands=[[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],[[1,1],[0,2],[4,5],[2,6],[0,5],[5,6],[3,5],[1,4],[2,5]],[[4,6],[0,0],[6,6],[3,6],[3,4],[1,5],[0,4],[2,3],[0,3]]],stock=[[2,4]];
const s=i.initializeThreePlayerRoundFromDeal({hands,stock,chooseFollowup:cs=>cs.find(x=>x.to===4)});
let memo=new Map(),visits=0,edges=0,term=0;
function solve(s){if(s.outcome){term++;return s.outcome.kind==='finish'&&s.outcome.playerIndex===0&&s.outcome.minus===-40}
if(s.hands[0].filter(t=>t[0]===t[1]).length<4)return false;
const k=JSON.stringify([s.hands,e.SIDES.map(x=>s.branchState.branches[x]),[...s.openingState.openedNumbers].sort(),s.currentPlayer,s.consecutivePasses]);if(memo.has(k))return memo.get(k);visits++;
if(visits>200000)throw Error('budget');
const p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);let actions=o.actions.length?o.actions:[null],v=p!==0;
for(const a of actions){edges++;const q=solve(r.stepRound(s,()=>a));if(p===0?q:!q){v=q;break}}
memo.set(k,v);return v}
const o=d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock);
const roots=o.actions.map(a=>({action:{type:a.type,tile:a.tile,side:a.side,numbers:a.numbers},forced:solve(r.stepRound(s,()=>a))}));
console.log({roots,forced:roots.every(x=>x.forced),visits,edges,term,memo:memo.size});
```

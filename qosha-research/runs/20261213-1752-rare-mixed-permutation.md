# Rare mixed-finish branch permutation regression

2026-12-13 17:52 Asia/Baku. Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Global-ever-open provisional; block allocation and loneZero unresolved. One replayed 3x9 later-round deal (seed 61216868), ordinary-first exploration from rare-mixed-finish-search-20261213.js, plus one synthetic kernel fixture. No new strategy deals, no hidden worlds, no win-rate estimate. All 24 side permutations per fixture; every mixed action forced through round driver. Synthetic -40 does not establish reachability. V8 connector-loaded CommonJS execution, repeated identically; native gates not run. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, round driver fbaad78865adbddde1ea6651e6a501dc0bde3203, initializer 2fad29e516454580ec9a06115354e9866f3096e6, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18.

Result: `{"seed":61216868,"positions":2,"permutations":48,"actions":720,"checks":2932,"minus":{"-30":144,"-40":576},"synthetic40":576}`.

Next: search for a reachable mixed -40 witness, then replay under side permutations. No live PWA or Actions changes. Historical and diagnostic counts separate. Reproduce from simulator directory:

```js
function audit(require){
const e=require('./engine'),d=require('./turn-dispatcher'),rd=require('./round-driver'),init=require('./initializer');
const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));
const sides=e.SIDES, ps=perm(sides), result={seed:61216868,positions:0,permutations:0,actions:0,checks:0,minus:{},synthetic40:0};
const ck=(v,m)=>{result.checks++;if(!v)throw Error(m)};
const key=a=>a.type+':'+(a.side||'')+':'+(a.tile?e.tileKey(a.tile):'')+':'+(a.numbers||[]).join(',');
let s=init.initializeThreePlayerRound({seed:result.seed,previousWinnerIndex:result.seed%3}),z=e.mixSeed32(result.seed^54321)||1;
while(s.turns<17&&!s.outcome){const opts=d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock);z^=z<<13;z^=z>>>17;z^=z<<5;const u=(z>>>0)/4294967296;const ordinary=opts.actions.filter(a=>a.type==='single'||a.type==='mixed-finish');const pool=ordinary.length?ordinary:opts.actions;s=rd.stepRound(s,()=>pool[Math.floor(u*pool.length)]);}
ck(s.turns===17&&!s.outcome,'witness replay');ck(s.currentPlayer===0,'seat');
function checkState(s,k){const h=s.hands[s.currentPlayer], orig=d.mixedFinishActions(s.branchState,s.openingState,h);ck(orig.length>0,'missing mixed');result.positions++;
for(const p of ps){const map=Object.fromEntries(sides.map((x,i)=>[x,p[i]]));const b={center:s.branchState.center,branches:Object.fromEntries(sides.map(x=>[map[x],{...s.branchState.branches[x]}]))};const state={...s,branchState:b};const actual=d.mixedFinishActions(b,s.openingState,h);const expected=orig.map(a=>key({...a,side:map[a.side]})).sort();ck(JSON.stringify(actual.map(key).sort())===JSON.stringify(expected),'action equivariance');result.permutations++;
for(const a of actual){const n=rd.stepRound(state,()=>a);ck(n.outcome?.kind==='finish'&&n.outcome.minus===-10*k&&n.outcome.playerIndex===s.currentPlayer,'minus');ck(n.hands[s.currentPlayer].length===0,'empty');ck(n.outcome.remainders.every((v,i)=>v===(i===s.currentPlayer?0:e.pipSum(s.hands[i]))),'remainder');ck(n.branchState.branches[a.side].end===a.to,'endpoint');result.actions++;result.minus[-10*k]=(result.minus[-10*k]||0)+1;if(k===4)result.synthetic40++;}
}}
checkState(s,3);
// Constructed kernel fixture, not claimed reachable: four distinct closed ends after 1-5.
const b=e.createBranchState([1,1]);[1,2,3,4].forEach((n,i)=>b.branches[sides[i]].end=n);
checkState({branchState:b,openingState:e.createOpeningState([1]),hands:[[[1,5],[2,2],[3,3],[4,4],[5,5]],[[0,0]],[[6,6]]],stock:[],currentPlayer:0,turns:0,consecutivePasses:0,outcome:null},4);
return result;
}
console.log(audit(require));
```

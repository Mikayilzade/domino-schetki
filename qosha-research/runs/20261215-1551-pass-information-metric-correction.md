# 2026-12-15 15:51 Asia/Baku — pass-information held-out comparison and metric correction

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9, provisional global-ever-open/current-only. Actual 12 fetched CommonJS modules executed in isolated V8 adapter; native gates not executed. 100 deal seeds 1633000..1633099; 41 eligible common-action divergence positions, 24 selected with pass history, 21 retained. 3194 distinct candidate-model continuations (memoized across arms). 11 retained positions rejected allocations; 10 did not. Equal training counts, identical compatible test worlds, disjoint train/test keys checked by exclusion. Training arms may overlap each other. Hash-ranked allocations, no opponent choice likelihood. Selection minimizes worst model regret for raw remainder minus own earned finish bonus; same continuation policy (default closed-branch-control action-orbit) and allocation seed in both arms.

**Metric correction:** model-agreement-common-world-regret-node.js metrics() explicitly sets minus only when outcome.playerIndex === focal. Its minusRisk and minusLoss are focal own minus frequency and positive magnitude, NOT opponent-minus risk. The 13:52 report (and 12:53 audit interpretation if used as opponent risk) must be read accordingly; penalizing minusRisk actually penalized own bonus. The 11:52 independent runner's metric is not reclassified without inspecting its implementation. This run uses minusLoss as own benefit, not opponent threat. Do not use prior 13:52 penalty recommendations as defensive advice.

Result: conditioning changed only 1/21 selected actions (1/11 rejecting positions). On seed 1633070, held-out global remainder 0 -> 0.833333, current 16.333333 -> 19.416667; global first finish 1 -> 0.833333. All other paired outcomes identical. Mean position-weighted remainder difference +0.03968 global and +0.14683 current; approximate normal paired 95% intervals [-0.0381,0.1175] and [-0.1410,0.4346] respectively (one nonzero pair, not reliable inference). No own bonus change. No evidence of practical improvement in this small selected cohort; not evidence that pass information is useless. Opponent minus, match first place, median, length and block allocation not measured. Prior recent subtotal 360 deals/9814 continuations; now 460/13008 across different estimands, not pooled; legacy separate.

Reproduction from simulator directory:
```js
const a=require('./model-agreement-common-world-regret-node'),p=require('./pass-history-conditioned-common-world-audit');
const cohort=a.collectAgreementStates(1633000,100);
const selected=a.selectStates(cohort.disagreementCandidates.filter(x=>x.commonActionCount>=2&&x.passHistory?.length),24);
let rows=[],rollouts=0;
for(const s of selected){
 const w=p.sampleComparisonWorlds(s,48);if(w.conditioned.length<8)continue;
 const n=Math.min(12,Math.floor(w.conditioned.length/3));
 const test=w.conditioned.slice(-n),tk=new Set(test.map(x=>x.key));
 const cond=w.conditioned.filter(x=>!tk.has(x.key)).slice(0,n),ctrl=w.control.filter(x=>!tk.has(x.key)).slice(0,n);
 if(ctrl.length!==n||cond.length!==n)continue;
 const memo=new Map();
 function calc(ws){return s.commonActionKeys.map(key=>{const sums=[0,0,0,0,0,0];for(const world of ws){
 const k=world.key+'#'+key;let pair=memo.get(k);
 if(!pair){pair=[a.simulateGlobal(s,world,key),a.simulateCurrent(s,world,key)];memo.set(k,pair);rollouts+=2;}
 for(const [i,x] of pair.entries()){if(x.outcomeKind==='unresolved')throw Error('unresolved');sums[i]+=x.remainder;sums[i+2]+=x.minusLoss;sums[i+4]+=+x.focalFirst;}
 }return {key,v:sums.map(x=>x/ws.length)};});}
 const c=calc(ctrl),d=calc(cond),t=calc(test);
 function pick(tr){const val=(x,i)=>x.v[i]-x.v[i+2];const best=[0,1].map(i=>Math.min(...tr.map(x=>val(x,i))));return tr.slice().sort((x,y)=>Math.max(...best.map((b,i)=>val(x,i)-b))-Math.max(...best.map((b,i)=>val(y,i)-b))||x.key.localeCompare(y.key))[0].key;}
 const ck=pick(c),dk=pick(d);rows.push({seed:s.seed,n,rejected:w.stats.rejectedPass,changed:ck!==dk,control:t.find(x=>x.key===ck).v,conditioned:t.find(x=>x.key===dk).v});
}
console.log({rollouts,rows});
```

Retained seeds: 1633089,1633076,1633053,1633059,1633038,1633016,1633088,1633084,1633022,1633070,1633017,1633020,1633090,1633027,1633033,1633002,1633023,1633097,1633093,1633001,1633013.

Next: add explicit ownMinus and opponentMinus fields with terminal fixtures for both seats/models, preserve legacy metrics for replay, then rerun penalty sensitivity. Native validation and physical branch rules remain unresolved. No live PWA or Actions changes.

# 2026-12-15 13:52 Asia/Baku — disjoint pass-compatible allocation holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9, provisional global-ever-open and current-only. Actual fetched CommonJS modules executed in V8 adapter; native gates not run. 80 unique deals seeds 1632000..1632079; 80 first divergences, 36 with >=2 common actions, 20 selected with pass history, 17 retained with >=8 joint-compatible worlds. Exact enumeration, deterministic hash rank, first half train and second half test (disjoint allocation keys by sampler contract), 204 worlds each. 2832 candidate-model continuations. Existing audit continuation profiles and allocation-hash seeds shared across actions. No choice likelihood, block allocation or loneZero scoring. Selection uses public snapshot and pass history, not actual hidden hands. Baseline minimizes global training raw pips; robust minimizes max model-specific training regret for loss = remainder + penalty * opponent-minus indicator; penalties 0,10,20, lexical action key ties. All candidates evaluated on test for audit, but selection uses training only.

Position-weighted test means [global remainder,current remainder,global opponent-minus risk,current risk,global first finish,current first finish]:
- global baseline: [5.294118,13.553922,0.009804,0,0.269608,0.063725]
- robust 0: [5.161765,13.181373,0.029412,0,0.274510,0.063725]
- robust 10 and 20: [5.093137,13.254902,0.024510,0,0.289216,0.063725]

Robust zero changed 4/17 choices; penalty changed one of these back to baseline. Small exploratory sample: lower remainder in both models but more opponent-minus risk, penalty only partially mitigated. No confidence claim or strategy promotion. First finish not match first place. No median, length, specific double values or full minus frequency tracked in this targeted test. Prior recent series 280 deals/6982 continuations; now 360/9814 across different estimands, not pooled; legacy separate.

Reproduction (from simulator directory):
```js
const a=require('./model-agreement-common-world-regret-node'),p=require('./pass-history-conditioned-common-world-audit');
const cohort=a.collectAgreementStates(1632000,80);
const selected=a.selectStates(cohort.disagreementCandidates.filter(x=>x.commonActionCount>=2&&x.passHistory?.length),20);
for(const s of selected){
 const w=p.sampleComparisonWorlds(s,24);if(w.conditioned.length<8)continue;
 const n=Math.floor(w.conditioned.length/2),train=w.conditioned.slice(0,n),test=w.conditioned.slice(n);
 function calc(worlds){return s.commonActionKeys.map(key=>{const sums=[0,0,0,0,0,0];for(const world of worlds){
 const g=a.simulateGlobal(s,world,key),c=a.simulateCurrent(s,world,key);
 for(const [i,x] of [g,c].entries()){if(x.outcomeKind==='unresolved')throw Error('unresolved');sums[i]+=x.remainder;sums[i+2]+=+x.minusRisk;sums[i+4]+=+x.focalFirst;}
 }return {key,v:sums.map(x=>x/worlds.length)};});}
 const tr=calc(train),te=calc(test);
 function pick(pen){const val=(x,i)=>x.v[i]+pen*x.v[i+2];const best=[0,1].map(i=>Math.min(...tr.map(x=>val(x,i))));return tr.slice().sort((x,y)=>Math.max(...best.map((b,i)=>val(x,i)-b))-Math.max(...best.map((b,i)=>val(y,i)-b))||x.key.localeCompare(y.key))[0].key;}
 const g=tr.slice().sort((x,y)=>x.v[0]-y.v[0]||x.key.localeCompare(y.key))[0].key;
 console.log(s.seed,[g,pick(0),pick(10),pick(20)].map(k=>te.find(x=>x.key===k)));
}
```
Source blobs: audit fac9e62e402c5f4b50f8a6d2e0c1f972d5162904; model 9d00153e47a78ad1158c44fa5649a9c8fe951936; engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; initializer 2fad29e516454580ec9a06115354e9866f3096e6; dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; round fbaad78865adbddde1ea6651e6a501dc0bde3203; hidden 3562d39f2f7803f0b7f990270b636e5cee42d049; regret 075d995f4029b9ed3e13e1cc529f3869aeea097a; strategy 511e02ea7b3d33c34c04457a21e3c1b82706b07c; current 729ccfb3a55328a960e5a3a9a10ea3bcbb45e412; side 19d9a20c64db756353e1afeb62e3ca67ba6b34f8.

Next: compare unconditioned and pass-conditioned training on identical held-out compatible worlds, stratify by actual rejection of allocations; report paired deal uncertainty. Native validation and physical branch semantics remain unresolved. No live PWA or Actions changes.

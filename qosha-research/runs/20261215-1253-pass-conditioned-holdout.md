# 2026-12-15 12:53 Asia/Baku — pass-conditioned holdout

Engine qosha-research-0.5.3, recovered qosa-1.0.0 3x9; global-ever-open and current-only provisional. Actual fetched CommonJS modules executed in isolated V8 adapter; native gates not executed. 60 distinct deals, seeds 1631000..1631059, 59 first divergences, 27 with >=2 common actions before pass filter. Selected 12 pass-history positions using existing audit selector. Existing audit continuation policies and allocation-hash continuation seeds; exact enumeration and deterministic hash ranking, no choice-likelihood conditioning. Both arms use identical candidate sets; joint support requires reconstructed pass-time hands to be legal passes under both models. Control and conditioned samples can overlap. No independent test of selected strategy; metric is average candidate regret relative to best candidate in each arm, not realized regret of a chosen move.

Exact allocation checks 2066, rejected 1302 across 8/12 positions. 139 worlds per arm, 1544 candidate-model continuations total. One position had only seven joint worlds. Mean position-level candidate raw-pip regret global 0.9160879666666667 -> 0.8681713000000001; current-only 1.8883597916666666 -> 1.4924272416666664. This is descriptive, not a strategy benefit; selected small sample and unresolved branch rules. No block scoring or loneZero assumption, no win/length/double-value claims. Prior 220 deals/5438 continuations from recent series separate; with this cohort 280 deals/ 6982 continuations across different estimands, not pooled. Historical baseline separate.

Rows [seed, exact assignments, rejected, worlds per arm, continuations, global control regret, global conditioned regret, current control regret, current conditioned regret] (rounded):
```json
[[1631019,35,0,12,96,0.75,0.75,1.5,1.5],[1631040,252,126,12,96,0.9166667,0.2083333,2.2916667,2.1666667],[1631031,70,0,12,144,1.3888889,1.3888889,1.2222222,1.2222222],[1631056,126,0,12,144,0,0,0,0],[1631052,56,35,12,192,1.3333333,0.7916667,3.1041667,1.4791667],[1631034,252,196,12,192,0.7291667,1.3125,1.5208333,0.5208333],[1631025,35,0,12,96,0.1666667,0.1666667,3.25,3.25],[1631003,120,84,12,96,0,0,0,0.375],[1631001,924,714,12,96,1.4583333,2.4166667,4.625,4.625],[1631053,56,35,12,96,0,0,0.2083333,0.2083333],[1631043,56,35,12,240,4.25,3.3833333,2.3666667,2.1333333],[1631026,84,77,7,56,0,0,2.5714286,0.4285714]]
```

Reproduction from simulator directory:
```js
const a=require('./model-agreement-common-world-regret-node');
const p=require('./pass-history-conditioned-common-world-audit');
const cohort=a.collectAgreementStates(1631000,60);
for(const s of a.selectStates(cohort.disagreementCandidates.filter(x=>x.commonActionCount>=2&&x.passHistory?.length),12)){
 const w=p.sampleComparisonWorlds(s,12);
 console.log(s.seed,w.stats,p.evaluateWorldSet(s,w.control),p.evaluateWorldSet(s,w.conditioned));
}
```
Next: evaluate selected minimax actions on held-out pass-compatible worlds, separate training/test allocations, compare opponent-minus penalty sensitivity. Native validation still pending. No live PWA or Actions changes.

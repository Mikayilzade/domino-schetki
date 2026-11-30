# 2026-12-01 01:46 Asia/Baku — second opponent threat holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9. Isolated V8 CommonJS execution of existing pass-history-strict-continuation-20261130.js with eight fetched modules. Native gates not executed. Seeds 30120000..30120399 (400 deals), 379 finishes, 21 blocks, 455 eligible positions, 36 changed choices, 7 strict pass gains, 21 compatible worlds, 84 matched rollouts. Policies pips and doubles, unchanged deterministic first-action ties. Uniform exact pass-compatible allocations, no choice likelihood; global-ever-open provisional, block allocation and loneZero unresolved.

Reproduction: in runner immediately before return {act,terminal:... insert:
```js
const threat=w=>d.actionsForHand(tr.branchState,tr.openingState,w.hiddenHands[1]).some(a=>(a.tiles||[a.tile]).length===w.hiddenHands[1].length);
```
Add property threat:ws.filter(w=>pass(w)&&threat(w)).length/ws.length to action score; add priorThreat:x.threat,posteriorThreat:y.threat to row. Run(30120000,400).

Per-position results: seed, turn, worlds, posterior pass probability (prior 0 throughout), posterior joint pass+second-seat immediate finish probability (prior 0), focal finish counts prior→posterior pips/doubles, focal remainder sums pips/doubles:
- 30120000,19,4,.25,0,4→4/4→4,0→0/0→0
- 30120028,18,4,.25,0,1→0/0→0,11→8/13→8
- 30120194,23,1,1,1,0→0/0→0,4→6/4→6
- 30120227,20,4,.25,0,1→0/1→0,12→12/12→12
- 30120228,23,1,1,1,0→0/0→0,6→2/6→2
- 30120298,19,4,.25,0,1→0/1→0,19→12/19→12
- 30120391,20,3,1/3,0,1→2/1→2,10→6/10→6

Own minus zero throughout. Blocks pips 1→0, doubles 1→1. Opponent minus sums −10→0 both policies. Continuation turn sums pips 122→138, doubles 120→136. Finish counts pips 8→6, doubles 7→6. Two forced-pass positions expose a certain immediate finish for the second opponent; neither improves focal finish probability. This is a conditional tactical counterexample, not population evidence; both policies share worlds. Even without that threat, pass maximization can reduce wins. No match first-place, median or full double strata measured. Historical 180000 separate. Prior reported strict series 1800 deals plus 400 = 2200 (assuming disjoint prior cohorts as reported; not an all-time total).

Next: rank candidate actions by joint immediate opponent finish threat before pass probability, test on disjoint seeds against existing pass-only and pip baselines, preserving identical worlds and continuation policies. Native validation remains pending. No live PWA or Actions changes.

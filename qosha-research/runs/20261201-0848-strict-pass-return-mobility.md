# Strict pass return mobility — 2026-12-01 08:48 Asia/Baku

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9, eight fetched modules executed in isolated V8 CommonJS loader. Native gates not executed. Global-ever-open provisional; uniform exact pass-compatible worlds, deterministic first-action ties, block allocation and loneZero unresolved. Win = empty-hand finish, not match first place.

Independent seeds 30122100..30122499: 400 rounds, 382 finishes, 18 blocks, 468 eligible positions, 37 changed choices, one strict posterior pass gain, four exact compatible worlds, 16 full rollouts. Prior vs posterior pass-maximizing action, common pips/doubles continuation. Seed 30122428 turn19: pass 0→0.5; both policies wins 4/4→4/4, remainder 0→0, own/opponent minus 0→0, blocks 0→0, continuation turns sum 28→28. All four worlds have legal focal return for both actions. Retained doubles summed across worlds 4→0. No evidence of benefit or cost in this selected position.

Diagnostic replay (not new cohort): seed 30121963 turn20, four worlds, 16 rollouts. Both policies wins 1→0, remainder sums 3→4, blocks 2→0, turn sums 31→24. Both actions retain exactly [3,5],[0,1] with zero doubles. Focal return legal action counts by matched world: prior [3,3,3,2], posterior [3,4,3,3]. Neither immediate opponent finish nor lack of own return explains the lost win. More legal actions alone do not imply better continuation. Counts include branch-specific actions, not distinct tiles.

Cumulative documented strict cohorts: 2200 seed rounds, 2384 eligible positions, 19 strict positions, 71 compatible worlds, 284 full rollouts excluding replay. Historical 180000 separate. No reliable general strategy conclusion; tiny selected sample, shared worlds across policies. Median, match first place and full double strata not measured.

Reproduction: fetch simulator/pass-history-strict-continuation-20261130.js (blob 4e6a468201acc056e65a7adaa3c1437c4a00cadb) and its dependencies. Extract existing rd.runRound callback into choose. Immediately before rd.runRound(after,choose), execute:
```js
let q=after;
for(let k=0;k<2&&!q.outcome;k++) q=rd.stepRound(q,choose);
let mobility=q.outcome?null:d.turnOptions(q.branchState,q.openingState,q.hands[p],q.stock).actions.length;
let retainedDoubles=after.hands[p].filter(t=>t[0]===t[1]).length;
```
Run(30121963,1) for diagnostic and run(30122100,400) for independent cohort. Next: inspect distinct tile return options and second-cycle terminal paths in seed 30121963; test symmetric tie breaks rather than repeating pass-only holdouts. No PWA or Actions changes.

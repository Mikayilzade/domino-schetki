# 2026-12-14 11:46 Asia/Baku — exact pass-history support replay

Engine qosha-research-0.5.3; recovered qosa-1.0.0, 3x9. Seeds 1628000–1628199; 200 generated deals; latest eligible position per deal, both opponents <=3 tiles, prior hidden-seat no-stock pass, >=2 legal actions. Existing pass-history-conditioned-support runner, even seed min-hand-pips, odd fast-doubles, orbit tie-break. Exact labeled allocation enumeration, no replacement. Executed fetched modules in isolated V8 CommonJS adapter, not native gate. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

```json
{
  "deals": 200,
  "positions": 95,
  "raw": 326,
  "global": 253,
  "current": 0,
  "joint": 0,
  "uniqueGlobal": 33,
  "traceCompatible": 0,
  "compatibleRaw": 0,
  "compatibleGlobal": 0,
  "compatibleCurrent": 0,
  "strictReduction": 37,
  "actualExcluded": 0,
  "finishes": 191,
  "blocks": 9
}
```

Pass exclusions reduced global support in 37/95 selected positions; 33 had singleton global support. Actual allocation excluded in 0. Counts are state-world assignments, not globally unique deals. Current-only support excludes incompatible public traces; compatible subset reported separately. Global/current branch models provisional, no choice likelihood, no block scoring or loneZero assumptions. Selected late positions are not representative of all decisions. No candidate continuation rollouts or regret/minus metrics this run; historical 180,000 rounds separate; cumulative new-engine total not audited. Next: compare uniform versus exact pass-conditioned common-action continuation on matched worlds, report model-specific support and regret; native full validation still pending.

Reproduce: for each seed call simulateSeed(seed), then analyzeSnapshot({...round.eligible.at(-1),seed}) when eligible is nonempty; sum support counts and outcome kinds as above.

# 2026-12-09 06:55 Asia/Baku — equal-budget evidence synthesis

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and checkout preflight. Reanalysis only, no new deals or continuations. Source RESULTS blob e1869f1c6ac5b46c15aac569217b9a170be40a9f; sections 03:51 and 05:49, seeds 45100000..45100079 and 45200000..45200039. Opponent order differs across cohorts, not matched. Focal min-hand-pips-orbit-v1, opponents fast-doubles and moderate-double-hold orbit-v1. Existing 120 deals, 39 selected positions, 17075 continuations; do not add to cumulative counts. Average three split gains within each position, then pool disjoint positions equally; sample SE and descriptive t(38) interval (2.024). Metrics order changed fraction, first-finish gain, pip reduction, opponent minus risk reduction. Results:

```json
{
  "n": 39,
  "stats": [
    {
      "mean": 0.2735042735042735,
      "se": 0.055943487958148505,
      "lo": 0.16027465387698092,
      "hi": 0.38673389313156603
    },
    {
      "mean": 0.02540669207335874,
      "se": 0.010158678276281643,
      "lo": 0.004845527242164697,
      "hi": 0.04596785690455278
    },
    {
      "mean": 0.08011433011433013,
      "se": 0.07344618498904647,
      "lo": -0.06854074830349992,
      "hi": 0.22876940853216016
    },
    {
      "mean": 0.013770180436847105,
      "se": 0.011449251115663991,
      "lo": -0.009403103821256814,
      "hi": 0.03694346469495102
    }
  ]
}
```

This exploratory synthesis is not a new independent replication; selection and opponent order confounding remain. Blocks are no finish win, not scored losses. Branch unlock, block allocation and loneZero provisional. Native full gates not executed. Strategy subtotal 15216, legacy 180000 separate. Next: same fresh seeds and same root positions under both opponent orders, with equal training budgets and shared held-out worlds; prioritize native checkout gates. No live PWA or Actions changes.

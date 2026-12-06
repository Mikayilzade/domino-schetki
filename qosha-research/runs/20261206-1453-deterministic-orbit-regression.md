# 2026-12-06 14:53 Asia/Baku — deterministic orbit regression
Engine qosha-research-0.5.3 / recovered qosa-1.0.0; source parent 479e31789302fd0c48a36aedfd698640e3eb8283. 30 subsequent-round 3x9 deals, seeds 37900000..37900029, previousWinnerIndex=seed%3, default opening, cap 200. Actual six fetched CommonJS modules executed in isolated V8, not native Node. Executable: ../simulator/deterministic-orbit-regression.js. All 24 branch permutations crossed with both hand orders; four all-seat orbit-v1 policies separately. Full quotient trace equality required.
| Policy | Runs | Comparisons | Decisions | Blocks (reference) | Minus 0/-10/-20 | Mean/median pips | Mean turns |
|---|---:|---:|---:|---:|---|---|---:|
| min-hand-pips |1440|1410|30528|0|24/6/0|3.889/3.5|22.667|
| fast-doubles |1440|1410|32592|0|28/2/0|2.778/2|24.033|
| moderate-double-hold |1440|1410|30432|0|23/7/0|4.233/3|23.4|
| closed-branch-control |1440|1410|32112|0|25/4/1|4.611/3|26.333|

5760 runs, 5640 comparisons, zero mismatches; no -30/-40. Self-play only, no strategy superiority, no seat-specific first-place, double-specific or regret metrics. No new hidden worlds. Recent provisional strategy subtotal 15216 unchanged; historical 180000 separate. Native gates not executed; branch unlock, block allocation and loneZero unresolved. Next: native gate and paired deal-level comparisons of orbit policies; investigate mixed-policy symmetry before interpreting tournaments. No PWA or Actions changes.

# 2026-12-03 09:52 Asia/Baku — provisional double penalty sweep
Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 CommonJS execution of GitHub source, not native validation gate. 300 matched deals, seeds 30390000..30390299, previousWinnerIndex=seed%3, isFirstRound=false, all three focal seats, two min-hand-pips opponents, five penalty levels, 4500 rounds, no unresolved. 
Focal policy: prioritize mixed-finish, then maximize removed pips minus penalty times removed doubles when hand length >4, then ascending JSON.stringify(action).localeCompare; opponents use built-in min-hand-pips. Penalty 0 is custom tie-break baseline, not necessarily identical to built-in. Use initializer.initializeThreePlayerRound and round-driver.runRound default maxTurns. Source blobs: strategy-runner b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f; engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; initializer 2fad29e516454580ec9a06115354e9866f3096e6.

| penalty | finish wins /900 | mean focal pips | blocks /900 | mean turns | focal minus 0/-10/-20/-30/-40 | paired delta vs 0, pp (nominal 95% CI) |
|---|---:|---:|---:|---:|---|---|
|0|296|3.9722|23|24.1456|255/40/1/0/0|0|
|1|284|3.9867|22|24.2522|242/40/2/0/0|-1.33 (-3.10,0.43)|
|3|322|3.6889|20|24.1744|278/41/3/0/0|2.89 (0.58,5.19)|
|5|329|3.6267|25|24.3844|286/40/3/0/0|3.67 (1.04,6.30)|
|8|331|3.7111|29|24.6356|293/36/2/0/0|3.89 (1.05,6.72)|

CI uses per-deal difference in wins across three seats divided by three, sample standard error across 300 deals, normal 1.96 multiplier; no multiplicity correction. Exploratory: 5 and 8 outperform 0 in this cohort but no established superiority of 8 over 5. Block winner unassigned; finish rate is not match first-place. Median, branch effects, starting/ending doubles and regret not collected this run. Physical branch unlock, block allocation and loneZero provisional; native gates not executed. Historical 180000 separate; prior chat subtotal not verified against repository and not merged. Next: native checkout validation first, then independent matched comparison of 3/5/8 against hold opponents with median and paired differences. No live PWA or Actions changes.

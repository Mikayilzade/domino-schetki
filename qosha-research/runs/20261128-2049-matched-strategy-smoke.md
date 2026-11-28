# 2026-11-28 20:49 Asia/Baku — isolated matched strategy smoke (provisional)

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9+1. Read README, RULES, EXPERIMENTS, STATUS, RESULTS via blob (raw oversized), gameplay and hidden-world gates. Executed six fetched CommonJS modules in V8 adapter; no native full-checkout gate or fingerprint replay. Source tree listing blob identifiers (not independently byte-verified): {"engine.js":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer.js":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver.js":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner.js":"b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f","turn-dispatcher.js":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel.js":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

Reproduce: require('./strategy-runner').runTournament({strategies:['random-legal','min-hand-pips','fast-doubles'],startSeed:281120600,count:300}). 300 seed draws, three matched seat rotations, 900 rounds; unique allocations not checked. Default initializer, previous winner seed%3, deterministic legal-action policy. 862 finishes, 38 blocks (4.22%), zero unresolved, mean 24.4322 turns.

| policy | finishes/900 | mean remainder | median | -10 | -20 | -30 | -40 |
|---|---:|---:|---:|---:|---:|---:|---:|
| random-legal |345|5.2989|4|19|0|0|0|
| min-hand-pips |323|3.4067|2|35|0|0|0|
| fast-doubles |194|5.0656|4|4|0|0|0|

Choice points respectively 5633,5584,5565. Diagnostic only: min-hand-pips had lower remainder than fast-doubles and more minus finishes, but random finished more frequently. No strategy promotion: branch unlock provisional, block winner unassigned, loneZero unresolved, no clustered intervals, no independent holdout, no match first-place or regret/double-specific/branch metrics. Historical 180000 rounds separate; no all-time cumulative claim. Zero hidden worlds. Native gates remain unexecuted. Next: prioritize complete verified checkout and native gates; then replicate exact matched comparison on disjoint seeds with deal-clustered intervals and double/branch/regret instrumentation. No live PWA or Actions changes.

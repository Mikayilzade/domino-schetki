# Qoşa açdı — results index

## Historical archive (through 2026-11-29 05:50 Asia/Baku)

[Complete prior RESULTS.md](RESULTS-archive-20261129.md) — preserved byte-for-byte as Git blob `131f175a1b06c7fc427aaadb9dd6bd7edefaf0cb` (1,050,790 bytes). Read oversized archives using Git blob retrieval by SHA, not the contents endpoint. The archive contains the historical baseline (180,000 matched-seat rounds is a legacy subtotal, not an all-time count), subsequent provisional experiments and validation evidence. Do not pool cohorts.

## 2026-11-29 05:50 Asia/Baku — journal recovery

- Engine reference qosha-research-0.5.3 / recovered qosa-1.0.0, primary 3×9+1. Read README, RULES, EXPERIMENTS, STATUS, engine and both gates/preflight; recovered oversized RESULTS via Git blob API (1,045,523 decoded characters). Contents/raw fetch failed.
- Archive retained using the identical existing blob, not a re-encoded copy. This index replaces the oversized active journal; future run reports should be separate files under [runs/](runs/) with short links here. Keep the active index below 100 KB by rolling archives forward when necessary.
- New deals 0; seed set none; strategies none; no new win, remainder, round length, block, minus, double, branch or regret metrics. Native gates not executed; no new strategic finding. Branch unlock, block allocation and loneZero remain provisional.
- Next: recover complete pinned simulator checkout and run native preflight, gameplay and hidden-world gates and fingerprint replays. Do not repeat historical cohorts merely to inflate totals. No live PWA or Actions changes.

## 2026-11-29 06:50 Asia/Baku — isolated hidden-world allocator regression

- Read README, RULES, EXPERIMENTS, RESULTS, STATUS, preflight and both gates. Engine qosha-research-0.5.3 / recovered qosa-1.0.0; primary 3×9+1. Branch unlock, block allocation and loneZero remain provisional.
- Executed actual fetched CommonJS dependency closure in isolated V8 adapter: hidden-world-empirical-oracle-test.js and hidden-world-seat-stock-regression-test.js. Both passed, 87,311 assertion calls. Adapter implements strict equality and normalized structural JSON/Set equality, not native Node assert; no native preflight or gate execution. Source blob IDs (connector reported): empirical 6e3ba12a4238ed7a7bb525f0ac9ac963cd8edc32; seat-stock 8dd4f96f226a2d53dc3a01d8927d7e818403f6d3; engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; hidden-world 6d4d2c3d693a3d9b66a3d21c7f0d65474292a3e2; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; decision-regret decf4ae09705176a2ea4eb9759457622a2a57294; strategy-runner b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f; initializer 2fad29e516454580ec9a06115354e9866f3096e6.
- 12,000 synthetic hidden allocations, seeds 24000000..24011999: specified two doubles in next opponent hand (0/1/2) counts 2891/6325/2784, expected probabilities 4/17,9/17,4/17; maximum absolute deviation 0.005622549 (0.5623 percentage points). Opposite counts 2784/6325/2891. Additional 300 seat-stock checks (100 seeds 25000000..25000099 × 3 focal seats) passed conservation and deterministic replay. Total 12,300 fixture allocation cases, not necessarily unique and not an independent new strategy cohort.
- New gameplay deals 0, rollouts 0, strategies none; win/first-place, remainder, length, block, minus, branch and regret metrics not measured. Historical 180,000 matched-seat rounds separate. Confidence high for isolated allocation smoke, not proof of uniform RNG or physical rules; no strategic finding. Native gates still unexecuted.
- Next: execute hidden-world enumeration and fixed-visible candidate rollout suites with their actual dependency closure, then complete pinned native checkout and both gates/fingerprint replays. No PWA or Actions changes.

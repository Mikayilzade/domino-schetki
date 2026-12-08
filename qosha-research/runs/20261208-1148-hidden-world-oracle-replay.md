# 2026-12-08 11:48 Asia/Baku — hidden-world allocation replay

Engine qosha-research-0.5.3; recovered qosa-1.0.0; primary 3x9. Read repository README, RULES, EXPERIMENTS, RESULTS, STATUS and both gate definitions. Native shell Node v22.16.0; GitHub DNS resolution still fails. No full checkout or native gate claim.

Executed two existing formal suite bodies in isolated V8 CommonJS adapter, recursively loading actual connector source. Strict equality and JSON structural equality / Set membership assertion shim; no native Node assertion or full inventory fingerprint. Source blobs:
- hidden-world-seat-stock-regression-test.js 8dd4f96f226a2d53dc3a01d8927d7e818403f6d3
- hidden-world-empirical-oracle-test.js 6e3ba12a4238ed7a7bb525f0ac9ac963cd8edc32
- engine.js 82e5bd544a57683d5b4f7812beb2d4abf80da894
- hidden-world.js 3562d39f2f7803f0b7f990270b636e5cee42d049
- round-driver.js fbaad78865adbddde1ea6651e6a501dc0bde3203
- decision-regret.js 075d995f4029b9ed3e13e1cc529f3869aeea097a
- turn-dispatcher.js 55b0bcf3f1653c64b4e06bc95d7e917a480562a0
- turn-kernel.js 94657896e1f8e471ceb2e9a65d1842b6102dff18
- strategy-runner.js 511e02ea7b3d33c34c04457a21e3c1b82706b07c
- initializer.js 2fad29e516454580ec9a06115354e9866f3096e6

Seat/stock suite: 300 cases, seeds 25000000..25000099 for each focal seat, 3303 assertions. Empirical suite: 12000 seed draws, 24000000..24011999, 84008 assertions. Both passed. Counts for zero/one/two specified unseen doubles in next opponent: 2891/6325/2784; observed 24.0917%/52.7083%/23.2%; exact 23.5294%/52.9412%/23.5294%. Maximum absolute deviation 0.00562255 (0.5623 percentage points), below 0.02 contract. Opposite counts 2784/6325/2891. Total 87311 assertion calls. Unique allocations not counted; seed draws not unique worlds. Existing fixture replay, not independent holdout.

Zero new gameplay deals, strategy rollouts, or strategy metrics; strategies none. No win, remainder, round length, block, minus, branch or regret estimates. Historical strategy totals unchanged; prior reported 15216 strategy simulations separate from legacy 180000 matched-seat rounds. No new strategic conclusion. Confidence high for narrow allocation checks, not opponent-history inference or physical rule authentication. Branch unlocking, block allocation and loneZero remain provisional. Native gates not executed. Next: run remaining hidden-world enumeration and fixed-visible continuation suites with native assertions/crypto where possible, then complete SHA-verified checkout and both gates. No live PWA or Actions changes.

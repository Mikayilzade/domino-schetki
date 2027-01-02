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


## 2026-11-29 07:52 Asia/Baku — paired hidden-world evaluator and exact allocation checkpoint

- Engine reference qosha-research-0.5.3 / recovered qosa-1.0.0, primary 3×9+1. Read README, RULES, EXPERIMENTS, RESULTS, STATUS, hidden-world contract, engine, evaluator, allocator and both gate sources. Branch unlock, block allocation and loneZero remain provisional.
- Executed fetched CommonJS closure in isolated V8 adapter (strict equality, normalized JSON/Set structural equality, regex exception checks; not native Node assert). hidden-world-test.js passed 66 assertion calls: 25 worlds, seeds 700..724, eight identical legal candidates per world (200 candidate continuations), conservation, seed guards and source immutability. decision-regret-test.js passed 86 calls: seed 424242, eight candidates twice (16 continuations), deterministic replay, aggregate denominators and zero best regret for each metric. Continuation closed-branch-control. Synthetic fixtures, not demonstrated reachable; no strategy promotion.
- Executed actual hidden-world-enumeration.js countAllocations/enumerateAllocations with first ten canonical deck tiles and slots 3/3/3/1. All 16,800 exact allocations unique, conserved, correct sizes; each tile appeared 5,040 times in each hand and 1,680 times in stock, exactly the expected 30/30/30/10%. 33,613 independent assertion calls; no seed (exhaustive). Native crypto hash-ranked subset portion NOT executed; this is not a full enumeration-suite pass.
- Total this checkpoint: 25 sampled fixture worlds, 216 candidate continuations including deterministic repeats, 16,800 exact allocations, 33,765 assertion calls. New gameplay deals 0; no new strategy win/first-place, mean/median remainder, round length, block, minus, branch or regret estimates reported. Historical 180,000 matched-seat rounds separate; no all-time total asserted. Confidence high for isolated invariants only; native preflight and gates remain unexecuted.
- Next: run native SHA-ranked subset and fingerprint replay, then test reachable fixed-visible positions with exact versus sampled candidate rankings under identical policies. Recover complete pinned checkout and native gates before promoting strategies. No live PWA or Actions changes.


## 2026-11-29 08:47 Asia/Baku — exact SHA-ranked allocation cross-check

- Engine qosha-research-0.5.3 / recovered qosa-1.0.0; primary 3×9+1. Read README, RULES, EXPERIMENTS, RESULTS, STATUS, enumeration module/test, engine and both gates/preflight. Shell GitHub DNS remains unavailable.
- Executed fetched hidden-world-enumeration-test.js and actual engine/enumerator in isolated V8 CommonJS adapter: 84,009 assertion calls passed (strict equality, JSON structural equality, regex exceptions). SHA-256 adapter implemented in JS and checked against standard empty-string and abc vectors; not native Node crypto. Full fixture: 16,800 exact allocations, deterministic 128-world subset, duplicate and cap guards. Independently enumerated all 16,800 allocations in native Python itertools and ranked with hashlib.sha256; exact agreement on ordered subset digest f1500b39cd42287d7f131f1a4edf7918714645bfb5d38865ec708a608926b74f.
- Reproduction: pool first ten canonical double-six tiles, slots 3/3/3/1, salt qosha-finite-world-v1; rank by SHA256(salt + NUL + allocationFingerprint), tie by fingerprint; digest SHA256 of selected 128 fingerprints joined by newline (no final newline). First fingerprint 0-2,0-4,0-6|0-0,0-5,1-2|0-1,0-3,1-1|1-3; last 0-3,0-5,1-2|0-4,1-1,1-3|0-1,0-2,0-6|0-0.
- New gameplay deals 0, sampled worlds 0, strategies none, seeds none (exhaustive). 16,800 exact allocations rechecked, not a new independent cohort; no new win, remainder, length, block, minus, double, branch or regret estimates. Historical 180,000 matched-seat rounds separate. High confidence in this isolated cross-language ranking fixture, not a native gate pass or physical-rule validation. Branch unlock, block allocation and loneZero remain provisional.
- Next: reachable late-game fixed-visible positions with small exact support; compare sampled candidate ranking to exhaustive ranking using identical continuation policy and report rank reversals and regret. Native complete checkout and both gate/fingerprint replays still outstanding. No PWA or Actions changes.


## 2026-11-29 09:50 Asia/Baku — reachable exact versus sampled decision calibration

- Engine qosha-research-0.5.3 / recovered qosa-1.0.0, primary 3x9+1. Read research contracts, status, engine dependency closure, preflight and gates (gate source excerpts). Executed fetched CommonJS modules in isolated V8, not native gates.
- 30 initialized deals, seeds 29110000..29110029, subsequent-round convention previousWinnerIndex=seed%3. Follow closed-branch-control until first nonterminal stock-empty state with >=2 legal actions and <=7 combined opponent stones. One position per deal, turns 16..23. No full strategy rounds. Known tiles are deck minus all current hands; focal hand fixed, opponent seat sizes fixed. Enumerate all allocations via hidden-world-enumeration; sample with hidden-world.sampleWorld using 30000000+128*(dealSeed-29110000)+j, j=0..127. Canonically sort opponent hands in both arms by tileKey, retain focal hand order. All candidate continuations use closed-branch-control, seed 0, default 200 turn limit. Assert identical candidate keys and no unresolved outcomes.
- 835 exact worlds, 3840 sampled worlds (with replacement), 17306 candidate continuations total. Nested sample prefixes 16/64/128. Choose action by maximum sampled finish-first rate, then minimum sampled mean remainder, then lexical action key. Exact regret = maximum exact finish-first rate minus exact rate of selected action. Nonzero regret positions: 0/30 at all three sizes; mean regret 0. Mean across positions of maximum absolute candidate finish-rate error: 0.0434325397 / 0.0252281746 / 0.0210143849 respectively. This does not establish unique ranking agreement; ties may be common. No block winner assigned. No new aggregate strategy win/median remainder/length/minus/double/branch estimates.
- Reproduction position tuples (seed offset, turn, exact worlds, actions): [[0,17,20,5],[1,18,35,2],[2,17,20,4],[3,19,35,3],[4,18,35,6],[5,16,35,8],[6,16,35,4],[7,16,35,4],[8,18,20,2],[9,18,20,2],[10,16,35,2],[11,17,35,5],[12,20,10,3],[13,19,20,4],[14,16,35,2],[15,17,35,2],[16,16,35,3],[17,17,35,2],[18,17,35,3],[19,19,15,6],[20,18,35,4],[21,23,35,4],[22,22,4,8],[23,18,35,2],[24,20,35,3],[25,18,20,7],[26,21,6,3],[27,16,35,4],[28,16,35,2],[29,19,15,3]].
- Confidence limited to this small reachable cohort and uniform allocation prior, which ignores historical pass/choice evidence. Branch unlocking, block allocation and loneZero remain provisional; no strategy promotion. Historical 180000 matched-seat rounds separate. Next: disjoint seed holdout with larger hidden support and report exact top-action ties, positive-gap subset, remainder/minus regret and sample rank reversals. Complete pinned native checkout/gates remains outstanding. No live PWA or Actions changes.


## 2026-11-29 10:47 Asia/Baku — larger-support exact versus sampled holdout

- qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9+1. Read contracts, STATUS, gate/preflight excerpts and fetched dependency closure. Isolated V8 CommonJS execution, not native gates. 24 initialized deals seeds 29110100..29110123, subsequent-round previousWinnerIndex=seed%3; follow closed-branch-control until first stock-empty nonterminal choice with 8..10 combined opponent stones. 22 accepted, offsets 11 and 21 excluded. Same fixed visible spec and canonical opponent hand ordering as preceding checkpoint. Exact enumerate all seat allocations; sampled prefixes 16/64/128 with seed 31000000+128*(dealSeed-29110100)+j. All candidate continuations closed-branch-control seed 0, maxTurns 200; no unresolved outcomes. Rank by finish-first descending, mean remainder ascending, lexical action key. No block winner assigned.
- 4474 exact worlds, 2816 sampled worlds with replacement, 21874 candidate continuations. Exact finish-rate top ties in 8/22 positions. At 16/64/128 samples: positive finish regret positions 8/4/3 of 22; mean finish regret 0.0173521/0.00436508/0.00310245; exact lexicographic top-action matches 12/18/19; mean maximum absolute candidate finish-rate error 0.0890693/0.0451772/0.0276977. Largest 16-sample regret 0.171429 (seed 29110109). At 128, positive regret seeds 29110101, 29110122, 29110123. Remainder and minus objectives can disagree: seed 29110115 exact finish-optimal selected at 128 has remainder regret 3.095238 pips versus minimum-remainder action; seed 29110107 selected action has minus-finish regret 0.0333333 at all sizes. No new aggregate strategy metrics or full strategy rounds.
- Reproduction tuples (seed offset, turn, hidden stones, exact worlds, actions, number of exact finish-rate top ties): [[0,16,10,120,2,1],[1,12,10,252,5,1],[2,12,10,252,4,3],[3,15,10,210,2,1],[4,15,9,126,4,1],[5,11,10,252,2,2],[6,11,10,252,2,1],[7,17,10,210,4,2],[8,11,10,252,2,1],[9,14,8,70,3,1],[10,15,8,70,2,2],[12,11,10,252,3,1],[13,12,10,252,2,1],[14,12,10,252,4,2],[15,12,10,252,3,1],[16,12,10,252,2,1],[17,16,8,56,2,2],[18,11,10,252,4,1],[19,11,10,252,4,2],[20,14,9,126,3,3],[22,14,10,210,3,1],[23,12,10,252,3,1]]. Engine blob 82e5bd544a57683d5b4f7812beb2d4abf80da894; decision-regret decf4ae09705176a2ea4eb9759457622a2a57294; hidden-world 6d4d2c3d693a3d9b66a3d21c7f0d65474292a3e2; enumeration 06c3019e8581363c448244367d69bcb13c8432eb.
- Finding: earlier 30-position zero-regret result does not generalize to larger hidden supports; increasing samples helps but does not guarantee optimal choice. Combined two disjoint calibration cohorts: 52 positions, 5309 exact worlds, 6656 sampled worlds, 39180 candidate continuations. Small selected cohort, uniform allocation ignoring pass/choice history, single continuation policy; branch unlock, block allocation and loneZero provisional. Historical 180000 matched-seat rounds separate. Next: compare 256/512 samples and exact enumeration when support <=252, report positive-gap subset and independent policy sensitivity; native complete checkout/gates still outstanding. No PWA or Actions changes.


## 2026-11-29 11:47 Asia/Baku — extended nested Monte Carlo calibration

- qosha-research-0.5.3 / qosa-1.0.0; 3x9+1. Reused previous cohort seeds 29110100..29110123, same subsequent-round initializer and closed-branch-control position selection; isolated fetched CommonJS V8 execution, not native gates. Continuations closed-branch-control seed 0. First 128 sample seeds as prior run; additional 384 per position use 32000000+384*(dealSeed-29110100)+j-128 for j=128..511. Uniform hidden allocation, canonical opponent hands, exact reference, no block winner. No unresolved continuations.
- 22 positions, 4474 exact worlds, 11264 sampled worlds, 46834 candidate continuations including repeated reference/prefix. Summary [{"samples":128,"positive":3,"mean":0.003102453102453105,"matches":19},{"samples":256,"positive":2,"mean":0.0022005772005772033,"matches":20},{"samples":512,"positive":1,"mean":0.001984126984126987,"matches":20}]. Per-position metrics [{"seed":29110100,"turn":16,"worlds":120,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0.6500000000000004,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0.6500000000000004,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0.6500000000000004,"minus":0,"match":true}]},{"seed":29110101,"turn":12,"worlds":252,"actions":5,"metrics":[{"k":128,"regret":0.04365079365079372,"remainder":0.44444444444444464,"minus":0.011904761904761862,"match":false},{"k":256,"regret":0.04365079365079372,"remainder":0.44444444444444464,"minus":0.011904761904761862,"match":false},{"k":512,"regret":0.04365079365079372,"remainder":0.44444444444444464,"minus":0.011904761904761862,"match":false}]},{"seed":29110102,"turn":12,"worlds":252,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110103,"turn":15,"worlds":210,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110104,"turn":15,"worlds":126,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110105,"turn":11,"worlds":252,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110106,"turn":11,"worlds":252,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110107,"turn":17,"worlds":210,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0.03333333333333333,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0.03333333333333333,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0.03333333333333333,"match":true}]},{"seed":29110108,"turn":11,"worlds":252,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110109,"turn":14,"worlds":70,"actions":3,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110110,"turn":15,"worlds":70,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110112,"turn":11,"worlds":252,"actions":3,"metrics":[{"k":128,"regret":0,"remainder":0.07539682539682557,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0.07539682539682557,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0.07539682539682557,"minus":0,"match":true}]},{"seed":29110113,"turn":12,"worlds":252,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110114,"turn":12,"worlds":252,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110115,"turn":12,"worlds":252,"actions":3,"metrics":[{"k":128,"regret":0,"remainder":3.095238095238095,"minus":0,"match":true},{"k":256,"regret":0,"remainder":3.095238095238095,"minus":0,"match":true},{"k":512,"regret":0,"remainder":3.095238095238095,"minus":0,"match":true}]},{"seed":29110116,"turn":12,"worlds":252,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110117,"turn":16,"worlds":56,"actions":2,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":2.25,"minus":0,"match":false}]},{"seed":29110118,"turn":11,"worlds":252,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110119,"turn":11,"worlds":252,"actions":4,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110120,"turn":14,"worlds":126,"actions":3,"metrics":[{"k":128,"regret":0,"remainder":0,"minus":0,"match":true},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]},{"seed":29110122,"turn":14,"worlds":210,"actions":3,"metrics":[{"k":128,"regret":0.004761904761904762,"remainder":0.22380952380952301,"minus":0,"match":false},{"k":256,"regret":0.004761904761904762,"remainder":0.22380952380952301,"minus":0,"match":false},{"k":512,"regret":0,"remainder":0.3476190476190464,"minus":0,"match":true}]},{"seed":29110123,"turn":12,"worlds":252,"actions":3,"metrics":[{"k":128,"regret":0.019841269841269826,"remainder":0.05952380952380931,"minus":0,"match":false},{"k":256,"regret":0,"remainder":0,"minus":0,"match":true},{"k":512,"regret":0,"remainder":0,"minus":0,"match":true}]}].
- Same cohort, not independent holdout; no full strategy rounds or new aggregate strategy metrics. Branch unlock, block allocation and loneZero provisional. Historical 180000 matched-seat rounds separate. Next: compare exact enumeration cost versus sampling and replicate on disjoint seeds with min-hand-pips continuation; native checkout and gates outstanding. No PWA or Actions changes.


## 2026-11-29 14:49 Asia/Baku — heterogeneous opponent minimax holdout

- Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9+1. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and eight-module execution closure. Isolated V8 CommonJS, not native validation gates. 12 fresh initialized deals seeds 29110500..29110511, subsequent round previousWinnerIndex=seed%3. Follow closed-branch-control with seed 0 until first stock-empty nonterminal choice with 8..10 combined opponent stones and >=2 actions. All 12 accepted.
- Enumerate exact hidden allocations with seat sizes fixed, pool concatenated in ascending opponent seat order; canonicalize opponent hands by tileKey. Force every root candidate by actionKey; focal continuation closed-branch-control; each opponent independently assigned closed-branch-control, min-hand-pips or fast-doubles (9 ordered profiles, same worlds and seed 0, default 200 turn limit). No unresolved outcomes. Finish-first only, blocks not assigned a winner. Select minimax finish-rate regret over homogeneous profiles (indices 0,4,8) versus all nine, lexical actionKey tie break; evaluate both on all nine.
- 2268 exact position-world allocations, 71946 candidate continuations, 7994 candidate-world pairs. Both selectors chose identical actions in 12/12 positions; mean worst-profile regret 0.0244047619047619, positive in 5/12, maximum 0.1111111111. No demonstrated benefit from expanding the profile grid on this small cohort; not proof of equivalence. Per-seed tuples (turn, worlds, actions, worst regret for both): [[12,252,2,0.06746031746031746],[15,70,7,0],[12,252,2,0],[11,252,3,0.1111111111111111],[16,126,3,0],[15,210,4,0],[17,56,2,0],[17,252,3,0.06349206349206349],[13,126,6,0.007936507936507936],[11,252,4,0],[15,210,4,0],[13,210,5,0.04285714285714287]].
- Uniform prior ignores pass and choice evidence; branch unlock, block allocation and loneZero provisional. No full strategy rounds, aggregate pips/median/length/minus/double/branch metrics not measured. Historical 180000 matched-seat rounds separate. Next: test a fresh cohort selected earlier in round with larger support, compare homogeneous vs heterogeneous minimax with remainder and minus tradeoffs; prioritize native gate recovery before strategy promotion. No PWA or Actions changes.


## 2026-11-29 15:53 Asia/Baku — earlier heterogeneous minimax holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9+1. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and relevant engine/gate sources. Isolated V8 CommonJS execution of seven fetched modules, not native gates. Seeds 29110600..29110607, subsequent round previousWinnerIndex=seed%3. Discovery closed-branch-control using strategy-runner.chooseBy seed 0, first position with 11..12 combined opponent stones and >=2 legal actions. Enumerate all seat-labelled allocations with fixed sizes, canonical hidden hand order, stock empty. Force each candidate then run focal closed-branch-control and nine ordered opponent profiles (closed-branch-control, min-hand-pips, fast-doubles), seed 0, 200-turn limit. Compare minimax finish regret over homogeneous profiles 0,4,8 versus all nine, lexical JSON action key tie break. Blocks not wins. Uniform prior ignores observed passes/choices. Branch unlock, block allocation and loneZero provisional. No full strategy tournament or native gate validation. Summary {"scanned":8,"positions":8,"worlds":6798,"rollouts":266706,"same":8,"meanH":0.0029761904761904765,"meanZ":0.0029761904761904765}. Per-position metrics (pips and minus deltas are heterogeneous minus homogeneous, averaged across nine profiles): [{"seed":29110600,"turn":11,"worlds":792,"actions":3,"same":true,"h":0,"z":0,"pipsDelta":0,"minusDelta":0},{"seed":29110601,"turn":8,"worlds":924,"actions":3,"same":true,"h":0,"z":0,"pipsDelta":0,"minusDelta":0},{"seed":29110602,"turn":11,"worlds":462,"actions":3,"same":true,"h":0,"z":0,"pipsDelta":0,"minusDelta":0},{"seed":29110603,"turn":9,"worlds":924,"actions":3,"same":true,"h":0,"z":0,"pipsDelta":0,"minusDelta":0},{"seed":29110604,"turn":9,"worlds":924,"actions":2,"same":true,"h":0.0021645021645021645,"z":0.0021645021645021645,"pipsDelta":0,"minusDelta":0},{"seed":29110605,"turn":8,"worlds":924,"actions":15,"same":true,"h":0.005411255411255411,"z":0.005411255411255411,"pipsDelta":0,"minusDelta":0},{"seed":29110606,"turn":9,"worlds":924,"actions":3,"same":true,"h":0.010822510822510822,"z":0.010822510822510822,"pipsDelta":0,"minusDelta":0},{"seed":29110607,"turn":9,"worlds":924,"actions":2,"same":true,"h":0.005411255411255411,"z":0.005411255411255411,"pipsDelta":0,"minusDelta":0}]. Raw candidate counts: [{"seed":29110600,"stats":[{"key":"[\"single\",4,\"up\",5,null,[2,5]]","profiles":[{"win":492,"pips":1088,"minus":850,"block":50},{"win":492,"pips":1088,"minus":850,"block":50},{"win":515,"pips":975,"minus":940,"block":60},{"win":492,"pips":1088,"minus":850,"block":50},{"win":492,"pips":1088,"minus":850,"block":50},{"win":515,"pips":975,"minus":940,"block":60},{"win":486,"pips":1139,"minus":1340,"block":74},{"win":486,"pips":1139,"minus":1340,"block":74},{"win":509,"pips":1026,"minus":1430,"block":84}]},{"key":"[\"single\",4,\"down\",5,null,[2,5]]","profiles":[{"win":538,"pips":910,"minus":1380,"block":26},{"win":538,"pips":910,"minus":1380,"block":26},{"win":568,"pips":734,"minus":1590,"block":26},{"win":538,"pips":910,"minus":1380,"block":26},{"win":538,"pips":910,"minus":1380,"block":26},{"win":568,"pips":734,"minus":1590,"block":26},{"win":550,"pips":853,"minus":2100,"block":30},{"win":550,"pips":853,"minus":2100,"block":30},{"win":580,"pips":677,"minus":2310,"block":30}]},{"key":"[\"double-sequence\",null,null,null,[5],null]","profiles":[{"win":383,"pips":1846,"minus":750,"block":17},{"win":383,"pips":1846,"minus":750,"block":17},{"win":435,"pips":1407,"minus":1250,"block":17},{"win":383,"pips":1846,"minus":750,"block":17},{"win":383,"pips":1846,"minus":750,"block":17},{"win":435,"pips":1407,"minus":1250,"block":17},{"win":371,"pips":1838,"minus":1270,"block":48},{"win":371,"pips":1838,"minus":1270,"block":48},{"win":423,"pips":1399,"minus":1770,"block":48}]}]},{"seed":29110601,"stats":[{"key":"[\"single\",0,\"up\",4,null,[0,4]]","profiles":[{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10},{"win":794,"pips":1042,"minus":5330,"block":10}]},{"key":"[\"single\",5,\"up\",6,null,[0,6]]","profiles":[{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8},{"win":760,"pips":1060,"minus":2610,"block":8}]},{"key":"[\"double-sequence\",null,null,null,[5],null]","profiles":[{"win":286,"pips":5930,"minus":740,"block":36},{"win":361,"pips":4553,"minus":830,"block":22},{"win":331,"pips":4745,"minus":880,"block":22},{"win":406,"pips":4388,"minus":1600,"block":21},{"win":511,"pips":2486,"minus":1700,"block":3},{"win":492,"pips":2657,"minus":1570,"block":3},{"win":408,"pips":4387,"minus":1610,"block":21},{"win":502,"pips":2527,"minus":1730,"block":3},{"win":483,"pips":2698,"minus":1600,"block":3}]}]},{"seed":29110602,"stats":[{"key":"[\"single\",0,\"up\",0,null,[0,4]]","profiles":[{"win":0,"pips":5124,"minus":0,"block":10},{"win":0,"pips":5190,"minus":0,"block":7},{"win":2,"pips":4519,"minus":0,"block":17},{"win":0,"pips":5444,"minus":0,"block":10},{"win":0,"pips":5422,"minus":0,"block":9},{"win":2,"pips":4516,"minus":0,"block":15},{"win":0,"pips":4660,"minus":0,"block":12},{"win":0,"pips":4583,"minus":0,"block":14},{"win":1,"pips":3176,"minus":0,"block":26}]},{"key":"[\"single\",0,\"left\",0,null,[0,4]]","profiles":[{"win":0,"pips":5159,"minus":0,"block":15},{"win":0,"pips":5207,"minus":0,"block":15},{"win":2,"pips":4506,"minus":0,"block":23},{"win":0,"pips":5424,"minus":0,"block":16},{"win":0,"pips":5414,"minus":0,"block":18},{"win":2,"pips":4491,"minus":0,"block":26},{"win":0,"pips":4666,"minus":0,"block":18},{"win":0,"pips":4678,"minus":0,"block":20},{"win":2,"pips":3325,"minus":0,"block":35}]},{"key":"[\"single\",0,\"right\",0,null,[0,4]]","profiles":[{"win":0,"pips":5136,"minus":0,"block":11},{"win":0,"pips":5209,"minus":0,"block":7},{"win":2,"pips":4526,"minus":0,"block":19},{"win":0,"pips":5434,"minus":0,"block":11},{"win":0,"pips":5418,"minus":0,"block":9},{"win":2,"pips":4504,"minus":0,"block":19},{"win":0,"pips":4674,"minus":0,"block":14},{"win":0,"pips":4640,"minus":0,"block":16},{"win":1,"pips":3207,"minus":0,"block":27}]}]},{"seed":29110603,"stats":[{"key":"[\"single\",2,\"right\",2,null,[2,6]]","profiles":[{"win":231,"pips":6531,"minus":250,"block":21},{"win":230,"pips":6286,"minus":90,"block":22},{"win":230,"pips":6286,"minus":90,"block":22},{"win":179,"pips":5971,"minus":260,"block":47},{"win":191,"pips":5805,"minus":70,"block":49},{"win":191,"pips":5805,"minus":70,"block":49},{"win":187,"pips":5405,"minus":360,"block":78},{"win":198,"pips":5627,"minus":0,"block":105},{"win":198,"pips":5627,"minus":0,"block":105}]},{"key":"[\"single\",3,\"right\",3,null,[3,6]]","profiles":[{"win":327,"pips":4163,"minus":110,"block":10},{"win":340,"pips":4260,"minus":80,"block":14},{"win":326,"pips":4309,"minus":160,"block":19},{"win":386,"pips":3060,"minus":80,"block":10},{"win":404,"pips":3066,"minus":50,"block":12},{"win":387,"pips":3442,"minus":220,"block":32},{"win":380,"pips":3000,"minus":260,"block":9},{"win":393,"pips":3047,"minus":230,"block":9},{"win":391,"pips":3373,"minus":470,"block":31}]},{"key":"[\"double-sequence\",null,null,null,[4],null]","profiles":[{"win":21,"pips":12807,"minus":0,"block":6},{"win":24,"pips":10740,"minus":0,"block":7},{"win":36,"pips":8772,"minus":0,"block":5},{"win":15,"pips":11054,"minus":0,"block":8},{"win":18,"pips":9177,"minus":0,"block":4},{"win":27,"pips":7709,"minus":0,"block":9},{"win":24,"pips":8496,"minus":0,"block":18},{"win":15,"pips":7495,"minus":0,"block":14},{"win":25,"pips":6031,"minus":0,"block":23}]}]},{"seed":29110604,"stats":[{"key":"[\"single\",2,\"left\",2,null,[2,5]]","profiles":[{"win":22,"pips":4938,"minus":0,"block":47},{"win":12,"pips":5133,"minus":0,"block":10},{"win":13,"pips":4786,"minus":0,"block":45},{"win":20,"pips":5283,"minus":0,"block":54},{"win":2,"pips":5612,"minus":0,"block":9},{"win":1,"pips":5173,"minus":0,"block":8},{"win":19,"pips":5211,"minus":0,"block":56},{"win":4,"pips":5012,"minus":0,"block":12},{"win":3,"pips":4663,"minus":0,"block":8}]},{"key":"[\"single\",5,\"left\",0,null,[0,5]]","profiles":[{"win":34,"pips":4863,"minus":0,"block":30},{"win":12,"pips":5292,"minus":0,"block":47},{"win":15,"pips":5394,"minus":0,"block":50},{"win":23,"pips":5143,"minus":0,"block":22},{"win":2,"pips":5863,"minus":0,"block":56},{"win":2,"pips":5923,"minus":0,"block":78},{"win":23,"pips":5143,"minus":0,"block":22},{"win":2,"pips":5863,"minus":0,"block":56},{"win":2,"pips":5923,"minus":0,"block":78}]}]},{"seed":29110605,"stats":[{"key":"[\"double-sequence\",null,null,null,[2],null]","profiles":[{"win":144,"pips":5582,"minus":920,"block":55},{"win":152,"pips":5453,"minus":1030,"block":52},{"win":162,"pips":5374,"minus":1130,"block":52},{"win":193,"pips":4571,"minus":1300,"block":36},{"win":201,"pips":4442,"minus":1410,"block":33},{"win":211,"pips":4363,"minus":1510,"block":33},{"win":187,"pips":4744,"minus":1300,"block":33},{"win":195,"pips":4615,"minus":1410,"block":30},{"win":205,"pips":4536,"minus":1510,"block":30}]},{"key":"[\"double-sequence\",null,null,null,[2,0],null]","profiles":[{"win":452,"pips":2977,"minus":70,"block":93},{"win":488,"pips":2761,"minus":70,"block":92},{"win":478,"pips":2785,"minus":80,"block":102},{"win":590,"pips":1944,"minus":70,"block":75},{"win":626,"pips":1728,"minus":70,"block":74},{"win":616,"pips":1752,"minus":80,"block":84},{"win":566,"pips":2095,"minus":70,"block":80},{"win":602,"pips":1879,"minus":70,"block":79},{"win":592,"pips":1903,"minus":80,"block":89}]},{"key":"[\"double-sequence\",null,null,null,[2,0,6],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]},{"key":"[\"double-sequence\",null,null,null,[2,6],null]","profiles":[{"win":420,"pips":3102,"minus":740,"block":108},{"win":516,"pips":2403,"minus":810,"block":105},{"win":534,"pips":2318,"minus":950,"block":102},{"win":495,"pips":2590,"minus":1200,"block":128},{"win":591,"pips":1891,"minus":1270,"block":125},{"win":609,"pips":1806,"minus":1410,"block":122},{"win":497,"pips":2580,"minus":1250,"block":128},{"win":593,"pips":1881,"minus":1320,"block":125},{"win":611,"pips":1796,"minus":1460,"block":122}]},{"key":"[\"double-sequence\",null,null,null,[2,6,0],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]},{"key":"[\"double-sequence\",null,null,null,[0],null]","profiles":[{"win":319,"pips":4094,"minus":860,"block":45},{"win":337,"pips":3770,"minus":1360,"block":39},{"win":337,"pips":3770,"minus":1360,"block":40},{"win":326,"pips":3737,"minus":860,"block":36},{"win":344,"pips":3413,"minus":1360,"block":30},{"win":344,"pips":3413,"minus":1360,"block":31},{"win":358,"pips":3617,"minus":1100,"block":32},{"win":376,"pips":3293,"minus":1600,"block":26},{"win":376,"pips":3293,"minus":1600,"block":27}]},{"key":"[\"double-sequence\",null,null,null,[0,2],null]","profiles":[{"win":452,"pips":2977,"minus":70,"block":93},{"win":488,"pips":2761,"minus":70,"block":92},{"win":478,"pips":2785,"minus":80,"block":102},{"win":590,"pips":1944,"minus":70,"block":75},{"win":626,"pips":1728,"minus":70,"block":74},{"win":616,"pips":1752,"minus":80,"block":84},{"win":566,"pips":2095,"minus":70,"block":80},{"win":602,"pips":1879,"minus":70,"block":79},{"win":592,"pips":1903,"minus":80,"block":89}]},{"key":"[\"double-sequence\",null,null,null,[0,2,6],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]},{"key":"[\"double-sequence\",null,null,null,[0,6],null]","profiles":[{"win":507,"pips":2840,"minus":280,"block":79},{"win":596,"pips":2102,"minus":250,"block":72},{"win":626,"pips":1944,"minus":260,"block":66},{"win":626,"pips":1857,"minus":330,"block":90},{"win":715,"pips":1119,"minus":300,"block":83},{"win":745,"pips":961,"minus":310,"block":77},{"win":626,"pips":1857,"minus":300,"block":90},{"win":715,"pips":1119,"minus":270,"block":83},{"win":745,"pips":961,"minus":280,"block":77}]},{"key":"[\"double-sequence\",null,null,null,[0,6,2],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]},{"key":"[\"double-sequence\",null,null,null,[6],null]","profiles":[{"win":186,"pips":4792,"minus":890,"block":44},{"win":192,"pips":4554,"minus":950,"block":34},{"win":190,"pips":4576,"minus":940,"block":34},{"win":212,"pips":4017,"minus":1050,"block":32},{"win":218,"pips":3779,"minus":1110,"block":22},{"win":216,"pips":3801,"minus":1100,"block":22},{"win":206,"pips":4055,"minus":1000,"block":29},{"win":212,"pips":3817,"minus":1060,"block":19},{"win":210,"pips":3839,"minus":1050,"block":19}]},{"key":"[\"double-sequence\",null,null,null,[6,2],null]","profiles":[{"win":420,"pips":3102,"minus":740,"block":108},{"win":516,"pips":2403,"minus":810,"block":105},{"win":534,"pips":2318,"minus":950,"block":102},{"win":495,"pips":2590,"minus":1200,"block":128},{"win":591,"pips":1891,"minus":1270,"block":125},{"win":609,"pips":1806,"minus":1410,"block":122},{"win":497,"pips":2580,"minus":1250,"block":128},{"win":593,"pips":1881,"minus":1320,"block":125},{"win":611,"pips":1796,"minus":1460,"block":122}]},{"key":"[\"double-sequence\",null,null,null,[6,2,0],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]},{"key":"[\"double-sequence\",null,null,null,[6,0],null]","profiles":[{"win":507,"pips":2840,"minus":280,"block":79},{"win":596,"pips":2102,"minus":250,"block":72},{"win":626,"pips":1944,"minus":260,"block":66},{"win":626,"pips":1857,"minus":330,"block":90},{"win":715,"pips":1119,"minus":300,"block":83},{"win":745,"pips":961,"minus":310,"block":77},{"win":626,"pips":1857,"minus":300,"block":90},{"win":715,"pips":1119,"minus":270,"block":83},{"win":745,"pips":961,"minus":280,"block":77}]},{"key":"[\"double-sequence\",null,null,null,[6,0,2],null]","profiles":[{"win":492,"pips":2727,"minus":0,"block":132},{"win":601,"pips":1866,"minus":0,"block":122},{"win":597,"pips":1893,"minus":0,"block":129},{"win":523,"pips":2424,"minus":0,"block":162},{"win":632,"pips":1563,"minus":0,"block":152},{"win":628,"pips":1590,"minus":0,"block":159},{"win":529,"pips":2378,"minus":0,"block":157},{"win":638,"pips":1517,"minus":0,"block":147},{"win":634,"pips":1544,"minus":0,"block":154}]}]},{"seed":29110606,"stats":[{"key":"[\"single\",2,\"up\",3,null,[3,4]]","profiles":[{"win":416,"pips":2945,"minus":100,"block":17},{"win":497,"pips":2354,"minus":100,"block":30},{"win":558,"pips":2168,"minus":140,"block":20},{"win":459,"pips":2138,"minus":160,"block":34},{"win":583,"pips":1249,"minus":160,"block":64},{"win":664,"pips":1038,"minus":220,"block":44},{"win":580,"pips":1618,"minus":220,"block":43},{"win":691,"pips":959,"minus":220,"block":62},{"win":768,"pips":684,"minus":300,"block":53}]},{"key":"[\"single\",2,\"down\",3,null,[3,4]]","profiles":[{"win":391,"pips":3067,"minus":50,"block":23},{"win":476,"pips":2478,"minus":50,"block":33},{"win":547,"pips":2218,"minus":80,"block":26},{"win":450,"pips":2233,"minus":80,"block":40},{"win":580,"pips":1315,"minus":100,"block":68},{"win":674,"pips":998,"minus":140,"block":48},{"win":532,"pips":1720,"minus":70,"block":60},{"win":643,"pips":1073,"minus":90,"block":74},{"win":745,"pips":695,"minus":130,"block":58}]},{"key":"[\"double-sequence\",null,null,null,[0],null]","profiles":[{"win":420,"pips":3254,"minus":0,"block":16},{"win":446,"pips":2435,"minus":0,"block":53},{"win":500,"pips":2238,"minus":0,"block":74},{"win":460,"pips":2742,"minus":0,"block":58},{"win":520,"pips":1716,"minus":0,"block":126},{"win":605,"pips":1360,"minus":0,"block":144},{"win":476,"pips":2218,"minus":0,"block":101},{"win":484,"pips":1748,"minus":0,"block":179},{"win":546,"pips":1487,"minus":0,"block":194}]}]},{"seed":29110607,"stats":[{"key":"[\"single\",3,\"left\",3,null,[3,4]]","profiles":[{"win":621,"pips":1008,"minus":2270,"block":48},{"win":678,"pips":772,"minus":2210,"block":48},{"win":678,"pips":772,"minus":2210,"block":48},{"win":718,"pips":592,"minus":2540,"block":41},{"win":775,"pips":356,"minus":2480,"block":41},{"win":775,"pips":356,"minus":2480,"block":41},{"win":718,"pips":592,"minus":2540,"block":41},{"win":775,"pips":356,"minus":2480,"block":41},{"win":775,"pips":356,"minus":2480,"block":41}]},{"key":"[\"double-sequence\",null,null,null,[2],null]","profiles":[{"win":626,"pips":1524,"minus":2210,"block":75},{"win":629,"pips":1245,"minus":1530,"block":81},{"win":629,"pips":1245,"minus":1530,"block":81},{"win":629,"pips":1024,"minus":1750,"block":109},{"win":632,"pips":745,"minus":1070,"block":115},{"win":632,"pips":745,"minus":1070,"block":115},{"win":629,"pips":1024,"minus":1750,"block":109},{"win":632,"pips":745,"minus":1070,"block":115},{"win":632,"pips":745,"minus":1070,"block":115}]}]}]. Small cohort, no general strategy promotion. Next: repeat with pass-conditioned support and orbit-symmetric policy tie breaks; recover native gates. Historical 180000 matched-seat rounds separate. No PWA or Actions changes.


## 2026-11-29 17:55 Asia/Baku — hidden allocator conditional connector histogram

- Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and gate sources. Executed actual fetched engine, hidden-world, round-driver, turn-kernel, turn-dispatcher, decision-regret, strategy-runner and initializer modules in isolated V8 CommonJS loader (no dependency stubs). Native full gates not executed; branch unlock, block allocation and loneZero remain provisional.
- Six fixed post-opening starter hands, 20,000 worlds each, shared seed range 29111700..29131699 inclusive. Zero new gameplay deals or continuations; 120,000 allocator calls, not independent across strata. No strategy or win/pips/minus/regret metrics. Historical 180,000 matched-seat rounds separate.
- Reproduce: use engine.createDoubleSixDeck() in canonical order; for k=0..5 set connectors to ordinary tiles containing 6 except 1-6; focal hand = [1-6] + connectors.slice(k) + first (3+k) deck tiles not containing 6 and not 1-1. Known tiles [1-1], focal seat 0, sizes [9,9,9], empty stock, branchState=createBranchState([1,1]), openingState=createOpeningState([1]), visible hands [focalHand,[],[]], currentPlayer=0. For each seed call hidden-world.sampleWorld; locate holder of 6-6 and count ordinary 6-connectors in that hand.
- Histograms by k, bins 0..k: [20000]; [10550,9450]; [5291,10598,4111]; [2509,8436,7396,1659]; [1049,5649,8374,4359,569]; [380,3279,7609,6529,2005,198]. Seat 1 held 6-6 in 9965/20000 for each stratum (shared seeds and canonical pool position).
- Exact uniform conditional zero-connector probabilities from previous oracle C(17-k,8)/C(17,8): 100%,52.94%,26.47%,12.35%,5.29%,2.04%; observed 100%,52.75%,26.455%,12.545%,5.245%,1.90%. Largest absolute deviation about 0.20 percentage points. This is an allocator calibration check, not evidence of strategic value or a calibrated real opponent posterior; observed choices and passes are not conditioned on. No formal independence or RNG certification.
- Next: compare pass-conditioned allocator against exact support on reachable positions and measure paired decision regret; native full checkout/gates still required for formal validation. No live PWA or Actions changes.


## 2026-11-29 18:50 Asia/Baku — exact pass-conditioned decision holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9, provisional global-ever-open; block winner and loneZero unresolved. Actual fetched CommonJS modules executed in isolated V8, native gates not run. Seeds 29111800 onward, scan at most 300, latest eligible snapshot per seed, stop at 40. Generation seed-even min-hand-pips, odd fast-doubles; continuation min-hand-pips, same seed per candidate/world. Enumerate all labeled allocations, canonicalize hands, filter using reconstructed pass-time hand and forbiddenGlobal masks. Compare maximum first-finish rate, then minimum mean remainder, then lexical action key under uniform prior vs uniform pass-compatible support; evaluate both on latter. Blocks count as no first finish, no block winner assigned. No choice likelihood. In-sample exact posterior optimization, not real-player validation; small selected late-state cohort. Historical 180000 separate. Next: replicate with different continuation policies and earlier positions; recover native gates. No PWA changes.

{"deals":88,"raw":157,"valid":98,"rollouts":444,"positions":40,"changed":2,"improved":1,"meanRegret":0.025,"rows":[{"seed":29111800,"raw":20,"valid":10,"u":"double-sequence|||0|0-0","v":"double-sequence|||0|0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111801,"raw":3,"valid":3,"u":"single|left|4||0-4","v":"single|left|4||0-4","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111804,"raw":3,"valid":1,"u":"single|down|3||2-3","v":"single|down|3||2-3","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111806,"raw":10,"valid":4,"u":"single|down|0||0-4","v":"single|down|0||0-4","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111810,"raw":2,"valid":1,"u":"single|down|0||0-2","v":"single|down|0||0-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111812,"raw":3,"valid":3,"u":"mixed-finish|right|0|0|0-1,0-0","v":"mixed-finish|right|0|0|0-1,0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111825,"raw":2,"valid":2,"u":"single|down|3||0-3","v":"single|down|3||0-3","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111828,"raw":3,"valid":3,"u":"single|down|4||0-4","v":"single|down|4||0-4","regret":0,"pipDelta":0,"priorWin":0.3333333333333333,"posteriorWin":0.3333333333333333},{"seed":29111833,"raw":2,"valid":2,"u":"single|left|2||2-5","v":"single|left|2||2-5","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111836,"raw":2,"valid":2,"u":"single|down|1||0-1","v":"single|down|1||0-1","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111837,"raw":2,"valid":1,"u":"single|down|0||0-5","v":"single|down|0||0-5","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111840,"raw":6,"valid":6,"u":"double-sequence|||0|0-0","v":"double-sequence|||0|0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111841,"raw":3,"valid":3,"u":"single|right|2||2-5","v":"single|right|2||2-5","regret":0,"pipDelta":0,"priorWin":0.3333333333333333,"posteriorWin":0.3333333333333333},{"seed":29111842,"raw":6,"valid":1,"u":"double-sequence|||0|0-0","v":"double-sequence|||0|0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111844,"raw":3,"valid":3,"u":"single|down|0||0-4","v":"single|down|0||0-4","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111845,"raw":2,"valid":1,"u":"single|down|1||1-2","v":"single|down|1||1-2","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111847,"raw":3,"valid":1,"u":"single|up|5||0-5","v":"single|up|5||0-5","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111848,"raw":2,"valid":1,"u":"single|down|2||1-2","v":"single|down|2||1-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111849,"raw":3,"valid":3,"u":"single|left|3||0-3","v":"single|left|3||0-3","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111850,"raw":3,"valid":1,"u":"single|down|2||0-2","v":"single|down|2||0-2","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111852,"raw":4,"valid":4,"u":"single|left|2||0-2","v":"single|left|2||0-2","regret":0,"pipDelta":0,"priorWin":0.75,"posteriorWin":0.75},{"seed":29111855,"raw":3,"valid":3,"u":"single|right|4||2-4","v":"single|right|4||2-4","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111856,"raw":2,"valid":2,"u":"single|down|1||1-2","v":"single|down|1||1-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111857,"raw":4,"valid":4,"u":"single|right|2||0-2","v":"single|right|2||0-2","regret":0,"pipDelta":0,"priorWin":0.25,"posteriorWin":0.25},{"seed":29111858,"raw":3,"valid":3,"u":"mixed-finish|left|0|0|0-3,0-0","v":"mixed-finish|left|0|0|0-3,0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111859,"raw":2,"valid":2,"u":"single|left|2||0-2","v":"single|left|2||0-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111860,"raw":3,"valid":3,"u":"single|left|2||0-2","v":"single|left|2||0-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111864,"raw":4,"valid":4,"u":"single|up|1||1-3","v":"single|up|1||1-3","regret":0,"pipDelta":0,"priorWin":0.75,"posteriorWin":0.75},{"seed":29111865,"raw":2,"valid":1,"u":"single|down|2||1-2","v":"single|down|2||1-2","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111866,"raw":3,"valid":3,"u":"single|left|6||3-6","v":"single|left|6||3-6","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111868,"raw":2,"valid":1,"u":"single|left|4||2-4","v":"single|left|4||2-4","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111870,"raw":3,"valid":1,"u":"single|down|2||0-2","v":"single|down|1||0-1","regret":1,"pipDelta":1,"priorWin":0,"posteriorWin":1},{"seed":29111872,"raw":2,"valid":1,"u":"single|down|2||0-2","v":"single|down|2||0-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111874,"raw":6,"valid":3,"u":"single|left|0||0-2","v":"single|left|0||0-2","regret":0,"pipDelta":0,"priorWin":0.6666666666666666,"posteriorWin":0.6666666666666666},{"seed":29111876,"raw":4,"valid":1,"u":"mixed-finish|right|0|0|0-2,0-0","v":"mixed-finish|right|0|0|0-2,0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111879,"raw":2,"valid":1,"u":"single|left|1||0-1","v":"single|left|1||0-1","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111880,"raw":10,"valid":1,"u":"mixed-finish|down|4|0|3-4,0-0","v":"double-sequence|||0|0-0","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111883,"raw":6,"valid":3,"u":"single|down|1||1-2","v":"single|down|1||1-2","regret":0,"pipDelta":0,"priorWin":1,"posteriorWin":1},{"seed":29111886,"raw":3,"valid":2,"u":"single|right|4||0-4","v":"single|right|4||0-4","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0},{"seed":29111887,"raw":6,"valid":3,"u":"single|up|1||0-1","v":"single|up|1||0-1","regret":0,"pipDelta":0,"priorWin":0,"posteriorWin":0}],"modules":["pass-history-conditioned-support.js","engine.js","initializer.js","turn-dispatcher.js","turn-kernel.js","round-driver.js","hidden-world-enumeration.js","decision-regret.js","strategy-runner.js"]}


## 2026-11-29 20:51 Asia/Baku — earlier pass-conditioned decision holdout

{"timestamp":"2026-11-29T20:51:00+04:00","engine":"qosa-research-0.5.3","rules":"qosa-1.0.0 provisional global-ever-open; blocks not wins","seedStart":29112000,"deals":47,"positions":16,"raw":2807,"valid":634,"evals":37863,"profiles":["min-hand-pips","fast-doubles","random-legal"],"changed":[5,4,2],"meanGain":[0.047619047619047616,0.02331349206349206,0.04464285714285714],"rows":[{"seed":29112000,"turn":13,"sizes":[5,5,5],"raw":252,"valid":6,"picks":[{"prior":"single|right|3||1-3","posterior":"single|left|3||1-3","gain":0},{"prior":"single|up|3||3-5","posterior":"single|up|3||3-5","gain":0},{"prior":"single|up|3||3-5","posterior":"single|up|3||3-5","gain":0}],"stats":[{"key":"single|up|3||3-5","profiles":[{"all":72,"valid":4,"pips":10,"minus":0,"block":0,"turns":155},{"all":136,"valid":3,"pips":13,"minus":0,"block":0,"turns":156},{"all":122,"valid":4,"pips":10,"minus":0,"block":0,"turns":158}]},{"key":"single|left|3||1-3","profiles":[{"all":75,"valid":4,"pips":25,"minus":0,"block":1,"turns":153},{"all":99,"valid":2,"pips":26,"minus":0,"block":0,"turns":158},{"all":111,"valid":2,"pips":19,"minus":0,"block":1,"turns":160}]},{"key":"single|right|3||1-3","profiles":[{"all":84,"valid":4,"pips":25,"minus":0,"block":1,"turns":153},{"all":101,"valid":2,"pips":26,"minus":0,"block":0,"turns":158},{"all":111,"valid":2,"pips":24,"minus":0,"block":1,"turns":160}]}]},{"seed":29112001,"turn":14,"sizes":[5,5,5],"raw":252,"valid":56,"picks":[{"prior":"single|down|2||1-2","posterior":"single|down|2||1-2","gain":0},{"prior":"single|down|4||1-4","posterior":"single|down|2||1-2","gain":0.017857142857142856},{"prior":"single|down|2||1-2","posterior":"single|down|2||1-2","gain":0}],"stats":[{"key":"single|right|2||1-2","profiles":[{"all":93,"valid":31,"pips":99,"minus":0,"block":0,"turns":1471},{"all":184,"valid":50,"pips":25,"minus":0,"block":0,"turns":1516},{"all":169,"valid":41,"pips":39,"minus":0,"block":0,"turns":1513}]},{"key":"single|down|2||1-2","profiles":[{"all":118,"valid":32,"pips":85,"minus":0,"block":0,"turns":1473},{"all":206,"valid":54,"pips":9,"minus":0,"block":0,"turns":1511},{"all":182,"valid":45,"pips":35,"minus":0,"block":0,"turns":1515}]},{"key":"single|right|0||0-1","profiles":[{"all":89,"valid":26,"pips":181,"minus":0,"block":1,"turns":1477},{"all":107,"valid":28,"pips":136,"minus":0,"block":5,"turns":1514},{"all":142,"valid":33,"pips":110,"minus":0,"block":1,"turns":1518}]},{"key":"single|down|0||0-1","profiles":[{"all":96,"valid":29,"pips":162,"minus":0,"block":0,"turns":1473},{"all":143,"valid":36,"pips":90,"minus":0,"block":4,"turns":1504},{"all":144,"valid":32,"pips":111,"minus":0,"block":1,"turns":1516}]},{"key":"single|right|3||1-3","profiles":[{"all":111,"valid":15,"pips":139,"minus":0,"block":0,"turns":1483},{"all":160,"valid":28,"pips":100,"minus":0,"block":0,"turns":1540},{"all":158,"valid":29,"pips":100,"minus":0,"block":1,"turns":1513}]},{"key":"single|down|3||1-3","profiles":[{"all":76,"valid":15,"pips":139,"minus":0,"block":0,"turns":1483},{"all":207,"valid":52,"pips":15,"minus":0,"block":0,"turns":1507},{"all":148,"valid":23,"pips":111,"minus":0,"block":1,"turns":1534}]},{"key":"single|right|4||1-4","profiles":[{"all":33,"valid":13,"pips":182,"minus":0,"block":0,"turns":1462},{"all":201,"valid":50,"pips":20,"minus":0,"block":0,"turns":1513},{"all":152,"valid":36,"pips":70,"minus":0,"block":0,"turns":1512}]},{"key":"single|down|4||1-4","profiles":[{"all":69,"valid":14,"pips":197,"minus":0,"block":0,"turns":1481},{"all":218,"valid":53,"pips":11,"minus":0,"block":0,"turns":1509},{"all":178,"valid":39,"pips":51,"minus":0,"block":0,"turns":1507}]}]},{"seed":29112008,"turn":12,"sizes":[4,5,5],"raw":252,"valid":126,"picks":[{"prior":"single|down|1||0-1","posterior":"single|down|1||0-1","gain":0},{"prior":"single|down|5||0-5","posterior":"single|down|5||0-5","gain":0},{"prior":"single|down|1||0-1","posterior":"single|down|1||0-1","gain":0}],"stats":[{"key":"single|left|4||1-4","profiles":[{"all":159,"valid":73,"pips":61,"minus":0,"block":12,"turns":3016},{"all":173,"valid":86,"pips":44,"minus":0,"block":10,"turns":2950},{"all":142,"valid":70,"pips":140,"minus":0,"block":8,"turns":3128}]},{"key":"single|left|0||0-1","profiles":[{"all":209,"valid":103,"pips":120,"minus":0,"block":9,"turns":2883},{"all":221,"valid":114,"pips":65,"minus":0,"block":6,"turns":2815},{"all":136,"valid":71,"pips":305,"minus":0,"block":11,"turns":3109}]},{"key":"single|down|1||0-1","profiles":[{"all":241,"valid":118,"pips":40,"minus":0,"block":5,"turns":2811},{"all":240,"valid":118,"pips":40,"minus":0,"block":5,"turns":2796},{"all":204,"valid":102,"pips":135,"minus":0,"block":2,"turns":2929}]},{"key":"single|down|5||0-5","profiles":[{"all":232,"valid":117,"pips":9,"minus":0,"block":2,"turns":2898},{"all":244,"valid":123,"pips":3,"minus":0,"block":0,"turns":2794},{"all":183,"valid":95,"pips":117,"minus":0,"block":2,"turns":3006}]}]},{"seed":29112010,"turn":13,"sizes":[5,5,5],"raw":252,"valid":56,"picks":[{"prior":"single|right|2||2-4","posterior":"single|right|2||2-4","gain":0},{"prior":"single|left|3||3-5","posterior":"single|left|3||3-5","gain":0},{"prior":"single|right|2||2-4","posterior":"single|right|2||2-4","gain":0}],"stats":[{"key":"single|right|2||2-4","profiles":[{"all":134,"valid":27,"pips":240,"minus":0,"block":2,"turns":1452},{"all":120,"valid":26,"pips":150,"minus":0,"block":2,"turns":1447},{"all":130,"valid":26,"pips":200,"minus":0,"block":2,"turns":1472}]},{"key":"single|right|0||0-4","profiles":[{"all":79,"valid":11,"pips":525,"minus":0,"block":0,"turns":1551},{"all":139,"valid":28,"pips":226,"minus":0,"block":1,"turns":1502},{"all":60,"valid":15,"pips":408,"minus":0,"block":5,"turns":1538}]},{"key":"single|right|6||4-6","profiles":[{"all":67,"valid":14,"pips":281,"minus":0,"block":2,"turns":1480},{"all":180,"valid":34,"pips":104,"minus":0,"block":0,"turns":1459},{"all":106,"valid":24,"pips":241,"minus":0,"block":1,"turns":1483}]},{"key":"single|left|2||2-5","profiles":[{"all":60,"valid":20,"pips":276,"minus":0,"block":4,"turns":1461},{"all":125,"valid":24,"pips":202,"minus":0,"block":0,"turns":1441},{"all":98,"valid":21,"pips":244,"minus":0,"block":2,"turns":1466}]},{"key":"single|left|3||3-5","profiles":[{"all":70,"valid":16,"pips":393,"minus":0,"block":0,"turns":1428},{"all":201,"valid":42,"pips":117,"minus":0,"block":2,"turns":1459},{"all":76,"valid":11,"pips":419,"minus":0,"block":3,"turns":1461}]}]},{"seed":29112011,"turn":15,"sizes":[4,4,4],"raw":70,"valid":1,"picks":[{"prior":"single|right|0||0-5","posterior":"single|right|0||0-5","gain":0},{"prior":"single|right|0||0-5","posterior":"single|right|0||0-5","gain":0},{"prior":"single|left|3||2-3","posterior":"single|left|3||2-3","gain":0}],"stats":[{"key":"single|up|0||0-5","profiles":[{"all":69,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22},{"all":69,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22},{"all":57,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22}]},{"key":"single|right|0||0-5","profiles":[{"all":69,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22},{"all":69,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22},{"all":58,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22}]},{"key":"single|left|3||2-3","profiles":[{"all":67,"valid":0,"pips":3,"minus":0,"block":0,"turns":26},{"all":67,"valid":0,"pips":3,"minus":0,"block":0,"turns":26},{"all":63,"valid":1,"pips":0,"minus":-10,"block":0,"turns":22}]}]},{"seed":29112014,"turn":13,"sizes":[4,5,5],"raw":126,"valid":70,"picks":[{"prior":"single|down|5||1-5","posterior":"single|down|5||1-5","gain":0},{"prior":"single|down|3||1-3","posterior":"single|down|3||1-3","gain":0},{"prior":"single|down|5||1-5","posterior":"single|down|5||1-5","gain":0}],"stats":[{"key":"single|down|5||1-5","profiles":[{"all":36,"valid":32,"pips":141,"minus":0,"block":2,"turns":1763},{"all":24,"valid":20,"pips":170,"minus":0,"block":0,"turns":1770},{"all":38,"valid":29,"pips":159,"minus":0,"block":0,"turns":1785}]},{"key":"single|down|3||1-3","profiles":[{"all":33,"valid":17,"pips":271,"minus":0,"block":1,"turns":1743},{"all":57,"valid":24,"pips":202,"minus":0,"block":3,"turns":1751},{"all":26,"valid":16,"pips":311,"minus":0,"block":2,"turns":1777}]},{"key":"single|down|2||1-2","profiles":[{"all":20,"valid":9,"pips":431,"minus":0,"block":0,"turns":1748},{"all":28,"valid":14,"pips":254,"minus":0,"block":2,"turns":1768},{"all":21,"valid":12,"pips":335,"minus":0,"block":2,"turns":1765}]},{"key":"single|right|3||3-6","profiles":[{"all":15,"valid":8,"pips":224,"minus":0,"block":0,"turns":1731},{"all":12,"valid":6,"pips":224,"minus":0,"block":0,"turns":1732},{"all":14,"valid":10,"pips":226,"minus":0,"block":0,"turns":1749}]}]},{"seed":29112015,"turn":13,"sizes":[5,5,5],"raw":252,"valid":126,"picks":[{"prior":"single|left|0||0-3","posterior":"single|left|0||0-3","gain":0},{"prior":"double-sequence|||2|2-2","posterior":"single|right|2||1-2","gain":0.015873015873015872},{"prior":"single|left|0||0-3","posterior":"single|left|0||0-3","gain":0}],"stats":[{"key":"single|up|2||1-2","profiles":[{"all":125,"valid":66,"pips":500,"minus":0,"block":0,"turns":3295},{"all":219,"valid":109,"pips":79,"minus":0,"block":2,"turns":3290},{"all":159,"valid":81,"pips":244,"minus":-30,"block":7,"turns":3331}]},{"key":"single|right|2||1-2","profiles":[{"all":125,"valid":66,"pips":500,"minus":0,"block":0,"turns":3295},{"all":219,"valid":109,"pips":79,"minus":0,"block":2,"turns":3290},{"all":167,"valid":85,"pips":228,"minus":-10,"block":7,"turns":3333}]},{"key":"single|left|0||0-3","profiles":[{"all":150,"valid":69,"pips":437,"minus":0,"block":4,"turns":3320},{"all":201,"valid":101,"pips":202,"minus":-40,"block":4,"turns":3294},{"all":190,"valid":104,"pips":181,"minus":-30,"block":2,"turns":3294}]},{"key":"double-sequence|||2|2-2","profiles":[{"all":136,"valid":66,"pips":504,"minus":0,"block":1,"turns":3261},{"all":223,"valid":107,"pips":117,"minus":0,"block":0,"turns":3296},{"all":169,"valid":81,"pips":282,"minus":0,"block":5,"turns":3327}]}]},{"seed":29112018,"turn":13,"sizes":[5,4,4],"raw":126,"valid":6,"picks":[{"prior":"single|right|0||0-3","posterior":"single|left|0||0-3","gain":0},{"prior":"single|left|0||0-3","posterior":"single|left|0||0-3","gain":0},{"prior":"single|right|0||0-3","posterior":"single|right|0||0-3","gain":0}],"stats":[{"key":"single|up|0||0-3","profiles":[{"all":77,"valid":2,"pips":16,"minus":0,"block":0,"turns":142},{"all":93,"valid":5,"pips":1,"minus":0,"block":0,"turns":139},{"all":87,"valid":1,"pips":15,"minus":0,"block":1,"turns":147}]},{"key":"single|left|0||0-3","profiles":[{"all":75,"valid":2,"pips":16,"minus":0,"block":0,"turns":142},{"all":98,"valid":5,"pips":1,"minus":0,"block":1,"turns":140},{"all":88,"valid":1,"pips":15,"minus":0,"block":1,"turns":147}]},{"key":"single|right|0||0-3","profiles":[{"all":78,"valid":2,"pips":16,"minus":0,"block":0,"turns":142},{"all":94,"valid":5,"pips":1,"minus":0,"block":0,"turns":139},{"all":89,"valid":2,"pips":9,"minus":0,"block":1,"turns":146}]}]},{"seed":29112019,"turn":13,"sizes":[5,5,5],"raw":252,"valid":21,"picks":[{"prior":"single|up|4||1-4","posterior":"single|left|0||0-5","gain":0.14285714285714285},{"prior":"single|left|0||0-5","posterior":"single|left|0||0-5","gain":0},{"prior":"double-sequence|||2|2-2","posterior":"double-sequence|||2|2-2","gain":0}],"stats":[{"key":"single|left|0||0-5","profiles":[{"all":112,"valid":10,"pips":29,"minus":0,"block":1,"turns":542},{"all":191,"valid":16,"pips":10,"minus":0,"block":0,"turns":551},{"all":166,"valid":10,"pips":29,"minus":0,"block":5,"turns":555}]},{"key":"single|up|4||1-4","profiles":[{"all":161,"valid":7,"pips":38,"minus":0,"block":0,"turns":550},{"all":173,"valid":16,"pips":10,"minus":0,"block":0,"turns":551},{"all":172,"valid":11,"pips":25,"minus":0,"block":1,"turns":552}]},{"key":"single|down|4||1-4","profiles":[{"all":155,"valid":7,"pips":36,"minus":0,"block":0,"turns":553},{"all":154,"valid":10,"pips":23,"minus":0,"block":0,"turns":557},{"all":168,"valid":13,"pips":21,"minus":0,"block":0,"turns":551}]},{"key":"double-sequence|||2|2-2","profiles":[{"all":128,"valid":6,"pips":39,"minus":0,"block":0,"turns":535},{"all":132,"valid":10,"pips":33,"minus":0,"block":1,"turns":558},{"all":175,"valid":15,"pips":22,"minus":0,"block":2,"turns":544}]}]},{"seed":29112022,"turn":16,"sizes":[5,2,4],"raw":21,"valid":1,"picks":[{"prior":"single|down|5||0-5","posterior":"single|down|5||0-5","gain":0},{"prior":"single|down|5||0-5","posterior":"single|down|5||0-5","gain":0},{"prior":"single|down|5||0-5","posterior":"single|down|5||0-5","gain":0}],"stats":[{"key":"single|down|5||0-5","profiles":[{"all":15,"valid":1,"pips":0,"minus":0,"block":0,"turns":23},{"all":15,"valid":1,"pips":0,"minus":0,"block":0,"turns":23},{"all":15,"valid":1,"pips":0,"minus":0,"block":0,"turns":23}]},{"key":"double-sequence|||3|3-3","profiles":[{"all":9,"valid":0,"pips":5,"minus":0,"block":0,"turns":25},{"all":9,"valid":0,"pips":5,"minus":0,"block":0,"turns":25},{"all":10,"valid":0,"pips":10,"minus":0,"block":0,"turns":22}]},{"key":"double-sequence|||3,2|3-3,2-2","profiles":[{"all":2,"valid":0,"pips":5,"minus":0,"block":0,"turns":22},{"all":2,"valid":0,"pips":5,"minus":0,"block":0,"turns":22},{"all":5,"valid":0,"pips":5,"minus":0,"block":0,"turns":22}]},{"key":"double-sequence|||2|2-2","profiles":[{"all":1,"valid":0,"pips":10,"minus":0,"block":0,"turns":22},{"all":1,"valid":0,"pips":10,"minus":0,"block":0,"turns":22},{"all":1,"valid":0,"pips":10,"minus":0,"block":0,"turns":22}]},{"key":"double-sequence|||2,3|2-2,3-3","profiles":[{"all":2,"valid":0,"pips":5,"minus":0,"block":0,"turns":22},{"all":2,"valid":0,"pips":5,"minus":0,"block":0,"turns":22},{"all":5,"valid":0,"pips":5,"minus":0,"block":0,"turns":22}]}]},{"seed":29112024,"turn":15,"sizes":[4,4,5],"raw":126,"valid":56,"picks":[{"prior":"single|left|4||2-4","posterior":"single|left|4||2-4","gain":0},{"prior":"single|left|4||2-4","posterior":"single|left|4||2-4","gain":0},{"prior":"single|left|5||2-5","posterior":"single|left|5||2-5","gain":0}],"stats":[{"key":"single|up|5||2-5","profiles":[{"all":64,"valid":30,"pips":260,"minus":0,"block":0,"turns":1414},{"all":123,"valid":53,"pips":30,"minus":0,"block":1,"turns":1407},{"all":100,"valid":47,"pips":90,"minus":0,"block":0,"turns":1412}]},{"key":"single|left|5||2-5","profiles":[{"all":64,"valid":30,"pips":260,"minus":0,"block":0,"turns":1414},{"all":120,"valid":51,"pips":50,"minus":0,"block":0,"turns":1408},{"all":101,"valid":47,"pips":90,"minus":0,"block":0,"turns":1412}]},{"key":"single|down|5||2-5","profiles":[{"all":64,"valid":30,"pips":260,"minus":0,"block":0,"turns":1414},{"all":122,"valid":54,"pips":20,"minus":0,"block":0,"turns":1402},{"all":99,"valid":44,"pips":120,"minus":0,"block":0,"turns":1415}]},{"key":"single|up|4||2-4","profiles":[{"all":80,"valid":44,"pips":120,"minus":0,"block":0,"turns":1394},{"all":125,"valid":55,"pips":10,"minus":0,"block":0,"turns":1401},{"all":98,"valid":46,"pips":100,"minus":0,"block":0,"turns":1407}]},{"key":"single|left|4||2-4","profiles":[{"all":80,"valid":44,"pips":120,"minus":0,"block":0,"turns":1394},{"all":125,"valid":55,"pips":10,"minus":0,"block":0,"turns":1401},{"all":99,"valid":46,"pips":100,"minus":0,"block":0,"turns":1407}]},{"key":"single|down|4||2-4","profiles":[{"all":77,"valid":41,"pips":150,"minus":0,"block":0,"turns":1397},{"all":122,"valid":52,"pips":40,"minus":0,"block":0,"turns":1404},{"all":98,"valid":45,"pips":110,"minus":0,"block":0,"turns":1408}]},{"key":"double-sequence|||4|4-4","profiles":[{"all":49,"valid":19,"pips":370,"minus":0,"block":0,"turns":1443},{"all":119,"valid":51,"pips":50,"minus":0,"block":0,"turns":1402},{"all":82,"valid":36,"pips":200,"minus":0,"block":1,"turns":1448}]}]},{"seed":29112029,"turn":15,"sizes":[4,3,4],"raw":70,"valid":5,"picks":[{"prior":"single|up|0||0-6","posterior":"single|up|0||0-6","gain":0},{"prior":"single|up|0||0-6","posterior":"single|up|0||0-6","gain":0},{"prior":"single|up|0||0-6","posterior":"single|up|0||0-6","gain":0}],"stats":[{"key":"single|left|0||0-5","profiles":[{"all":40,"valid":1,"pips":8,"minus":0,"block":4,"turns":110},{"all":14,"valid":1,"pips":8,"minus":0,"block":4,"turns":110},{"all":48,"valid":2,"pips":6,"minus":0,"block":2,"turns":122}]},{"key":"single|right|0||0-5","profiles":[{"all":40,"valid":1,"pips":8,"minus":0,"block":4,"turns":110},{"all":16,"valid":1,"pips":8,"minus":0,"block":4,"turns":110},{"all":50,"valid":2,"pips":6,"minus":0,"block":2,"turns":122}]},{"key":"single|up|0||0-6","profiles":[{"all":52,"valid":3,"pips":4,"minus":0,"block":1,"turns":119},{"all":49,"valid":3,"pips":4,"minus":0,"block":1,"turns":119},{"all":60,"valid":4,"pips":2,"minus":0,"block":1,"turns":121}]}]},{"seed":29112037,"turn":13,"sizes":[5,5,5],"raw":252,"valid":6,"picks":[{"prior":"single|left|2||2-3","posterior":"single|up|0||0-5","gain":0.3333333333333333},{"prior":"single|up|0||0-5","posterior":"single|up|0||0-5","gain":0},{"prior":"single|right|2||1-2","posterior":"single|down|2||1-2","gain":0.3333333333333333}],"stats":[{"key":"single|left|2||2-3","profiles":[{"all":179,"valid":4,"pips":4,"minus":0,"block":0,"turns":155},{"all":216,"valid":5,"pips":2,"minus":0,"block":0,"turns":157},{"all":138,"valid":2,"pips":18,"minus":0,"block":0,"turns":160}]},{"key":"single|up|0||0-5","profiles":[{"all":97,"valid":6,"pips":0,"minus":0,"block":0,"turns":156},{"all":220,"valid":6,"pips":0,"minus":0,"block":0,"turns":156},{"all":154,"valid":4,"pips":7,"minus":0,"block":0,"turns":158}]},{"key":"single|right|2||1-2","profiles":[{"all":151,"valid":2,"pips":26,"minus":0,"block":1,"turns":152},{"all":202,"valid":5,"pips":7,"minus":0,"block":1,"turns":154},{"all":163,"valid":3,"pips":12,"minus":0,"block":0,"turns":159}]},{"key":"single|down|2||1-2","profiles":[{"all":153,"valid":4,"pips":4,"minus":0,"block":0,"turns":155},{"all":163,"valid":4,"pips":4,"minus":0,"block":1,"turns":159},{"all":148,"valid":5,"pips":2,"minus":0,"block":0,"turns":158}]}]},{"seed":29112040,"turn":14,"sizes":[5,5,4],"raw":126,"valid":21,"picks":[{"prior":"single|right|2||2-3","posterior":"single|right|6||3-6","gain":0.2857142857142857},{"prior":"single|right|2||2-3","posterior":"single|right|6||3-6","gain":0.2857142857142857},{"prior":"single|right|2||2-3","posterior":"single|right|6||3-6","gain":0.38095238095238093}],"stats":[{"key":"single|right|6||3-6","profiles":[{"all":71,"valid":16,"pips":14,"minus":-30,"block":0,"turns":554},{"all":60,"valid":16,"pips":14,"minus":0,"block":0,"turns":563},{"all":85,"valid":15,"pips":29,"minus":-100,"block":0,"turns":522}]},{"key":"single|left|0||0-1","profiles":[{"all":24,"valid":4,"pips":95,"minus":0,"block":0,"turns":551},{"all":20,"valid":4,"pips":81,"minus":-10,"block":0,"turns":567},{"all":40,"valid":7,"pips":102,"minus":-50,"block":0,"turns":544}]},{"key":"single|left|2||1-2","profiles":[{"all":21,"valid":10,"pips":65,"minus":0,"block":0,"turns":542},{"all":30,"valid":14,"pips":47,"minus":0,"block":0,"turns":556},{"all":52,"valid":12,"pips":81,"minus":-70,"block":0,"turns":534}]},{"key":"single|right|2||2-3","profiles":[{"all":76,"valid":10,"pips":69,"minus":0,"block":3,"turns":552},{"all":96,"valid":10,"pips":69,"minus":0,"block":3,"turns":552},{"all":91,"valid":7,"pips":86,"minus":-50,"block":1,"turns":549}]}]},{"seed":29112041,"turn":15,"sizes":[3,4,5],"raw":126,"valid":21,"picks":[{"prior":"single|down|2||1-2","posterior":"single|down|2||1-2","gain":0},{"prior":"single|down|2||1-2","posterior":"single|down|2||1-2","gain":0},{"prior":"single|left|5||0-5","posterior":"single|left|5||0-5","gain":0}],"stats":[{"key":"single|left|5||0-5","profiles":[{"all":108,"valid":18,"pips":19,"minus":0,"block":0,"turns":513},{"all":126,"valid":21,"pips":0,"minus":0,"block":0,"turns":468},{"all":118,"valid":20,"pips":8,"minus":0,"block":0,"turns":493}]},{"key":"single|down|2||1-2","profiles":[{"all":118,"valid":20,"pips":5,"minus":0,"block":0,"turns":484},{"all":126,"valid":21,"pips":0,"minus":0,"block":0,"turns":468},{"all":101,"valid":17,"pips":29,"minus":0,"block":0,"turns":494}]}]},{"seed":29112046,"turn":13,"sizes":[5,5,5],"raw":252,"valid":56,"picks":[{"prior":"single|down|0||0-1","posterior":"single|down|0||0-1","gain":0},{"prior":"single|down|0||0-1","posterior":"single|up|0||0-1","gain":0.05357142857142857},{"prior":"single|down|0||0-1","posterior":"single|down|0||0-1","gain":0}],"stats":[{"key":"single|up|5||1-5","profiles":[{"all":63,"valid":20,"pips":109,"minus":0,"block":1,"turns":1453},{"all":113,"valid":29,"pips":43,"minus":0,"block":10,"turns":1494},{"all":113,"valid":22,"pips":76,"minus":0,"block":3,"turns":1488}]},{"key":"single|down|5||1-5","profiles":[{"all":86,"valid":24,"pips":54,"minus":0,"block":1,"turns":1460},{"all":134,"valid":28,"pips":31,"minus":0,"block":7,"turns":1494},{"all":105,"valid":24,"pips":63,"minus":0,"block":5,"turns":1479}]},{"key":"single|up|0||0-1","profiles":[{"all":54,"valid":15,"pips":199,"minus":0,"block":0,"turns":1505},{"all":161,"valid":42,"pips":49,"minus":0,"block":1,"turns":1470},{"all":111,"valid":27,"pips":147,"minus":0,"block":6,"turns":1507}]},{"key":"single|down|0||0-1","profiles":[{"all":90,"valid":27,"pips":100,"minus":0,"block":2,"turns":1460},{"all":166,"valid":39,"pips":50,"minus":0,"block":0,"turns":1474},{"all":130,"valid":30,"pips":116,"minus":0,"block":5,"turns":1501}]},{"key":"single|up|2||1-2","profiles":[{"all":28,"valid":11,"pips":141,"minus":0,"block":1,"turns":1473},{"all":85,"valid":22,"pips":60,"minus":0,"block":10,"turns":1471},{"all":102,"valid":22,"pips":75,"minus":0,"block":6,"turns":1477}]},{"key":"single|down|2||1-2","profiles":[{"all":53,"valid":22,"pips":100,"minus":0,"block":3,"turns":1453},{"all":85,"valid":25,"pips":61,"minus":0,"block":9,"turns":1455},{"all":102,"valid":25,"pips":74,"minus":0,"block":4,"turns":1462}]}]}],"limitations":"Selected earliest eligible snapshot with focal >=3 and opponents <=5, at least one >=4; excludes unchanged support. Exact worlds, one seeded continuation per world/profile, same candidates and seeds. Conditional uniform prior ignores choice likelihood. V8 adapter, not native full gates. No match winner or block allocation.","next":"Replicate on unselected positions and test heterogeneous opponent profiles; native gates still pending."}


## 2026-11-29 21:52 Asia/Baku — unselected midgame pass conditioning

```json
{"timestampBaku":"2026-11-29 21:52:51 +04:00","engine":"qosha-research-0.5.3","rules":"qosa-1.0.0 global-ever-open provisional","sourceBlobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203"},"seedRange":[29112100,29112139],"strategies":"generation alternating pip shedding and fast doubles; focal continuation pip shedding; opponents profiles (pip, doubles), (doubles, random), (random, pip); deterministic hash ties","selection":"first eligible position per deal, no pass requirement; opponents <=5 and at least one >=4, >=2 actions","summary":{"positions":40,"raw":7959,"valid":7938,"rollouts":129633,"fin":38,"blocks":2,"checked":947,"changed":[0,0,0],"gain":[0,0,0],"withPass":1},"rows":[{"seed":29112100,"turn":13,"raw":56,"valid":35,"passes":1,"profiles":[{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":7,"post":7,"pips":160,"minus":0,"bl":9,"turns":868},{"ai":1,"all":7,"post":7,"pips":180,"minus":0,"bl":12,"turns":857},{"ai":2,"all":8,"post":8,"pips":176,"minus":0,"bl":13,"turns":859},{"ai":3,"all":8,"post":8,"pips":182,"minus":0,"bl":12,"turns":856}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":6,"post":6,"pips":166,"minus":0,"bl":8,"turns":888},{"ai":1,"all":6,"post":6,"pips":175,"minus":0,"bl":9,"turns":878},{"ai":2,"all":7,"post":7,"pips":166,"minus":0,"bl":9,"turns":883},{"ai":3,"all":7,"post":7,"pips":165,"minus":0,"bl":8,"turns":878}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":5,"post":3,"pips":201,"minus":0,"bl":5,"turns":876},{"ai":1,"all":5,"post":3,"pips":216,"minus":0,"bl":5,"turns":860},{"ai":2,"all":5,"post":3,"pips":217,"minus":0,"bl":5,"turns":861},{"ai":3,"all":5,"post":3,"pips":228,"minus":0,"bl":6,"turns":862}]}]},{"seed":29112101,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2205,"minus":0,"bl":2,"turns":6140},{"ai":1,"all":2,"post":2,"pips":1610,"minus":0,"bl":3,"turns":6085},{"ai":2,"all":0,"post":0,"pips":1634,"minus":0,"bl":7,"turns":6187}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":1,"post":1,"pips":1882,"minus":0,"bl":10,"turns":6297},{"ai":1,"all":11,"post":11,"pips":1400,"minus":0,"bl":15,"turns":6392},{"ai":2,"all":1,"post":1,"pips":1625,"minus":0,"bl":7,"turns":6236}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":1,"post":1,"pips":2609,"minus":0,"bl":6,"turns":6244},{"ai":1,"all":11,"post":11,"pips":1774,"minus":0,"bl":8,"turns":6278},{"ai":2,"all":7,"post":7,"pips":1837,"minus":0,"bl":6,"turns":6191}]}]},{"seed":29112102,"turn":9,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":47,"post":47,"pips":1883,"minus":-190,"bl":4,"turns":6520},{"ai":1,"all":64,"post":64,"pips":2025,"minus":-260,"bl":0,"turns":6482},{"ai":2,"all":64,"post":64,"pips":2012,"minus":-260,"bl":0,"turns":6488},{"ai":3,"all":41,"post":41,"pips":2038,"minus":-190,"bl":4,"turns":6455},{"ai":4,"all":42,"post":42,"pips":1974,"minus":-210,"bl":4,"turns":6489}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":26,"post":26,"pips":2193,"minus":-90,"bl":2,"turns":6436},{"ai":1,"all":43,"post":43,"pips":1965,"minus":-200,"bl":8,"turns":6573},{"ai":2,"all":39,"post":39,"pips":1994,"minus":-200,"bl":6,"turns":6559},{"ai":3,"all":31,"post":31,"pips":1994,"minus":-130,"bl":4,"turns":6455},{"ai":4,"all":32,"post":32,"pips":1984,"minus":-120,"bl":2,"turns":6463}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":39,"post":39,"pips":1900,"minus":-150,"bl":6,"turns":6574},{"ai":1,"all":33,"post":33,"pips":2289,"minus":-130,"bl":7,"turns":6496},{"ai":2,"all":34,"post":34,"pips":2319,"minus":-130,"bl":11,"turns":6499},{"ai":3,"all":32,"post":32,"pips":1973,"minus":-120,"bl":6,"turns":6514},{"ai":4,"all":31,"post":31,"pips":1926,"minus":-120,"bl":7,"turns":6543}]}]},{"seed":29112103,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":42,"post":42,"pips":128,"minus":-390,"bl":2,"turns":3058},{"ai":1,"all":23,"post":23,"pips":425,"minus":-150,"bl":0,"turns":3206},{"ai":2,"all":19,"post":19,"pips":469,"minus":-120,"bl":0,"turns":2978},{"ai":3,"all":19,"post":19,"pips":468,"minus":-120,"bl":0,"turns":2974},{"ai":4,"all":19,"post":19,"pips":467,"minus":-120,"bl":0,"turns":2969},{"ai":5,"all":19,"post":19,"pips":372,"minus":-160,"bl":0,"turns":2938},{"ai":6,"all":19,"post":19,"pips":376,"minus":-160,"bl":0,"turns":2941},{"ai":7,"all":19,"post":19,"pips":382,"minus":-160,"bl":0,"turns":2941}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":64,"post":64,"pips":124,"minus":-430,"bl":1,"turns":3137},{"ai":1,"all":48,"post":48,"pips":361,"minus":-230,"bl":1,"turns":3234},{"ai":2,"all":30,"post":30,"pips":394,"minus":-170,"bl":3,"turns":3063},{"ai":3,"all":30,"post":30,"pips":398,"minus":-170,"bl":1,"turns":3054},{"ai":4,"all":30,"post":30,"pips":401,"minus":-170,"bl":0,"turns":3056},{"ai":5,"all":25,"post":25,"pips":423,"minus":-200,"bl":3,"turns":3010},{"ai":6,"all":25,"post":25,"pips":421,"minus":-200,"bl":1,"turns":3010},{"ai":7,"all":24,"post":24,"pips":415,"minus":-190,"bl":1,"turns":3016}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":58,"post":58,"pips":93,"minus":-450,"bl":0,"turns":3077},{"ai":1,"all":38,"post":38,"pips":395,"minus":-250,"bl":3,"turns":3196},{"ai":2,"all":25,"post":25,"pips":426,"minus":-150,"bl":0,"turns":2983},{"ai":3,"all":25,"post":25,"pips":426,"minus":-150,"bl":0,"turns":2987},{"ai":4,"all":25,"post":25,"pips":425,"minus":-150,"bl":0,"turns":2991},{"ai":5,"all":23,"post":23,"pips":454,"minus":-180,"bl":0,"turns":2928},{"ai":6,"all":23,"post":23,"pips":453,"minus":-180,"bl":0,"turns":2931},{"ai":7,"all":23,"post":23,"pips":459,"minus":-180,"bl":0,"turns":2932}]}]},{"seed":29112104,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":673,"minus":0,"bl":4,"turns":2796},{"ai":1,"all":0,"post":0,"pips":940,"minus":0,"bl":3,"turns":2782},{"ai":2,"all":0,"post":0,"pips":622,"minus":0,"bl":4,"turns":2819}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":4,"post":4,"pips":520,"minus":0,"bl":3,"turns":2947},{"ai":1,"all":0,"post":0,"pips":858,"minus":0,"bl":6,"turns":2972},{"ai":2,"all":2,"post":2,"pips":517,"minus":0,"bl":4,"turns":2967}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":6,"post":6,"pips":618,"minus":0,"bl":1,"turns":2951},{"ai":1,"all":3,"post":3,"pips":1019,"minus":0,"bl":3,"turns":2939},{"ai":2,"all":5,"post":5,"pips":593,"minus":0,"bl":2,"turns":2954}]}]},{"seed":29112105,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":4,"posterior":4,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":685,"minus":0,"bl":3,"turns":2948},{"ai":1,"all":0,"post":0,"pips":730,"minus":0,"bl":7,"turns":2944},{"ai":2,"all":0,"post":0,"pips":835,"minus":0,"bl":4,"turns":2923},{"ai":3,"all":1,"post":1,"pips":651,"minus":0,"bl":5,"turns":2984},{"ai":4,"all":3,"post":3,"pips":673,"minus":0,"bl":6,"turns":2963},{"ai":5,"all":3,"post":3,"pips":1042,"minus":0,"bl":1,"turns":3003},{"ai":6,"all":0,"post":0,"pips":754,"minus":0,"bl":3,"turns":2939},{"ai":7,"all":0,"post":0,"pips":734,"minus":0,"bl":6,"turns":2943}]},{"prior":5,"posterior":5,"gain":0,"scores":[{"ai":0,"all":1,"post":1,"pips":706,"minus":0,"bl":4,"turns":2943},{"ai":1,"all":0,"post":0,"pips":716,"minus":0,"bl":4,"turns":2940},{"ai":2,"all":0,"post":0,"pips":814,"minus":0,"bl":5,"turns":2934},{"ai":3,"all":1,"post":1,"pips":656,"minus":0,"bl":7,"turns":2969},{"ai":4,"all":2,"post":2,"pips":706,"minus":0,"bl":5,"turns":2966},{"ai":5,"all":4,"post":4,"pips":1081,"minus":0,"bl":3,"turns":2964},{"ai":6,"all":1,"post":1,"pips":708,"minus":0,"bl":5,"turns":2935},{"ai":7,"all":3,"post":3,"pips":705,"minus":0,"bl":4,"turns":2952}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":695,"minus":0,"bl":3,"turns":2954},{"ai":1,"all":0,"post":0,"pips":737,"minus":0,"bl":7,"turns":2947},{"ai":2,"all":4,"post":4,"pips":914,"minus":0,"bl":3,"turns":2905},{"ai":3,"all":0,"post":0,"pips":729,"minus":0,"bl":6,"turns":2948},{"ai":4,"all":1,"post":1,"pips":678,"minus":0,"bl":2,"turns":2970},{"ai":5,"all":0,"post":0,"pips":1219,"minus":0,"bl":2,"turns":2963},{"ai":6,"all":0,"post":0,"pips":821,"minus":0,"bl":2,"turns":2915},{"ai":7,"all":4,"post":4,"pips":730,"minus":0,"bl":5,"turns":2989}]}]},{"seed":29112106,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":3121,"minus":0,"bl":32,"turns":6484},{"ai":1,"all":105,"post":105,"pips":1186,"minus":-10,"bl":2,"turns":6510},{"ai":2,"all":1,"post":1,"pips":2132,"minus":0,"bl":19,"turns":6312}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":3204,"minus":0,"bl":24,"turns":6612},{"ai":1,"all":68,"post":68,"pips":1309,"minus":-40,"bl":8,"turns":6519},{"ai":2,"all":8,"post":8,"pips":1911,"minus":0,"bl":21,"turns":6418}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":3470,"minus":0,"bl":27,"turns":6540},{"ai":1,"all":79,"post":79,"pips":1486,"minus":-60,"bl":7,"turns":6483},{"ai":2,"all":5,"post":5,"pips":2318,"minus":0,"bl":10,"turns":6350}]}]},{"seed":29112107,"turn":10,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":15,"post":15,"pips":503,"minus":0,"bl":1,"turns":3000},{"ai":1,"all":15,"post":15,"pips":554,"minus":-50,"bl":5,"turns":3034},{"ai":2,"all":8,"post":8,"pips":511,"minus":0,"bl":4,"turns":3022},{"ai":3,"all":2,"post":2,"pips":819,"minus":0,"bl":1,"turns":2820}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":13,"post":13,"pips":605,"minus":-40,"bl":0,"turns":2958},{"ai":1,"all":17,"post":17,"pips":609,"minus":-30,"bl":8,"turns":3048},{"ai":2,"all":14,"post":14,"pips":547,"minus":-10,"bl":1,"turns":3011},{"ai":3,"all":4,"post":4,"pips":844,"minus":0,"bl":4,"turns":2822}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":17,"post":17,"pips":596,"minus":-50,"bl":1,"turns":2963},{"ai":1,"all":18,"post":18,"pips":547,"minus":-40,"bl":5,"turns":3049},{"ai":2,"all":33,"post":33,"pips":449,"minus":-110,"bl":1,"turns":3026},{"ai":3,"all":7,"post":7,"pips":778,"minus":0,"bl":2,"turns":2860}]}]},{"seed":29112108,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":163,"post":163,"pips":500,"minus":-1520,"bl":2,"turns":6204},{"ai":1,"all":57,"post":57,"pips":891,"minus":-490,"bl":4,"turns":6379},{"ai":2,"all":78,"post":78,"pips":730,"minus":-630,"bl":2,"turns":6344},{"ai":3,"all":75,"post":75,"pips":724,"minus":-650,"bl":2,"turns":6341}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":109,"post":109,"pips":891,"minus":-960,"bl":4,"turns":6257},{"ai":1,"all":51,"post":51,"pips":968,"minus":-200,"bl":3,"turns":6412},{"ai":2,"all":83,"post":83,"pips":791,"minus":-530,"bl":6,"turns":6406},{"ai":3,"all":74,"post":74,"pips":841,"minus":-480,"bl":2,"turns":6357}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":87,"post":87,"pips":951,"minus":-670,"bl":8,"turns":6310},{"ai":1,"all":35,"post":35,"pips":1055,"minus":-220,"bl":6,"turns":6410},{"ai":2,"all":95,"post":95,"pips":772,"minus":-650,"bl":7,"turns":6374},{"ai":3,"all":52,"post":52,"pips":964,"minus":-380,"bl":5,"turns":6408}]}]},{"seed":29112109,"turn":10,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":987,"minus":0,"bl":22,"turns":6003},{"ai":1,"all":4,"post":4,"pips":1002,"minus":0,"bl":14,"turns":5888},{"ai":2,"all":14,"post":14,"pips":869,"minus":0,"bl":1,"turns":5983},{"ai":3,"all":9,"post":9,"pips":885,"minus":0,"bl":17,"turns":6004},{"ai":4,"all":7,"post":7,"pips":990,"minus":0,"bl":16,"turns":5969},{"ai":5,"all":4,"post":4,"pips":1118,"minus":0,"bl":11,"turns":5890},{"ai":6,"all":8,"post":8,"pips":1091,"minus":0,"bl":8,"turns":5943}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":11,"post":11,"pips":859,"minus":0,"bl":11,"turns":6146},{"ai":1,"all":7,"post":7,"pips":774,"minus":0,"bl":12,"turns":6131},{"ai":2,"all":20,"post":20,"pips":762,"minus":0,"bl":3,"turns":6124},{"ai":3,"all":13,"post":13,"pips":810,"minus":0,"bl":16,"turns":6125},{"ai":4,"all":10,"post":10,"pips":875,"minus":0,"bl":11,"turns":6127},{"ai":5,"all":10,"post":10,"pips":907,"minus":0,"bl":14,"turns":6109},{"ai":6,"all":16,"post":16,"pips":987,"minus":0,"bl":5,"turns":6110}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":7,"post":7,"pips":1138,"minus":0,"bl":17,"turns":6069},{"ai":1,"all":10,"post":10,"pips":993,"minus":0,"bl":11,"turns":5987},{"ai":2,"all":39,"post":39,"pips":851,"minus":0,"bl":0,"turns":6085},{"ai":3,"all":27,"post":27,"pips":799,"minus":0,"bl":18,"turns":6145},{"ai":4,"all":19,"post":19,"pips":1117,"minus":0,"bl":7,"turns":6047},{"ai":5,"all":5,"post":5,"pips":1172,"minus":0,"bl":11,"turns":5965},{"ai":6,"all":10,"post":10,"pips":1143,"minus":0,"bl":1,"turns":6002}]}]},{"seed":29112110,"turn":13,"raw":56,"valid":56,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":486,"minus":0,"bl":0,"turns":1311},{"ai":1,"all":0,"post":0,"pips":490,"minus":0,"bl":0,"turns":1311},{"ai":2,"all":0,"post":0,"pips":477,"minus":0,"bl":1,"turns":1367},{"ai":3,"all":0,"post":0,"pips":474,"minus":0,"bl":0,"turns":1375}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":440,"minus":0,"bl":1,"turns":1281},{"ai":1,"all":0,"post":0,"pips":459,"minus":0,"bl":1,"turns":1267},{"ai":2,"all":0,"post":0,"pips":582,"minus":0,"bl":0,"turns":1277},{"ai":3,"all":0,"post":0,"pips":588,"minus":0,"bl":0,"turns":1279}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":593,"minus":0,"bl":1,"turns":1280},{"ai":1,"all":0,"post":0,"pips":604,"minus":0,"bl":0,"turns":1274},{"ai":2,"all":0,"post":0,"pips":530,"minus":0,"bl":0,"turns":1347},{"ai":3,"all":0,"post":0,"pips":543,"minus":0,"bl":0,"turns":1348}]}]},{"seed":29112111,"turn":12,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":238,"post":238,"pips":58,"minus":-1530,"bl":3,"turns":6387},{"ai":1,"all":241,"post":241,"pips":46,"minus":-1530,"bl":3,"turns":6375},{"ai":2,"all":231,"post":231,"pips":120,"minus":-1160,"bl":2,"turns":6308},{"ai":3,"all":228,"post":228,"pips":130,"minus":-1160,"bl":2,"turns":6322}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":219,"post":219,"pips":146,"minus":-550,"bl":3,"turns":6567},{"ai":1,"all":214,"post":214,"pips":166,"minus":-550,"bl":7,"turns":6567},{"ai":2,"all":210,"post":210,"pips":214,"minus":-460,"bl":6,"turns":6470},{"ai":3,"all":214,"post":214,"pips":184,"minus":-460,"bl":3,"turns":6479}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":206,"post":206,"pips":214,"minus":-450,"bl":9,"turns":6642},{"ai":1,"all":214,"post":214,"pips":178,"minus":-450,"bl":7,"turns":6630},{"ai":2,"all":204,"post":204,"pips":240,"minus":-520,"bl":7,"turns":6488},{"ai":3,"all":200,"post":200,"pips":264,"minus":-520,"bl":8,"turns":6500}]}]},{"seed":29112112,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":15,"post":15,"pips":361,"minus":-40,"bl":3,"turns":3135},{"ai":1,"all":2,"post":2,"pips":302,"minus":-20,"bl":2,"turns":3031},{"ai":2,"all":10,"post":10,"pips":289,"minus":-60,"bl":4,"turns":3112},{"ai":3,"all":1,"post":1,"pips":414,"minus":0,"bl":11,"turns":3004}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":11,"post":11,"pips":528,"minus":-40,"bl":6,"turns":3085},{"ai":1,"all":13,"post":13,"pips":298,"minus":-90,"bl":6,"turns":3034},{"ai":2,"all":13,"post":13,"pips":305,"minus":-60,"bl":2,"turns":3067},{"ai":3,"all":2,"post":2,"pips":424,"minus":0,"bl":8,"turns":2971}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":17,"post":17,"pips":587,"minus":-60,"bl":4,"turns":3066},{"ai":1,"all":19,"post":19,"pips":340,"minus":-80,"bl":2,"turns":3035},{"ai":2,"all":17,"post":17,"pips":459,"minus":-100,"bl":4,"turns":3064},{"ai":3,"all":7,"post":7,"pips":628,"minus":0,"bl":4,"turns":2932}]}]},{"seed":29112113,"turn":12,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":184,"post":184,"pips":389,"minus":0,"bl":9,"turns":6437},{"ai":1,"all":190,"post":190,"pips":367,"minus":0,"bl":13,"turns":6446},{"ai":2,"all":206,"post":206,"pips":233,"minus":0,"bl":8,"turns":6502},{"ai":3,"all":200,"post":200,"pips":274,"minus":0,"bl":7,"turns":6498},{"ai":4,"all":174,"post":174,"pips":496,"minus":0,"bl":9,"turns":6365}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":156,"post":156,"pips":495,"minus":0,"bl":15,"turns":6493},{"ai":1,"all":159,"post":159,"pips":460,"minus":0,"bl":16,"turns":6487},{"ai":2,"all":174,"post":174,"pips":376,"minus":0,"bl":17,"turns":6533},{"ai":3,"all":179,"post":179,"pips":351,"minus":0,"bl":12,"turns":6515},{"ai":4,"all":172,"post":172,"pips":475,"minus":0,"bl":14,"turns":6425}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":151,"post":151,"pips":495,"minus":0,"bl":18,"turns":6506},{"ai":1,"all":140,"post":140,"pips":575,"minus":0,"bl":17,"turns":6525},{"ai":2,"all":161,"post":161,"pips":449,"minus":0,"bl":19,"turns":6567},{"ai":3,"all":154,"post":154,"pips":494,"minus":0,"bl":28,"turns":6587},{"ai":4,"all":157,"post":157,"pips":534,"minus":0,"bl":15,"turns":6419}]}]},{"seed":29112114,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":10,"post":10,"pips":423,"minus":-50,"bl":5,"turns":3060},{"ai":1,"all":8,"post":8,"pips":438,"minus":-40,"bl":6,"turns":3078},{"ai":2,"all":3,"post":3,"pips":325,"minus":-10,"bl":0,"turns":3097},{"ai":3,"all":11,"post":11,"pips":360,"minus":-110,"bl":0,"turns":3043},{"ai":4,"all":5,"post":5,"pips":283,"minus":-50,"bl":1,"turns":3061}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":20,"post":20,"pips":432,"minus":-100,"bl":5,"turns":3062},{"ai":1,"all":19,"post":19,"pips":449,"minus":-90,"bl":6,"turns":3047},{"ai":2,"all":17,"post":17,"pips":419,"minus":-90,"bl":6,"turns":3094},{"ai":3,"all":27,"post":27,"pips":430,"minus":-170,"bl":3,"turns":3045},{"ai":4,"all":16,"post":16,"pips":409,"minus":-80,"bl":2,"turns":3044}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":23,"post":23,"pips":412,"minus":-100,"bl":5,"turns":3100},{"ai":1,"all":22,"post":22,"pips":396,"minus":-70,"bl":6,"turns":3136},{"ai":2,"all":12,"post":12,"pips":443,"minus":-40,"bl":5,"turns":3095},{"ai":3,"all":22,"post":22,"pips":405,"minus":-150,"bl":3,"turns":3063},{"ai":4,"all":18,"post":18,"pips":340,"minus":-70,"bl":4,"turns":3073}]}]},{"seed":29112115,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":145,"post":145,"pips":276,"minus":-570,"bl":2,"turns":6212},{"ai":1,"all":225,"post":225,"pips":64,"minus":-580,"bl":0,"turns":6138},{"ai":2,"all":57,"post":57,"pips":596,"minus":-280,"bl":7,"turns":6321},{"ai":3,"all":140,"post":140,"pips":256,"minus":-290,"bl":16,"turns":6281},{"ai":4,"all":125,"post":125,"pips":508,"minus":-180,"bl":8,"turns":6281}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":162,"post":162,"pips":294,"minus":-590,"bl":3,"turns":6218},{"ai":1,"all":221,"post":221,"pips":71,"minus":-590,"bl":1,"turns":6147},{"ai":2,"all":109,"post":109,"pips":531,"minus":-450,"bl":5,"turns":6276},{"ai":3,"all":185,"post":185,"pips":187,"minus":-510,"bl":7,"turns":6238},{"ai":4,"all":157,"post":157,"pips":455,"minus":-270,"bl":11,"turns":6301}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":182,"post":182,"pips":203,"minus":-620,"bl":9,"turns":6161},{"ai":1,"all":209,"post":209,"pips":106,"minus":-420,"bl":1,"turns":6138},{"ai":2,"all":109,"post":109,"pips":487,"minus":-340,"bl":3,"turns":6300},{"ai":3,"all":168,"post":168,"pips":288,"minus":-520,"bl":6,"turns":6245},{"ai":4,"all":147,"post":147,"pips":485,"minus":-350,"bl":16,"turns":6369}]}]},{"seed":29112116,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":4,"posterior":4,"gain":0,"scores":[{"ai":0,"all":123,"post":123,"pips":1032,"minus":-690,"bl":4,"turns":6506},{"ai":1,"all":129,"post":129,"pips":528,"minus":-1030,"bl":1,"turns":6327},{"ai":2,"all":133,"post":133,"pips":510,"minus":-1090,"bl":2,"turns":6319},{"ai":3,"all":107,"post":107,"pips":675,"minus":-700,"bl":4,"turns":6412},{"ai":4,"all":167,"post":167,"pips":633,"minus":-850,"bl":0,"turns":6504},{"ai":5,"all":167,"post":167,"pips":633,"minus":-850,"bl":0,"turns":6504},{"ai":6,"all":26,"post":26,"pips":894,"minus":0,"bl":24,"turns":6427}]},{"prior":4,"posterior":4,"gain":0,"scores":[{"ai":0,"all":137,"post":137,"pips":1087,"minus":-980,"bl":2,"turns":6405},{"ai":1,"all":127,"post":127,"pips":504,"minus":-890,"bl":1,"turns":6355},{"ai":2,"all":119,"post":119,"pips":552,"minus":-840,"bl":3,"turns":6376},{"ai":3,"all":108,"post":108,"pips":693,"minus":-780,"bl":6,"turns":6376},{"ai":4,"all":170,"post":170,"pips":686,"minus":-920,"bl":6,"turns":6472},{"ai":5,"all":169,"post":169,"pips":692,"minus":-920,"bl":6,"turns":6473},{"ai":6,"all":27,"post":27,"pips":1026,"minus":0,"bl":23,"turns":6467}]},{"prior":5,"posterior":5,"gain":0,"scores":[{"ai":0,"all":114,"post":114,"pips":1212,"minus":-670,"bl":3,"turns":6481},{"ai":1,"all":111,"post":111,"pips":678,"minus":-760,"bl":6,"turns":6376},{"ai":2,"all":107,"post":107,"pips":663,"minus":-750,"bl":5,"turns":6377},{"ai":3,"all":118,"post":118,"pips":768,"minus":-880,"bl":8,"turns":6378},{"ai":4,"all":158,"post":158,"pips":714,"minus":-930,"bl":7,"turns":6493},{"ai":5,"all":159,"post":159,"pips":708,"minus":-930,"bl":7,"turns":6495},{"ai":6,"all":19,"post":19,"pips":1125,"minus":0,"bl":14,"turns":6394}]}]},{"seed":29112117,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":192,"post":192,"pips":312,"minus":-260,"bl":9,"turns":6326},{"ai":1,"all":195,"post":195,"pips":320,"minus":-1760,"bl":0,"turns":6180},{"ai":2,"all":128,"post":128,"pips":124,"minus":-340,"bl":15,"turns":6379},{"ai":3,"all":106,"post":106,"pips":549,"minus":-800,"bl":10,"turns":6406}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":169,"post":169,"pips":442,"minus":-220,"bl":6,"turns":6350},{"ai":1,"all":191,"post":191,"pips":340,"minus":-1530,"bl":1,"turns":6241},{"ai":2,"all":149,"post":149,"pips":103,"minus":-430,"bl":18,"turns":6346},{"ai":3,"all":108,"post":108,"pips":566,"minus":-750,"bl":6,"turns":6367}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":178,"post":178,"pips":387,"minus":-310,"bl":9,"turns":6344},{"ai":1,"all":181,"post":181,"pips":430,"minus":-1490,"bl":1,"turns":6259},{"ai":2,"all":148,"post":148,"pips":114,"minus":-450,"bl":16,"turns":6345},{"ai":3,"all":106,"post":106,"pips":567,"minus":-750,"bl":12,"turns":6396}]}]},{"seed":29112118,"turn":8,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":6,"posterior":6,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2039,"minus":0,"bl":4,"turns":5377},{"ai":1,"all":1,"post":1,"pips":1688,"minus":0,"bl":7,"turns":5513},{"ai":2,"all":1,"post":1,"pips":1563,"minus":0,"bl":3,"turns":5473},{"ai":3,"all":0,"post":0,"pips":1532,"minus":0,"bl":4,"turns":5523},{"ai":4,"all":0,"post":0,"pips":1454,"minus":0,"bl":16,"turns":5673},{"ai":5,"all":0,"post":0,"pips":1924,"minus":0,"bl":11,"turns":5618},{"ai":6,"all":2,"post":2,"pips":1970,"minus":0,"bl":26,"turns":5681}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":1992,"minus":0,"bl":9,"turns":5563},{"ai":1,"all":0,"post":0,"pips":1751,"minus":0,"bl":7,"turns":5540},{"ai":2,"all":2,"post":2,"pips":1542,"minus":0,"bl":3,"turns":5649},{"ai":3,"all":1,"post":1,"pips":1557,"minus":0,"bl":4,"turns":5676},{"ai":4,"all":2,"post":2,"pips":1507,"minus":0,"bl":16,"turns":5760},{"ai":5,"all":1,"post":1,"pips":2147,"minus":0,"bl":17,"turns":5645},{"ai":6,"all":2,"post":2,"pips":2013,"minus":0,"bl":13,"turns":5672}]},{"prior":6,"posterior":6,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":1988,"minus":0,"bl":8,"turns":5497},{"ai":1,"all":1,"post":1,"pips":1801,"minus":0,"bl":7,"turns":5514},{"ai":2,"all":0,"post":0,"pips":1671,"minus":0,"bl":1,"turns":5513},{"ai":3,"all":1,"post":1,"pips":1752,"minus":0,"bl":12,"turns":5548},{"ai":4,"all":0,"post":0,"pips":1728,"minus":0,"bl":13,"turns":5665},{"ai":5,"all":0,"post":0,"pips":2197,"minus":0,"bl":12,"turns":5596},{"ai":6,"all":2,"post":2,"pips":1977,"minus":0,"bl":10,"turns":5645}]}]},{"seed":29112119,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":3,"post":3,"pips":863,"minus":0,"bl":3,"turns":2853},{"ai":1,"all":7,"post":7,"pips":754,"minus":0,"bl":9,"turns":2889},{"ai":2,"all":5,"post":5,"pips":976,"minus":0,"bl":7,"turns":2914}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":4,"post":4,"pips":799,"minus":0,"bl":2,"turns":2911},{"ai":1,"all":5,"post":5,"pips":813,"minus":0,"bl":6,"turns":3012},{"ai":2,"all":6,"post":6,"pips":1015,"minus":0,"bl":8,"turns":2944}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":8,"post":8,"pips":873,"minus":0,"bl":3,"turns":2867},{"ai":1,"all":13,"post":13,"pips":907,"minus":0,"bl":4,"turns":2932},{"ai":2,"all":6,"post":6,"pips":982,"minus":0,"bl":1,"turns":2908}]}]},{"seed":29112120,"turn":8,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":1844,"minus":0,"bl":6,"turns":5676},{"ai":1,"all":0,"post":0,"pips":2197,"minus":0,"bl":4,"turns":5567},{"ai":2,"all":0,"post":0,"pips":2106,"minus":0,"bl":8,"turns":5557},{"ai":3,"all":0,"post":0,"pips":2377,"minus":0,"bl":10,"turns":5663},{"ai":4,"all":0,"post":0,"pips":2361,"minus":0,"bl":17,"turns":5649},{"ai":5,"all":1,"post":1,"pips":2001,"minus":0,"bl":4,"turns":5606},{"ai":6,"all":0,"post":0,"pips":2157,"minus":0,"bl":2,"turns":5566},{"ai":7,"all":0,"post":0,"pips":1949,"minus":0,"bl":1,"turns":5561}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":1965,"minus":0,"bl":8,"turns":5679},{"ai":1,"all":0,"post":0,"pips":2108,"minus":0,"bl":2,"turns":5611},{"ai":2,"all":0,"post":0,"pips":1952,"minus":0,"bl":6,"turns":5685},{"ai":3,"all":0,"post":0,"pips":2357,"minus":0,"bl":12,"turns":5694},{"ai":4,"all":0,"post":0,"pips":2416,"minus":0,"bl":15,"turns":5682},{"ai":5,"all":1,"post":1,"pips":1973,"minus":0,"bl":6,"turns":5657},{"ai":6,"all":1,"post":1,"pips":2189,"minus":0,"bl":7,"turns":5630},{"ai":7,"all":0,"post":0,"pips":1912,"minus":0,"bl":6,"turns":5657}]},{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2167,"minus":0,"bl":8,"turns":5696},{"ai":1,"all":0,"post":0,"pips":2411,"minus":0,"bl":7,"turns":5635},{"ai":2,"all":0,"post":0,"pips":2133,"minus":0,"bl":4,"turns":5622},{"ai":3,"all":1,"post":1,"pips":2409,"minus":0,"bl":14,"turns":5691},{"ai":4,"all":0,"post":0,"pips":2468,"minus":0,"bl":6,"turns":5655},{"ai":5,"all":1,"post":1,"pips":2269,"minus":0,"bl":3,"turns":5647},{"ai":6,"all":1,"post":1,"pips":2317,"minus":0,"bl":0,"turns":5550},{"ai":7,"all":2,"post":2,"pips":2041,"minus":0,"bl":7,"turns":5629}]}]},{"seed":29112121,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":37,"post":37,"pips":991,"minus":-10,"bl":12,"turns":6619},{"ai":1,"all":61,"post":61,"pips":1083,"minus":-230,"bl":22,"turns":6610},{"ai":2,"all":32,"post":32,"pips":1209,"minus":-110,"bl":37,"turns":6612},{"ai":3,"all":118,"post":118,"pips":1020,"minus":-1040,"bl":15,"turns":6343},{"ai":4,"all":68,"post":68,"pips":970,"minus":-200,"bl":30,"turns":6671}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":66,"post":66,"pips":1002,"minus":-190,"bl":14,"turns":6544},{"ai":1,"all":73,"post":73,"pips":947,"minus":-390,"bl":31,"turns":6529},{"ai":2,"all":26,"post":26,"pips":1225,"minus":-100,"bl":30,"turns":6530},{"ai":3,"all":104,"post":104,"pips":1287,"minus":-790,"bl":5,"turns":6445},{"ai":4,"all":71,"post":71,"pips":963,"minus":-280,"bl":30,"turns":6610}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":41,"post":41,"pips":1201,"minus":-170,"bl":17,"turns":6488},{"ai":1,"all":61,"post":61,"pips":946,"minus":-230,"bl":23,"turns":6577},{"ai":2,"all":27,"post":27,"pips":1213,"minus":-30,"bl":32,"turns":6548},{"ai":3,"all":105,"post":105,"pips":1299,"minus":-890,"bl":9,"turns":6386},{"ai":4,"all":65,"post":65,"pips":982,"minus":-230,"bl":26,"turns":6580}]}]},{"seed":29112122,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":1403,"minus":0,"bl":17,"turns":6318},{"ai":1,"all":122,"post":122,"pips":685,"minus":0,"bl":15,"turns":6135},{"ai":2,"all":28,"post":28,"pips":1069,"minus":-20,"bl":25,"turns":6538},{"ai":3,"all":122,"post":122,"pips":685,"minus":0,"bl":15,"turns":6135}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":6,"post":6,"pips":1294,"minus":0,"bl":15,"turns":6365},{"ai":1,"all":125,"post":125,"pips":653,"minus":0,"bl":18,"turns":6188},{"ai":2,"all":27,"post":27,"pips":1181,"minus":-20,"bl":15,"turns":6527},{"ai":3,"all":125,"post":125,"pips":653,"minus":0,"bl":18,"turns":6188}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":9,"post":9,"pips":1406,"minus":0,"bl":10,"turns":6356},{"ai":1,"all":80,"post":80,"pips":1038,"minus":0,"bl":10,"turns":6189},{"ai":2,"all":30,"post":30,"pips":1185,"minus":-30,"bl":15,"turns":6511},{"ai":3,"all":80,"post":80,"pips":1038,"minus":0,"bl":10,"turns":6189}]}]},{"seed":29112123,"turn":13,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2223,"minus":0,"bl":0,"turns":3118},{"ai":1,"all":0,"post":0,"pips":2199,"minus":0,"bl":0,"turns":3128}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2220,"minus":0,"bl":2,"turns":3197},{"ai":1,"all":0,"post":0,"pips":2210,"minus":0,"bl":2,"turns":3208}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":2418,"minus":0,"bl":0,"turns":3118},{"ai":1,"all":0,"post":0,"pips":2464,"minus":0,"bl":1,"turns":3102}]}]},{"seed":29112124,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":36,"post":36,"pips":745,"minus":-250,"bl":0,"turns":2993},{"ai":1,"all":58,"post":58,"pips":438,"minus":-360,"bl":0,"turns":3148},{"ai":2,"all":1,"post":1,"pips":1292,"minus":0,"bl":1,"turns":2745}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":31,"post":31,"pips":675,"minus":-150,"bl":0,"turns":3105},{"ai":1,"all":42,"post":42,"pips":591,"minus":-190,"bl":1,"turns":3160},{"ai":2,"all":3,"post":3,"pips":1103,"minus":0,"bl":1,"turns":2927}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":29,"post":29,"pips":835,"minus":-200,"bl":1,"turns":3007},{"ai":1,"all":59,"post":59,"pips":463,"minus":-320,"bl":0,"turns":3159},{"ai":2,"all":2,"post":2,"pips":1345,"minus":0,"bl":0,"turns":2859}]}]},{"seed":29112125,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":12,"post":12,"pips":510,"minus":0,"bl":2,"turns":2985},{"ai":1,"all":39,"post":39,"pips":208,"minus":0,"bl":20,"turns":3502},{"ai":2,"all":4,"post":4,"pips":541,"minus":0,"bl":4,"turns":2954},{"ai":3,"all":14,"post":14,"pips":563,"minus":0,"bl":5,"turns":2997},{"ai":4,"all":6,"post":6,"pips":563,"minus":0,"bl":3,"turns":2934},{"ai":5,"all":7,"post":7,"pips":578,"minus":0,"bl":3,"turns":2941},{"ai":6,"all":18,"post":18,"pips":543,"minus":0,"bl":6,"turns":3046},{"ai":7,"all":63,"post":63,"pips":126,"minus":0,"bl":13,"turns":3375},{"ai":8,"all":2,"post":2,"pips":627,"minus":0,"bl":3,"turns":2863},{"ai":9,"all":12,"post":12,"pips":712,"minus":0,"bl":3,"turns":2977}]},{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":9,"post":9,"pips":473,"minus":0,"bl":0,"turns":3011},{"ai":1,"all":50,"post":50,"pips":234,"minus":0,"bl":23,"turns":3450},{"ai":2,"all":7,"post":7,"pips":525,"minus":0,"bl":0,"turns":2971},{"ai":3,"all":11,"post":11,"pips":576,"minus":0,"bl":3,"turns":3032},{"ai":4,"all":5,"post":5,"pips":476,"minus":0,"bl":2,"turns":3001},{"ai":5,"all":3,"post":3,"pips":516,"minus":0,"bl":3,"turns":2998},{"ai":6,"all":16,"post":16,"pips":522,"minus":0,"bl":1,"turns":3053},{"ai":7,"all":65,"post":65,"pips":122,"minus":0,"bl":15,"turns":3362},{"ai":8,"all":4,"post":4,"pips":486,"minus":0,"bl":1,"turns":2998},{"ai":9,"all":12,"post":12,"pips":656,"minus":0,"bl":2,"turns":3029}]},{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":10,"post":10,"pips":468,"minus":0,"bl":0,"turns":3000},{"ai":1,"all":51,"post":51,"pips":248,"minus":0,"bl":18,"turns":3453},{"ai":2,"all":8,"post":8,"pips":475,"minus":0,"bl":1,"turns":2971},{"ai":3,"all":14,"post":14,"pips":515,"minus":0,"bl":1,"turns":3019},{"ai":4,"all":14,"post":14,"pips":463,"minus":0,"bl":3,"turns":3011},{"ai":5,"all":11,"post":11,"pips":476,"minus":0,"bl":2,"turns":2995},{"ai":6,"all":17,"post":17,"pips":534,"minus":0,"bl":6,"turns":3050},{"ai":7,"all":70,"post":70,"pips":112,"minus":0,"bl":7,"turns":3356},{"ai":8,"all":4,"post":4,"pips":610,"minus":0,"bl":0,"turns":2891},{"ai":9,"all":10,"post":10,"pips":724,"minus":0,"bl":4,"turns":2991}]}]},{"seed":29112126,"turn":13,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":3,"post":3,"pips":719,"minus":0,"bl":18,"turns":3296},{"ai":1,"all":3,"post":3,"pips":753,"minus":0,"bl":6,"turns":3243},{"ai":2,"all":0,"post":0,"pips":669,"minus":0,"bl":37,"turns":3413},{"ai":3,"all":0,"post":0,"pips":798,"minus":0,"bl":31,"turns":3392},{"ai":4,"all":3,"post":3,"pips":990,"minus":0,"bl":6,"turns":3208},{"ai":5,"all":1,"post":1,"pips":958,"minus":0,"bl":7,"turns":3220},{"ai":6,"all":1,"post":1,"pips":874,"minus":0,"bl":5,"turns":3208},{"ai":7,"all":1,"post":1,"pips":823,"minus":0,"bl":10,"turns":3231}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":851,"minus":0,"bl":8,"turns":3230},{"ai":1,"all":1,"post":1,"pips":883,"minus":0,"bl":9,"turns":3229},{"ai":2,"all":1,"post":1,"pips":1041,"minus":0,"bl":21,"turns":3296},{"ai":3,"all":1,"post":1,"pips":1092,"minus":0,"bl":21,"turns":3280},{"ai":4,"all":2,"post":2,"pips":890,"minus":0,"bl":15,"turns":3253},{"ai":5,"all":1,"post":1,"pips":932,"minus":0,"bl":9,"turns":3229},{"ai":6,"all":0,"post":0,"pips":853,"minus":0,"bl":9,"turns":3223},{"ai":7,"all":0,"post":0,"pips":832,"minus":0,"bl":14,"turns":3240}]},{"prior":6,"posterior":6,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":839,"minus":0,"bl":7,"turns":3244},{"ai":1,"all":2,"post":2,"pips":828,"minus":0,"bl":3,"turns":3238},{"ai":2,"all":1,"post":1,"pips":1308,"minus":0,"bl":18,"turns":3241},{"ai":3,"all":0,"post":0,"pips":1311,"minus":0,"bl":12,"turns":3241},{"ai":4,"all":2,"post":2,"pips":1099,"minus":0,"bl":4,"turns":3199},{"ai":5,"all":3,"post":3,"pips":1143,"minus":0,"bl":6,"turns":3200},{"ai":6,"all":4,"post":4,"pips":1014,"minus":0,"bl":6,"turns":3195},{"ai":7,"all":4,"post":4,"pips":976,"minus":0,"bl":7,"turns":3226}]}]},{"seed":29112127,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":176,"post":176,"pips":351,"minus":-760,"bl":9,"turns":6295},{"ai":1,"all":130,"post":130,"pips":621,"minus":-230,"bl":7,"turns":6250}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":188,"post":188,"pips":300,"minus":-840,"bl":8,"turns":6255},{"ai":1,"all":121,"post":121,"pips":772,"minus":-100,"bl":7,"turns":6263}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":163,"post":163,"pips":402,"minus":-690,"bl":4,"turns":6257},{"ai":1,"all":131,"post":131,"pips":719,"minus":-100,"bl":7,"turns":6259}]}]},{"seed":29112128,"turn":15,"raw":35,"valid":35,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":421,"minus":0,"bl":0,"turns":877},{"ai":1,"all":1,"post":1,"pips":400,"minus":0,"bl":2,"turns":874},{"ai":2,"all":0,"post":0,"pips":394,"minus":0,"bl":0,"turns":855},{"ai":3,"all":0,"post":0,"pips":498,"minus":0,"bl":3,"turns":865},{"ai":4,"all":0,"post":0,"pips":484,"minus":0,"bl":1,"turns":868}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":1,"post":1,"pips":452,"minus":0,"bl":0,"turns":866},{"ai":1,"all":0,"post":0,"pips":416,"minus":0,"bl":1,"turns":869},{"ai":2,"all":1,"post":1,"pips":378,"minus":0,"bl":0,"turns":856},{"ai":3,"all":0,"post":0,"pips":489,"minus":0,"bl":0,"turns":859},{"ai":4,"all":0,"post":0,"pips":505,"minus":0,"bl":3,"turns":863}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":513,"minus":0,"bl":0,"turns":842},{"ai":1,"all":1,"post":1,"pips":420,"minus":0,"bl":0,"turns":862},{"ai":2,"all":1,"post":1,"pips":383,"minus":0,"bl":0,"turns":864},{"ai":3,"all":0,"post":0,"pips":521,"minus":0,"bl":3,"turns":858},{"ai":4,"all":0,"post":0,"pips":532,"minus":0,"bl":1,"turns":848}]}]},{"seed":29112129,"turn":10,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":13,"post":13,"pips":605,"minus":0,"bl":5,"turns":6047},{"ai":1,"all":16,"post":16,"pips":643,"minus":0,"bl":1,"turns":6018},{"ai":2,"all":10,"post":10,"pips":652,"minus":0,"bl":6,"turns":5998},{"ai":3,"all":12,"post":12,"pips":791,"minus":0,"bl":14,"turns":6115},{"ai":4,"all":21,"post":21,"pips":1142,"minus":0,"bl":28,"turns":6358},{"ai":5,"all":22,"post":22,"pips":1149,"minus":0,"bl":14,"turns":6105},{"ai":6,"all":17,"post":17,"pips":603,"minus":0,"bl":3,"turns":5998},{"ai":7,"all":24,"post":24,"pips":577,"minus":0,"bl":3,"turns":6015}]},{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":20,"post":20,"pips":504,"minus":0,"bl":10,"turns":6130},{"ai":1,"all":11,"post":11,"pips":579,"minus":0,"bl":11,"turns":6122},{"ai":2,"all":15,"post":15,"pips":585,"minus":0,"bl":11,"turns":6099},{"ai":3,"all":11,"post":11,"pips":581,"minus":0,"bl":14,"turns":6181},{"ai":4,"all":19,"post":19,"pips":951,"minus":0,"bl":31,"turns":6398},{"ai":5,"all":23,"post":23,"pips":870,"minus":0,"bl":13,"turns":6229},{"ai":6,"all":19,"post":19,"pips":497,"minus":0,"bl":10,"turns":6129},{"ai":7,"all":32,"post":32,"pips":448,"minus":0,"bl":4,"turns":6148}]},{"prior":7,"posterior":7,"gain":0,"scores":[{"ai":0,"all":24,"post":24,"pips":567,"minus":0,"bl":5,"turns":6132},{"ai":1,"all":30,"post":30,"pips":627,"minus":0,"bl":5,"turns":6109},{"ai":2,"all":22,"post":22,"pips":658,"minus":0,"bl":4,"turns":6087},{"ai":3,"all":12,"post":12,"pips":868,"minus":0,"bl":13,"turns":6131},{"ai":4,"all":17,"post":17,"pips":1063,"minus":0,"bl":21,"turns":6268},{"ai":5,"all":20,"post":20,"pips":1046,"minus":0,"bl":16,"turns":6176},{"ai":6,"all":32,"post":32,"pips":627,"minus":0,"bl":5,"turns":6091},{"ai":7,"all":40,"post":40,"pips":576,"minus":0,"bl":4,"turns":6122}]}]},{"seed":29112130,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":8,"post":8,"pips":1295,"minus":0,"bl":26,"turns":6314},{"ai":1,"all":7,"post":7,"pips":1296,"minus":0,"bl":26,"turns":6310},{"ai":2,"all":48,"post":48,"pips":1046,"minus":0,"bl":1,"turns":6364},{"ai":3,"all":46,"post":46,"pips":1043,"minus":0,"bl":5,"turns":6362},{"ai":4,"all":4,"post":4,"pips":1373,"minus":0,"bl":25,"turns":6220},{"ai":5,"all":2,"post":2,"pips":1391,"minus":0,"bl":29,"turns":6221},{"ai":6,"all":5,"post":5,"pips":1374,"minus":0,"bl":25,"turns":6250},{"ai":7,"all":3,"post":3,"pips":1401,"minus":0,"bl":30,"turns":6245}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":11,"post":11,"pips":1378,"minus":0,"bl":18,"turns":6399},{"ai":1,"all":11,"post":11,"pips":1361,"minus":0,"bl":20,"turns":6393},{"ai":2,"all":45,"post":45,"pips":954,"minus":0,"bl":4,"turns":6392},{"ai":3,"all":46,"post":46,"pips":947,"minus":0,"bl":4,"turns":6399},{"ai":4,"all":6,"post":6,"pips":1516,"minus":0,"bl":23,"turns":6305},{"ai":5,"all":5,"post":5,"pips":1500,"minus":0,"bl":25,"turns":6307},{"ai":6,"all":9,"post":9,"pips":1369,"minus":0,"bl":17,"turns":6312},{"ai":7,"all":6,"post":6,"pips":1366,"minus":0,"bl":21,"turns":6312}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":15,"post":15,"pips":1542,"minus":0,"bl":7,"turns":6287},{"ai":1,"all":15,"post":15,"pips":1547,"minus":0,"bl":5,"turns":6282},{"ai":2,"all":43,"post":43,"pips":1119,"minus":0,"bl":3,"turns":6363},{"ai":3,"all":40,"post":40,"pips":1110,"minus":0,"bl":4,"turns":6364},{"ai":4,"all":10,"post":10,"pips":1666,"minus":0,"bl":17,"turns":6247},{"ai":5,"all":6,"post":6,"pips":1658,"minus":0,"bl":10,"turns":6243},{"ai":6,"all":11,"post":11,"pips":1595,"minus":0,"bl":8,"turns":6264},{"ai":7,"all":6,"post":6,"pips":1622,"minus":0,"bl":13,"turns":6248}]}]},{"seed":29112131,"turn":12,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":239,"post":239,"pips":65,"minus":0,"bl":0,"turns":5638},{"ai":1,"all":237,"post":237,"pips":75,"minus":0,"bl":0,"turns":5670},{"ai":2,"all":220,"post":220,"pips":189,"minus":0,"bl":4,"turns":5722},{"ai":3,"all":220,"post":220,"pips":189,"minus":0,"bl":3,"turns":5727},{"ai":4,"all":214,"post":214,"pips":221,"minus":0,"bl":7,"turns":5773},{"ai":5,"all":214,"post":214,"pips":221,"minus":0,"bl":8,"turns":5774}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":240,"post":240,"pips":60,"minus":0,"bl":3,"turns":5686},{"ai":1,"all":241,"post":241,"pips":55,"minus":0,"bl":4,"turns":5707},{"ai":2,"all":227,"post":227,"pips":155,"minus":0,"bl":5,"turns":5764},{"ai":3,"all":229,"post":229,"pips":145,"minus":0,"bl":4,"turns":5752},{"ai":4,"all":226,"post":226,"pips":146,"minus":0,"bl":6,"turns":5826},{"ai":5,"all":226,"post":226,"pips":144,"minus":0,"bl":8,"turns":5834}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":219,"post":219,"pips":165,"minus":0,"bl":3,"turns":5850},{"ai":1,"all":224,"post":224,"pips":140,"minus":0,"bl":2,"turns":5814},{"ai":2,"all":208,"post":208,"pips":265,"minus":0,"bl":3,"turns":5899},{"ai":3,"all":209,"post":209,"pips":258,"minus":0,"bl":2,"turns":5904},{"ai":4,"all":195,"post":195,"pips":346,"minus":0,"bl":1,"turns":5962},{"ai":5,"all":196,"post":196,"pips":345,"minus":0,"bl":0,"turns":5957}]}]},{"seed":29112132,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":8,"posterior":8,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":730,"minus":0,"bl":41,"turns":6316},{"ai":1,"all":2,"post":2,"pips":695,"minus":0,"bl":41,"turns":6319},{"ai":2,"all":4,"post":4,"pips":610,"minus":0,"bl":43,"turns":6299},{"ai":3,"all":5,"post":5,"pips":626,"minus":0,"bl":43,"turns":6288},{"ai":4,"all":2,"post":2,"pips":847,"minus":0,"bl":24,"turns":6204},{"ai":5,"all":2,"post":2,"pips":878,"minus":0,"bl":21,"turns":6182},{"ai":6,"all":9,"post":9,"pips":952,"minus":0,"bl":23,"turns":6173},{"ai":7,"all":9,"post":9,"pips":952,"minus":0,"bl":28,"turns":6188},{"ai":8,"all":11,"post":11,"pips":587,"minus":0,"bl":33,"turns":6282},{"ai":9,"all":9,"post":9,"pips":670,"minus":0,"bl":37,"turns":6267}]},{"prior":4,"posterior":4,"gain":0,"scores":[{"ai":0,"all":5,"post":5,"pips":714,"minus":0,"bl":31,"turns":6430},{"ai":1,"all":4,"post":4,"pips":625,"minus":0,"bl":30,"turns":6467},{"ai":2,"all":7,"post":7,"pips":728,"minus":0,"bl":34,"turns":6341},{"ai":3,"all":9,"post":9,"pips":689,"minus":0,"bl":25,"turns":6321},{"ai":4,"all":14,"post":14,"pips":694,"minus":0,"bl":25,"turns":6421},{"ai":5,"all":10,"post":10,"pips":713,"minus":0,"bl":21,"turns":6407},{"ai":6,"all":7,"post":7,"pips":806,"minus":0,"bl":16,"turns":6307},{"ai":7,"all":6,"post":6,"pips":830,"minus":0,"bl":20,"turns":6311},{"ai":8,"all":10,"post":10,"pips":626,"minus":0,"bl":18,"turns":6361},{"ai":9,"all":14,"post":14,"pips":600,"minus":0,"bl":21,"turns":6385}]},{"prior":8,"posterior":8,"gain":0,"scores":[{"ai":0,"all":7,"post":7,"pips":843,"minus":0,"bl":23,"turns":6288},{"ai":1,"all":6,"post":6,"pips":850,"minus":0,"bl":25,"turns":6283},{"ai":2,"all":4,"post":4,"pips":740,"minus":0,"bl":19,"turns":6251},{"ai":3,"all":6,"post":6,"pips":725,"minus":0,"bl":23,"turns":6247},{"ai":4,"all":11,"post":11,"pips":1065,"minus":0,"bl":6,"turns":6257},{"ai":5,"all":11,"post":11,"pips":1076,"minus":0,"bl":5,"turns":6257},{"ai":6,"all":10,"post":10,"pips":1299,"minus":0,"bl":10,"turns":6271},{"ai":7,"all":9,"post":9,"pips":1329,"minus":0,"bl":10,"turns":6253},{"ai":8,"all":15,"post":15,"pips":706,"minus":0,"bl":20,"turns":6270},{"ai":9,"all":14,"post":14,"pips":702,"minus":0,"bl":23,"turns":6288}]}]},{"seed":29112133,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":162,"post":162,"pips":375,"minus":-60,"bl":12,"turns":6167},{"ai":1,"all":165,"post":165,"pips":351,"minus":-60,"bl":8,"turns":6168},{"ai":2,"all":10,"post":10,"pips":838,"minus":0,"bl":25,"turns":6392}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":163,"post":163,"pips":323,"minus":-60,"bl":14,"turns":6187},{"ai":1,"all":156,"post":156,"pips":326,"minus":-60,"bl":14,"turns":6195},{"ai":2,"all":5,"post":5,"pips":785,"minus":0,"bl":24,"turns":6407}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":163,"post":163,"pips":314,"minus":-40,"bl":10,"turns":6209},{"ai":1,"all":166,"post":166,"pips":292,"minus":-40,"bl":9,"turns":6206},{"ai":2,"all":2,"post":2,"pips":829,"minus":0,"bl":17,"turns":6344}]}]},{"seed":29112134,"turn":10,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":6,"posterior":6,"gain":0,"scores":[{"ai":0,"all":19,"post":19,"pips":1157,"minus":0,"bl":7,"turns":5957},{"ai":1,"all":17,"post":17,"pips":1252,"minus":0,"bl":11,"turns":5966},{"ai":2,"all":18,"post":18,"pips":1501,"minus":0,"bl":17,"turns":6028},{"ai":3,"all":26,"post":26,"pips":1416,"minus":0,"bl":16,"turns":6045},{"ai":4,"all":12,"post":12,"pips":1006,"minus":0,"bl":9,"turns":6015},{"ai":5,"all":27,"post":27,"pips":1086,"minus":0,"bl":5,"turns":6035},{"ai":6,"all":32,"post":32,"pips":1047,"minus":0,"bl":6,"turns":6044}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":21,"post":21,"pips":1123,"minus":0,"bl":12,"turns":6011},{"ai":1,"all":11,"post":11,"pips":1125,"minus":0,"bl":5,"turns":6008},{"ai":2,"all":18,"post":18,"pips":1431,"minus":0,"bl":10,"turns":6142},{"ai":3,"all":13,"post":13,"pips":1433,"minus":0,"bl":14,"turns":6138},{"ai":4,"all":13,"post":13,"pips":1003,"minus":0,"bl":1,"turns":6078},{"ai":5,"all":19,"post":19,"pips":1193,"minus":0,"bl":8,"turns":6113},{"ai":6,"all":18,"post":18,"pips":1255,"minus":0,"bl":8,"turns":6134}]},{"prior":5,"posterior":5,"gain":0,"scores":[{"ai":0,"all":11,"post":11,"pips":1301,"minus":0,"bl":4,"turns":5958},{"ai":1,"all":13,"post":13,"pips":1390,"minus":0,"bl":3,"turns":5943},{"ai":2,"all":12,"post":12,"pips":1926,"minus":0,"bl":20,"turns":6063},{"ai":3,"all":11,"post":11,"pips":1867,"minus":0,"bl":10,"turns":6066},{"ai":4,"all":8,"post":8,"pips":1366,"minus":0,"bl":4,"turns":5937},{"ai":5,"all":19,"post":19,"pips":1257,"minus":0,"bl":5,"turns":6033},{"ai":6,"all":19,"post":19,"pips":1232,"minus":0,"bl":2,"turns":6022}]}]},{"seed":29112135,"turn":10,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":59,"post":59,"pips":1695,"minus":-250,"bl":5,"turns":6170},{"ai":1,"all":127,"post":127,"pips":639,"minus":-1000,"bl":1,"turns":6045},{"ai":2,"all":97,"post":97,"pips":2186,"minus":-920,"bl":11,"turns":6009},{"ai":3,"all":66,"post":66,"pips":1138,"minus":-300,"bl":11,"turns":6207}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":37,"post":37,"pips":1464,"minus":-120,"bl":17,"turns":6219},{"ai":1,"all":110,"post":110,"pips":758,"minus":-620,"bl":5,"turns":6184},{"ai":2,"all":104,"post":104,"pips":1434,"minus":-710,"bl":5,"turns":6157},{"ai":3,"all":60,"post":60,"pips":1101,"minus":-160,"bl":23,"turns":6304}]},{"prior":1,"posterior":1,"gain":0,"scores":[{"ai":0,"all":27,"post":27,"pips":2362,"minus":-90,"bl":12,"turns":6135},{"ai":1,"all":99,"post":99,"pips":949,"minus":-680,"bl":7,"turns":6157},{"ai":2,"all":53,"post":53,"pips":3014,"minus":-360,"bl":9,"turns":6134},{"ai":3,"all":46,"post":46,"pips":1265,"minus":-200,"bl":23,"turns":6229}]}]},{"seed":29112136,"turn":11,"raw":126,"valid":126,"passes":0,"profiles":[{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":4,"post":4,"pips":1116,"minus":-30,"bl":8,"turns":3088},{"ai":1,"all":1,"post":1,"pips":1279,"minus":0,"bl":19,"turns":3073},{"ai":2,"all":13,"post":13,"pips":816,"minus":-50,"bl":7,"turns":3177},{"ai":3,"all":10,"post":10,"pips":1067,"minus":-50,"bl":7,"turns":3072}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":10,"post":10,"pips":1060,"minus":-20,"bl":1,"turns":3092},{"ai":1,"all":3,"post":3,"pips":1361,"minus":-10,"bl":14,"turns":3079},{"ai":2,"all":17,"post":17,"pips":813,"minus":-50,"bl":6,"turns":3180},{"ai":3,"all":11,"post":11,"pips":1036,"minus":-50,"bl":7,"turns":3091}]},{"prior":2,"posterior":2,"gain":0,"scores":[{"ai":0,"all":13,"post":13,"pips":1018,"minus":-50,"bl":7,"turns":3126},{"ai":1,"all":5,"post":5,"pips":1318,"minus":-10,"bl":20,"turns":3054},{"ai":2,"all":18,"post":18,"pips":820,"minus":-20,"bl":6,"turns":3206},{"ai":3,"all":6,"post":6,"pips":1112,"minus":-20,"bl":7,"turns":3080}]}]},{"seed":29112137,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":217,"post":217,"pips":211,"minus":0,"bl":7,"turns":6105},{"ai":1,"all":136,"post":136,"pips":437,"minus":0,"bl":31,"turns":6220},{"ai":2,"all":155,"post":155,"pips":277,"minus":0,"bl":35,"turns":6182},{"ai":3,"all":58,"post":58,"pips":553,"minus":-110,"bl":17,"turns":6493},{"ai":4,"all":133,"post":133,"pips":310,"minus":0,"bl":45,"turns":6225},{"ai":5,"all":13,"post":13,"pips":698,"minus":0,"bl":38,"turns":6472},{"ai":6,"all":133,"post":133,"pips":310,"minus":0,"bl":45,"turns":6225}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":184,"post":184,"pips":432,"minus":0,"bl":12,"turns":6198},{"ai":1,"all":152,"post":152,"pips":336,"minus":0,"bl":33,"turns":6193},{"ai":2,"all":137,"post":137,"pips":403,"minus":0,"bl":31,"turns":6199},{"ai":3,"all":59,"post":59,"pips":754,"minus":-300,"bl":10,"turns":6440},{"ai":4,"all":156,"post":156,"pips":313,"minus":0,"bl":18,"turns":6172},{"ai":5,"all":6,"post":6,"pips":934,"minus":0,"bl":15,"turns":6425},{"ai":6,"all":156,"post":156,"pips":313,"minus":0,"bl":18,"turns":6172}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":197,"post":197,"pips":343,"minus":0,"bl":5,"turns":6173},{"ai":1,"all":155,"post":155,"pips":294,"minus":0,"bl":24,"turns":6181},{"ai":2,"all":135,"post":135,"pips":407,"minus":0,"bl":29,"turns":6187},{"ai":3,"all":35,"post":35,"pips":811,"minus":-90,"bl":9,"turns":6467},{"ai":4,"all":147,"post":147,"pips":335,"minus":0,"bl":21,"turns":6173},{"ai":5,"all":14,"post":14,"pips":922,"minus":0,"bl":13,"turns":6416},{"ai":6,"all":147,"post":147,"pips":335,"minus":0,"bl":21,"turns":6173}]}]},{"seed":29112138,"turn":8,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":0,"post":0,"pips":1440,"minus":0,"bl":6,"turns":5533},{"ai":1,"all":0,"post":0,"pips":1762,"minus":0,"bl":13,"turns":5566},{"ai":2,"all":0,"post":0,"pips":1408,"minus":0,"bl":16,"turns":5499},{"ai":3,"all":0,"post":0,"pips":1384,"minus":0,"bl":9,"turns":5504},{"ai":4,"all":0,"post":0,"pips":1412,"minus":0,"bl":16,"turns":5504},{"ai":5,"all":0,"post":0,"pips":2350,"minus":0,"bl":7,"turns":5487},{"ai":6,"all":0,"post":0,"pips":2494,"minus":0,"bl":8,"turns":5451}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":2,"post":2,"pips":1508,"minus":0,"bl":4,"turns":5596},{"ai":1,"all":0,"post":0,"pips":1706,"minus":0,"bl":10,"turns":5659},{"ai":2,"all":1,"post":1,"pips":1709,"minus":0,"bl":7,"turns":5492},{"ai":3,"all":0,"post":0,"pips":1638,"minus":0,"bl":3,"turns":5531},{"ai":4,"all":0,"post":0,"pips":1417,"minus":0,"bl":6,"turns":5613},{"ai":5,"all":0,"post":0,"pips":2421,"minus":0,"bl":1,"turns":5504},{"ai":6,"all":0,"post":0,"pips":2463,"minus":0,"bl":4,"turns":5545}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":1,"post":1,"pips":1660,"minus":0,"bl":6,"turns":5480},{"ai":1,"all":0,"post":0,"pips":1952,"minus":0,"bl":16,"turns":5549},{"ai":2,"all":0,"post":0,"pips":1603,"minus":0,"bl":8,"turns":5494},{"ai":3,"all":0,"post":0,"pips":1602,"minus":0,"bl":8,"turns":5499},{"ai":4,"all":1,"post":1,"pips":1512,"minus":0,"bl":3,"turns":5480},{"ai":5,"all":0,"post":0,"pips":2544,"minus":0,"bl":2,"turns":5450},{"ai":6,"all":1,"post":1,"pips":2502,"minus":0,"bl":3,"turns":5486}]}]},{"seed":29112139,"turn":11,"raw":252,"valid":252,"passes":0,"profiles":[{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":3,"post":3,"pips":1245,"minus":0,"bl":2,"turns":6165},{"ai":1,"all":3,"post":3,"pips":1336,"minus":0,"bl":20,"turns":6249},{"ai":2,"all":2,"post":2,"pips":1152,"minus":0,"bl":4,"turns":6107},{"ai":3,"all":5,"post":5,"pips":1315,"minus":0,"bl":6,"turns":6184},{"ai":4,"all":1,"post":1,"pips":1084,"minus":0,"bl":5,"turns":6148}]},{"prior":3,"posterior":3,"gain":0,"scores":[{"ai":0,"all":4,"post":4,"pips":923,"minus":0,"bl":14,"turns":6350},{"ai":1,"all":8,"post":8,"pips":1066,"minus":0,"bl":19,"turns":6335},{"ai":2,"all":3,"post":3,"pips":1048,"minus":0,"bl":12,"turns":6242},{"ai":3,"all":10,"post":10,"pips":1170,"minus":0,"bl":11,"turns":6310},{"ai":4,"all":3,"post":3,"pips":997,"minus":0,"bl":10,"turns":6211}]},{"prior":0,"posterior":0,"gain":0,"scores":[{"ai":0,"all":8,"post":8,"pips":1426,"minus":0,"bl":4,"turns":6242},{"ai":1,"all":8,"post":8,"pips":1478,"minus":0,"bl":17,"turns":6297},{"ai":2,"all":5,"post":5,"pips":1392,"minus":0,"bl":7,"turns":6121},{"ai":3,"all":4,"post":4,"pips":1521,"minus":0,"bl":3,"turns":6201},{"ai":4,"all":4,"post":4,"pips":1242,"minus":0,"bl":12,"turns":6137}]}]}],"limitations":"Isolated V8 adapter, native gates not run. Uniform exact allocations conditioned on no-stock passes, no choice likelihood. One deterministic continuation per world/profile. Opening pass omitted conservatively. In-sample model regret, not independent real-game improvement. Block winner not assigned.","next":"Repeat on disjoint seeds, include opening pass and report pass-free vs pass-informative strata; native validation still pending.","reproduction":"function run(){let rows=[],rollouts=0,raw=0,valid=0,fin=0,blocks=0,checked=0;for(let seed=29112100;seed<29112140;seed++){let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let passes=[],events=[],selected=false;while(!s.outcome&&s.turns<100){let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=(p+1)%3,b=(p+2)%3;if(!selected&&o.phase===\"play\"&&o.actions.length>=2&&s.hands[a].length<=5&&s.hands[b].length<=5&&Math.max(s.hands[a].length,s.hands[b].length)>=4){selected=true;let pool=[...s.hands[a],...s.hands[b]].sort((x,y)=>key(x).localeCompare(key(y))),worlds=[];function rec(i,h,j){if(h.length===s.hands[a].length){let other=pool.filter((_,k)=>!j.includes(k));let ok=passes.every(q=>q.p===p||![...(q.p===a?h:other),...events.filter(v=>v.p===q.p&&v.t>q.t).flatMap(v=>v.tiles)].some(t=>q.mask.has(key(t))));worlds.push({h,other,ok});return}for(let k=i;k<=pool.length-(s.hands[a].length-h.length);k++)rec(k+1,[...h,pool[k]],[...j,k])}rec(0,[],[]);let nv=worlds.filter(w=>w.ok).length;if(!nv)throw Error(\"empty support\");let actual=worlds.find(w=>w.h.map(key).sort().join()===s.hands[a].map(key).sort().join());if(!actual?.ok)throw Error(\"actual excluded\");raw+=worlds.length;valid+=nv;let profiles=[];for(let prof=0;prof<3;prof++){let scores=o.actions.map((act,ai)=>{let all=0,post=0,pips=0,minus=0,bl=0,turns=0;for(let wi=0;wi<worlds.length;wi++){let w=worlds[wi],x=rd.cloneRoundState(s);x.hands[a]=w.h;x.hands[b]=w.other;let y=rd.stepRound(x,()=>act);y=rd.runRound(y,(op,st)=>pick(op,st.currentPlayer===p?0:st.currentPlayer===a?prof:(prof+1)%3,seed^wi,st.turns,st.currentPlayer));if(y.outcome.kind===\"unresolved\")throw Error(\"unresolved\");let win=+(y.outcome.kind===\"finish\"&&y.outcome.playerIndex===p);all+=win;if(w.ok){post+=win;pips+=y.outcome.remainders[p];minus+=win?y.outcome.minus:0;bl+=+(y.outcome.kind===\"block\");turns+=y.turns}rollouts++}return {ai,all,post,pips,minus,bl,turns}});let prior=[...scores].sort((x,y)=>y.all-x.all||x.ai-y.ai)[0],posterior=[...scores].sort((x,y)=>y.post-x.post||x.ai-y.ai)[0];profiles.push({prior:prior.ai,posterior:posterior.ai,gain:(posterior.post-prior.post)/nv,scores})}rows.push({seed,turn:s.turns,raw:worlds.length,valid:nv,passes:passes.filter(q=>q.p!==p).length,profiles});}\nlet tr=d.applyTurn(s.branchState,s.openingState,s.hands[p],s.stock,o.phase===\"play\"?pick(o,seed%2,seed,s.turns,p):null);if(tr.passed){passes.push({p,t:s.turns,mask:new Set(deck.filter(t=>d.actionsForHand(s.branchState,s.openingState,[t]).length).map(key))})}else events.push({p,t:s.turns,tiles:tr.playedTiles});s=rd.stepRound(s,()=>tr.action);checked++}if(s.outcome?.kind===\"finish\")fin++;else if(s.outcome?.kind===\"block\")blocks++;else throw Error(\"generation unresolved\")}return {rows,rollouts,raw,valid,fin,blocks,checked}}","policy":"function pick(opts,policy,seed,turn,seat){const a=opts.actions;let best=-Infinity,top=[];for(const x of a){let ts=x.tiles||[x.tile],score=policy===2?0:e.pipSum(ts)+(policy===1?100*ts.filter(t=>t[0]===t[1]).length:0);if(score>best){best=score;top=[]}if(score===best)top.push(x)}return top[e.mixSeed32((seed^Math.imul(turn+1,1234567)^Math.imul(seat+1,7654321))>>>0)%top.length]}"}
```


## 2026-11-30 01:51 Asia/Baku — exact pass-conditioned tile marginals

- Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3×9, empty stock. Added [exact support and marginals](simulator/pass-support-exact-marginals.js). For two labeled hidden seats, classify tiles as forced A, forced B, free or impossible; support is C(free, sizeA−forcedA), and each free tile's A marginal numerator is C(free−1, sizeA−forcedA−1). Zero support has zero numerators, not defined probabilities.
- Executed the exact module's exhaustive oracle in V8: 167,481 count cases and 1,126,248 tile-marginal comparisons against explicit enumeration, all passed. Pool sizes 0–7, every pair of forbidden masks and every seat size. No random seeds, new deals, strategies or gameplay metrics. Not a native Node gate or full engine validation. Historical 180,000 matched-seat rounds remain separate; no new strategy conclusion.
- Assumes no stock/no intervening draws, uniform labeled allocations, valid pass masks. Caller must check later-played tiles and focal-hand consistency; branch semantics remain provisional. Next: integrate mask extraction from pass-history-conditioned-support and compare counts and marginals against reachable exact worlds, then use them for candidate decisions.


## 2026-11-30 22:49 Asia/Baku — strict pass continuation holdout

- Executed existing simulator/pass-history-strict-continuation-20261130.js via isolated V8 CommonJS loader with eight fetched modules (engine, initializer, dispatcher, kernel, round driver, hidden-world enumeration, pass-history support, runner). Engine qosha-research-0.5.3 / recovered qosa-1.0.0; seeds 30118000..30118399, 400 seed rounds, 377 finishes and 23 blocks. 467 eligible nonterminal positions, 46 changed choices, 4 strict posterior pass gains, 13 exact compatible worlds, 52 rollouts (two actions × two continuation policies: pips and doubles). No native gate executed.
- For each policy, prior-selected vs posterior-selected action: finish wins 4/13 vs 6/13, remainder pip sums 25 vs 23, own minus 0 vs 0, blocks 0 vs 0. Continuation turn sums pips 67 vs 71, doubles 68 vs 71. Per-position paired finish changes (both policies): seed 30118130 turn20 n4 3→3, 30118182 turn21 n1 0→1, 30118284 turn19 n4 1→2, 30118338 turn20 n4 0→0. Posterior next-pass probability respectively 0→.25, 0→1, 0→.25, 0→.25. Equal-position mean finish gain +31.25 percentage points, exploratory conditional on four selected positions, not population strategy effect. Two positions improved, two tied; no independent replication across policies because worlds shared.
- Combined with original 600-seed strict runner cohort: 1000 seed rounds, 1111 eligible positions, 9 strict positions, 35 compatible worlds, 140 rollouts. Original cohort had negative finish changes; do not promote strategy. Historical 180000 separate. No match first-place, block winner, median or full double-strata metrics measured. Uniform pass-compatible support ignores choice likelihood; global-ever-open provisional, deterministic first-action tie break, block allocation and loneZero unresolved. Next: test symmetric tie breaks and stratify by second opponent immediate finish threat before promoting any pass tactic.


## 2026-12-01 06:47 Asia/Baku — strict pass independent holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; existing strict continuation runner executed in isolated V8 CommonJS adapter, eight fetched modules. 3×9, global-ever-open provisional, uniform pass-compatible worlds, first-action tie breaks; blocks unassigned; win is empty-hand finish, not match first place. Native gates not executed. Historical 180000 separate. No median/double strata measured. Next: stratify second-opponent finish threat and symmetric tie breaks; do not promote from selected positions.

```json
{"start":30120600,"deals":400,"positions":391,"strict":6,"changed":35,"worlds":23,"rollouts":92,"finishes":382,"blocks":18,"rows":[{"seed":30120677,"turn":19,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":16,"minus":0,"block":1,"turns":24,"oppMinus":0},{"win":0,"pips":13,"minus":0,"block":1,"turns":30,"oppMinus":0}]},{"seed":30120677,"turn":19,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":16,"minus":0,"block":1,"turns":24,"oppMinus":0},{"win":0,"pips":13,"minus":0,"block":1,"turns":30,"oppMinus":0}]},{"seed":30120690,"turn":18,"policy":"pips","n":10,"priorPass":0,"posteriorPass":0.3,"sums":[{"win":10,"pips":0,"minus":-100,"block":0,"turns":40,"oppMinus":0},{"win":6,"pips":20,"minus":0,"block":0,"turns":76,"oppMinus":0}]},{"seed":30120690,"turn":18,"policy":"doubles","n":10,"priorPass":0,"posteriorPass":0.3,"sums":[{"win":10,"pips":0,"minus":-100,"block":0,"turns":40,"oppMinus":0},{"win":6,"pips":20,"minus":0,"block":0,"turns":76,"oppMinus":0}]},{"seed":30120844,"turn":19,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":30,"minus":0,"block":0,"turns":18,"oppMinus":-20},{"win":0,"pips":27,"minus":0,"block":0,"turns":21,"oppMinus":-10}]},{"seed":30120844,"turn":19,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":24,"minus":0,"block":0,"turns":17,"oppMinus":-10},{"win":0,"pips":21,"minus":0,"block":0,"turns":23,"oppMinus":0}]},{"seed":30120883,"turn":25,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":6,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":7,"oppMinus":0}]},{"seed":30120883,"turn":25,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":6,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":7,"oppMinus":0}]},{"seed":30120936,"turn":20,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":4,"minus":0,"block":0,"turns":5,"oppMinus":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":6,"oppMinus":0}]},{"seed":30120936,"turn":20,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":4,"minus":0,"block":0,"turns":5,"oppMinus":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":6,"oppMinus":0}]},{"seed":30120962,"turn":22,"policy":"pips","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":1,"pips":2,"minus":0,"block":2,"turns":16,"oppMinus":0},{"win":0,"pips":15,"minus":0,"block":1,"turns":17,"oppMinus":0}]},{"seed":30120962,"turn":22,"policy":"doubles","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":1,"pips":2,"minus":0,"block":2,"turns":16,"oppMinus":0},{"win":0,"pips":15,"minus":0,"block":1,"turns":17,"oppMinus":0}]}]}
```


## 2026-12-01 07:45 Asia/Baku — strict pass holdout with two-opponent threat probe

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9. Executed eight fetched modules in isolated V8 CommonJS adapter, native gates not run. Disjoint seeds 30121700..30122099: 400 rounds, 382 finishes, 18 blocks, 414 eligible positions, 28 changed choices, 3 strict posterior pass improvements, 9 exact compatible worlds, 36 full rollouts plus two-turn probes. Prior vs posterior pass maximization, identical pips/doubles continuation policies. Both policies: own finishes 2/9 vs 1/9, own minus 0 vs 0, blocks 2 vs 0; pips sums 33 vs 16 (pips policy), 21 vs 16 (doubles policy); continuation turn sums 67 vs 64 and 70 vs 64. Neither opponent finished within the next two turns in any of these selected worlds/actions. Thus immediate threat alone does not explain the lost finish in seed 30121963. No reliable general strategy conclusion.

Per-position data (prior→posterior; n worlds): 30121814 turn17 n4, pass 0→.25, wins 0→0, pips 30→12 / 18→12, opponent minus -10→0 / 0→0; 30121963 turn20 n4, pass 0→.25, wins 1→0, pips 3→4 both policies, blocks 2→0; 30122004 turn20 n1, pass 0→1, wins 1→1, pips 0→0 both. Cumulative explicitly documented strict cohorts 600+400+400+400=1800 seed rounds, 1916 eligible positions, 18 strict positions, 67 compatible worlds, 268 rollouts; historical 180000 separate. Uniform pass-compatible allocations, deterministic first-action tie breaks, global-ever-open provisional; blocks unassigned, loneZero unresolved. No match first-place, median or double strata measured.

Reproduction: use simulator/pass-history-strict-continuation-20261130.js (blob 4e6a468201acc056e65a7adaa3c1437c4a00cadb), run(30121700,400). Extract the existing rd.runRound callback as choose; before rd.runRound(after,choose), set probe=after and apply rd.stepRound(probe,choose) twice or until outcome; count finish outcomes by seats[0] and seats[1] separately. Next: inspect seed 30121963 for own next-turn mobility and double retention, then test symmetric tie breaks on independent seeds. No PWA changes.


## 2026-12-02 09:53 Asia/Baku — strict pass mobility probe

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9. Isolated V8 adapter, native gates not executed. Existing strict runner with two opponent steps before measuring focal legal action count (-1 terminal). Uniform pass-compatible worlds, pips/doubles policies, first-action ties, provisional global-ever-open; blocks unassigned. Historical 180000 separate. Replay seed 30121963 not counted as new. Independent 400 seed holdout below. Next: stratify mobility and retained doubles across larger independent cohorts; no match score or median measured.

```json
{"replay":{"start":30121963,"deals":1,"positions":3,"strict":1,"changed":1,"worlds":4,"rollouts":16,"finishes":1,"blocks":0,"rows":[{"seed":30121963,"turn":20,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":3,"minus":0,"block":2,"turns":31,"oppMinus":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":24,"oppMinus":0}]},{"seed":30121963,"turn":20,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":3,"minus":0,"block":2,"turns":31,"oppMinus":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":24,"oppMinus":0}]}],"traces":[{"policy":"pips","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"pips","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"pips","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"pips","i":1,"hand":[[3,5],[0,1]],"mobility":4,"win":false},{"policy":"pips","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":true},{"policy":"pips","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"pips","i":0,"hand":[[3,5],[0,1]],"mobility":2,"win":false},{"policy":"pips","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"doubles","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"doubles","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"doubles","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"doubles","i":1,"hand":[[3,5],[0,1]],"mobility":4,"win":false},{"policy":"doubles","i":0,"hand":[[3,5],[0,1]],"mobility":3,"win":true},{"policy":"doubles","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false},{"policy":"doubles","i":0,"hand":[[3,5],[0,1]],"mobility":2,"win":false},{"policy":"doubles","i":1,"hand":[[3,5],[0,1]],"mobility":3,"win":false}]},"holdout":{"start":30124000,"deals":400,"positions":405,"strict":4,"changed":33,"worlds":7,"rollouts":28,"finishes":375,"blocks":25,"rows":[{"seed":30124155,"turn":19,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":3,"pips":5,"minus":0,"block":0,"turns":29,"oppMinus":0},{"win":1,"pips":15,"minus":0,"block":1,"turns":30,"oppMinus":0}]},{"seed":30124155,"turn":19,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":3,"pips":5,"minus":0,"block":0,"turns":29,"oppMinus":0},{"win":1,"pips":15,"minus":0,"block":1,"turns":30,"oppMinus":0}]},{"seed":30124255,"turn":23,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0}]},{"seed":30124255,"turn":23,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0}]},{"seed":30124315,"turn":22,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0}]},{"seed":30124315,"turn":22,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0}]},{"seed":30124397,"turn":26,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":1,"minus":0,"block":0,"turns":3,"oppMinus":0}]},{"seed":30124397,"turn":26,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":1,"minus":0,"block":0,"turns":3,"oppMinus":0}]}],"traces":[]}}
```


## 2026-12-02 11:46 Asia/Baku — strict pass distinct-tile mobility holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9. Isolated V8 CommonJS adapter; native gates not executed. Independent seeds 30126000..30126799. Existing strict runner, uniform pass-compatible worlds, first-action ties, pips/doubles continuation; global-ever-open provisional, block winner and loneZero unresolved. Historical 180000 separate. Mobility counts distinct playable stones after two opponent steps, terminal probes count zero and are separately counted as early. Doubles counts retained immediately after focal action. No match first-place or median measured. Reproduction: replace the runner's inline continuation callback with choose, run two rd.stepRound(probe,choose) calls from after unless terminal, sum distinct tile keys across legal actions, and count doubles in after.hands[p]. Next: compare equal-position mobility and finish gains, then symmetric tie-break sensitivity.

```json
{"start":30126000,"deals":800,"positions":894,"strict":9,"changed":81,"worlds":34,"rollouts":136,"finishes":754,"blocks":46,"rows":[{"seed":30126007,"turn":20,"policy":"pips","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":20,"minus":0,"block":0,"turns":4,"oppMinus":0,"mob":0,"doubles":0,"early":2},{"win":1,"pips":12,"minus":0,"block":0,"turns":9,"oppMinus":0,"mob":2,"doubles":0,"early":1}]},{"seed":30126007,"turn":20,"policy":"doubles","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":20,"minus":0,"block":0,"turns":4,"oppMinus":0,"mob":0,"doubles":0,"early":2},{"win":1,"pips":12,"minus":0,"block":0,"turns":9,"oppMinus":0,"mob":2,"doubles":0,"early":1}]},{"seed":30126120,"turn":20,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":8,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1},{"win":0,"pips":14,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1}]},{"seed":30126120,"turn":20,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":8,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1},{"win":0,"pips":14,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1}]},{"seed":30126187,"turn":21,"policy":"pips","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":1,"pips":2,"minus":0,"block":1,"turns":15,"oppMinus":0,"mob":1,"doubles":0,"early":0},{"win":1,"pips":12,"minus":0,"block":1,"turns":16,"oppMinus":0,"mob":1,"doubles":0,"early":0}]},{"seed":30126187,"turn":21,"policy":"doubles","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":1,"pips":2,"minus":0,"block":1,"turns":15,"oppMinus":0,"mob":1,"doubles":0,"early":0},{"win":1,"pips":12,"minus":0,"block":1,"turns":16,"oppMinus":0,"mob":1,"doubles":0,"early":0}]},{"seed":30126201,"turn":20,"policy":"pips","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":24,"minus":0,"block":0,"turns":4,"oppMinus":0,"mob":0,"doubles":0,"early":2},{"win":0,"pips":17,"minus":0,"block":0,"turns":7,"oppMinus":0,"mob":2,"doubles":0,"early":1}]},{"seed":30126201,"turn":20,"policy":"doubles","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":24,"minus":0,"block":0,"turns":4,"oppMinus":0,"mob":0,"doubles":0,"early":2},{"win":0,"pips":17,"minus":0,"block":0,"turns":7,"oppMinus":0,"mob":2,"doubles":0,"early":1}]},{"seed":30126405,"turn":19,"policy":"pips","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":10,"pips":0,"minus":-60,"block":0,"turns":52,"oppMinus":0,"mob":16,"doubles":10,"early":0},{"win":4,"pips":6,"minus":0,"block":3,"turns":79,"oppMinus":0,"mob":10,"doubles":10,"early":0}]},{"seed":30126405,"turn":19,"policy":"doubles","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":10,"pips":0,"minus":-60,"block":0,"turns":52,"oppMinus":0,"mob":16,"doubles":10,"early":0},{"win":4,"pips":6,"minus":0,"block":3,"turns":79,"oppMinus":0,"mob":10,"doubles":10,"early":0}]},{"seed":30126518,"turn":17,"policy":"pips","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":0,"pips":34,"minus":0,"block":0,"turns":82,"oppMinus":-10,"mob":23,"doubles":0,"early":0},{"win":0,"pips":36,"minus":0,"block":2,"turns":82,"oppMinus":-20,"mob":20,"doubles":0,"early":0}]},{"seed":30126518,"turn":17,"policy":"doubles","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":0,"pips":34,"minus":0,"block":0,"turns":79,"oppMinus":-10,"mob":26,"doubles":0,"early":0},{"win":0,"pips":33,"minus":0,"block":3,"turns":87,"oppMinus":-10,"mob":22,"doubles":0,"early":0}]},{"seed":30126661,"turn":23,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":2,"oppMinus":0,"mob":0,"doubles":0,"early":1},{"win":0,"pips":7,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1}]},{"seed":30126661,"turn":23,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":2,"oppMinus":0,"mob":0,"doubles":0,"early":1},{"win":0,"pips":7,"minus":0,"block":0,"turns":3,"oppMinus":0,"mob":0,"doubles":0,"early":1}]},{"seed":30126662,"turn":22,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":18,"minus":0,"block":0,"turns":19,"oppMinus":0,"mob":1,"doubles":0,"early":0},{"win":2,"pips":2,"minus":0,"block":0,"turns":21,"oppMinus":0,"mob":2,"doubles":0,"early":0}]},{"seed":30126662,"turn":22,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":18,"minus":0,"block":0,"turns":19,"oppMinus":0,"mob":1,"doubles":0,"early":0},{"win":2,"pips":2,"minus":0,"block":0,"turns":21,"oppMinus":0,"mob":2,"doubles":0,"early":0}]},{"seed":30126668,"turn":18,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":5,"oppMinus":0,"mob":2,"doubles":0,"early":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":7,"oppMinus":0,"mob":2,"doubles":0,"early":0}]},{"seed":30126668,"turn":18,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":5,"minus":0,"block":0,"turns":5,"oppMinus":0,"mob":2,"doubles":0,"early":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":7,"oppMinus":0,"mob":2,"doubles":0,"early":0}]}]}
```


## 2026-12-02 12:55 Asia/Baku — isolated redeal validation

[Executed suite evidence and source blob hashes](runs/20261202-1255-redeal-validation.json). Two formal suite implementations passed in isolated V8 adapter: 24 initializer seeds, 72 previous-winner initializations; 24 full validation rounds, 566 transitions, 590 inventory snapshots, deterministic replay. No new strategy deals. Native gates remain unexecuted; branch unlock, block allocation and loneZero provisional. Next: native complete checkout and hidden-world suite verification.


## 2026-12-02 13:48 Asia/Baku — exact hidden allocation marginal audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed GitHub engine.js and hidden-world-enumeration.js in isolated V8 CommonJS adapter. Synthetic pool = first 10 canonical double-six tiles, slot sizes [3,3,3,1] (allocator contract, not a reachable 3x9 position). Exhaustive, no seeds or policies. All 16,800 allocations unique; 28 assertions passed: total and uniqueness, ten single-tile marginal vectors [5040,5040,5040,1680], and 16 ordered two-tile cell counts [[1120,1680,1680,560],[1680,1120,1680,560],[1680,1680,1120,560],[560,560,560,0]]. Reproduce with enumerateAllocations(spec,{maxWorlds:20000}), tally each tile's slot and first two tiles' ordered slots; compare pair cells to 16800*s_i*(s_j-I(i=j))/90. Exact agreement with uniform allocation combinatorics. No hash-ranked subset test or native gate executed; shell DNS still fails. No new gameplay deals, sampled worlds or strategy rollouts; win/pips/length/block/minus/doubles/branch/regret not measured. Historical 180,000 matched-seat rounds remain separate. Confidence high for this finite allocator fixture only; no strategic conclusion. Next: verify seeded sampleWorld marginals against exact finite support, then native full gates; branch unlock, block allocation and loneZero remain provisional. No live PWA or Actions changes.


## 2026-12-02 14:52 Asia/Baku — seeded hidden-world allocation audit

{"timestamp":"2026-12-02 14:52 Asia/Baku","engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","formal":["{\n  \"schema\": \"qosha-hidden-world-empirical-oracle/v1\",\n  \"passed\": true,\n  \"rules\": \"recovered qosa-1.0.0 opening allocation only\",\n  \"engine\": \"qosha-research-0.5.3\",\n  \"seedStart\": 24000000,\n  \"seedEnd\": 24011999,\n  \"worlds\": 12000,\n  \"strategies\": [],\n  \"nextSeatCounts\": {\n    \"zero\": 2891,\n    \"one\": 6325,\n    \"two\": 2784\n  },\n  \"oppositeSeatCounts\": {\n    \"zero\": 2784,\n    \"one\": 6325,\n    \"two\": 2891\n  },\n  \"oppositeObserved\": [\n    0.232,\n    0.5270833333333333,\n    0.24091666666666667\n  ],\n  \"observed\": [\n    0.24091666666666667,\n    0.5270833333333333,\n    0.232\n  ],\n  \"expected\": [\n    0.23529411764705882,\n    0.5294117647058824,\n    0.23529411764705882\n  ],\n  \"maxAbsoluteDeviation\": 0.005622549019607848,\n  \"limitation\": \"Synthetic visible hand; unconditional uniform hidden worlds, no pass history or opponent choice likelihood; no gameplay rounds.\"\n}"],"checks":114009,"synthetic":{"start":30200000,"N":30000,"counts":[[12085,14904,3011],[11808,15221,2971],[11790,15130,3080],[11958,15008,3034],[12141,14945,2914],[12062,15004,2934],[12027,14912,3061],[11944,15049,3007],[12079,14924,2997],[12106,14903,2991]],"pair":[[3899,6847,1339],[6589,6683,1632],[1320,1691,0]],"dev":0.0073666666666666325,"sizes":[4,5,1]},"deals":0,"strategies":[],"limitations":"V8 CommonJS adapter; allocation only, no native gates, no gameplay or pass conditioning; synthetic slots not reachable claim.","next":"Run hidden-world seed stream and fingerprint replay; complete native gates."}


## 2026-12-02 16:57 Asia/Baku — seat/stock and paired regret regression

{"timestamp":"2026-12-02 16:57 Asia/Baku","engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","checks":3389,"logs":["{\"schema\":\"qosha-hidden-world-seat-stock-regression/v1\",\"status\":\"passed\",\"checks\":300,\"seeds\":\"25000000..25000099\",\"focalSeats\":[0,1,2],\"rules\":\"synthetic 3x9+1, no played tiles\",\"limitation\":\"No gameplay or opponent-history conditioning; standalone regression only.\"}","decision-regret evaluator+aggregation regression: ok; candidates=8"],"sourceBlobs":{"hidden-world-seat-stock-regression-test.js":"8dd4f96f226a2d53dc3a01d8927d7e818403f6d3","engine.js":"82e5bd544a57683d5b4f7812beb2d4abf80da894","hidden-world.js":"6d4d2c3d693a3d9b66a3d21c7f0d65474292a3e2","round-driver.js":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel.js":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher.js":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","decision-regret.js":"decf4ae09705176a2ea4eb9759457622a2a57294","strategy-runner.js":"b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f","initializer.js":"2fad29e516454580ec9a06115354e9866f3096e6","decision-regret-test.js":"422af98388c7bed63cf38aa1adf0a1177e6ae455"},"deals":0,"worlds":300,"replayWorlds":300,"strategies":["closed-branch-control (synthetic regret fixture only)"],"seeds":"25000000..25000099 × 3 focal seats; 424242 regret replay","limitations":"Isolated V8 CommonJS adapter, structural JSON/Set equality shim; native gates not executed. Synthetic fixtures, no new strategy deals; branch unlock, block allocation, loneZero provisional. Historical 180000 separate.","next":"Execute native complete checkout gates; verify hidden-world enumeration hash-ranked subset and full paired-world rollout fixture."}


## 2026-12-02 17:48 Asia/Baku — fixed-visible paired rollout gate fixture

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed the actual hidden-world-test.js suite in isolated V8 CommonJS adapter with strict scalar and structural JSON equality assertions. All 66 assertion calls passed; stdout: fixed-visible hidden-world regression: ok; worlds=25 candidates=8. Seeds 700..724, 25 distinct allocations, eight candidate actions each evaluated on all 25 identical worlds (200 candidate-world evaluations); default continuation policy of runHiddenWorlds, synthetic mid-round fixture, not a reachable-state claim. Input mutation, malformed tiles/slots/seeds, uint32 overflow, candidate invariance and equal sample counts checked. Source blobs: hidden-world-test 573f573896b3187ab128ad79c9776aa9a350fbac; engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; hidden-world 6d4d2c3d693a3d9b66a3d21c7f0d65474292a3e2; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; decision-regret decf4ae09705176a2ea4eb9759457622a2a57294; strategy-runner b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f; initializer 2fad29e516454580ec9a06115354e9866f3096e6.

No new strategy deals; historical 180000 separate. No strategy win/pips/length/block/minus/double/regret estimates reported from this validation fixture. Native checkout still blocked by GitHub DNS; native gates not executed. Three of four hidden-world gate entrypoints now have isolated adapter evidence (seat-stock, empirical, fixed-visible); enumeration hash-ranked subset still requires real SHA-256. Next: transfer enumeration suite and its two source dependencies to native Node with blob identity verification, then complete native checkout gates. Branch unlock, block allocation and loneZero remain provisional. No live PWA or Actions changes.


## 2026-12-02 19:47 Asia/Baku — isolated gameplay contract replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed three actual gameplay gate entrypoints in isolated V8 CommonJS adapter: four-branch-lock-kernel-test (24 four-double sequences, synthetic -40 finish); draw-enabled-action-contract-test (71 assertions, seven fixtures covering draw/pass, ordinary/double/mixed finish, pass reset and block); mixed-finish-exhaustive-contract-test (1095 assertions, 33 mixed finish permutations, 408 score-floor pairs, three negative fixtures). All three returned passed=true; 1166 reported assertions across the latter two plus first suite's internal checks. Adapter uses strict scalar and JSON structural equality, not native Node assertions. No new deals, seeds, policies or strategy metrics; fixture replay only, historical 180000 separate. Native git ls-remote still fails DNS; full checkout preflight and native gates not executed. Physical branch unlock, block allocation and loneZero remain provisional. Next: execute remaining gameplay gate entrypoints in isolated batches while pursuing full native checkout, prioritizing illegal actions, terminal minus and branch permutation. No live PWA or Actions changes.


## 2026-12-02 20:51 Asia/Baku — isolated legality, terminal and branch permutation replay

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","results":[{"suite":"illegal-action-regression","passed":true,"engine":"qosha-research-0.5.3","deals":0,"negativeCases":8,"positiveControls":1,"limitation":"constructed states; provisional branch-opening rules; no stochastic strategy result","assertions":13},{"suite":"terminal-minus-integration-test","passed":true,"engine":"qosha-research-0.5.3","deals":0,"terminalFixtures":5,"verifiedTerminalActions":35,"nonTerminalPrefixFixtures":1,"minusValues":[-10,-20,-30,-40],"limitation":"constructed states; branch-opening interpretation provisional","assertions":153},{"suite":"branch-permutation-regression","passed":true,"engine":"qosha-research-0.5.3","fixtures":4,"permutations":96,"actionTransitions":480,"results":[{"permutations":24,"actionTransitions":96,"coverage":{"single":4,"doubleSequence":0,"multiDouble":0,"mixedFinish":0}},{"permutations":24,"actionTransitions":120,"coverage":{"single":1,"doubleSequence":4,"multiDouble":2,"mixedFinish":0}},{"permutations":24,"actionTransitions":144,"coverage":{"single":0,"doubleSequence":4,"multiDouble":2,"mixedFinish":2}},{"permutations":24,"actionTransitions":120,"coverage":{"single":1,"doubleSequence":4,"multiDouble":2,"mixedFinish":0}}],"coverageVerified":true,"assertions":3326}],"checks":3492,"deals":0,"seeds":[],"strategies":[],"limitations":"Isolated V8 CommonJS adapter, strict scalar and normalized structural assertion shim, not native gate. Synthetic fixtures only; physical branch unlock, block allocation and loneZero provisional. Historical 180000 separate; no strategy metrics.","next":"Run remaining gameplay gate fixtures (hand order, block boundary, pure scoring) and pursue native complete checkout."}


## 2026-12-02 21:48 Asia/Baku — isolated hand-order, block and scoring replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed actual exported run() functions from GitHub in isolated V8 CommonJS adapter, strict scalar and normalized structural equality shim. All 30,739 assertion calls passed: hand-order-regression (492 assertions, 3 fixtures, 15 comparisons, 79 transitions); block-boundary-regression (115 assertions, 41 cases, 3/5 players, block winner unassigned); pure-scoring-exhaustive-test (30,132 assertions, 98 minus cases, 7,609 non-double cases, 11,211 floor pairs). Source blobs respectively d68881b4489a7709b3dfca9a285c4e34a4ab2775, d78559079465de940204b607adbdd281487772cc, f069c3551ecd5a29822cdbc7a5e2bf84f81df609; engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18. No new deals, seeds, strategies or strategic metrics; historical 180000 separate. Confidence high for these coded fixtures only; native gate not executed, physical block allocation, branch unlock and loneZero remain provisional. Next: execute opening-stock, specific-double starter, score-minus and round-conservation gate entrypoints; prioritize complete native checkout over repeated fixture runs. No live PWA or Actions changes.


## 2026-12-02 22:53 Asia/Baku — opening and conservation contract replay

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","results":[{"n":"opening-stock-regression.js","result":{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"seed":15,"firstRoundRedeal":true,"missingWinnerUnresolved":true,"previousWinnerCases":[{"winner":0,"openingPassed":true,"followup":null},{"winner":1,"openingPassed":false,"followup":"1-4"},{"winner":2,"openingPassed":false,"followup":"1-6"}]},"checks":38},{"n":"specific-double-starter-test.js","result":{"schema":"qosha-specific-double-starter-regression/v1","passed":true,"deals":0,"fixtures":1,"previousWinnerIndex":1,"actualStarter":1,"stockOpening":true,"rawHandOwnsOpening":false},"checks":8},{"n":"score-minus-regression.js","result":{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"minusCases":8,"floorCases":4,"terminalCases":3,"minusValues":[-10,-20,-30,-40],"blockWinner":"unassigned/provisional"},"checks":18},{"n":"round-conservation-regression.js","result":{"passed":true,"stockFixtures":3,"engine":"qosha-research-0.5.3","seeds":[21000000,21000999],"deals":1000,"blocks":62,"meanTurns":23.566},"checks":498542}],"checks":498606,"hashes":{"opening-stock-regression.js":"1bcb7f10199699a27036db4d5e72e38fb306b022","engine.js":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer.js":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher.js":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel.js":"94657896e1f8e471ceb2e9a65d1842b6102dff18","specific-double-starter-test.js":"b803f505edda1f04d7d48215e221efd5f382c1d3","specific-double-control.js":"cf159e766a475a1f77bc68a76bf500b89886a4ee","round-driver.js":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner.js":"b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f","score-minus-regression.js":"8e6651e5fcdeba26a0fb483538858bf59564eaad","round-conservation-regression.js":"ece052c9bb756c168291c99439494c85b2e60bf5"},"strategies":["deterministic legal-action invariant smoke only"],"limitations":"Isolated V8 adapter with strict scalar and normalized structural assertion shim; not native gate. Existing fixtures replay, not independent strategy cohort. Physical branch unlock, block allocation and loneZero provisional. Historical 180000 separate. No strategic metrics or inference.","next":"Consolidate isolated suite evidence by source identity; obtain full pinned checkout and run native gates before strategy comparisons."}


## 2026-12-03 00:47 Asia/Baku — enforce current recovery inventory

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Found a concrete preflight gap: its floor and exact presence check stopped at 415 files although the pinned current recovery inventory contains 466. Updated preflight to require all 466 exact paths from runs/20261202-2346-current-tree-recovery.json, validate metadata/path/mode/duplicates, reject symlinks including dangling ones, and report missing paths and nonblocking historical blob drift. Source syntax parsed in V8; inspected all 466 manifest rows for uniqueness, safe path segments and regular Git modes. Native preflight and gates NOT executed: shell git ls-remote still fails DNS. No new gameplay deals, seeds, strategies or hidden worlds; no strategy metrics or new strategic finding. Historical 180000 separate; isolated 17+4 suite evidence is not native gate validation. Branch unlock, block allocation and loneZero provisional. Next: obtain full pinned checkout, independently verify blobs, run native preflight and both gates/fingerprint replays. No live PWA or Actions changes.


## 2026-12-03 11:47 Asia/Baku — finite-support mutation isolation

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Found shared mutable tile/hand arrays across enumerated hidden worlds: mutating one world corrupted 89/89 sibling worlds in a six-tile 2/2/2 exact fixture. Fixed per-yield ownership (commit db63aa04c5023ffbba8e2a2cde57232b1792beef), added sibling and lazy-iterator regression (87fc1a0e9a146f381dad29f7f0c307476827ae45). Isolated V8 replay: zero sibling changes after fix; iterator isolation true; 10-tile exact support 16800, unique 16800. No seeds, exhaustive allocations only; zero new gameplay deals, strategies, rollouts or strategic metrics. Native Node v22.16.0 available but GitHub DNS fails; full native gates and SHA-ranked subset not executed. Historical 180000 separate; physical branch unlock, block allocation and loneZero provisional. Next: native enumeration suite including SHA-256 and full pinned checkout preflight/gates; verify no rollout cross-contamination. No live PWA or Actions changes.


## 2026-12-03 12:46 Asia/Baku — SHA-ranked finite support regression

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed current GitHub hidden-world-enumeration-test.js in isolated V8 CommonJS adapter with strict scalar/JSON structural assertions and independent ASCII SHA-256 implementation verified against empty-string and abc standard vectors. All 84,012 actual assertion calls passed (suite's printed assertions:10 is a coarse label). Exact 16,800 allocations, 128 hash-ranked worlds, reproducibility and uniqueness, input and sibling/lazy iterator isolation; additional reversed-input ranking comparison passed. Salt qosha-finite-world-v1; SHA-256 of selected allocation fingerprints joined by LF (no trailing LF): f1500b39cd42287d7f131f1a4edf7918714645bfb5d38865ec708a608926b74f. First fingerprint: 0-2,0-4,0-6|0-0,0-5,1-2|0-1,0-3,1-1|1-3. Source blobs engine.js 82e5bd544a57683d5b4f7812beb2d4abf80da894; hidden-world-enumeration.js 9227b23653cf34e56d93f442a692f52c60b33039; hidden-world-enumeration-test.js a1b6a63f35c4bb8850c5afbe9685e90df6bdb423. No seeds (exhaustive synthetic support), no new gameplay deals, strategies or rollouts; no strategic metrics. This is replay, not additional independent worlds. Native Node v22.16.0 available but git ls-remote still fails DNS; native crypto and complete gates not executed. All four hidden-world entrypoints now have isolated adapter evidence across runs, not a native gate pass. Historical 180000 separate; branch unlock, block allocation and loneZero provisional. Next: compare recorded subset digest with native Node crypto using exact blob checkout, then run complete preflight and both native gates/fingerprint replays. No live PWA or Actions changes.


## 2026-12-03 13:54 Asia/Baku — fingerprint extension parity

[Run report](runs/20261203-1354-fingerprint-extension-parity.md). Fixed both replay enumerators to include .cjs; 12 predicate checks passed; zero new gameplay deals. Native gates remain blocked.


## 2026-12-03 15:50 Asia/Baku — fresh branch-independent deal audit

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","blob":"82e5bd544a57683d5b4f7812beb2d4abf80da894","seedRange":[31000000,31049999],"deals":50000,"gameplayRounds":0,"strategies":[],"checks":150000,"uniqueDeals":50000,"stockCounts":{"0-0":1832,"0-1":1751,"0-2":1842,"0-3":1792,"0-4":1796,"0-5":1825,"0-6":1825,"1-1":1793,"1-2":1769,"1-3":1817,"1-4":1817,"1-5":1800,"1-6":1737,"2-2":1724,"2-3":1752,"2-4":1821,"2-5":1778,"2-6":1652,"3-3":1828,"3-4":1803,"3-5":1804,"3-6":1729,"4-4":1838,"4-5":1708,"4-6":1720,"5-5":1855,"5-6":1787,"6-6":1805},"stockChiSquare":35.08272000000001,"stockDf":27,"maxPositionDeviation":133.71428571428578,"expected":1785.7142857142858}

Exact fetched engine executed in isolated V8; 50,000 unique deterministic ordered deals, complete deck and repeatability verified. Stock 1-1 frequency 1793/50000 = 3.586%, near 1/28. Descriptive diagnostics only, contiguous seeds do not prove uniformity. No gameplay or strategy metrics. Historical 180000 matched-seat rounds separate. Native Node available but git DNS still fails; full gates not executed. Branch unlock, block allocation and loneZero provisional. Next: recover complete pinned checkout and run native preflight and both gates. No live PWA or Actions changes.


## 2026-12-03 16:46 Asia/Baku — exhaustive mixed-tile minus arithmetic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed fetched engine.js in isolated V8 against every distinct subset of the double-six deck of size 1–4: 28, 378, 3276, 20475 respectively; all 24,157 checks passed. Oracle: -10*n iff every tile is a double, otherwise zero. Extends the pure-scoring suite's limited mixed-tile cases to all mixed subsets. No seeds (exhaustive), no gameplay deals or strategies; no win, remainder, length, block, branch or regret metrics. This validates arithmetic only, not legal finish sequences. Historical 180000 separate; no new strategic finding. Native Node v22.16.0 available; git ls-remote failed DNS again. Full gates not executed; branch unlock, block allocation and loneZero provisional. Next: reconstruct pinned checkout and run native preflight and both gates; avoid repeating arithmetic audits. No live PWA or Actions changes.


## 2026-12-03 17:53 Asia/Baku — fresh full-round conservation audit

[Machine-readable run](runs/20261203-1753-fresh-redeal-round-audit.json). Engine qosha-research-0.5.3 / qosa-1.0.0. 1000 fresh validation rounds (500 first-round accepted deals, 500 continuation deals), seeds 32000000..32000517 and 32100000..32100499. All 247720 assertions passed; 23792 transitions, 24792 inventory snapshots, zero unresolved rounds. 40 blocks, 35 -10 and one -20 finish, no -30/-40. Deterministic legal-index policy only; no matched strategy inference. 18 first-round redeals, no in-round draws. Isolated V8 adapter executing fetched sources, not native full gate; physical branch unlock, block allocation and loneZero provisional. Historical 180000 separate; no all-time total asserted. Next: complete pinned checkout and native gates before strategy comparison. No live PWA or Actions changes.


## 2026-12-03 18:46 Asia/Baku — full-round seat rotation and hand-order metamorphic audit

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","checks":48212,"transitions":35409,"blocks":32,"stockOpenings":24,"minus":{"0":500},"baseDeals":500,"replayRounds":1500,"seedRange":[32200000,32200499],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203"},"strategies":["canonical lexicographic action identity; same policy across rotated seats"],"limitations":"Isolated V8 CommonJS adapter; 500 independent raw seeds, 1500 executions including two rotated/reversed-hand replays per seed, not 1500 independent deals. Continuation opening with previous winner seed%3. No strategy comparison. Branch unlock, block allocation and loneZero provisional. Native git DNS failed; full gates not executed. Historical 180000 separate.","next":"Obtain complete pinned native checkout; run preflight and both gates; avoid treating metamorphic checks as physical-rule validation."}

Reproduction (pass fetched engine, initializer, dispatcher, round-driver exports):
```js
function(e,i,d,rd){
const key=a=>JSON.stringify([a.type||"opening",a.side||"",a.tile?e.tileKey(a.tile):"",a.numbers||[]]);const choose=xs=>xs.slice().sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:0)[0];const rot=(a,k)=>a.map((_,j)=>a[(j-k+3)%3]);let checks=0,transitions=0,blocks=0,stockOpenings=0;const minus={};function eq(a,b){checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}))}
function norm(s,k){return [s.branchState,[...s.openingState.openedNumbers].sort(),rot(s.hands,-k+3).map(h=>h.map(e.tileKey).sort()),s.stock.map(e.tileKey), (s.currentPlayer-k+3)%3,s.turns,s.consecutivePasses,s.outcome&&[s.outcome.kind,s.outcome.playerIndex===null?null:(s.outcome.playerIndex-k+3)%3,s.outcome.minus,rot(s.outcome.remainders,-k+3)]]}
for(let seed=32200000;seed<32200500;seed++){const deal=e.dealThreeByNine(seed);if(e.tileKey(deal.stock[0])==="1-1")stockOpenings++;let states=[0,1,2].map(k=>i.initializeThreePlayerRoundFromDeal({hands:rot(deal.hands,k).map(h=>k?h.slice().reverse():h),stock:deal.stock,previousWinnerIndex:(seed%3+k)%3,chooseFollowup:choose}));while(true){for(let k=1;k<3;k++){eq(norm(states[0],0),norm(states[k],k));if(!states[0].outcome){const opts=s=>d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock);eq(opts(states[0]).actions.map(key).sort(),opts(states[k]).actions.map(key).sort())}}if(states[0].outcome)break;if(states[0].turns>=200)throw Error("limit");states=states.map(s=>rd.stepRound(s,o=>choose(o.actions)));transitions+=3}const o=states[0].outcome;if(o.kind==="block")blocks++;minus[o.minus]=(minus[o.minus]||0)+1}
return {checks,transitions,blocks,stockOpenings,minus,baseDeals:500,replayRounds:1500,seedRange:[32200000,32200499]}}
```


## 2026-12-03 19:46 Asia/Baku — fresh exhaustive sibling action audit

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","checks":332962,"rounds":500,"choices":47566,"blocks":30,"minus":{"0":500},"max":31,"seedRange":[32300000,32300499],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203"},"strategies":["canonical lexicographic action identity"],"limitations":"Isolated V8 adapter, not native gate. All alternatives at visited positions tested for input preservation, nonacting hands, stock, turn and pass counts, and played tile count; alternatives are one-step transitions, not independent full rounds. Branch unlock, block allocation and loneZero provisional. Historical 180000 separate. No strategy inference.","next":"Complete pinned native checkout and both gates; prioritize actual matched policy comparisons once validated."}

Reproduction (pass fetched engine, initializer, dispatcher, round-driver exports):
```js
function(e,i,d,rd){let checks=0,rounds=0,choices=0,blocks=0,minus={},max=0;const eq=(a,b)=>{checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error("mismatch "+JSON.stringify([a,b]))};const key=a=>JSON.stringify([a.type,a.side,a.tile&&e.tileKey(a.tile),a.numbers]);const choose=xs=>xs.slice().sort((a,b)=>key(a).localeCompare(key(b)))[0];const norm=s=>JSON.stringify([s.branchState,[...s.openingState.openedNumbers].sort(),s.hands,s.stock,s.currentPlayer,s.turns,s.consecutivePasses,s.outcome]);for(let seed=32300000;seed<32300500;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3,chooseFollowup:choose});while(!s.outcome){let before=norm(s),p=s.currentPlayer,opts=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);let actions=opts.actions.length?opts.actions:[null];for(const a of actions){let t=rd.stepRound(s,()=>a);eq(norm(s),before);eq(t.turns,s.turns+1);for(let j=0;j<3;j++)if(j!==p)eq(t.hands[j],s.hands[j]);eq(t.stock.length,0);if(a){let count=a.tiles?a.tiles.length:1;eq(s.hands[p].length-t.hands[p].length,count);eq(t.consecutivePasses,0)}else{eq(t.hands[p],s.hands[p]);eq(t.consecutivePasses,s.consecutivePasses+1)}choices++}s=rd.stepRound(s,o=>choose(o.actions));if(s.turns>200)throw Error("limit")}rounds++;max=Math.max(max,s.turns);if(s.outcome.kind==="block")blocks++;minus[s.outcome.minus]=(minus[s.outcome.minus]||0)+1}return{checks,rounds,choices,blocks,minus,max,seedRange:[32300000,32300499]}}
```


## 2026-12-03 20:52 Asia/Baku — independent reachable legal-action oracle

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","states":11775,"actions":47581,"blocks":27,"minus":{"0":499,"-10":1},"types":{"single":43736,"double-sequence":3830,"mixed-finish":15},"rounds":500,"seedRange":[32400000,32400499],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203"},"strategies":["canonical lexicographic action identity"],"limitations":"Isolated V8 adapter, independent combinatorial legal-action oracle for implemented global-ever-open model; no native gate or physical rule authentication. Block allocation and loneZero provisional. No strategy inference. Historical 180000 separate.","next":"Complete pinned native checkout and gates; compare matched policies only after validation."}

Reproduction (pass fetched engine, initializer, dispatcher, round-driver exports):
```js
function audit(e,i,d,rd){
const key=a=>JSON.stringify([a.type,a.side||"",a.tile?e.tileKey(a.tile):"",a.numbers||[]]);const choose=xs=>xs.slice().sort((a,b)=>key(a).localeCompare(key(b)))[0];
function oracle(s,h){const ends=Object.entries(s.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>[k,v.end]);const opened=s.openingState.openedNumbers;const out=[];function perms(xs){if(!xs.length)return [[]];return xs.flatMap((x,j)=>perms(xs.filter((_,k)=>k!==j)).map(p=>[x,...p]))}const doubles=h.filter(([a,b])=>a===b).map(t=>t[0]);const eligible=doubles.filter(n=>!opened.has(n)&&ends.some(([k,v])=>v===n));for(let n=1;n<=eligible.length;n++){if(h.length===doubles.length&&eligible.length===h.length&&n!==h.length)continue;for(const p of perms(eligible).map(p=>p.slice(0,n)).filter((p,j,arr)=>arr.findIndex(q=>String(q)===String(p))===j))out.push(JSON.stringify(["double-sequence","","",p]))}for(const tile of h){const [a,b]=tile;if(a===b)continue;for(const [side,v] of ends){if(!opened.has(v)||!(a===v||b===v))continue;const next=a===v?b:a;const exposed=ends.map(([k,x])=>k===side?next:x);if(h.length===doubles.length+1&&doubles.length&&doubles.every(n=>!opened.has(n)&&exposed.includes(n))){for(const p of perms(doubles))out.push(JSON.stringify(["mixed-finish",side,e.tileKey(tile),p]))}else out.push(JSON.stringify(["single",side,e.tileKey(tile),[]]))}}return out.sort()}
let states=0,actions=0,blocks=0,minus={},types={};for(let seed=32400000;seed<32400500;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3,chooseFollowup:choose});while(!s.outcome){const opts=d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock);const expected=oracle(s,s.hands[s.currentPlayer]);const actual=opts.actions.map(key).sort();if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error(JSON.stringify({seed,expected,actual}));states++;actions+=actual.length;for(const a of opts.actions)types[a.type]=(types[a.type]||0)+1;s=rd.stepRound(s,o=>choose(o.actions));if(s.turns>200)throw Error("limit")}if(s.outcome.kind==="block")blocks++;minus[s.outcome.minus]=(minus[s.outcome.minus]||0)+1}return{states,actions,blocks,minus,types,rounds:500,seedRange:[32400000,32400499]}}
```


## 2026-12-03 21:52 Asia/Baku — existing gameplay suite isolated execution

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","results":[{"n":"four-branch-lock-kernel-test","passed":true,"checks":0,"report":[{"passed":true,"fullSequences":24,"minus":-40,"scope":"kernel only, real four-branch semantics provisional"}]},{"n":"draw-enabled-action-contract-test","passed":true,"checks":71,"report":[{"passed":true,"assertions":71,"fixtures":["no draw when an in-hand action exists","draw enables ordinary single","draw enables double-sequence action","draw enables mixed finish","round-driver finish/pass integration","draw-and-pass retains unplayable tile","pass counter reset/increment and finish precedence"],"deals":0,"seeds":null,"scope":"qosa-1.0.0 coded-model integration contract; physical branch/opening semantics remain provisional"}]},{"n":"mixed-finish-exhaustive-contract-test","passed":true,"checks":1095,"report":[{"passed":true,"assertions":1095,"mixedFinishPermutations":33,"doubleCounts":[1,2,3,4],"scoreFloorPairs":408,"negativeFixtures":3,"scope":"qosa-1.0.0 coded-model implementation contract only; physical branch and scoring semantics remain unauthenticated"}]},{"n":"score-minus-regression","passed":true,"checks":18,"report":[{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"minusCases":8,"floorCases":4,"terminalCases":3,"minusValues":[-10,-20,-30,-40],"blockWinner":"unassigned/provisional"}]},{"n":"terminal-minus-integration-test","passed":true,"checks":153,"report":[{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"terminalFixtures":5,"verifiedTerminalActions":35,"nonTerminalPrefixFixtures":1,"minusValues":[-10,-20,-30,-40],"limitation":"constructed states; branch-opening interpretation provisional"}]}],"checks":1337,"blobs":{"four-branch-lock-kernel-test":"c06fc39a13babd0dc70baa6ed217d92a094bac64","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","draw-enabled-action-contract-test":"dac6e9287518edefdc9e633e0cfd097e85cb58fb","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","mixed-finish-exhaustive-contract-test":"8aac88af43ce20af7ae1e4d183acb1b345e9c7bf","score-minus-regression":"8e6651e5fcdeba26a0fb483538858bf59564eaad","terminal-minus-integration-test":"e0240f0da69fa9f3a0508332e70a72ba9e316a19"},"deals":0,"seeds":[],"strategies":[],"limitations":"Isolated V8 CommonJS adapter with custom strict assertion subset; not native Node gate. No new strategy deals. Branch unlock, block allocation and loneZero provisional. Native git DNS failed. Historical 180000 separate.","next":"Recover full pinned native checkout; execute preflight and both gates. Investigate any adapter failures before strategy comparisons."}


## 2026-12-03 22:54 Asia/Baku — additional isolated gameplay suite replay

Engine qosha-research-0.5.3 / qosa-1.0.0. Six fetched original suites passed in isolated V8 CommonJS adapter: opening-stock-regression (38 assertion calls, seed 15, three previous-winner cases); specific-double-starter-test (8, actual starter 1); block-boundary-regression (115, 41 fixture checks, 3/5 players); pure-scoring-exhaustive-test (30132, 98 minus cases, 7609 nondouble cases, 11211 floor cases); illegal-action-regression (13, eight rejected actions); hand-order-regression (492, 15 comparisons, 79 transitions). Total 30798 assertion calls. Engine blob 82e5bd544a57683d5b4f7812beb2d4abf80da894. Suite blobs respectively 1bcb7f10199699a27036db4d5e72e38fb306b022, b803f505edda1f04d7d48215e221efd5f382c1d3, d78559079465de940204b607adbdd281487772cc, f069c3551ecd5a29822cdbc7a5e2bf84f81df609, 6ff165e1943acce3bdd2ff5282ea50d51846f251, d68881b4489a7709b3dfca9a285c4e34a4ab2775. Custom strict equality, structural JSON/Set equality and regex throws adapter; not native Node gate. Existing fixtures replayed, zero new independent gameplay deals, no strategy or rollout metrics. Across last two checkpoints 11 distinct gameplay suites replayed, not a complete gate. Branch unlock, block allocation and loneZero provisional. Historical 180000 separate. Next: remaining six suites, then complete pinned native checkout and both gates before strategy comparison. No live PWA or Actions changes.


## 2026-12-04 01:50 Asia/Baku — native SHA-verified deal suite recovery

Node v22.16.0: reconstructed exact connector source in temporary research-only checkout; git hash-object verified engine.js 82e5bd544a57683d5b4f7812beb2d4abf80da894, seed-deal-regression.js 483cea1e94d7acb266b24bb67809050d68d9e811, five-player-deal-regression.js 71022e8bb6aa56ff3a905687109df26658cc33ca. Executed node seed-deal-regression.js and node five-player-deal-regression.js, both passed with native assert/strict and SHA-256. Raw summary: 3x9+1 seeds 22000000..22001023, 1024 unique/1024, stock opening 40; 5x5+3 seeds 23000000..23001023, 1024 unique/1024, stock opening 119. Engine qosha-research-0.5.3 / recovered qosa-1.0.0. These are replays of existing fixtures, not new independent deals; 2048 raw deal checks, zero new full rounds, strategies or rollouts. No strategic metrics measured. Two of 17 formal gameplay entrypoints now have native standalone evidence in this checkpoint, not a full gate pass. GitHub DNS still fails; complete checkout/preflight and hidden-world gate remain unexecuted. Historical 180000 separate. Branch unlock, block allocation and loneZero provisional. Next: reconstruct exact dependency closure for native round-conservation-regression.js and execute it, then complete inventory and both gates. No live PWA or Actions changes.


## 2026-12-04 02:54 Asia/Baku — matched-policy smoke comparison

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","N":600,"attempts":629,"redeals":29,"seedRange":[32500000,32500628],"summary":[{"wins":209,"meanPips":6.065,"medianPips":5,"meanTurns":24.635,"blocks":37,"minus":{"0":574,"-10":26,"-20":0,"-30":0,"-40":0}},{"wins":200,"meanPips":3.995,"medianPips":3,"meanTurns":24.561666666666667,"blocks":38,"minus":{"0":563,"-10":37,"-20":0,"-30":0,"-40":0}}],"pairedWinDelta":-0.015,"pairedSE":0.024107035019912914,"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"},"strategies":["deterministic pseudorandom legal baseline","focal seat max immediate played pips; other seats same baseline"],"limitations":"Exploratory isolated V8 smoke comparison, not native gate or validated strategy conclusion. Same accepted first-round deals, default opening follow-up, focal seat rotates, blocks count as no finish win; global-ever-open assumption, block allocation and loneZero provisional. No match first-place, doubles/branch stratification or regret yet. Historical 180000 separate. Native git DNS failed.","next":"Complete native round-conservation suite and full gates; replicate matched pilot on disjoint seeds only after validation."}

Reproduction (fetched engine, initializer, round-driver exports):
```js
function(e,i,rd){const start=32500000,N=600;let attempts=0,redeals=0;const stats=[[],[]];let diff=0,dsq=0;const key=a=>JSON.stringify([a.type,a.side,a.tile,a.numbers]);for(let j=0;j<N;j++){let s;do{s=i.initializeThreePlayerRound({seed:start+attempts++,isFirstRound:true});if(s.kind==="redeal")redeals++}while(s.kind==="redeal");const seat=j%3;const results=[];for(let p=0;p<2;p++){let state=rd.runRound(s,(o,t)=>{const xs=o.actions.slice().sort((a,b)=>key(a).localeCompare(key(b)));if(p&&t.currentPlayer===seat)return xs.sort((a,b)=>e.pipSum(b.tiles||[b.tile])-e.pipSum(a.tiles||[a.tile]))[0];return xs[e.mixSeed32((start+j)^Math.imul(t.turns+1,0x9e3779b9))%xs.length]});if(!["finish","block"].includes(state.outcome.kind))throw Error("unresolved");const row={win:Number(state.outcome.kind==="finish"&&state.outcome.playerIndex===seat),pips:e.pipSum(state.hands[seat]),turns:state.turns,block:Number(state.outcome.kind==="block"),minus:state.outcome.minus};stats[p].push(row);results.push(row)}let delta=results[1].win-results[0].win;diff+=delta;dsq+=delta*delta}const summary=stats.map(rows=>{let a=rows.map(x=>x.pips).sort((a,b)=>a-b);return{wins:rows.reduce((s,x)=>s+x.win,0),meanPips:a.reduce((s,x)=>s+x,0)/N,medianPips:(a[N/2-1]+a[N/2])/2,meanTurns:rows.reduce((s,x)=>s+x.turns,0)/N,blocks:rows.reduce((s,x)=>s+x.block,0),minus:Object.fromEntries([0,-10,-20,-30,-40].map(m=>[m,rows.filter(x=>x.minus===m).length]))}});return{N,attempts,redeals,seedRange:[start,start+attempts-1],summary,pairedWinDelta:diff/N,pairedSE:Math.sqrt((dsq-diff*diff/N)/(N-1)/N)}}
```


## 2026-12-04 08:46 Asia/Baku — seat-balanced retention versus retention

{"engine":"qosha-research-0.5.3","rules":"qosa-1.0.0","N":300,"attempts":307,"seedRange":[33600000,33600306],"rounds":3600,"summary":[{"weight":0,"wins":214,"meanPips":6.003333333333333,"medianPips":5,"meanTurns":25.035555555555554,"blocks":24,"minus":{"0":864,"-10":35,"-20":1,"-30":0,"-40":0},"startD":2,"endD":0.021111111111111112,"pairedWinDelta":0,"clusterSE":0},{"weight":5,"wins":269,"meanPips":5.211111111111111,"medianPips":4,"meanTurns":25.322222222222223,"blocks":21,"minus":{"0":835,"-10":62,"-20":3,"-30":0,"-40":0},"startD":2,"endD":0.023333333333333334,"pairedWinDelta":0.061111111111111116,"clusterSE":0.01253839225737041},{"weight":8,"wins":292,"meanPips":5.198888888888889,"medianPips":3,"meanTurns":25.366666666666667,"blocks":24,"minus":{"0":826,"-10":73,"-20":1,"-30":0,"-40":0},"startD":2,"endD":0.01888888888888889,"pairedWinDelta":0.08666666666666659,"clusterSE":0.012870064034310156},{"weight":12,"wins":308,"meanPips":5.122222222222222,"medianPips":3,"meanTurns":25.65111111111111,"blocks":22,"minus":{"0":817,"-10":81,"-20":2,"-30":0,"-40":0},"startD":2,"endD":0.02,"pairedWinDelta":0.10444444444444431,"clusterSE":0.015201143904401158}],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"},"strategies":"played pips minus weight per played double; opponents weight 8; deterministic lexical ties","limitations":"Provisional isolated V8 smoke; native git DNS failed, full gates not run. Default opening followup shared; three seats per deal correlated, cluster SE by deal. Blocks no finish win; minus focal only. Physical branch unlock, block allocation and loneZero unresolved. Starting doubles measured after opening. Weight 8 symmetric control repeats identical trajectory per seat; not independent rounds. Historical 180000 separate. No match first-place or regret.","next":"Native dependency closure and full gates; then independent holdout against varied opponent policies."}

Reproduction (fetched engine, initializer, round-driver exports):
```js
function experiment(e,i,rd){const start=33600000,N=300,weights=[0,5,8,12];let attempts=0;const rows=weights.map(()=>[]);const key=a=>JSON.stringify([a.type,a.side,a.tile,a.numbers]);function choose(xs,w){return xs.slice().sort((a,b)=>score(b,w)-score(a,w)||key(a).localeCompare(key(b)))[0]}function score(a,w){const ts=a.tiles||[a.tile];return e.pipSum(ts)-w*ts.filter(t=>t[0]===t[1]).length}for(let j=0;j<N;j++){let s;do{s=i.initializeThreePlayerRound({seed:start+attempts++,isFirstRound:true})}while(s.kind==="redeal");for(let seat=0;seat<3;seat++)for(let k=0;k<weights.length;k++){const t=rd.runRound(s,(o,state)=>choose(o.actions,state.currentPlayer===seat?weights[k]:8));if(!["finish","block"].includes(t.outcome.kind))throw Error("unresolved");rows[k].push({win:+(t.outcome.kind==="finish"&&t.outcome.playerIndex===seat),pips:e.pipSum(t.hands[seat]),turns:t.turns,block:+(t.outcome.kind==="block"),minus:t.outcome.playerIndex===seat?t.outcome.minus:0,startD:s.hands[seat].filter(x=>x[0]===x[1]).length,endD:t.hands[seat].filter(x=>x[0]===x[1]).length})}}const M=N*3;const summary=rows.map((a,k)=>{const avg=f=>a.reduce((s,x)=>s+x[f],0)/M;const p=a.map(x=>x.pips).sort((a,b)=>a-b);const delta=Array.from({length:N},(_,j)=>a.slice(j*3,j*3+3).reduce((s,x,l)=>s+(x.win-rows[0][j*3+l].win)/3,0));const mean=delta.reduce((s,x)=>s+x,0)/N;return{weight:weights[k],wins:a.reduce((s,x)=>s+x.win,0),meanPips:avg("pips"),medianPips:(p[M/2-1]+p[M/2])/2,meanTurns:avg("turns"),blocks:a.reduce((s,x)=>s+x.block,0),minus:Object.fromEntries([0,-10,-20,-30,-40].map(m=>[m,a.filter(x=>x.minus===m).length])),startD:avg("startD"),endD:avg("endD"),pairedWinDelta:mean,clusterSE:Math.sqrt(delta.reduce((s,x)=>s+(x-mean)**2,0)/(N-1)/N)}});return{N,attempts,seedRange:[start,start+attempts-1],rounds:M*weights.length,summary}}
```


## 2026-12-04 10:49 Asia/Baku — hidden-world allocation regression replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed two existing hidden-world suites from GitHub source in isolated V8 CommonJS adapter (custom strict equality and JSON/Set structural equality, not native Node). Seat-stock regression: 300 allocations, seeds 25000000..25000099 across three focal seats, 3303 assertion calls. Empirical oracle: 12000 worlds, seeds 24000000..24011999, 84008 assertion calls; next-seat counts for zero/one/two specified unseen doubles 2891/6325/2784 versus exact probabilities 4/17,9/17,4/17. Maximum absolute deviation 0.00562255 (0.5623 percentage points), below 0.02 regression threshold. Opposite-seat counts 2784/6325/2891. Total 87311 assertion calls, all passed. These are existing fixture replays, not independent new samples. Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; initializer 2fad29e516454580ec9a06115354e9866f3096e6; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; hidden-world 6d4d2c3d693a3d9b66a3d21c7f0d65474292a3e2; regret decf4ae09705176a2ea4eb9759457622a2a57294; strategy-runner b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f; suites 8dd4f96f226a2d53dc3a01d8927d7e818403f6d3 and 6e3ba12a4238ed7a7bb525f0ac9ac963cd8edc32. No new gameplay deals, strategies, rollouts or win/pip/minus/regret metrics. Uniform allocation only, no pass/choice likelihood. Native Node v22.16.0 available but git DNS failed again; full 17+4 gates not executed. Branch unlock, block allocation and loneZero remain provisional. Historical 180000 separate. Next: native SHA-verified dependency closure for round-conservation and hidden-world suites, then complete pinned checkout/preflight and both gates; do not promote strategy before validation. No live PWA or Actions changes.


## 2026-12-04 11:53 Asia/Baku — finite allocation marginal and stock-order scope audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read current README, RULES, EXPERIMENTS, RESULTS, STATUS and gate sources. Native Node v22.16.0 present; git ls-remote fails DNS. Executed actual GitHub engine.js and hidden-world-enumeration.js in isolated V8 CommonJS adapter, not native Node. Exact exhaustive finite support, no seed or policy: first six canonical deck tiles, two labelled hidden seats and stock, slot sizes (3,3,0), (2,2,2), (1,2,3), (0,3,3), (0,0,6). World counts 20,90,60,20,1; unique fingerprints equal counts in each. Observed 0-0 slot counts respectively [10,10,0], [30,30,30], [10,20,30], [0,10,10], [0,0,1], all equal exact N*slotSize/6. Total 191 enumerated worlds across distinct specs, 15 marginal comparisons. Reproduce: enumerateAllocations({pool:createDoubleSixDeck().slice(0,6),hiddenHandSizes:sizes.slice(0,2),stockSize:sizes[2]}); count worlds containing 0-0 per slot and compare to N*sizes[i]/6.

Scope finding from source: finite allocator treats stock as unordered and fingerprints sort stock. This is valid for empty/single stock (primary 3x9), but cannot by itself represent ordered draw sequences when stock contains multiple stones (secondary 5-player mode). Do not use this exact support for order-sensitive rollouts without expanding stock permutations or explicitly integrating draw order. This is a scope limitation, not a demonstrated gameplay defect. Next: add ordered-stock expansion contract with exact factorial multiplier and compare to sampled ordered draws; prioritize native checkout/gates. No new gameplay deals, strategy rounds, sampled worlds, win/pip/length/block/minus/regret metrics. Historical 180000 separate; recent reported strategy subtotal 15216 unchanged. Native gates not executed; branch unlock, block allocation and loneZero remain provisional. No live PWA or Actions changes.


## 2026-12-04 12:48 Asia/Baku — ordered-stock expansion oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read current contracts, STATUS, allocator, engine and gate sources. Executed fetched engine and finite allocator in isolated V8 CommonJS adapter, with independent stock permutation expansion. Source blobs 82e5bd544a57683d5b4f7812beb2d4abf80da894, 9227b23653cf34e56d93f442a692f52c60b33039. Exact six-tile support (no seeds): [{"sizes":[3,3,0],"unordered":20,"ordered":20,"counts":[]},{"sizes":[2,3,1],"unordered":60,"ordered":60,"counts":[10]},{"sizes":[2,2,2],"unordered":90,"ordered":180,"counts":[30,30]},{"sizes":[1,2,3],"unordered":60,"ordered":360,"counts":[60,60,60]},{"sizes":[0,0,6],"unordered":1,"ordered":720,"counts":[120,120,120,120,120,120]}]. All ordered fingerprints unique within each spec; counts equal unordered support times stock factorial; each stock position has exact uniform marginal for 0-0. Total 1340 ordered worlds across distinct specs. Empty/single stock unchanged; multi-stock expansion required for order-sensitive secondary mode. This is a uniform prior oracle, not pass-conditioned inference or a gameplay test. No new deals, strategies, rounds or win/pip/length/block/minus/regret metrics. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Native gates not executed; branch unlock, block allocation and loneZero provisional. Next: integrate opt-in ordered enumeration and test sampled draw order against exact support; complete native checkout/gates. No live PWA or Actions changes.

Reproduction (alloc and eng are fetched module exports):
```js
function* permutations(xs){if(!xs.length){yield [];return}for(let i=0;i<xs.length;i++)for(const tail of permutations(xs.filter((_,j)=>j!==i)))yield [xs[i],...tail]}
function* ordered(spec){for(const w of alloc.iterateAllocations(spec))for(const stock of permutations(w.stock))yield {hiddenHands:w.hiddenHands.map(h=>h.map(t=>t.slice())),stock:stock.map(t=>t.slice())}}
function fingerprint(w){return w.hiddenHands.map(h=>h.map(eng.tileKey).sort().join(',')).concat(w.stock.map(eng.tileKey).join(',')).join('|')}
function test(){const rows=[];for(const sizes of [[3,3,0],[2,3,1],[2,2,2],[1,2,3],[0,0,6]]){const spec={pool:eng.createDoubleSixDeck().slice(0,6),hiddenHandSizes:sizes.slice(0,2),stockSize:sizes[2]};const ws=[...ordered(spec)], n=Number(alloc.countAllocations(spec)),factor=Array.from({length:sizes[2]},(_,i)=>i+1).reduce((a,b)=>a*b,1);if(ws.length!==n*factor||new Set(ws.map(fingerprint)).size!==ws.length)throw Error('count');const counts=Array.from({length:sizes[2]},(_,i)=>ws.filter(w=>eng.tileKey(w.stock[i])==='0-0').length);if(counts.some(c=>c!==ws.length/6))throw Error('marginal');rows.push({sizes,unordered:n,ordered:ws.length,counts});}return rows}
console.log(test());
```


## 2026-12-04 13:46 Asia/Baku — ordered stock opt-in implementation

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Added [ordered-stock-enumeration.js](simulator/ordered-stock-enumeration.js) with lazy ordered expansion, BigInt support count, materialization cap, order-sensitive fingerprint and executable self-test. Existing unordered API untouched. Executed fetched engine and allocator plus new module in V8 CommonJS adapter: 32 checks passed across 1340 existing exact worlds (20/60/180/360/720); counts, uniqueness, position marginals, sibling mutation isolation and cap rejection. No seeds or strategies; no new gameplay deals, sampled worlds or win/pips/length/block/minus/regret metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native gates not executed; branch unlock, block allocation and loneZero remain provisional. The current sampled hidden-world runner explicitly accepts only three seats; this module does not enable five-seat rollouts. Next: compare sampled ordered stock against exact support using a separate five-seat allocator contract, then integrate only after draw/seat rules validated. Reproduce: node qosha-research/simulator/ordered-stock-enumeration.js. No live PWA or Actions changes.


## 2026-12-04 15:53 Asia/Baku — unequal hidden seat allocation oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Fetched engine and ordered enumeration modules, executed isolated V8. Independent Fisher-Yates sampler using engine mixSeed32 and xorshift32, canonical first ten tiles, four labelled hidden seats plus ordered stock. Results: [{"sizes":[1,2,3,1,3],"start":36100000,"N":20000,"support":"302400","counts":[2046,3997,5911,2004,6042],"pos":[1989,1994,2059],"joint":261,"dev":0.0044500000000000095},{"sizes":[0,4,1,2,3],"start":36120000,"N":20000,"support":"75600","counts":[0,8006,1982,4008,6004],"pos":[2079,1984,1941],"joint":236,"dev":0.003949999999999995},{"sizes":[2,2,2,2,2],"start":36140000,"N":20000,"support":"226800","counts":[3925,3971,4053,4044,4007],"pos":[2034,1973],"joint":242,"dev":0.0037500000000000033}]. Expected marginal slot size/10, each stock position 1/10, ordered first two specified tiles 1/90. Support counts from actual ordered enumeration module. Reproduce: for each seed initialize x=mixSeed32(seed)||1; shuffle canonical first ten tiles descending j with x^=x<<13; x^=x>>>17; x^=x<<5; swap j with floor((x>>>0)/4294967296*(j+1)); partition by sizes. This is a standalone uniform prior oracle, not existing five-seat gameplay sampler or pass-conditioned inference. 60000 sampled allocations, zero new gameplay deals or strategies; no win/pip/minus/regret metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native full gates not executed; branch unlock, block allocation and loneZero provisional. Next: prioritize native round-conservation dependency closure, then both full gates; avoid further secondary allocation repetitions. No live PWA or Actions changes.


## 2026-12-04 16:55 Asia/Baku — primary round conservation replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed actual GitHub round-conservation-regression.js and five dependency modules in isolated V8 CommonJS adapter, strict equality and JSON structural equality for arrays/objects (not native Node). Result {"passed":true,"stockFixtures":3,"engine":"qosha-research-0.5.3","seeds":[21000000,21000999],"deals":1000,"blocks":62,"meanTurns":23.566}; 498542 assertion calls. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-conservation-regression":"ece052c9bb756c168291c99439494c85b2e60bf5"}. Existing deterministic fixture replay, not independent new strategy deals; three targeted stock fixtures plus 1000 full rounds. No new strategy comparison, win/pip/minus/regret metrics. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Native full gates not executed; branch unlock, block allocation and loneZero provisional. Next: native dependency transfer and SHA verification for this suite, then complete checkout and both gates. No live PWA or Actions changes.


## 2026-12-04 17:48 Asia/Baku — native pure scoring gate entrypoint

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Reconstructed exact engine.js and pure-scoring-exhaustive-test.js in temporary research-only directory; git hash-object matched GitHub blobs 82e5bd544a57683d5b4f7812beb2d4abf80da894 and f069c3551ecd5a29822cdbc7a5e2bf84f81df609. Native Node v22.16.0, node pure-scoring-exhaustive-test.js, exit 0. Actual JSON: {"passed":true,"schema":"qosha-pure-scoring-exhaustive/v1","engine":"qosha-research-0.5.3","minusCases":98,"nonDoubleCases":7609,"floorCases":11211,"deals":0,"seeds":[],"strategies":[],"limitation":"Pure arithmetic only; no branch legality, block allocation, or physical score-event order is inferred."} Coverage matches gameplay gate contract. 18918 arithmetic cases, existing fixture replay, no new gameplay deals or strategy metrics. This is a third distinct native formal entrypoint with standalone evidence across checkpoints (after two deal suites), not a full gate pass. GitHub DNS still fails; full inventory/preflight and both gates remain unexecuted. Branch unlock, block allocation and loneZero provisional. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Next: transfer and hash-check initializer, round-driver, turn-dispatcher, turn-kernel and round-conservation-regression to native shell; run conservation suite, then full gates. No live PWA or Actions changes.


## 2026-12-04 19:45 Asia/Baku — exhaustive forced double finish oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 execution of fetched modules, not native Node. Enumerated every nonempty subset of 0..6 of size at most four, assigned its values cyclically to four active branch ends, no opened numbers, hand exactly the corresponding doubles, empty stock. For each subset of size k, required exactly k! legal actions; applied each and checked empty hand, k finish doubles, minus -10*k and unchanged input opening state. Actual {"checks":4494,"cases":1099,"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203"}}. Synthetic local states, not necessarily reachable full deals; no seed, policy or new gameplay rounds. No new strategy metrics; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Branch semantics provisional; block allocation and loneZero unresolved. Native full gates not executed. Next: native dependency closure and mixed-finish suite. No live PWA or Actions changes.


## 2026-12-04 20:52 Asia/Baku — mixed finish geometry oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed actual engine, turn-kernel and turn-dispatcher blobs 82e5bd544a57683d5b4f7812beb2d4abf80da894, 94657896e1f8e471ceb2e9a65d1842b6102dff18, 55b0bcf3f1653c64b4e06bc95d7e917a480562a0 in isolated V8 CommonJS adapter, not native Node. Exhaustive synthetic oracle: a,b,c,f in 0..6, a!=b; four active ends [a,c,f,1], opened numbers {1,a}; hand [a,b] plus every nonempty subset of at most four distinct doubles excluding 1 and a. For each side whose end is opened and matches the ordinary tile, replace that end with the opposite pip and independently require every remaining double number to occur among resulting ends. Expected mixed action count is eligible side count times factorial of double count. Verify each actual action uses an eligible side, apply it, require empty hand and minus -10 times double count. Actual: 69384 synthetic cases, 7134 positive, 62250 negative, 16662 applied mixed actions, 119370 checks passed. This confirms post-prefix exposure under the provisional global opening model, not physical rule authentication or reachability. No seeds (exhaustive), no new gameplay deals or strategies, no win/pip/length/block/regret metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native full gates remain unexecuted; branch unlock, block allocation and loneZero provisional. Next: prioritize native SHA-verified dependency transfer and full gates rather than repeat synthetic finish enumeration. No live PWA or Actions changes.


## 2026-12-04 21:47 Asia/Baku — action canonicalization and branch/block regression replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed fetched illegal-action-regression, branch-permutation-regression and block-boundary-regression in isolated V8 CommonJS adapter (strict scalar equality, JSON structural equality, regex exception check; not native Node). All passed: 8 rejected actions and 1 positive control; 96 branch permutations across four fixtures and 480 action transitions; 41 block boundary cases for 3/5 seats. Additional exhaustive canonicalization check: 168 single actions across all 42 ordered distinct pip pairs and four sides. Replacing redundant caller metadata (from=99, tiles=[[6,6]], finishDoubles=[[6,6]]) left the entire returned transition identical to the legal action. This confirms the dispatcher uses canonical legal action metadata rather than trusting these fields; it is not a claim that every malformed payload is rejected. Total 3622 assertion calls. Reproduce with engine e and dispatcher d: for a,b in 0..6, a!=b, createBranchState([a,a]), createOpeningState([a]), hand=[canonicalTile(a,b)], enumerate actionsForHand and compare applyTurn with each original action and {...action,from:99,tiles:[[6,6]],finishDoubles:[[6,6]]}. Blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; illegal 6ff165e1943acce3bdd2ff5282ea50d51846f251; permutation 71d289ebd34e08a42f893b7711bef9bc7faf94f9; block d78559079465de940204b607adbdd281487772cc. No seeds (synthetic), no new gameplay deals, strategies or win/pip/length/minus/regret metrics. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Native Node v22.16.0 available but git DNS failure reconfirmed; full gates not executed. Physical branch unlock, block allocation and loneZero remain provisional. Next: SHA-verified native dependency closure for dispatcher and round-conservation suite, then full checkout/gates. No live PWA or Actions changes.


## 2026-12-04 22:50 Asia/Baku — first-round versus continuation conservation audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed actual fetched CommonJS modules in isolated V8, not native Node. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","redeal-full-round-audit":"a439b46473cac35a7d4e96bafe82136d1383f28b"}. Formal standalone audit replay: {"passed":true,"rounds":24,"transitions":566,"inventorySnapshots":590,"assertions":5907}. New validation-only cohort: {"schema":"qosa-redeal-full-round-audit/v1","timestamp":null,"engine":"qosha-research-0.5.3","rules":"recovered qosa-1.0.0 coded model; 3 players x 9 tiles + one stock; physical branch/opening and block interpretation provisional","policy":"deterministic seed/turn/player hash selects an index from current legal action list; validation policy only, not a strategic arm","firstRound":{"startSeed":36200000,"attemptEndSeed":36200519,"attempts":520,"acceptedDeals":500,"redealSignals":20,"retryHistogram":{"0":480,"1":20},"maxRetryObserved":1,"uniqueAcceptedAllocations":500,"duplicateAcceptedAllocations":0,"metrics":{"rounds":500,"finishes":481,"blocks":19,"unresolved":0,"blockRate":0.038,"meanTurns":24.852,"medianTurns":25,"minusFrequencies":{"0":469,"-10":12,"-20":0,"-30":0,"-40":0},"meanTerminalPipsPerSeat":6.510666666666666,"medianTerminalPipsPerSeat":6,"meanTerminalHandSize":1.0213333333333334,"meanTerminalDoubles":0.0033333333333333335,"transitions":11926,"inventorySnapshots":12426,"driverEquivalenceChecks":11926,"playedTileChecks":11492,"inRoundDraws":0,"maxDrawsPerTurn":0,"passTurns":886,"actionTurns":11040,"openingFollowups":476,"openingPasses":24,"openingDraws":500,"finishDoublesTotal":12}},"continuation":{"startSeed":36210000,"endSeed":36210499,"seedDraws":500,"uniqueAllocations":500,"duplicateSeedPairs":[],"stockOneOneDeals":20,"handOwnedOneOneDeals":480,"previousWinnerIndex":"seed modulo 3; used only when 1-1 is in stock","metrics":{"rounds":500,"finishes":474,"blocks":26,"unresolved":0,"blockRate":0.052,"meanTurns":24.712,"medianTurns":25,"minusFrequencies":{"0":454,"-10":20,"-20":0,"-30":0,"-40":0},"meanTerminalPipsPerSeat":6.6626666666666665,"medianTerminalPipsPerSeat":6,"meanTerminalHandSize":1.0606666666666666,"meanTerminalDoubles":0.006,"transitions":11856,"inventorySnapshots":12356,"driverEquivalenceChecks":11856,"playedTileChecks":11435,"inRoundDraws":0,"maxDrawsPerTurn":0,"passTurns":924,"actionTurns":10932,"openingFollowups":474,"openingPasses":26,"openingDraws":480,"finishDoublesTotal":20}},"combined":{"rounds":1000,"transitions":23782,"inventorySnapshots":24782,"driverEquivalenceChecks":23782,"playedTileChecks":22927,"inRoundDraws":0,"unresolved":0},"assertions":247695,"limitations":"Internal coded-model validation only; not physical-rule authentication or strategy evidence. In 3x9, the one stock tile is consumed during opening setup, so no in-round draw is expected in this cohort; draw-enabled paths remain covered by separate fixtures. Block winner/tie scoring and loneZero=10 remain unresolved. Seed replay does not prove PRNG uniformity."}. No strategy comparison; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native GitHub DNS still fails; full gates not executed. Branch unlock, block allocation and loneZero remain provisional. Next: transfer SHA-verified dependency closure to native Node and execute full preflight/gates; no further secondary sampling needed. No live PWA or Actions changes.


## 2026-12-04 23:45 Asia/Baku — four formal kernel suite replays

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read repository contracts, STATUS and both gate/preflight sources. Executed actual fetched CommonJS modules in isolated V8 with an assertion adapter (scalar Object.is, normalized JSON structural comparison, not native Node assert). Four existing suite exports passed: hand-order-regression (3 fixtures, 15 comparisons, 79 transitions); terminal-minus-integration-test (5 terminal fixtures, 35 terminal actions, 1 nonterminal prefix, all four minus values); four-branch-lock-kernel-test (24 full sequences, -40); draw-enabled-action-contract-test (71 assertions, seven fixture groups including draw-and-pass and finish precedence). Adapter counted 716 assertion calls, excluding the four-branch suite's own local assertions. Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; driver fbaad78865adbddde1ea6651e6a501dc0bde3203; hand-order d68881b4489a7709b3dfca9a285c4e34a4ab2775; terminal e0240f0da69fa9f3a0508332e70a72ba9e316a19; four-branch c06fc39a13babd0dc70baa6ed217d92a094bac64; draw dac6e9287518edefdc9e633e0cfd097e85cb58fb. Reproduce natively by running each of these four suite files individually. No new deals, seeds, strategies or win/pip/length/block/minus-frequency/regret metrics; recent strategy subtotal 15216 unchanged, legacy 180000 separate. GitHub DNS failure reconfirmed in executable shell; no native gate pass claimed. Physical branch unlock, block allocation and loneZero remain provisional. Next: transfer exact source dependency closure to native shell, verify Git blob hashes, execute these four suites and round conservation natively, then complete full inventory/preflight and gates. No live PWA or Actions changes.


## 2026-12-05 00:47 Asia/Baku — conservation seed-overlap audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, primary 3x9. Replayed actual round-conservation-regression.js (blob ece052c9bb756c168291c99439494c85b2e60bf5) with engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, driver fbaad78865adbddde1ea6651e6a501dc0bde3203 in isolated V8 (scalar strict and JSON structural assertion adapter, not native Node). Existing 1000-round suite seeds 21000000..21000999 passed 498542 checks, 62 blocks, mean 23.566 turns. Important coverage flaw: per-round retry cursor overlaps subsequent seeds: 41 retries, only 961 distinct accepted seeds, 39 repeated accepted-seed occurrences, max multiplicity 3. This does not invalidate transition assertions but does invalidate interpreting this suite as 1000 independent deals. Tested an in-memory alternative with a single monotonically advancing deal cursor across all rounds, preserving original policy seed sequence: 1000 accepted distinct seed indices, 39 redeals, attempted seeds 21000000..21001038, 499880 checks passed, 43 blocks, mean 23.632 turns. Reproduce by changing play(seed) to play(seed,allocate), replacing dealThreeByNine(cursor++) with dealThreeByNine(allocate()), and seeds.map(play) with let cursor=seeds[0]; const outcomes=seeds.map(seed=>play(seed,()=>cursor++)); report cursor-1 and sum of redeals. This is a validation-only comparison, not a strategy or block-rate estimate; distinct seeds do not prove distinct allocations or independence. Existing suite source deliberately unchanged to preserve historical gate fingerprints until a versioned coverage fix is prepared. No new strategy deals, hidden worlds or regret; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native Node v22.16.0 available but GitHub DNS failure reconfirmed. Full native gates not executed. Branch unlock, block allocation and loneZero remain provisional. Next: version the conservation suite coverage contract to explicitly count unique accepted allocation identities, report attempted and policy seed ranges, then native SHA-verified replay. No live PWA or Actions changes.


## 2026-12-05 03:48 Asia/Baku — conservation v2 disjoint holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed fetched actual CommonJS modules in isolated V8, not native Node; scalar strict and JSON structural assertion adapter. Original v2 replay {"schema":"qosha-round-conservation/v2","uniqueAcceptedSeeds":1000,"uniqueAllocations":1000,"redeals":39,"attemptSeeds":[21000000,21001038],"passed":true,"stockFixtures":3,"engine":"qosha-research-0.5.3","seeds":[21000000,21000999],"deals":1000,"blocks":43,"meanTurns":23.632} (499883 checks). New disjoint validation-only holdout {"schema":"qosha-round-conservation/v2","uniqueAcceptedSeeds":1000,"uniqueAllocations":1000,"redeals":38,"attemptSeeds":[36300000,36301037],"passed":true,"stockFixtures":3,"engine":"qosha-research-0.5.3","seeds":[36300000,36300999],"deals":1000,"blocks":48,"meanTurns":23.643} (500099 checks), changing only policy/deal seed base 21000000 to 36300000 in memory. Blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-conservation-v2":"3ea2665096e102c7fb3fc8721cd28ebef1fbdcb9"}. Both cohorts enforce distinct accepted seeds and canonical allocations, stock-head identity, conservation and dispatcher/driver agreement. No strategy comparisons or new strategy metrics; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native shell Node v22.16.0 available but git DNS failed again; full preflight and gates not executed. Branch unlock, block allocation and loneZero provisional. Next: native SHA-verified dependency transfer and full gate execution; do not treat isolated replay as gate pass. No live PWA or Actions changes.


## 2026-12-05 04:50 Asia/Baku — preflight suite alignment

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Found stale explicit preflight suite inventory: round-conservation-regression.js remained listed after gameplay gate switched to round-conservation-v2.js. Updated preflight in commit 4cef329f5e63085451100a8f07ccca452923e688; verified extracted ordered lists now match exactly (17/17) and revised source parses in V8. Historical suite remains covered by inventory and recursive scan; no deletion. Static contract check only, not native execution. New deals 0, seeds none, strategies none; no win/pips/length/block/minus/regret metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. Full native gates still unverified; physical branch unlock, block allocation and loneZero provisional. Next: reconstruct native source checkout, run preflight and both gates; avoid further synthetic repetitions. No live PWA or Actions changes.


## 2026-12-05 05:50 Asia/Baku — exact replay suite identity contract

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Gameplay fingerprint replay previously asserted only 17 entries, unlike the hidden-world replay's exact suite list. Pinned all 17 ordered identities, including conservation v2, in commit 75994ea5e48a53b40e920c11b2b93a2050f13e73. Verified gate and preflight lists match and revised replay parses in V8. Static predicate oracle 5/5: correct list accepted; duplicate, obsolete v1 replacement, swapped order and missing entry rejected. This is a static evidence-contract improvement, not a native fingerprint replay or gameplay validation. Node v22.16.0 available; git ls-remote still fails DNS (Could not resolve host: github.com). New deals 0, seeds none, strategies none, no new win/pips/length/block/minus/regret metrics. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Branch unlock, block allocation and loneZero provisional. Next: obtain native complete checkout, verify hashes, run preflight, both gates and both replay tests. No live PWA or Actions changes.


## 2026-12-05 06:54 Asia/Baku — paired-world aggregation integrity audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Read repository contracts, STATUS, preflight and both gates; inspected actual decision-regret.js (blob decf4ae09705176a2ea4eb9759457622a2a57294), round-driver.js and hidden-world.js. Executed actual aggregateWorlds export in isolated V8 with unused imports stubbed (pure aggregation only). Four synthetic cases: complete paired sample A/B across two worlds gives finish rates 0.5/0.5 and mean remainder 4.5/2.5; missing B in second world silently gives n=2/1, finish rates 0.5/0 and spurious B regret 0.5; duplicate A in one world silently gives n=2/1 despite worlds=1; unresolved A with remainder 2 versus blocked B with remainder 5 silently gives B remainder regret 3 despite A not reaching a terminal outcome. Reproduce with row=(actionKey,focalFinishedFirst,focalRemainder,outcome='finish')=>({actionKey,focalFinishedFirst,focalRemainder,focalMinus:0,outcome}), world=(...candidates)=>({kind:'paired-world',candidates}); pass [world(row('A',true,0),row('B',false,5)),world(row('A',false,9),row('B',true,0))] to aggregateWorlds, then remove second B; separately pass [world(row('A',true,0),row('A',true,0),row('B',false,5))] and [world(row('A',false,2,'unresolved'),row('B',false,5,'block'))]. This is a real robustness defect in the aggregation API, not evidence that existing hidden-world runner produced missing candidates (it checks candidate keys before rollout). round-driver explicitly returns unresolved at turn limit. No physical rule assumption needed. No new gameplay deals, seed set, strategy comparisons or sampled hidden worlds; four synthetic aggregation cases only. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. Native Node v22.16.0 available; git ls-remote again fails DNS. Full native gates remain unexecuted; branch unlock, block allocation and loneZero provisional. Next: add an opt-in strict paired aggregation contract rejecting duplicate/missing candidates and reporting or rejecting unresolved outcomes without silently changing historical cohorts; test complete, missing, duplicate and censored fixtures, then native checkout/gates. No live PWA or Actions changes.


## 2026-12-05 07:49 Asia/Baku — strict paired-world aggregation

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Added opt-in aggregatePairedWorldsStrict in decision-regret.js, commit f731a1a04b3ad51b968e5443e281a0bfbcb6f782. Legacy API unchanged. Actual isolated V8 execution with unused imports stubbed: 13 assertions passed; two complete paired worlds with reordered candidates yield equal finish rates 0.5, A remainder regret 2; nine malformed cohorts rejected (empty, missing, duplicate, substituted, unresolved, inconsistent minus, unsafe key, inconsistent finish remainder, non-choice). No new deals, seeds, strategies, sampled worlds or gameplay metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. No native gate pass claimed; branch unlock, block allocation and loneZero provisional. Strict API is not yet integrated into runners. Next: persist regression fixtures and integrate strict API for new cohorts, then native checkout/gates. No live PWA or Actions changes.


## 2026-12-05 09:48 Asia/Baku — strict hidden-world routing

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Added opt-in strictPairing boolean to runHiddenWorlds (commit 426892291f1e50282d38067ec9675ac3a3cc0352), routing to aggregatePairedWorldsStrict; legacy default and output shape unchanged. Three isolated V8 routing checks passed: default, strict, invalid type. Mock evaluator and aggregators, synthetic allocation seeds 0..1 only; no actual gameplay deals, strategies, rollouts or win/pips/length/block/minus/regret metrics. Recent strategy subtotal 15216 unchanged, legacy 180000 separate. No native gate pass claimed; branch unlock, block allocation and loneZero provisional. Next: real hidden-world strict integration fixture with actual evaluator, then native checkout and gates. No live PWA or Actions changes.


## 2026-12-05 11:50 Asia/Baku — reachable strict Monte Carlo integration

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed actual fetched CommonJS dependency closure in isolated V8 (not native Node), no mocked gameplay. Five distinct reachable 3x9 fixture deals seeds 36400000..36400004; initialize first round, advance using first legal action, select first position with turns >=12, focal hand size 2..4, >=2 candidate keys, before turn 22. Known tiles = deck complement of all current hands and stock; expose focal hand only and public state, preserve seat sizes. Run 40 worlds per position, seed base 36500000+40*fixture index, closed-branch-control continuation, default maxTurns 200, legacy and strictPairing true. Exact JSON equality of results and aggregate in all five cases. 200 sampled worlds, 16 candidate-position pairs, 640 rollouts per mode (1280 total); repeated modes are not independent samples. No unresolved outcomes accepted by strict aggregator. Per fixture (deal seed suffix, turn, seat, candidate key, firsts/40, remainder sum, minus finishes): 
- 0,15,1: 0-0 alone 32/52/0; 0-0 then 3-3 30/70/0; 3-3 alone 26/90/5 (all -10); reverse sequence 30/70/0.
- 1,18,1: up 3-4 3/325/0; up 1-4 4/349/0.
- 2,18,0: down 4-6 32/101/0; down 4-5 26/101/0; 6-6 alone 15/209/0.
- 3,16,1: up/left/right 3-5 respectively 21/48/0,15/58/0,19/52/0; down 2-5 16/66/0; down 0-2 28/70/0.
- 4,18,1: up 4-5 18/176/0; up 0-5 18/262/0.
Finding: strict integration preserves nontrivial finish, remainder and minus regret, including a tradeoff between finish rate and minus frequency in fixture 0. Fixture 2 hand [4-6,2-5,4-5,6-6] favors 4-6 over immediate 6-6 (80% vs 37.5% finish-first), a hypothesis only, not general advice. Uniform hidden allocations ignore past pass/choice evidence; branch unlock, block allocation and loneZero provisional; small selected fixture cohort and one continuation policy. Block rate, median pips and round length not separately summarized; no new strategy tournament cohort, recent subtotal 15216 unchanged, legacy 180000 separate. Native full gates not executed. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, driver fbaad78865adbddde1ea6651e6a501dc0bde3203, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, strategy b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f, regret 075d995f4029b9ed3e13e1cc529f3869aeea097a, hidden-world 3562d39f2f7803f0b7f990270b636e5cee42d049. Next: persist reachable strict integration regression and verify fixture 2 on independent hidden seeds and alternative policies before drawing conclusions; native checkout/gates remain priority. No live PWA or Actions changes.


## 2026-12-05 12:45 Asia/Baku — fixture 2 policy holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched CommonJS closure executed in isolated V8, not native Node. Reconstructed previous fixture 2 from deal 36400002 with first legal actions and same selection predicate; turn 18 seat 0, hand [[4,6],[2,5],[4,5],[6,6]]. Strict pairing, 300 fresh hidden seeds 36600000..36600299 shared across all five built-in continuation policies, 3 candidates, 4500 rollouts; same worlds across policies are not independent. Results (firsts/300, remainder, minus, block, turns, regret): {"random-legal":{"double-sequence|||6|6-6":{"n":300,"firsts":81,"remainderSum":1911,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.27,"meanRemainder":6.37,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":7,"blocks":10,"meanTurns":27.323333333333334,"regret":{"finishRateRegret":0.31999999999999995,"remainderRegret":3.23,"minusFinishRegret":0}},"single|down|5||4-5":{"n":300,"firsts":177,"remainderSum":942,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.59,"meanRemainder":3.14,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":11,"meanTurns":27.89,"regret":{"finishRateRegret":0,"remainderRegret":0,"minusFinishRegret":0}},"single|down|6||4-6":{"n":300,"firsts":167,"remainderSum":1340,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.5566666666666666,"meanRemainder":4.466666666666667,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":33,"meanTurns":29.34,"regret":{"finishRateRegret":0.033333333333333326,"remainderRegret":1.3266666666666667,"minusFinishRegret":0}}},"min-hand-pips":{"double-sequence|||6|6-6":{"n":300,"firsts":100,"remainderSum":1836,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.3333333333333333,"meanRemainder":6.12,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":7,"blocks":10,"meanTurns":27.4,"regret":{"finishRateRegret":0.35666666666666663,"remainderRegret":3.2733333333333334,"minusFinishRegret":0}},"single|down|5||4-5":{"n":300,"firsts":178,"remainderSum":854,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.5933333333333334,"meanRemainder":2.8466666666666667,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":22,"meanTurns":27.96,"regret":{"finishRateRegret":0.09666666666666657,"remainderRegret":0,"minusFinishRegret":0}},"single|down|6||4-6":{"n":300,"firsts":207,"remainderSum":1164,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.69,"meanRemainder":3.88,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":68,"meanTurns":28.71,"regret":{"finishRateRegret":0,"remainderRegret":1.0333333333333332,"minusFinishRegret":0}}},"fast-doubles":{"double-sequence|||6|6-6":{"n":300,"firsts":100,"remainderSum":1836,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.3333333333333333,"meanRemainder":6.12,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":7,"blocks":10,"meanTurns":27.4,"regret":{"finishRateRegret":0.35666666666666663,"remainderRegret":3.2733333333333334,"minusFinishRegret":0}},"single|down|5||4-5":{"n":300,"firsts":178,"remainderSum":854,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.5933333333333334,"meanRemainder":2.8466666666666667,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":22,"meanTurns":27.96,"regret":{"finishRateRegret":0.09666666666666657,"remainderRegret":0,"minusFinishRegret":0}},"single|down|6||4-6":{"n":300,"firsts":207,"remainderSum":1164,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.69,"meanRemainder":3.88,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":68,"meanTurns":28.71,"regret":{"finishRateRegret":0,"remainderRegret":1.0333333333333332,"minusFinishRegret":0}}},"moderate-double-hold":{"double-sequence|||6|6-6":{"n":300,"firsts":100,"remainderSum":1836,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.3333333333333333,"meanRemainder":6.12,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":7,"blocks":10,"meanTurns":27.4,"regret":{"finishRateRegret":0.35666666666666663,"remainderRegret":3.2733333333333334,"minusFinishRegret":0}},"single|down|5||4-5":{"n":300,"firsts":178,"remainderSum":854,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.5933333333333334,"meanRemainder":2.8466666666666667,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":22,"meanTurns":27.96,"regret":{"finishRateRegret":0.09666666666666657,"remainderRegret":0,"minusFinishRegret":0}},"single|down|6||4-6":{"n":300,"firsts":207,"remainderSum":1164,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.69,"meanRemainder":3.88,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":68,"meanTurns":28.71,"regret":{"finishRateRegret":0,"remainderRegret":1.0333333333333332,"minusFinishRegret":0}}},"closed-branch-control":{"double-sequence|||6|6-6":{"n":300,"firsts":100,"remainderSum":1836,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.3333333333333333,"meanRemainder":6.12,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":7,"blocks":10,"meanTurns":27.4,"regret":{"finishRateRegret":0.35666666666666663,"remainderRegret":3.44,"minusFinishRegret":0}},"single|down|5||4-5":{"n":300,"firsts":189,"remainderSum":804,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.63,"meanRemainder":2.68,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":22,"meanTurns":27.996666666666666,"regret":{"finishRateRegret":0.05999999999999994,"remainderRegret":0,"minusFinishRegret":0}},"single|down|6||4-6":{"n":300,"firsts":207,"remainderSum":1164,"minusFinishes":0,"minusSum":0,"finishFirstRate":0.69,"meanRemainder":3.88,"minusFinishRate":0,"meanMinusWhenMinus":null,"median":0,"blocks":68,"meanTurns":28.71,"regret":{"finishRateRegret":0,"remainderRegret":1.1999999999999997,"minusFinishRegret":0}}}}. Source blobs {"hidden-world":"3562d39f2f7803f0b7f990270b636e5cee42d049","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","decision-regret":"075d995f4029b9ed3e13e1cc529f3869aeea097a","strategy-runner":"b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f","initializer":"2fad29e516454580ec9a06115354e9866f3096e6"}. Uniform allocation ignores past pass/choice evidence; selected single position, coded branch unlock provisional, block winner unassigned, loneZero unresolved. No strategy tournament additions; recent subtotal 15216 unchanged, legacy 180000 separate. Native gates not executed. Next: persist reachable integration fixture and examine whether advantage survives pass-conditioned allocations and branch permutation; native checkout/gates remain priority. No live PWA or Actions changes.


## 2026-12-05 17:54 Asia/Baku — branch-label policy sensitivity

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8, not native Node. 200 deterministic 3x9 deals seeds 36700000..36700199, initializer subsequent-round previousWinnerIndex=seed%3. For each of five built-in policies, run all seats with same policy and seed, then repeat from identical initialized state with branch labels up/down and left/right exchanged (cloneRoundState, replace branches with copies of opposite branch). chooseBy context seed, turns, player; default maxTurns=200. 2000 full rollouts, 1000 matched pairs; no unresolved. Per policy: changed terminal outcome / changed terminal pip vector / changed turn count; original vs permuted finish counts, block counts, minus finish counts:
- random-legal: 97/97/55; 189/191, 11/9, 8/10.
- min-hand-pips: 107/107/75; 192/189, 8/11, 35/33.
- fast-doubles: 123/123/70; 190/191, 10/9, 4/8.
- moderate-double-hold: 78/78/60; 196/193, 4/7, 32/32.
- closed-branch-control: 33/33/28; 192/192, 8/8, 55/59.
Outcome difference uses exact JSON comparison (includes outcome fields beyond winner); pip vector is seat-ordered. Finding: arbitrary branch labels materially affect coupled policy trajectories, especially fast-doubles (61.5% terminal pip vectors differ). This is not proof of engine asymmetry or distributional bias: random policy indexes ordered legal actions, deterministic policies break ties by side-bearing stableKey. Do not infer physical branch superiority. No head-to-head strategy cohort, no new hidden worlds; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Mean/median pips, specific minus frequencies and regret not summarized in this diagnostic. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, strategy-runner b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f. Next: repeat with equivariant control (map permuted candidate side back before policy selection, preserve original candidate order, then map chosen action forward); compare terminal pip vectors and outcomes, then branch-marginalized MC on third fixture. Native gates remain unexecuted; branch unlock, block allocation and loneZero provisional. No live PWA or Actions changes.


## 2026-12-05 18:55 Asia/Baku — coupled branch permutation control

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Reused diagnostic seeds 36700000..36700199, 200 distinct 3x9 deals, five built-in policies, 1000 paired rounds (2000 rollouts), not independent of preceding diagnostic. Actual six CommonJS modules fetched and executed in isolated V8, not native Node. Permutation P swaps up/down and left/right. Initialize subsequent round with previousWinnerIndex=seed%3; clone and permute branches. At each step choose original action using chooseBy(name,opts,{seed,turns,player}); for permuted state obtain original options again using turnOptions and match every original action to permuted action by JSON key [type,handIndex,P(side),to,tile,numbers] (undefined side stays undefined). Assert equal action counts, unique permuted keys and full mapped coverage. Return actual matched permuted action, preserving original policy ordering and tie breaks. After each step compare exact JSON of permuted original next state against actual permuted next state (cloneRoundState, replace branch entries; openedNumbers Set serialization is not checked explicitly). Stop on outcome or 200 turns.

Policy: paired rounds / mapped play decisions / state mismatches / original blocks:
- random-legal: 200 / 4376 / 0 / 11
- min-hand-pips: 200 / 4319 / 0 / 8
- fast-doubles: 200 / 4535 / 0 / 10
- moderate-double-hold: 200 / 4311 / 0 / 4
- closed-branch-control: 200 / 4375 / 0 / 8

Total 21916 mapped play decisions, zero mismatches. Terminal pip vectors, outcomes and turn counts agree under coupled control. This supports policy ordering/tie-break explanation of previous sensitivity, not a proof of all engine symmetries: only one permutation, sampled trajectories, openedNumbers Set omitted by JSON, nested sequence side metadata not compared. No new strategy tournament deals or hidden worlds; recent strategy subtotal 15216 unchanged, legacy 180000 separate. No new strategic recommendation or separately summarized mean/median pips/minus/regret. Native gates still unexecuted; branch unlock, block allocation and loneZero provisional. Next: compare openedNumbers explicitly and extend to all 24 permutations on reachable states; then branch-marginalized MC on third fixture. No live PWA or Actions changes.


## 2026-12-06 02:47 Asia/Baku — canonical random action ordering diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8. Seeds 36800000..36800199, 200 distinct 3x9 subsequent-round deals, previousWinnerIndex=seed%3, 400 paired rollouts. Random-legal policy with candidate ordering canonicalized before chooseBy: sort by JSON.stringify([type,side,to,tile,numbers,tiles]). Reverse all initial hands for paired control; same seed/turn/player. Compare exact terminal outcome, turns and sorted terminal tile keys per seat. No engine changes. Results: {"pairs":200,"mismatch":0,"decisions":4407,"blocks":8,"minus":{"0":197,"-10":3},"turns":4966,"meanPips":6.506666666666667,"medianPips":6,"meanTurns":24.83}. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f"}. This tests hand-order sensitivity only, not branch-label symmetry, and does not establish uniformity over action orbits. No new strategy tournament or hidden-world samples; recent strategy subtotal 15216 unchanged, legacy 180000 separate. Native gates remain unexecuted; branch unlock, block allocation and loneZero provisional. Next: test canonical ordering on every decision with explicit duplicate-key detection, then combine with branch orbit canonicalization and run matched strategy cohorts. No live PWA or Actions changes.


## 2026-12-06 06:50 Asia/Baku — branch-feature orbit selector diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8, not native Node. 80 subsequent-round 3x9 deals, seeds 37100000..37100079, previousWinnerIndex=seed%3, default initializer, all seats random-legal-canonical-v1, 200-turn cap. At every playable decision group actions by JSON.stringify([type, side==null?null:[branch.active,branch.end], from??null,to??null,tile??null,numbers??[],tiles??[]]); sort groups lexicographically by key. Select group index mixSeed32(seed^turns)%groupCount, member index mixSeed32(hash)%groupSize. Compare ordered group keys and multiplicities and selected group key after each of all 24 branch permutations combined with reversed current hand. Results: 1769 playable positions, 42456 comparisons, zero group/multiplicity mismatches, zero selected-orbit mismatches; 1036 groups with multiple members across original positions. Trajectories: 78 finishes, 2 blocks, zero unresolved. This establishes sampled orbit-level same-seed invariance, not exact labeled action equivariance (indistinguishable branches cannot be deterministically distinguished), nor unbiased sampling (modulo selection and correlated hashes), nor full-round invariance. Uniform groups rather than uniform actions is a distinct policy weighting, not a transparent replacement for legacy random. No strategy tournament additions or hidden worlds; recent subtotal 15216 unchanged, legacy 180000 separate. Mean/median pips, minus frequencies, regret not measured in this diagnostic. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203, turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, strategy-runner 6a5324bbe0e37367bdede26998a90c20abb68d91. Native gates unexecuted; branch unlock, block allocation and loneZero provisional. Next: compare full-round terminal outcomes under all permutations using this selector and explicitly compare openedNumbers and branch-feature multiset; preserve uniform-action weighting by selecting groups proportional to multiplicity in a separate arm. No live PWA or Actions changes.


## 2026-12-06 07:53 Asia/Baku — full-round orbit symmetry control

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed six fetched CommonJS modules in isolated V8, not native Node. 100 new subsequent-round 3x9 deals, seeds 37200000..37200099, previousWinnerIndex=seed%3, default initializer, 200-turn cap. Two experimental all-seat policies: uniform orbit and multiplicity-weighted orbit. For each seed and policy, clone initialized state for all 24 permutations of SIDES, reverse each hand in every arm (including reference). Group legal actions by JSON.stringify([type, side branch ? [active,end] : null, from??null,to??null,tile??null,numbers??[],tiles??[]]); lexicographically sort keys. Let h=mixSeed32(seed XOR turns). Uniform orbit selects group h%groupCount then member mixSeed32(h)%groupSize; weighted selects h%actionCount across concatenated groups. Compare full trajectory signatures against first permutation, including current player, turns, passes, outcome, sorted per-seat tile keys, stock keys, sorted openedNumbers, sorted [active,end] branch multiset. No exact labeled branch equality claimed.

Uniform orbit: 2400 rollouts, 2300 paired comparisons, 0 mismatches; reference 94 finishes, 6 blocks, 0 unresolved, minus 0:98/-10:2, mean turns 24.84, mean terminal pips 6.4033, median 6. Weighted: 2400 rollouts, 2300 comparisons, 0 mismatches; reference 93 finishes, 7 blocks, 0 unresolved, minus 0:97/-10:3, mean turns 24.72, mean terminal pips 6.7767, median 6. Total 4800 rollouts, 4600 trajectory comparisons; only 100 distinct deals. No new tournament or hidden-world samples; recent strategy subtotal 15216 unchanged, legacy 180000 separate. No regret or double-specific estimates.

Finding: sampled full-round quotient-state invariance holds for both weighting choices; multiplicity weighting preserves relative action mass rather than uniform orbit mass, but modulo bias and seed/turn correlation remain. Hand reversal was common to all arms, so this run does not independently test hand-order invariance. No strategic superiority inferred. Native gates unexecuted; branch unlock, block allocation and loneZero provisional. Next: implement opt-in weighted orbit selector with independent per-seat/turn hash and rejection sampling, preserve legacy policies, test original vs reversed hands crossed with branch permutations and then run matched strategy comparisons. No live PWA or Actions changes.


## 2026-12-06 08:48 Asia/Baku — weighted orbit policy integration

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Opt-in random-legal-orbit-weighted-v1 added to strategy-runner.js (commit da4ca8696374c109af9ec42a922ae7015339dbfa); legacy policies and default tournament unchanged. Group by branch active/end and action features, sort group keys, weight by labeled action count; use seed/rotation/seat/turn/salt hash and rejection of truncated tail. Rejection avoids direct modulo truncation assuming uniform input; independence of deterministic hash stream not proven. Actual six fetched modules executed in isolated V8 with patched runner, not native Node. 60 subsequent-round 3x9 deals, seeds 37300000..37300059, previousWinnerIndex=seed%3, all seats new policy, 200-turn cap. All 24 branch permutations crossed with original/reversed hands. Full quotient trajectories compare current player, turns, passes, outcome, sorted seat hands, stock, openedNumbers and branch active/end multiset. 2880 rollouts, 2820 paired comparisons, zero mismatches, 62976 play decisions. Reference 58 finishes, 2 blocks, no unresolved, minus 0:56/-10:4, mean pips 6.5556, median 5 (upper middle), mean turns 24.4667. No labeled action equivariance claim or strategy superiority; no new tournament or hidden-world samples, recent strategy subtotal 15216, legacy 180000 separate. Native gates unexecuted; branch unlock, block allocation and loneZero provisional. Next: persist executable regression and compare matched-seat cohorts against legacy and min-hand-pips after validation. No live PWA or Actions changes.


## 2026-12-06 09:48 Asia/Baku — provisional orbit-policy matched diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Six actual GitHub CommonJS modules executed in isolated V8, not native Node. 200 subsequent-round 3x9 deals, seeds 37400000..37400199, previousWinnerIndex=seed%3, default opening, 200-turn cap. Each of three random policy variants occupies each seat once against two min-hand-pips opponents, same seed and rotation across variants. 1800 rollouts, 600 per variant; 200 distinct deals, correlated rotations. Metrics: {"random-legal":{"n":600,"blocks":17,"first":181,"minus":{"0":172,"-10":9},"meanPips":7.3933333333333335,"median":6,"meanTurns":24.163333333333334},"random-legal-canonical-v1":{"n":600,"blocks":23,"first":214,"minus":{"0":205,"-10":9},"meanPips":6.113333333333333,"median":5,"meanTurns":24.308333333333334},"random-legal-orbit-weighted-v1":{"n":600,"blocks":28,"first":204,"minus":{"0":193,"-10":11},"meanPips":6.445,"median":5,"meanTurns":24.293333333333333}}. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"b8779c898b1a244220e44c038d914c408bdb7ae8"}. This is a provisional policy integration diagnostic, not a validated strategy cohort: branch unlock, block allocation and loneZero unresolved, native gates not executed. Block winner not assigned; first means empty-hand finish. No double-specific or regret estimates. Recent validated-status strategy subtotal unchanged 15216 (itself provisional), legacy 180000 separate. Next: persist executable symmetry regression and obtain native gate evidence before expanding strategy cohorts; paired deal-level uncertainty required before superiority claims. No live PWA or Actions changes.


## 2026-12-06 12:47 Asia/Baku — deterministic policy quotient tie-break diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Six actual fetched CommonJS modules executed in isolated V8, not native Node. 30 new subsequent-round 3x9 deals, seeds 37700000..37700029, previousWinnerIndex=seed%3, default initializer, 200-turn cap. Four all-seat deterministic policies tested separately: min-hand-pips, fast-doubles, moderate-double-hold, closed-branch-control. At each play decision sort actual actions by orbitKey(a,state).localeCompare(orbitKey(b,state)); make shallow proxy actions with side:undefined; call existing chooseBy on proxies, then map returned proxy by identity to original action. This retains primary scoring and removes labeled side from stableKey; ties use orbit ordering. For each seed compare full quotient trajectories across all 24 branch permutations; identity arm original hands, other 23 reversed hands. Signature includes currentPlayer, turns, passes, outcome, sorted per-seat tile keys, stock, sorted openedNumbers, sorted branch active/end pairs.

Per policy: rollouts / comparisons / mismatches / play decisions / reference blocks / reference minus counts / reference total terminal pips across seats / reference total turns:
- min-hand-pips: 720 / 690 / 0 / 15336 / 0 / {0:23,-10:7} / 388 / 710.
- fast-doubles: 720 / 690 / 0 / 16056 / 0 / {0:28,-10:2} / 323 / 718.
- moderate-double-hold: 720 / 690 / 0 / 14880 / 0 / {0:25,-10:4,-20:1} / 465 / 693.
- closed-branch-control: 720 / 690 / 0 / 15288 / 0 / {0:15,-10:14,-20:1} / 577 / 784.

Total 2880 rollouts, 2760 paired comparisons, 61560 play decisions, zero trajectory mismatches. Mean terminal pips per seat 4.31/3.59/5.17/6.41; mean turns 23.67/23.93/23.10/26.13 respectively. All-seat self-play, not head-to-head; no strategy superiority inferred. Median, regret, double-specific effects not measured. Hand reversal confounded with nonidentity branch permutations; no claim of exact labeled equivariance. Prototype not integrated into runner; no rule changes. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203, turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, strategy-runner b8779c898b1a244220e44c038d914c408bdb7ae8. Recent strategy subtotal 15216 unchanged; legacy 180000 separate; no new hidden worlds. Native gates remain unexecuted; branch unlock, block allocation and loneZero provisional. Next: persist opt-in deterministic orbit tie-break policies and cross all permutations with both hand orders; then compare matched seat rotations against original policies after validation. No live PWA or Actions changes.


## 2026-12-06 14:53 Asia/Baku — deterministic orbit regression

See [run report](runs/20261206-1453-deterministic-orbit-regression.md): 5760 diagnostic runs, 5640 comparisons, zero mismatches; native gate pending.


## 2026-12-06 15:53 Asia/Baku — mixed orbit-policy diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8, not native Node. 200 subsequent-round 3x9 deals, seeds 38000000..38000199, previousWinnerIndex=seed%3, default initializer, all three cyclic seat rotations, cap 200. Policies min-hand-pips-orbit-v1, fast-doubles-orbit-v1, closed-branch-control-orbit-v1. 600 rounds. Per-policy metrics (n, empty-hand finishes, mean/median terminal pips, minus counts, mean starting/ending doubles); block count, total turns and approximate paired deal-cluster 95% half-width versus min-hand-pips: {"metrics":{"min-hand-pips-orbit-v1":{"n":600,"w":193,"mean":5.491666666666666,"median":4,"minus":{"0":168,"-10":25},"startD":2,"endD":0.016666666666666666},"fast-doubles-orbit-v1":{"n":600,"w":126,"mean":6.135,"median":5,"minus":{"0":120,"-10":6},"startD":2,"endD":0.0016666666666666668},"closed-branch-control-orbit-v1":{"n":600,"w":276,"mean":3.14,"median":1,"minus":{"0":186,"-10":85,"-20":5},"startD":2,"endD":0.021666666666666667}},"blocks":5,"turns":14961,"unresolved":0,"contrasts":[{"policy":"fast-doubles-orbit-v1","delta":-0.11166666666666669,"half":0.04994087201815882},{"policy":"closed-branch-control-orbit-v1","delta":0.13833333333333336,"half":0.0626993234343799}]}. Mean turns 24.935. Starting doubles measured after mandatory opening. Block winner unassigned; branch unlock, loneZero and block scoring provisional; no native gate, no double-specific, branch effect or regret estimates. Exploratory comparison, no promotion; recent strategy subtotal 15216 unchanged, 600 diagnostic rounds separate, legacy 180000 separate. Next: mixed-policy trajectory symmetry and independent holdout against random-weighted and moderate-double-hold; native gates remain priority. No live PWA or Actions changes.


## 2026-12-06 16:53 Asia/Baku — independent mixed-policy holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8, not native Node. 200 new subsequent-round 3x9 deals, seeds 38100000..38100199, previousWinnerIndex=seed%3, default initializer, all three cyclic seat rotations, cap 200. 600 diagnostic rounds. Policies closed-branch-control-orbit-v1, moderate-double-hold-orbit-v1, random-legal-orbit-weighted-v1. Per-policy 600 observations, empty-hand wins, mean/median terminal pips, finisher-only minus counts, mean starting/ending doubles (starting after opening). Approximate 95% paired deal-cluster half-widths for closed control minus each opponent. {"metrics":[{"policy":"closed-branch-control-orbit-v1","wins":255,"mean":3.7333333333333334,"median":2,"minus":{"0":191,"-10":62,"-20":2},"startD":2,"endD":0.016666666666666666},{"policy":"moderate-double-hold-orbit-v1","wins":182,"mean":5.326666666666667,"median":4,"minus":{"0":163,"-20":1,"-10":18},"startD":2,"endD":0.005},{"policy":"random-legal-orbit-weighted-v1","wins":155,"mean":8.061666666666667,"median":7,"minus":{"0":143,"-10":12},"startD":2,"endD":0.011666666666666667}],"blocks":8,"turns":15157,"unresolved":0,"contrasts":[{"against":"moderate-double-hold-orbit-v1","delta":0.12166666666666663,"half":0.06112294974918441},{"against":"random-legal-orbit-weighted-v1","delta":0.16666666666666669,"half":0.05784563296335625}],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}}. Block winner unassigned. No native gate, no specific double or regret estimates; branch unlock, block allocation and loneZero provisional. Distinct opponents and disjoint seeds from preceding diagnostic; not a direct replication of that matchup. Recent strategy subtotal 15216 unchanged; 600 new diagnostic rounds separate; legacy 180000 separate. Next: mixed-policy trajectory symmetry and stratify closed-control advantage by starting double connectivity on independent seeds; native gates remain priority. No live PWA or Actions changes.


## 2026-12-06 17:53 Asia/Baku — starting double connectivity stratification

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched CommonJS modules executed in isolated V8, not native Node. 400 new subsequent-round 3x9 deals, seeds 38200000..38200399, previousWinnerIndex=seed%3, default initializer, all three cyclic seat rotations, cap 200. Same seat/deal paired across policies. Connectivity defined after mandatory opening: a double is linked if at least one non-double in own hand contains its number. Strata predeclared; approximate unadjusted 95% deal-cluster intervals, not independent seat observations. Block winner unassigned. Results: {"start":38200000,"N":400,"rounds":1200,"blocks":13,"turns":29995,"strata":[{"name":"all","n":1200,"metrics":[{"p":"closed-branch-control-orbit-v1","win":0.3975,"pips":4.139166666666667,"median":3,"minus":{"-10":136,"-20":5,"-30":0,"-40":0},"endD":0.023333333333333334},{"p":"min-hand-pips-orbit-v1","win":0.265,"pips":5.7,"median":4,"minus":{"-10":35,"-20":0,"-30":0,"-40":0},"endD":0.015},{"p":"moderate-double-hold-orbit-v1","win":0.32666666666666666,"pips":5.050833333333333,"median":3,"minus":{"-10":63,"-20":2,"-30":0,"-40":0},"endD":0.013333333333333334}],"contrasts":[{"against":"min-hand-pips-orbit-v1","delta":0.1325,"half":0.04031789298967284},{"against":"moderate-double-hold-orbit-v1","delta":0.07083333333333333,"half":0.0404880135319835}]},{"name":"0 doubles","n":79,"metrics":[{"p":"closed-branch-control-orbit-v1","win":0.05063291139240506,"pips":7.822784810126582,"median":7,"minus":{"-10":0,"-20":0,"-30":0,"-40":0},"endD":0},{"p":"min-hand-pips-orbit-v1","win":0.08860759493670886,"pips":8.810126582278482,"median":7,"minus":{"-10":0,"-20":0,"-30":0,"-40":0},"endD":0},{"p":"moderate-double-hold-orbit-v1","win":0.10126582278481013,"pips":8.89873417721519,"median":7,"minus":{"-10":0,"-20":0,"-30":0,"-40":0},"endD":0}],"contrasts":[{"against":"min-hand-pips-orbit-v1","delta":-0.0379746835443038,"half":0.05491015056752953},{"against":"moderate-double-hold-orbit-v1","delta":-0.05063291139240506,"half":0.07775520354377945}]},{"name":"1 double","n":303,"metrics":[{"p":"closed-branch-control-orbit-v1","win":0.2145214521452145,"pips":5.729372937293729,"median":5,"minus":{"-10":18,"-20":0,"-30":0,"-40":0},"endD":0.0297029702970297},{"p":"min-hand-pips-orbit-v1","win":0.1254125412541254,"pips":7.333333333333333,"median":6,"minus":{"-10":6,"-20":0,"-30":0,"-40":0},"endD":0.009900990099009901},{"p":"moderate-double-hold-orbit-v1","win":0.1617161716171617,"pips":7.32013201320132,"median":6,"minus":{"-10":7,"-20":0,"-30":0,"-40":0},"endD":0.019801980198019802}],"contrasts":[{"against":"min-hand-pips-orbit-v1","delta":0.0891089108910891,"half":0.054225683777221825},{"against":"moderate-double-hold-orbit-v1","delta":0.052805280528052806,"half":0.057734491457299565}]},{"name":"2+ all linked","n":630,"metrics":[{"p":"closed-branch-control-orbit-v1","win":0.473015873015873,"pips":3.407936507936508,"median":1,"minus":{"-10":75,"-20":2,"-30":0,"-40":0},"endD":0.025396825396825397},{"p":"min-hand-pips-orbit-v1","win":0.3047619047619048,"pips":5.257142857142857,"median":4,"minus":{"-10":20,"-20":0,"-30":0,"-40":0},"endD":0.01904761904761905},{"p":"moderate-double-hold-orbit-v1","win":0.38412698412698415,"pips":3.9952380952380953,"median":3,"minus":{"-10":40,"-20":0,"-30":0,"-40":0},"endD":0.012698412698412698}],"contrasts":[{"against":"min-hand-pips-orbit-v1","delta":0.16825396825396827,"half":0.056400532536236},{"against":"moderate-double-hold-orbit-v1","delta":0.08888888888888889,"half":0.056398191777742204}]},{"name":"2+ some isolated","n":188,"metrics":[{"p":"closed-branch-control-orbit-v1","win":0.5851063829787234,"pips":2.478723404255319,"median":0,"minus":{"-10":43,"-20":3,"-30":0,"-40":0},"endD":0.015957446808510637},{"p":"min-hand-pips-orbit-v1","win":0.4308510638297872,"pips":3.24468085106383,"median":2,"minus":{"-10":9,"-20":0,"-30":0,"-40":0},"endD":0.015957446808510637},{"p":"moderate-double-hold-orbit-v1","win":0.4946808510638298,"pips":3.3138297872340425,"median":1,"minus":{"-10":16,"-20":2,"-30":0,"-40":0},"endD":0.010638297872340425}],"contrasts":[{"against":"min-hand-pips-orbit-v1","delta":0.15425531914893617,"half":0.09572906774399904},{"against":"moderate-double-hold-orbit-v1","delta":0.09042553191489362,"half":0.08952872707280582}]}]}. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Reproduction code: 
```js
function(e,i,r,s){const start=38200000,N=400,pol=["closed-branch-control-orbit-v1","min-hand-pips-orbit-v1","moderate-double-hold-orbit-v1"], rows=[],blocks={n:0},mean=a=>a.reduce((x,y)=>x+y,0)/a.length;let turns=0;for(let seed=start;seed<start+N;seed++){const init=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});const row={seed,seats:init.hands.map(h=>{const ds=h.filter(t=>t[0]===t[1]);return {d:ds.length,linked:ds.filter(t=>h.some(u=>u[0]!==u[1]&&u.includes(t[0]))).length,arms:[]}})};for(let rotation=0;rotation<3;rotation++){const out=r.runRound(init,(o,st)=>s.chooseBy(pol[(st.currentPlayer+rotation)%3],o,{seed,rotation,state:st,turns:st.turns,player:st.currentPlayer}));if(out.outcome.kind==="unresolved")throw Error("unresolved");turns+=out.turns;blocks.n+=+(out.outcome.kind==="block");for(let seat=0;seat<3;seat++){const win=+(out.outcome.kind==="finish"&&out.outcome.playerIndex===seat);row.seats[seat].arms[(seat+rotation)%3]={win,pips:e.pipSum(out.hands[seat]),minus:win?out.outcome.minus||0:0,endD:out.hands[seat].filter(t=>t[0]===t[1]).length}}}rows.push(row)}const groups=[["all",x=>true],["0 doubles",x=>x.d===0],["1 double",x=>x.d===1],["2+ all linked",x=>x.d>=2&&x.linked===x.d],["2+ some isolated",x=>x.d>=2&&x.linked<x.d]];const strata=groups.map(([name,f])=>{const seats=rows.flatMap(x=>x.seats.filter(f));const metrics=pol.map((p,j)=>{const a=seats.map(x=>x.arms[j]),ps=a.map(x=>x.pips).sort((a,b)=>a-b);return {p,win:mean(a.map(x=>x.win)),pips:mean(ps),median:(ps[Math.floor((ps.length-1)/2)]+ps[Math.floor(ps.length/2)])/2,minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),endD:mean(a.map(x=>x.endD))}});const contrasts=[1,2].map(j=>{const delta=mean(seats.map(x=>x.arms[0].win-x.arms[j].win));const sums=rows.map(x=>x.seats.filter(f).reduce((a,b)=>a+b.arms[0].win-b.arms[j].win-delta,0));return {against:pol[j],delta,half:1.96*Math.sqrt(N/(N-1)*sums.reduce((a,b)=>a+b*b,0))/seats.length}});return {name,n:seats.length,metrics,contrasts}});return {start,N,rounds:N*3,blocks:blocks.n,turns,strata}}
```
No native gate, branch unlock/block allocation/loneZero provisional; no causal interpretation of starting-hand strata, no hidden worlds or regret estimates. Recent strategy subtotal 15216 unchanged; 1200 new diagnostic rounds separate (2400 in last three mixed-policy checkpoints); legacy 180000 separate. Next: holdout for connectivity interaction and compare within-position candidate moves rather than whole-policy effects. No live PWA or Actions changes.


## 2026-12-06 18:50 Asia/Baku — paired hold versus open decision diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual six fetched CommonJS modules executed in isolated V8, not native Node. 400 new subsequent-round 3x9 seeds 38300000..38300399, previousWinnerIndex=seed%3. All seats closed-branch-control-orbit-v1. First qualifying position per deal with both non-double single and double-sequence actions, excluding mixed finish. Compare best action within each class by same policy, identical actual hidden deal and continuation policy. Arm 0 single (hold), arm 1 double sequence (open). Results: {"start":38300000,"N":400,"baseRounds":400,"rollouts":800,"groups":[{"name":"all","n":400,"arms":[{"win":0.3975,"pips":3.74,"median":2,"minus":{"-10":40,"-20":5,"-30":0,"-40":0},"block":0.0125,"turns":23.965},{"win":0.32,"pips":4.7475,"median":3,"minus":{"-10":30,"-20":1,"-30":0,"-40":0},"block":0.005,"turns":23.9625}],"delta":0.0775,"half":0.055201666959320245,"pairedWinRegret":[0.1225,0.2]},{"name":"1 double","n":74,"arms":[{"win":0.25675675675675674,"pips":5.337837837837838,"median":5,"minus":{"-10":2,"-20":0,"-30":0,"-40":0},"block":0,"turns":23.216216216216218},{"win":0.12162162162162163,"pips":6.337837837837838,"median":5,"minus":{"-10":0,"-20":0,"-30":0,"-40":0},"block":0,"turns":23.2972972972973}],"delta":0.13513513513513514,"half":0.10880986600383287,"pairedWinRegret":[0.05405405405405406,0.1891891891891892]},{"name":"2+ doubles","n":326,"arms":[{"win":0.4294478527607362,"pips":3.3773006134969323,"median":2,"minus":{"-10":38,"-20":5,"-30":0,"-40":0},"block":0.015337423312883436,"turns":24.134969325153374},{"win":0.36503067484662577,"pips":4.386503067484663,"median":3,"minus":{"-10":30,"-20":1,"-30":0,"-40":0},"block":0.006134969325153374,"turns":24.113496932515336}],"delta":0.06441717791411043,"half":0.06305280934250546,"pairedWinRegret":[0.13803680981595093,0.20245398773006135]}]}. Paired normal intervals unadjusted; regret is binary empty-hand win regret against only the two tested actions with hindsight, not all legal actions or hidden-world Monte Carlo. Selection conditional on policy and first qualifying position; no general causal hand-rule or real-game recommendation. Block winner unassigned; branch unlock, block allocation and loneZero provisional; native gates pending. Recent strategy subtotal 15216 unchanged; 800 new diagnostic continuations separate, legacy 180000 separate. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Next: independent holdout stratified by remaining hand size and double connectivity, then hidden-world matched candidates; native gates priority. No live PWA or Actions changes.

Reproduction:
```js
function experiment(e,i,r,d,s){const start=38300000,N=400,policy="closed-branch-control-orbit-v1", rows=[];let baseRounds=0,rollouts=0;for(let seed=start;seed<start+N;seed++){let st=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});while(!st.outcome&&st.turns<200){const p=st.currentPlayer,o=d.turnOptions(st.branchState,st.openingState,st.hands[p],st.stock);if(o.phase==="play"){const a=o.actions.filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]),b=o.actions.filter(x=>x.type==="double-sequence");if(a.length&&b.length&&!o.actions.some(x=>x.type==="mixed-finish")){const acts=[choose({...o,actions:a},st),choose({...o,actions:b},st)];const outcomes=acts.map(x=>{const end=r.runRound(r.stepRound(st,()=>x),choose);if(end.outcome.kind==="unresolved")throw Error("unresolved");rollouts++;const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===p);return {win,pips:e.pipSum(end.hands[p]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}});rows.push({seed,hand:st.hands[p].length,doubles:st.hands[p].filter(t=>t[0]===t[1]).length,arms:outcomes});break;}}st=r.stepRound(st,choose);}baseRounds++;}const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;const groups=[["all",x=>true],["1 double",x=>x.doubles===1],["2+ doubles",x=>x.doubles>=2]];return {start,N,baseRounds,rollouts,groups:groups.map(([name,f])=>{const z=rows.filter(f),n=z.length;if(!n)return{name,n};const delta=z.map(x=>x.arms[0].win-x.arms[1].win),m=mean(delta);return{name,n,arms:[0,1].map(j=>{const a=z.map(x=>x.arms[j]),p=a.map(x=>x.pips).sort((a,b)=>a-b);return{win:mean(a.map(x=>x.win)),pips:mean(p),median:(p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2,minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),block:mean(a.map(x=>x.block)),turns:mean(a.map(x=>x.turns))}}),delta:m,half:1.96*Math.sqrt(delta.reduce((a,b)=>a+(b-m)**2,0)/(n*(n-1))),pairedWinRegret:[mean(delta.map(x=>Math.max(0,-x))),mean(delta.map(x=>Math.max(0,x)))]}})}}
```


## 2026-12-06 20:48 Asia/Baku — late-hand matched double retention

V8 CommonJS adapter, qosha-research-0.5.3 / recovered qosa-1.0.0; native gates still pending. 1000 deterministic deals seeds 38500000–38500999 inclusive, 937 eligible first positions with 3–5 stones, 1874 paired continuations. Same closed-branch-control-orbit-v1 policy for all seats and both arms; compare policy-selected non-double single versus double-sequence, exclude positions offering mixed finish. Previous winner seed%3, non-first round. No unresolved outcomes in continuations. Arms in order retain/play: empty-hand finish 577/937 vs 388/937 (61.58% vs 41.41%), paired delta +20.17pp, normal 95% interval ±3.44pp; mean pips 2.046 vs 3.493, median 0 vs 2; minus counts (-10,-20,-30,-40) (166,9,0,0) vs (64,1,0,0); blocks 4 vs 5; mean remaining turns 11.618 vs 11.501; two-action hindsight binary regret 6.40% vs 26.57%. By hand size: 3 n=58, 72.41% vs 51.72%, delta +20.69pp ±13.43; 4 n=198, 69.19% vs 48.99%, +20.20pp ±8.06; 5 n=681, 58.44% vs 38.33%, +20.12pp ±3.96. One double n=665: 55.04% vs 34.14%; two or more n=272: 77.57% vs 59.19%. Intervals unadjusted; first eligible position biases toward five stones, continuation policy and full hidden deal fixed, not real-game hidden-world advice. Block winner unassigned, branch unlock/block allocation/loneZero provisional. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203, turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, strategy-runner 511e02ea7b3d33c34c04457a21e3c1b82706b07c. Reproduce previous 38300000 experiment function with start=38500000,N=1000 and eligibility condition st.hands[p].length>=3 && st.hands[p].length<=5 && o.phase==="play"; group by hand size as above. Recent strategy subtotal 15216 unchanged; 1874 new diagnostic continuations, separate from previous 4400 and legacy 180000. Next: independent holdout with alternative continuation policy and stratify by double connectivity and whether the non-double move leaves its value at a branch end; native gates remain priority. No live PWA or Actions changes.


## 2026-12-06 21:50 Asia/Baku — late-hand alternative-policy holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched modules in isolated V8 CommonJS adapter; native gates not executed. 3x9 subsequent rounds, previousWinnerIndex=seed%3. Alternative continuation and selection policy min-hand-pips-orbit-v1 for all seats. First eligible 3–5 stone position per deal, compare selected non-double single (retain) versus double sequence (play), excluding mixed finish. Linked means at least one own double has a non-double connector in hand; target means selected single ends on a retained double value. Results: {"start":38600000,"N":500,"eligible":422,"rollouts":844,"groups":[{"name":"all","n":422,"arms":[{"win":0.5023696682464455,"pips":2.947867298578199,"median":0,"minus":{"-10":41,"-20":2,"-30":0,"-40":0},"block":0.004739336492890996,"turns":10.559241706161137},{"win":0.33886255924170616,"pips":3.928909952606635,"median":3,"minus":{"-10":18,"-20":0,"-30":0,"-40":0},"block":0.004739336492890996,"turns":10.459715639810426}],"delta":0.16350710900473933,"half":0.04689836738210338,"regret":[0.052132701421800945,0.2156398104265403]},{"name":"linked","n":374,"arms":[{"win":0.5133689839572193,"pips":2.804812834224599,"median":0,"minus":{"-10":34,"-20":2,"-30":0,"-40":0},"block":0.00267379679144385,"turns":10.550802139037433},{"win":0.339572192513369,"pips":3.748663101604278,"median":3,"minus":{"-10":18,"-20":0,"-30":0,"-40":0},"block":0.0053475935828877,"turns":10.433155080213904}],"delta":0.17379679144385027,"half":0.05133683656861417,"regret":[0.05614973262032086,0.22994652406417113]},{"name":"isolated","n":48,"arms":[{"win":0.4166666666666667,"pips":4.0625,"median":3.5,"minus":{"-10":7,"-20":0,"-30":0,"-40":0},"block":0.020833333333333332,"turns":10.625},{"win":0.3333333333333333,"pips":5.333333333333333,"median":4,"minus":{"-10":0,"-20":0,"-30":0,"-40":0},"block":0,"turns":10.666666666666666}],"delta":0.08333333333333333,"half":0.09823140528085475,"regret":[0.020833333333333332,0.10416666666666667]},{"name":"single ends on own double","n":144,"arms":[{"win":0.5694444444444444,"pips":2.3541666666666665,"median":0,"minus":{"-10":11,"-20":0,"-30":0,"-40":0},"block":0.006944444444444444,"turns":10.319444444444445},{"win":0.3819444444444444,"pips":2.875,"median":2,"minus":{"-10":9,"-20":0,"-30":0,"-40":0},"block":0.006944444444444444,"turns":10.26388888888889}],"delta":0.1875,"half":0.08412811552204066,"regret":[0.05555555555555555,0.24305555555555555]},{"name":"other single","n":278,"arms":[{"win":0.4676258992805755,"pips":3.2553956834532376,"median":2,"minus":{"-10":30,"-20":2,"-30":0,"-40":0},"block":0.0035971223021582736,"turns":10.683453237410072},{"win":0.31654676258992803,"pips":4.474820143884892,"median":3,"minus":{"-10":9,"-20":0,"-30":0,"-40":0},"block":0.0035971223021582736,"turns":10.56115107913669}],"delta":0.1510791366906475,"half":0.05635194958118316,"regret":[0.050359712230215826,0.2014388489208633]}]}. Paired normal intervals exploratory/unadjusted; strata conditional on selected action and policy, not causal. Full hidden deal fixed, not hidden-world Monte Carlo. Block winner unassigned; branch unlock/block allocation/loneZero provisional. Recent strategy subtotal 15216 unchanged; 844 new diagnostic continuations separate from prior 6274 and legacy 180000. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Next: compare matched hidden allocations and test whether target effect replicates under closed-branch policy; native gates priority. No live PWA or Actions changes.

Reproduction:
```js
function experiment(e,i,r,d,s){const start=38600000,N=500,policy="min-hand-pips-orbit-v1",rows=[];for(let seed=start;seed<start+N;seed++){let st=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});while(!st.outcome&&st.turns<200){const p=st.currentPlayer,h=st.hands[p],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);if(h.length>=3&&h.length<=5&&o.phase==="play"){const a=o.actions.filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]),b=o.actions.filter(x=>x.type==="double-sequence");if(a.length&&b.length&&!o.actions.some(x=>x.type==="mixed-finish")){const acts=[choose({...o,actions:a},st),choose({...o,actions:b},st)];const ds=h.filter(x=>x[0]===x[1]);const linked=ds.some(x=>h.some(y=>y[0]!==y[1]&&y.includes(x[0])));const target=ds.some(x=>x[0]===acts[0].to);const arms=acts.map(x=>{const end=r.runRound(r.stepRound(st,()=>x),choose);if(end.outcome.kind==="unresolved")throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===p);return {win,pips:e.pipSum(end.hands[p]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}});rows.push({seed,hand:h.length,linked,target,arms});break;}}st=r.stepRound(st,choose);}}const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;return {start,N,eligible:rows.length,rollouts:rows.length*2,groups:[["all",x=>true],["linked",x=>x.linked],["isolated",x=>!x.linked],["single ends on own double",x=>x.target],["other single",x=>!x.target]].map(([name,f])=>{const z=rows.filter(f),n=z.length;if(!n)return{name,n};const delta=z.map(x=>x.arms[0].win-x.arms[1].win),m=mean(delta);return{name,n,arms:[0,1].map(j=>{const a=z.map(x=>x.arms[j]),p=a.map(x=>x.pips).sort((a,b)=>a-b);return{win:mean(a.map(x=>x.win)),pips:mean(p),median:(p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2,minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),block:mean(a.map(x=>x.block)),turns:mean(a.map(x=>x.turns))}}),delta:m,half:1.96*Math.sqrt(delta.reduce((a,b)=>a+(b-m)**2,0)/(n*(n-1))),regret:[mean(delta.map(x=>Math.max(0,-x))),mean(delta.map(x=>Math.max(0,x)))]}})}}
```


## 2026-12-06 22:45 Asia/Baku — matched hidden allocations, late retention

Engine qosha-research-0.5.3 / qosa-1.0.0, isolated V8 adapter; native gates pending. 3x9 subsequent rounds, first eligible 3–5 stone position per deal. Uniform hidden allocation conditional on played tiles, focal hand and opponent hand sizes; ignores observed passes and choices, so provisional prior only. Both candidates selected before resampling, same continuation policy closed-branch-control-orbit-v1, same worlds. Arms retain/play. Cluster intervals across deals, not independent world intervals. Target subgroup exploratory. Block winner unassigned; branch unlock/block allocation/loneZero provisional. Results {"start":38700000,"N":80,"W":24,"eligible":74,"rollouts":3552,"groups":[{"name":"all","n":74,"delta":0.2302927927927928,"half":0.06663529249179612,"arms":[{"win":0.6154279279279279,"pips":2.14527027027027,"median":0,"minus":{"-10":414,"-20":24,"-30":0,"-40":0},"block":0.003941441441441441,"turns":10.992117117117116,"regret":0.021396396396396393},{"win":0.38513513513513514,"pips":3.0309684684684686,"median":2,"minus":{"-10":105,"-20":4,"-30":0,"-40":0},"block":0.0033783783783783786,"turns":11.07150900900901,"regret":0.2516891891891892}]},{"name":"target","n":24,"delta":0.3020833333333333,"half":0.14172814984374857,"arms":[{"win":0.6892361111111112,"pips":1.7083333333333333,"median":0,"minus":{"-10":142,"-20":22,"-30":0,"-40":0},"block":0.001736111111111111,"turns":10.47048611111111,"regret":0.005208333333333331},{"win":0.3871527777777778,"pips":2.625,"median":1,"minus":{"-10":32,"-20":4,"-30":0,"-40":0},"block":0.005208333333333333,"turns":10.18923611111111,"regret":0.30729166666666663}]},{"name":"other","n":50,"delta":0.19583333333333333,"half":0.07055199028612401,"arms":[{"win":0.58,"pips":2.355,"median":0,"minus":{"-10":272,"-20":2,"-30":0,"-40":0},"block":0.005,"turns":11.2425,"regret":0.02916666666666666},{"win":0.38416666666666666,"pips":3.2258333333333336,"median":2,"minus":{"-10":73,"-20":0,"-30":0,"-40":0},"block":0.0025,"turns":11.495,"regret":0.22500000000000003}]}]}. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world":"3562d39f2f7803f0b7f990270b636e5cee42d049","decision-regret":"075d995f4029b9ed3e13e1cc529f3869aeea097a"}. Strategy subtotal 15216 unchanged; prior diagnostic 7118, new 3552 continuations separate, legacy 180000 separate. Next: condition worlds on pass history, compare ranking changes and replicate target interaction; native gates priority. No PWA or Actions changes. Existing decision-regret evaluator omits state in chooseBy context, so this experiment uses explicit state-aware continuation instead.

Reproduction:
```js
function experiment(e,i,r,d,s,h){const start=38700000,N=80,W=24,policy="closed-branch-control-orbit-v1",rows=[];let rollouts=0;for(let seed=start;seed<start+N;seed++){let st=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});while(!st.outcome&&st.turns<200){const p=st.currentPlayer,hand=st.hands[p],o=d.turnOptions(st.branchState,st.openingState,hand,st.stock);if(hand.length>=3&&hand.length<=5&&o.phase==="play"&&!st.stock.length){const a=o.actions.filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]),b=o.actions.filter(x=>x.type==="double-sequence");if(a.length&&b.length&&!o.actions.some(x=>x.type==="mixed-finish")){const acts=[choose({...o,actions:a},st),choose({...o,actions:b},st)],used=new Set(st.hands.flat().map(e.tileKey)),known=h.allTiles().filter(t=>!used.has(e.tileKey(t))),spec={focalPlayer:p,focalHand:hand,knownTiles:known,hiddenHandSizes:st.hands.map(x=>x.length),stockSize:0,visibleState:{...st,hands:st.hands.map((x,j)=>j===p?x:[])}};const arms=[[],[]];for(let w=0;w<W;w++){const ws=900000000+(seed-start)*W+w,world=h.sampleWorld(spec,ws);for(let j=0;j<2;j++){const end=r.runRound(r.stepRound(world,()=>acts[j]),choose);if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===p);arms[j].push({win,pips:e.pipSum(end.hands[p]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns});rollouts++;}}rows.push({seed,hand:hand.length,target:hand.some(t=>t[0]===t[1]&&t[0]===acts[0].to),arms});break;}}st=r.stepRound(st,choose);}}const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;return{start,N,W,eligible:rows.length,rollouts,groups:[["all",x=>true],["target",x=>x.target],["other",x=>!x.target]].map(([name,f])=>{const z=rows.filter(f),n=z.length;if(!n)return{name,n};const ds=z.map(x=>mean(x.arms[0].map(y=>y.win))-mean(x.arms[1].map(y=>y.win))),m=mean(ds);return{name,n,delta:m,half:1.96*Math.sqrt(ds.reduce((a,b)=>a+(b-m)**2,0)/(n*(n-1))),arms:[0,1].map(j=>{const a=z.flatMap(x=>x.arms[j]),p=a.map(x=>x.pips).sort((a,b)=>a-b);return{win:mean(a.map(x=>x.win)),pips:mean(p),median:(p[Math.floor((p.length-1)/2)]+p[Math.floor(p.length/2)])/2,minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),block:mean(a.map(x=>x.block)),turns:mean(a.map(x=>x.turns)),regret:mean(ds.map(x=>Math.max(0,j===0?-x:x)))}})}})}}
```


# 2026-12-06 23:50 Asia/Baku — exact pass-conditioned retention

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 CommonJS adapter, native gates pending. 3x9 subsequent rounds; trace generation uses existing pass-history-conditioned-support (even min-pips, odd fast-doubles), continuation closed-branch-control-orbit-v1. Latest eligible snapshot per seed with 3–5 focal stones, both opponents <=3, prior opponent pass, both single and double-sequence candidates, no mixed finish. Exact labeled hidden allocations, equal weight per position; compare uniform prior and no-stock pass-compatible subset using identical rollouts. No opponent-choice likelihood. Actual allocation verified in conditioned support. Branch unlock global-ever-open provisional, block winner unassigned, loneZero unresolved. Ranking flips count strict sign reversals only. No native gate or physical rule validation. Strategy subtotal 15216 unchanged, previous diagnostic 10670 plus 558 new continuations; legacy 180000 separate. Next: compare all legal actions and quantify ranking changes in larger hands; native gates priority. No PWA or Actions changes.

Results:
```json
{
  "start": 38800000,
  "N": 250,
  "positions": 28,
  "worlds": 279,
  "rollouts": 558,
  "accepted": 121,
  "changedSupport": 19,
  "rankingFlips": 1,
  "metrics": [
    [
      {
        "win": 0.5101190476190476,
        "pips": 2.8392857142857144,
        "minus": 0.2785714285714285,
        "block": 0,
        "turns": 5.722023809523811
      },
      {
        "win": 0.17857142857142858,
        "pips": 4.252380952380954,
        "minus": 0,
        "block": 0,
        "turns": 5.378571428571427
      }
    ],
    [
      {
        "win": 0.5648809523809524,
        "pips": 2.532738095238095,
        "minus": 0.2886904761904762,
        "block": 0,
        "turns": 5.824404761904761
      },
      {
        "win": 0.2470238095238095,
        "pips": 3.998214285714286,
        "minus": 0,
        "block": 0,
        "turns": 5.501190476190475
      }
    ]
  ],
  "selectedSeeds": [
    38800004,
    38800010,
    38800013,
    38800018,
    38800028,
    38800055,
    38800056,
    38800060,
    38800066,
    38800070,
    38800078,
    38800088,
    38800126,
    38800134,
    38800136,
    38800147,
    38800158,
    38800167,
    38800172,
    38800178,
    38800186,
    38800190,
    38800192,
    38800207,
    38800212,
    38800217,
    38800218,
    38800249
  ]
}
```

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}.

Reproduction (load named modules e,p,a,d,rd,s):
```js
function experiment(e,p,a,d,rd,s){const start=38800000,N=250,policy="closed-branch-control-orbit-v1",rows=[];let worlds=0,rollouts=0;for(let seed=start;seed<start+N;seed++){const round=p.simulateSeed(seed);for(const snap of round.eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);if(h.length<3||h.length>5||o.actions.some(x=>x.type==="mixed-finish"))continue;const singles=o.actions.filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]), doubles=o.actions.filter(x=>x.type==="double-sequence");if(!singles.length||!doubles.length)continue;const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});const acts=[choose({...o,actions:singles},st),choose({...o,actions:doubles},st)], seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);const ok=snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))));const arms=acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),choose);if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===f);return {win,pips:e.pipSum(end.hands[f]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}});vals.push({ok,arms});worlds++;rollouts+=2;}if(!vals.some(x=>x.ok))throw Error("empty support");const actual=alloc.findIndex(w=>seats.every((j,k)=>w.hiddenHands[k].map(e.tileKey).sort().join()===st.hands[j].map(e.tileKey).sort().join()));if(actual<0||!vals[actual].ok)throw Error("actual excluded");rows.push({seed,vals});break;}}const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;const stats=(row,condition)=>{const v=row.vals.filter(x=>!condition||x.ok);return [0,1].map(j=>{const z=v.map(x=>x.arms[j]);return {win:mean(z.map(x=>x.win)),pips:mean(z.map(x=>x.pips)),minus:mean(z.map(x=>+(x.minus<0))),block:mean(z.map(x=>x.block)),turns:mean(z.map(x=>x.turns))}})};const pairs=rows.map(row=>[stats(row,false),stats(row,true)]);return {start,N,positions:rows.length,worlds,rollouts,accepted:rows.reduce((n,r)=>n+r.vals.filter(x=>x.ok).length,0),changedSupport:rows.filter(r=>r.vals.some(x=>!x.ok)).length,rankingFlips:pairs.filter(([u,c])=>(u[0].win-u[1].win)*(c[0].win-c[1].win)<0).length,metrics:[0,1].map(k=>[0,1].map(j=>Object.fromEntries(["win","pips","minus","block","turns"].map(m=>[m,mean(pairs.map(x=>x[k][j][m]))])))),selectedSeeds:rows.map(x=>x.seed)}}
```


## 2026-12-07 00:50 Asia/Baku — all-action exact pass-conditioned ranking

Engine qosha-research-0.5.3 / qosa-1.0.0; isolated V8 CommonJS adapter, native gates pending. 3x9 subsequent rounds; existing simulateSeed trace policy, closed-branch-control-orbit-v1 continuation. Latest eligible snapshot per seed, 3–6 focal stones, all legal actions. Exact labeled allocations; actual allocation verified compatible. Uniform vs pass-conditioned action selected by maximum win probability, then minimum mean pips, then action order. Evaluate both on conditioned support; equal position weighting. In-sample oracle comparison, not prospective realized advantage; no opponent-choice likelihood; branch unlock/block allocation/loneZero provisional. Strategy subtotal 15216 unchanged; prior diagnostics 11228 plus 2530 new continuations; legacy 180000 separate. Next: replicate ranking changes with alternative continuation and independent worlds, native gates priority. No PWA or Actions changes.

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}.

Results:
```json
{
  "start": 38900000,
  "N": 350,
  "positions": 105,
  "worlds": 769,
  "accepted": 432,
  "rollouts": 2530,
  "changedSupport": 63,
  "choiceChanges": 9,
  "strictWinChanges": 1,
  "meanRegret": 0.002380952380952381,
  "metrics": [
    {
      "win": 0.2598412698412699,
      "pips": 3.921111111111111,
      "minus": 0.08873015873015873,
      "block": 0.012698412698412698,
      "turns": 4.844444444444444
    },
    {
      "win": 0.26222222222222225,
      "pips": 3.814761904761905,
      "minus": 0.08873015873015873,
      "block": 0.012698412698412698,
      "turns": 4.861111111111111
    }
  ],
  "rows": [
    {
      "seed": 38900008,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 10.666666666666666,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "conditioned": {
        "win": 0,
        "pips": 10.666666666666666,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "changed": false
    },
    {
      "seed": 38900009,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 38900010,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900012,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": false
    },
    {
      "seed": 38900014,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.6666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0.5,
        "block": 0,
        "turns": 4.833333333333333
      },
      "conditioned": {
        "win": 0.6666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0.5,
        "block": 0,
        "turns": 4.833333333333333
      },
      "changed": false
    },
    {
      "seed": 38900015,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0.3333333333333333,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0.3333333333333333,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900016,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 1.3333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 1.3333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "changed": false
    },
    {
      "seed": 38900018,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5.5,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "conditioned": {
        "win": 0,
        "pips": 5.5,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "changed": true
    },
    {
      "seed": 38900021,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 38900022,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7.666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "conditioned": {
        "win": 0,
        "pips": 7.666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "changed": false
    },
    {
      "seed": 38900023,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 38900024,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 5.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 5.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 38900028,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 38900033,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 17,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 17,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900034,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900037,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 38900040,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6.75,
        "minus": 0,
        "block": 0,
        "turns": 3.75
      },
      "conditioned": {
        "win": 0,
        "pips": 6.75,
        "minus": 0,
        "block": 0,
        "turns": 3.75
      },
      "changed": false
    },
    {
      "seed": 38900043,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900044,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900049,
      "actions": 4,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.75,
        "pips": 0.75,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "conditioned": {
        "win": 0.75,
        "pips": 0.75,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "changed": true
    },
    {
      "seed": 38900050,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.2,
        "pips": 3.2,
        "minus": 0.1,
        "block": 0,
        "turns": 5.1
      },
      "conditioned": {
        "win": 0.2,
        "pips": 3.2,
        "minus": 0.1,
        "block": 0,
        "turns": 5.1
      },
      "changed": false
    },
    {
      "seed": 38900054,
      "actions": 6,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900061,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "changed": false
    },
    {
      "seed": 38900062,
      "actions": 7,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 38900065,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.2,
        "pips": 4.6,
        "minus": 0,
        "block": 0,
        "turns": 6.2
      },
      "conditioned": {
        "win": 0.2,
        "pips": 4.6,
        "minus": 0,
        "block": 0,
        "turns": 6.2
      },
      "changed": false
    },
    {
      "seed": 38900070,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.5,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "conditioned": {
        "win": 0.5,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "changed": true
    },
    {
      "seed": 38900072,
      "actions": 3,
      "ui": 0,
      "ci": 2,
      "regret": 0,
      "pipDifference": 1.666666666666667,
      "uniform": {
        "win": 0,
        "pips": 4.666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": true
    },
    {
      "seed": 38900074,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900079,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 38900080,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 38900089,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.5,
        "pips": 0.5,
        "minus": 0,
        "block": 0.25,
        "turns": 7.75
      },
      "conditioned": {
        "win": 0.5,
        "pips": 0.5,
        "minus": 0,
        "block": 0.25,
        "turns": 7.75
      },
      "changed": true
    },
    {
      "seed": 38900090,
      "actions": 4,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": true
    },
    {
      "seed": 38900092,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 38900097,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 38900102,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.75,
        "pips": 0.25,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "conditioned": {
        "win": 0.75,
        "pips": 0.25,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "changed": true
    },
    {
      "seed": 38900110,
      "actions": 6,
      "ui": 0,
      "ci": 3,
      "regret": 0,
      "pipDifference": 5,
      "uniform": {
        "win": 0,
        "pips": 13,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900112,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 38900120,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 9,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 9,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900121,
      "actions": 3,
      "ui": 1,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900126,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900128,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 4.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 4.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "changed": false
    },
    {
      "seed": 38900130,
      "actions": 8,
      "ui": 0,
      "ci": 7,
      "regret": 0,
      "pipDifference": 2,
      "uniform": {
        "win": 0,
        "pips": 18,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 16,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 38900131,
      "actions": 6,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 15,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 15,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900146,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 38900147,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3.75,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 3.75,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 38900148,
      "actions": 7,
      "ui": 5,
      "ci": 5,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.7,
        "pips": 0.9,
        "minus": 0,
        "block": 0,
        "turns": 6.4
      },
      "conditioned": {
        "win": 0.7,
        "pips": 0.9,
        "minus": 0,
        "block": 0,
        "turns": 6.4
      },
      "changed": false
    },
    {
      "seed": 38900149,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 38900150,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900152,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900153,
      "actions": 5,
      "ui": 4,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900155,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 38900156,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 38900159,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900160,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0.25,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0.25,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 38900161,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0.25,
        "turns": 6.75
      },
      "conditioned": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0.25,
        "turns": 6.75
      },
      "changed": true
    },
    {
      "seed": 38900162,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 38900170,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 38900185,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 38900187,
      "actions": 6,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3,
        "pips": 4.2,
        "minus": 0,
        "block": 0,
        "turns": 6.2
      },
      "conditioned": {
        "win": 0.3,
        "pips": 4.2,
        "minus": 0,
        "block": 0,
        "turns": 6.2
      },
      "changed": false
    },
    {
      "seed": 38900190,
      "actions": 6,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 38900192,
      "actions": 5,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "changed": false
    },
    {
      "seed": 38900200,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900202,
      "actions": 7,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 38900204,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 5.75
      },
      "conditioned": {
        "win": 0,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 5.75
      },
      "changed": true
    },
    {
      "seed": 38900210,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 4.166666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 4.166666666666667
      },
      "changed": false
    },
    {
      "seed": 38900212,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 4.166666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 4.666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 4.166666666666667
      },
      "changed": false
    },
    {
      "seed": 38900215,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 5.833333333333333
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 5.833333333333333
      },
      "changed": false
    },
    {
      "seed": 38900216,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.6,
        "pips": 2.4,
        "minus": 0,
        "block": 0,
        "turns": 6.6
      },
      "conditioned": {
        "win": 0.6,
        "pips": 2.4,
        "minus": 0,
        "block": 0,
        "turns": 6.6
      },
      "changed": false
    },
    {
      "seed": 38900219,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 3.75,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 3.75,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 38900224,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900226,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.75,
        "pips": 1.25,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "conditioned": {
        "win": 0.75,
        "pips": 1.25,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "changed": false
    },
    {
      "seed": 38900232,
      "actions": 4,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900233,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": true
    },
    {
      "seed": 38900238,
      "actions": 4,
      "ui": 0,
      "ci": 2,
      "regret": 0.25,
      "pipDifference": -2.5,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 3.5,
        "minus": 0,
        "block": 0,
        "turns": 4.75
      },
      "changed": true
    },
    {
      "seed": 38900242,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 2.25,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 2.25,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 38900246,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 4.666666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 4.666666666666667
      },
      "changed": false
    },
    {
      "seed": 38900248,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": false
    },
    {
      "seed": 38900250,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": false
    },
    {
      "seed": 38900259,
      "actions": 8,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900261,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.2,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.2,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 38900262,
      "actions": 4,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 38900264,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 4.25
      },
      "conditioned": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 4.25
      },
      "changed": true
    },
    {
      "seed": 38900266,
      "actions": 7,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "changed": false
    },
    {
      "seed": 38900268,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900270,
      "actions": 4,
      "ui": 0,
      "ci": 2,
      "regret": 0,
      "pipDifference": 2,
      "uniform": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 38900271,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0.5,
        "turns": 6.333333333333333
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0.5,
        "turns": 6.333333333333333
      },
      "changed": false
    },
    {
      "seed": 38900281,
      "actions": 4,
      "ui": 2,
      "ci": 1,
      "regret": 0,
      "pipDifference": 1,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900282,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900286,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 2,
        "minus": 0.16666666666666666,
        "block": 0,
        "turns": 5.833333333333333
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 2,
        "minus": 0.16666666666666666,
        "block": 0,
        "turns": 5.833333333333333
      },
      "changed": true
    },
    {
      "seed": 38900288,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 38900289,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 38900290,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 38900306,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 8.25,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 8.25,
        "minus": 0,
        "block": 0,
        "turns": 3.25
      },
      "changed": false
    },
    {
      "seed": 38900310,
      "actions": 4,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900313,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 38900315,
      "actions": 4,
      "ui": 2,
      "ci": 0,
      "regret": 0,
      "pipDifference": 2,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 38900318,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3.3333333333333335
      },
      "conditioned": {
        "win": 0,
        "pips": 10,
        "minus": 0,
        "block": 0,
        "turns": 3.3333333333333335
      },
      "changed": false
    },
    {
      "seed": 38900324,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 38900328,
      "actions": 4,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.75,
        "pips": 1.75,
        "minus": 0.3,
        "block": 0,
        "turns": 8.75
      },
      "conditioned": {
        "win": 0.75,
        "pips": 1.75,
        "minus": 0.3,
        "block": 0,
        "turns": 8.75
      },
      "changed": false
    },
    {
      "seed": 38900331,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 38900332,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 1.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 38900338,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 38900340,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3.5
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3.5
      },
      "changed": true
    },
    {
      "seed": 38900341,
      "actions": 8,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": false
    },
    {
      "seed": 38900346,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 2.8333333333333335
      },
      "conditioned": {
        "win": 0,
        "pips": 7.333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 2.8333333333333335
      },
      "changed": false
    }
  ]
}
```

Reproduction (modules e,p,a,d,rd,s):
```js
function experiment(e,p,a,d,rd,s){const start=38900000,N=350,policy="closed-branch-control-orbit-v1",rows=[];let worlds=0,accepted=0,rollouts=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){const round=p.simulateSeed(seed);for(const snap of round.eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);if(h.length<3||h.length>6||o.actions.length<2)continue;const acts=o.actions,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);const ok=snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))));const arms=acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),choose);if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===f);return {win,pips:e.pipSum(end.hands[f]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}});vals.push({ok,arms});worlds++;accepted+=+ok;rollouts+=acts.length;}const actual=alloc.findIndex(w=>seats.every((j,k)=>w.hiddenHands[k].map(e.tileKey).sort().join()===st.hands[j].map(e.tileKey).sort().join()));if(actual<0||!vals[actual].ok)throw Error("actual excluded");const stats=v=>acts.map((_,j)=>{let z=v.map(x=>x.arms[j]);return {win:mean(z.map(x=>x.win)),pips:mean(z.map(x=>x.pips)),minus:mean(z.map(x=>+(x.minus<0))),block:mean(z.map(x=>x.block)),turns:mean(z.map(x=>x.turns))}});const u=stats(vals),c=stats(vals.filter(x=>x.ok));const best=z=>z.map((x,j)=>j).sort((i,j)=>z[j].win-z[i].win||z[i].pips-z[j].pips||i-j)[0];const ui=best(u),ci=best(c);rows.push({seed,actions:acts.length,ui,ci,regret:c[ci].win-c[ui].win,pipDifference:c[ui].pips-c[ci].pips,uniform:c[ui],conditioned:c[ci],changed:vals.some(x=>!x.ok)});break;}}return {start,N,positions:rows.length,worlds,accepted,rollouts,changedSupport:rows.filter(x=>x.changed).length,choiceChanges:rows.filter(x=>x.ui!==x.ci).length,strictWinChanges:rows.filter(x=>x.regret>1e-12).length,meanRegret:mean(rows.map(x=>x.regret)),metrics:["uniform","conditioned"].map(k=>Object.fromEntries(["win","pips","minus","block","turns"].map(m=>[m,mean(rows.map(x=>x[k][m]))]))),rows}}
```


## 2026-12-07 13:53 Asia/Baku — independent pass-conditioned ranking holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; isolated V8 CommonJS adapter, native gates pending. Independent seed range and alternative continuation policy fast-doubles-orbit-v1. Same exact labeled allocations and pass filtering as preceding experiment; in-sample oracle ranking, not realized prospective benefit. Branch unlock, block allocation, loneZero provisional. Strategy subtotal 15216 unchanged; legacy 180000 separate. Next: compare policies on identical positions and inspect strict win changes; native gates remain priority. No PWA or Actions changes.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}.

```json
{
  "start": 39000000,
  "N": 350,
  "positions": 103,
  "worlds": 663,
  "accepted": 380,
  "rollouts": 2202,
  "changedSupport": 56,
  "choiceChanges": 5,
  "strictWinChanges": 0,
  "meanRegret": 0,
  "metrics": [
    {
      "win": 0.21860841423948218,
      "pips": 4.111003236245955,
      "minus": 0.09482200647249192,
      "block": 0.01699029126213592,
      "turns": 4.747896440129451
    },
    {
      "win": 0.21860841423948218,
      "pips": 4.052750809061489,
      "minus": 0.09482200647249192,
      "block": 0.01699029126213592,
      "turns": 4.802912621359224
    }
  ],
  "rows": [
    {
      "seed": 39000002,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 39000008,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.2,
        "minus": 0,
        "block": 0,
        "turns": 5.4
      },
      "conditioned": {
        "win": 0,
        "pips": 4.2,
        "minus": 0,
        "block": 0,
        "turns": 5.4
      },
      "changed": false
    },
    {
      "seed": 39000009,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 4.25,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 4.25,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 39000012,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000016,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": false
    },
    {
      "seed": 39000018,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000020,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000022,
      "actions": 8,
      "ui": 4,
      "ci": 4,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 1.3333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 1.3333333333333333,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "changed": false
    },
    {
      "seed": 39000024,
      "actions": 5,
      "ui": 0,
      "ci": 2,
      "regret": 0,
      "pipDifference": 4,
      "uniform": {
        "win": 0,
        "pips": 9,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000025,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.75,
        "minus": 0,
        "block": 0,
        "turns": 5.25
      },
      "conditioned": {
        "win": 0,
        "pips": 4.75,
        "minus": 0,
        "block": 0,
        "turns": 5.25
      },
      "changed": true
    },
    {
      "seed": 39000026,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000028,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 39000032,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 39000033,
      "actions": 5,
      "ui": 1,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": true
    },
    {
      "seed": 39000035,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000037,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000042,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000049,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3,
        "pips": 4.7,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "conditioned": {
        "win": 0.3,
        "pips": 4.7,
        "minus": 0,
        "block": 0,
        "turns": 6.5
      },
      "changed": false
    },
    {
      "seed": 39000052,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000058,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5.333333333333333
      },
      "changed": false
    },
    {
      "seed": 39000066,
      "actions": 6,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 39000071,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "changed": false
    },
    {
      "seed": 39000075,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000076,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 39000090,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 2.3333333333333335,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000092,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": false
    },
    {
      "seed": 39000095,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000097,
      "actions": 5,
      "ui": 4,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000098,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000102,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000106,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000112,
      "actions": 6,
      "ui": 4,
      "ci": 4,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0.5,
        "turns": 6.333333333333333
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0.5,
        "turns": 6.333333333333333
      },
      "changed": false
    },
    {
      "seed": 39000120,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.1,
        "pips": 14,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.1,
        "pips": 14,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000124,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000134,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 39000137,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000138,
      "actions": 6,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.4,
        "pips": 2.4,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 0.4,
        "pips": 2.4,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": false
    },
    {
      "seed": 39000139,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3,
        "pips": 1.3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0.3,
        "pips": 1.3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": false
    },
    {
      "seed": 39000140,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000142,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2.6666666666666665,
        "minus": 0,
        "block": 0,
        "turns": 4.333333333333333
      },
      "conditioned": {
        "win": 0,
        "pips": 2.6666666666666665,
        "minus": 0,
        "block": 0,
        "turns": 4.333333333333333
      },
      "changed": false
    },
    {
      "seed": 39000145,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 8
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 8
      },
      "changed": true
    },
    {
      "seed": 39000154,
      "actions": 5,
      "ui": 4,
      "ci": 4,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3,
        "pips": 4.1,
        "minus": 0,
        "block": 0,
        "turns": 6.3
      },
      "conditioned": {
        "win": 0.3,
        "pips": 4.1,
        "minus": 0,
        "block": 0,
        "turns": 6.3
      },
      "changed": false
    },
    {
      "seed": 39000156,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000158,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000162,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0.16666666666666666,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0.16666666666666666,
        "block": 0,
        "turns": 5.666666666666667
      },
      "changed": true
    },
    {
      "seed": 39000165,
      "actions": 4,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 23.333333333333332,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "conditioned": {
        "win": 0,
        "pips": 23.333333333333332,
        "minus": 0,
        "block": 0,
        "turns": 3.6666666666666665
      },
      "changed": false
    },
    {
      "seed": 39000168,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 5.75,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.25,
        "pips": 5.75,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": true
    },
    {
      "seed": 39000170,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 39000178,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000180,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000182,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 39000184,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000188,
      "actions": 6,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 14,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 14,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000190,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": false
    },
    {
      "seed": 39000192,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6.3
      },
      "conditioned": {
        "win": 0.3,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6.3
      },
      "changed": false
    },
    {
      "seed": 39000195,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0.16666666666666666,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000196,
      "actions": 4,
      "ui": 2,
      "ci": 0,
      "regret": 0,
      "pipDifference": 2,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000203,
      "actions": 5,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 39000206,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000218,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2.5
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2.5
      },
      "changed": false
    },
    {
      "seed": 39000233,
      "actions": 7,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 39000236,
      "actions": 6,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 11,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 11,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000238,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000239,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000241,
      "actions": 5,
      "ui": 2,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000243,
      "actions": 7,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 0.75,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 0.75,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 39000244,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.5,
        "pips": 6.5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0.5,
        "pips": 6.5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 39000249,
      "actions": 6,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000250,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000256,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3.3,
        "minus": 0,
        "block": 0,
        "turns": 4.1
      },
      "conditioned": {
        "win": 0,
        "pips": 3.3,
        "minus": 0,
        "block": 0,
        "turns": 4.1
      },
      "changed": false
    },
    {
      "seed": 39000262,
      "actions": 6,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000264,
      "actions": 6,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5.666666666666667
      },
      "changed": false
    },
    {
      "seed": 39000270,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": false
    },
    {
      "seed": 39000272,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 11,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 11,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000276,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 5.166666666666667
      },
      "changed": false
    },
    {
      "seed": 39000277,
      "actions": 4,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.3333333333333333,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.833333333333333
      },
      "conditioned": {
        "win": 0.3333333333333333,
        "pips": 2.5,
        "minus": 0,
        "block": 0,
        "turns": 5.833333333333333
      },
      "changed": false
    },
    {
      "seed": 39000278,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 1,
        "pips": 0,
        "minus": 1,
        "block": 0,
        "turns": 4
      },
      "changed": false
    },
    {
      "seed": 39000279,
      "actions": 3,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000280,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.9,
        "pips": 0.6,
        "minus": 0.6,
        "block": 0,
        "turns": 5.1
      },
      "conditioned": {
        "win": 0.9,
        "pips": 0.6,
        "minus": 0.6,
        "block": 0,
        "turns": 5.1
      },
      "changed": false
    },
    {
      "seed": 39000288,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 1,
        "turns": 7
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 1,
        "turns": 7
      },
      "changed": false
    },
    {
      "seed": 39000292,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 39000294,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 6.5,
        "minus": 0,
        "block": 0,
        "turns": 4.75
      },
      "conditioned": {
        "win": 0.25,
        "pips": 6.5,
        "minus": 0,
        "block": 0,
        "turns": 4.75
      },
      "changed": false
    },
    {
      "seed": 39000295,
      "actions": 5,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000304,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 4,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000308,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 39000312,
      "actions": 4,
      "ui": 3,
      "ci": 3,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 4.75
      },
      "conditioned": {
        "win": 0.25,
        "pips": 5.25,
        "minus": 0,
        "block": 0,
        "turns": 4.75
      },
      "changed": false
    },
    {
      "seed": 39000316,
      "actions": 5,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000319,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.5,
        "pips": 1.25,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 0.5,
        "pips": 1.25,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": true
    },
    {
      "seed": 39000322,
      "actions": 10,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 8,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": true
    },
    {
      "seed": 39000323,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 4
      },
      "conditioned": {
        "win": 0,
        "pips": 4.5,
        "minus": 0,
        "block": 0,
        "turns": 4
      },
      "changed": true
    },
    {
      "seed": 39000324,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000326,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 1,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": false
    },
    {
      "seed": 39000330,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    },
    {
      "seed": 39000334,
      "actions": 3,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "conditioned": {
        "win": 0,
        "pips": 3,
        "minus": 0,
        "block": 0,
        "turns": 2
      },
      "changed": true
    },
    {
      "seed": 39000336,
      "actions": 5,
      "ui": 4,
      "ci": 4,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 4.25,
        "minus": 0,
        "block": 0.25,
        "turns": 5.5
      },
      "conditioned": {
        "win": 0,
        "pips": 4.25,
        "minus": 0,
        "block": 0.25,
        "turns": 5.5
      },
      "changed": false
    },
    {
      "seed": 39000338,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.6666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 6.333333333333333
      },
      "conditioned": {
        "win": 0.6666666666666666,
        "pips": 1.6666666666666667,
        "minus": 0,
        "block": 0,
        "turns": 6.333333333333333
      },
      "changed": false
    },
    {
      "seed": 39000339,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.25,
        "pips": 2.25,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "conditioned": {
        "win": 0.25,
        "pips": 2.25,
        "minus": 0,
        "block": 0,
        "turns": 6.25
      },
      "changed": true
    },
    {
      "seed": 39000340,
      "actions": 10,
      "ui": 2,
      "ci": 2,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "conditioned": {
        "win": 0,
        "pips": 6,
        "minus": 0,
        "block": 0,
        "turns": 7
      },
      "changed": false
    },
    {
      "seed": 39000342,
      "actions": 2,
      "ui": 1,
      "ci": 1,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 11.75,
        "minus": 0,
        "block": 0,
        "turns": 4.25
      },
      "conditioned": {
        "win": 0,
        "pips": 11.75,
        "minus": 0,
        "block": 0,
        "turns": 4.25
      },
      "changed": true
    },
    {
      "seed": 39000343,
      "actions": 3,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "conditioned": {
        "win": 0,
        "pips": 7,
        "minus": 0,
        "block": 0,
        "turns": 3
      },
      "changed": false
    },
    {
      "seed": 39000344,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "conditioned": {
        "win": 0,
        "pips": 2,
        "minus": 0,
        "block": 0,
        "turns": 5
      },
      "changed": true
    },
    {
      "seed": 39000345,
      "actions": 4,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0.75,
        "pips": 0.25,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "conditioned": {
        "win": 0.75,
        "pips": 0.25,
        "minus": 0,
        "block": 0,
        "turns": 6.75
      },
      "changed": true
    },
    {
      "seed": 39000348,
      "actions": 2,
      "ui": 0,
      "ci": 0,
      "regret": 0,
      "pipDifference": 0,
      "uniform": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "conditioned": {
        "win": 0,
        "pips": 5,
        "minus": 0,
        "block": 0,
        "turns": 6
      },
      "changed": true
    }
  ]
}
```

Reproduction:
```js
function experiment(e,p,a,d,rd,s){const start=39000000,N=350,policy="fast-doubles-orbit-v1",rows=[];let worlds=0,accepted=0,rollouts=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){const round=p.simulateSeed(seed);for(const snap of round.eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);if(h.length<3||h.length>6||o.actions.length<2)continue;const acts=o.actions,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);const ok=snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))));const arms=acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),choose);if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===f);return {win,pips:e.pipSum(end.hands[f]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}});vals.push({ok,arms});worlds++;accepted+=+ok;rollouts+=acts.length;}const actual=alloc.findIndex(w=>seats.every((j,k)=>w.hiddenHands[k].map(e.tileKey).sort().join()===st.hands[j].map(e.tileKey).sort().join()));if(actual<0||!vals[actual].ok)throw Error("actual excluded");const stats=v=>acts.map((_,j)=>{let z=v.map(x=>x.arms[j]);return {win:mean(z.map(x=>x.win)),pips:mean(z.map(x=>x.pips)),minus:mean(z.map(x=>+(x.minus<0))),block:mean(z.map(x=>x.block)),turns:mean(z.map(x=>x.turns))}});const u=stats(vals),c=stats(vals.filter(x=>x.ok));const best=z=>z.map((x,j)=>j).sort((i,j)=>z[j].win-z[i].win||z[i].pips-z[j].pips||i-j)[0];const ui=best(u),ci=best(c);rows.push({seed,actions:acts.length,ui,ci,regret:c[ci].win-c[ui].win,pipDifference:c[ui].pips-c[ci].pips,uniform:c[ui],conditioned:c[ci],changed:vals.some(x=>!x.ok)});break;}}return {start,N,positions:rows.length,worlds,accepted,rollouts,changedSupport:rows.filter(x=>x.changed).length,choiceChanges:rows.filter(x=>x.ui!==x.ci).length,strictWinChanges:rows.filter(x=>x.regret>1e-12).length,meanRegret:mean(rows.map(x=>x.regret)),metrics:["uniform","conditioned"].map(k=>Object.fromEntries(["win","pips","minus","block","turns"].map(m=>[m,mean(rows.map(x=>x[k][m]))]))),rows}}
```


## 2026-12-07 15:45 Asia/Baku — minimax win-regret diagnostic

Engine qosha-research-0.5.3 / qosa-1.0.0; isolated V8 adapter, native gates pending. Reused 350 seeds 39000000..39000349, exact pass-conditioned labeled allocations, same position selection as preceding holdout. Policies min-hand-pips-orbit-v1, fast-doubles-orbit-v1. For each action compute maximum across policies of (policy-optimal finish probability minus action finish probability); choose minimum, first action on ties. Block not counted as win; branch unlock, block allocation and loneZero provisional. This is in-sample diagnostic, not prospective performance. Strategy subtotal 15216 unchanged; legacy 180000 separate. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}. Results {"positions":103,"worlds":380,"rollouts":2562,"common":102,"improved":[2,0],"worst":0.25,"exceptions":[{"seed":39000009,"n":4,"robust":0,"picks":[1,0],"worst":0,"baseline":[0.25,0]},{"seed":39000032,"n":4,"robust":0,"picks":[0,1],"worst":0.25,"baseline":[0.25,0.25]},{"seed":39000120,"n":10,"robust":0,"picks":[2,0],"worst":0,"baseline":[0.1,0]}]}. Next: independent seed holdout and pip-aware tie-break; native gates remain priority. No live PWA or Actions changes.


## 2026-12-07 19:54 Asia/Baku — opponent-minus tie-break holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; isolated V8 CommonJS adapter, native gates pending. Exact pass-conditioned labeled allocations, one late position per seed, block not counted as win. Compare minimax win regret then worst mean pips, with and without additional worst opponent-minus probability/severity tie-break. In-sample policy-model diagnostic, not prospective performance. Branch unlock, block allocation and loneZero provisional. Strategy subtotal 15216 unchanged; legacy 180000 separate. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}.

Results:
```json
{
  "start": 42000000,
  "N": 350,
  "policies": [
    "min-hand-pips-orbit-v1",
    "fast-doubles-orbit-v1",
    "closed-branch-control-orbit-v1"
  ],
  "positions": 115,
  "worlds": 484,
  "rollouts": 5178,
  "changed": 0,
  "riskImproved": 0,
  "meanRiskReduction": 0,
  "meanSeverityReduction": 0,
  "rows": [
    {
      "seed": 42000000,
      "worlds": 10,
      "base": {
        "j": 5,
        "regret": 0,
        "pips": 2.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 5,
        "regret": 0,
        "pips": 2.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000002,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000004,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000005,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000008,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000012,
      "worlds": 4,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000016,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000017,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 0.75,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 0.75,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000019,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000026,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000027,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000037,
      "worlds": 3,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 1.6666666666666667,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 1.6666666666666667,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000039,
      "worlds": 6,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000042,
      "worlds": 6,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4.166666666666667,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4.166666666666667,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000044,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000046,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 13,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 13,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000048,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2.25,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2.25,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000051,
      "worlds": 2,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000058,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000072,
      "worlds": 4,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000073,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000075,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5.75,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5.75,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000076,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000077,
      "worlds": 4,
      "base": {
        "j": 5,
        "regret": 0,
        "pips": 4.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 5,
        "regret": 0,
        "pips": 4.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000078,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000081,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.1,
        "severity": 1
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.1,
        "severity": 1
      }
    },
    {
      "seed": 42000084,
      "worlds": 1,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000085,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 13,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 13,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000086,
      "worlds": 1,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000087,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000092,
      "worlds": 6,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1.3333333333333333,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1.3333333333333333,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000097,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000111,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000112,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.1,
        "severity": 1
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.1,
        "severity": 1
      }
    },
    {
      "seed": 42000113,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000118,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2.5,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2.5,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000120,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000122,
      "worlds": 10,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 0.4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 0.4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000125,
      "worlds": 6,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3.6666666666666665,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3.6666666666666665,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000126,
      "worlds": 1,
      "base": {
        "j": 5,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 5,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000127,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000132,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000146,
      "worlds": 6,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000148,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000152,
      "worlds": 10,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3.8,
        "risk": 0.2,
        "severity": 2
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3.8,
        "risk": 0.2,
        "severity": 2
      }
    },
    {
      "seed": 42000153,
      "worlds": 4,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000154,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000159,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000160,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4.4,
        "risk": 0.3,
        "severity": 3
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4.4,
        "risk": 0.3,
        "severity": 3
      }
    },
    {
      "seed": 42000172,
      "worlds": 3,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000174,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2.25,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2.25,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000176,
      "worlds": 10,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 1.6,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 1.6,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000177,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000182,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000184,
      "worlds": 1,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000186,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0.6666666666666666,
        "severity": 6.666666666666667
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0.6666666666666666,
        "severity": 6.666666666666667
      }
    },
    {
      "seed": 42000187,
      "worlds": 10,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 1.3,
        "risk": 0.1,
        "severity": 1
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 1.3,
        "risk": 0.1,
        "severity": 1
      }
    },
    {
      "seed": 42000188,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 1,
        "severity": 10
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 1,
        "severity": 10
      }
    },
    {
      "seed": 42000192,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000194,
      "worlds": 1,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000196,
      "worlds": 10,
      "base": {
        "j": 4,
        "regret": 0,
        "pips": 1.4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 4,
        "regret": 0,
        "pips": 1.4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000199,
      "worlds": 4,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 0.5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000202,
      "worlds": 6,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4.666666666666667,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4.666666666666667,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000206,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000210,
      "worlds": 1,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000218,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3.6,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3.6,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000219,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000222,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000228,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 4.25,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 4.25,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000230,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 1,
        "risk": 0.25,
        "severity": 2.5
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 1,
        "risk": 0.25,
        "severity": 2.5
      }
    },
    {
      "seed": 42000235,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000239,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.3,
        "severity": 3
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0.9,
        "risk": 0.3,
        "severity": 3
      }
    },
    {
      "seed": 42000240,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000241,
      "worlds": 1,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000243,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000244,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000246,
      "worlds": 1,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000248,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000252,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000254,
      "worlds": 1,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000256,
      "worlds": 4,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 14.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 14.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000257,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 1.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 1.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000260,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000262,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3.3333333333333335,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3.3333333333333335,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000263,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000264,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000266,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000271,
      "worlds": 3,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 2,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000274,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 8,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000277,
      "worlds": 2,
      "base": {
        "j": 3,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 3,
        "regret": 0,
        "pips": 6,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000278,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000280,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000283,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000284,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 5.666666666666667,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 5.666666666666667,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000292,
      "worlds": 3,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 9,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000294,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000295,
      "worlds": 4,
      "base": {
        "j": 5,
        "regret": 0,
        "pips": 3.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 5,
        "regret": 0,
        "pips": 3.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000300,
      "worlds": 10,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 8.5,
        "risk": 0.1,
        "severity": 1
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 8.5,
        "risk": 0.1,
        "severity": 1
      }
    },
    {
      "seed": 42000302,
      "worlds": 3,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000304,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 7,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000309,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 6.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 6.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000314,
      "worlds": 10,
      "base": {
        "j": 1,
        "regret": 0.1,
        "pips": 1.6,
        "risk": 0.3,
        "severity": 3
      },
      "anti": {
        "j": 1,
        "regret": 0.1,
        "pips": 1.6,
        "risk": 0.3,
        "severity": 3
      }
    },
    {
      "seed": 42000316,
      "worlds": 4,
      "base": {
        "j": 1,
        "regret": 0,
        "pips": 2,
        "risk": 0.5,
        "severity": 5
      },
      "anti": {
        "j": 1,
        "regret": 0,
        "pips": 2,
        "risk": 0.5,
        "severity": 5
      }
    },
    {
      "seed": 42000317,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000318,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000320,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 1,
        "severity": 10
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 10,
        "risk": 1,
        "severity": 10
      }
    },
    {
      "seed": 42000324,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000325,
      "worlds": 4,
      "base": {
        "j": 4,
        "regret": 0,
        "pips": 0.75,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 4,
        "regret": 0,
        "pips": 0.75,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000328,
      "worlds": 4,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3.5,
        "risk": 0.5,
        "severity": 5
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3.5,
        "risk": 0.5,
        "severity": 5
      }
    },
    {
      "seed": 42000331,
      "worlds": 1,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000337,
      "worlds": 4,
      "base": {
        "j": 2,
        "regret": 0,
        "pips": 3.25,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 2,
        "regret": 0,
        "pips": 3.25,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000338,
      "worlds": 20,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 0,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000341,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000342,
      "worlds": 1,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 3,
        "risk": 0,
        "severity": 0
      }
    },
    {
      "seed": 42000344,
      "worlds": 2,
      "base": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      },
      "anti": {
        "j": 0,
        "regret": 0,
        "pips": 4,
        "risk": 0,
        "severity": 0
      }
    }
  ]
}
```

Reproduction (arguments are exports of the named modules):
```js
function experiment(e,rd,d,s,a,p){const start=42000000,N=350,policies=["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],rows=[];let worlds=0,rollouts=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){for(const snap of p.simulateSeed(seed).eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],acts=d.turnOptions(st.branchState,st.openingState,h,st.stock).actions;if(h.length<3||h.length>6||acts.length<2)continue;const seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);if(!snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t)))))continue;worlds++;vals.push(policies.map(policy=>acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer}));if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");rollouts++;const win=end.outcome.kind==="finish"&&end.outcome.playerIndex===f;return {win:+win,pips:e.pipSum(end.hands[f]),risk:+(end.outcome.kind==="finish"&&!win&&end.outcome.minus<0),severity:end.outcome.kind==="finish"&&!win?-(end.outcome.minus||0):0}})));}if(!vals.length)throw Error("empty");const stats=policies.map((_,k)=>acts.map((_,j)=>Object.fromEntries(["win","pips","risk","severity"].map(m=>[m,mean(vals.map(v=>v[k][j][m]))]))));const scores=acts.map((_,j)=>({j,regret:Math.max(...stats.map(z=>Math.max(...z.map(x=>x.win))-z[j].win)),pips:Math.max(...stats.map(z=>z[j].pips)),risk:Math.max(...stats.map(z=>z[j].risk)),severity:Math.max(...stats.map(z=>z[j].severity))}));const cmp=(x,y)=>x.regret-y.regret||x.pips-y.pips;const base=scores.slice().sort((x,y)=>cmp(x,y)||x.j-y.j)[0],anti=scores.slice().sort((x,y)=>cmp(x,y)||x.risk-y.risk||x.severity-y.severity||x.j-y.j)[0];rows.push({seed,worlds:vals.length,base,anti});break;}}return {start,N,policies,positions:rows.length,worlds,rollouts,changed:rows.filter(x=>x.base.j!==x.anti.j).length,riskImproved:rows.filter(x=>x.anti.risk<x.base.risk).length,meanRiskReduction:mean(rows.map(x=>x.base.risk-x.anti.risk)),meanSeverityReduction:mean(rows.map(x=>x.base.severity-x.anti.severity)),rows}}
```
Next: test anti-minus as a trade-off rather than only a tie-break, with explicit score-context assumptions; native gates remain priority. No live PWA or Actions changes.


## 2026-12-07 20:50 Asia/Baku — anti-minus trade-off diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 module execution, not native gates. Exact pass-conditioned labeled worlds, latest eligible position per seed, focal hand 3–6, >=2 actions; same worlds and policies for all candidates. Minimize worst policy win regret first, then worst mean own pips + weight × worst mean opponent finish-minus magnitude, weights 0, 0.5, 1; action index tie-break. This is a proxy, not match utility: assumes opponent can absorb full minus, ignores score floor and identity; block not counted as finish win. Branch unlock, block allocation and loneZero provisional. Independent seeds 42100000..42100349. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. No live PWA or Actions changes.

```json
{
  "start": 42100000,
  "N": 350,
  "policies": [
    "min-hand-pips-orbit-v1",
    "fast-doubles-orbit-v1",
    "closed-branch-control-orbit-v1"
  ],
  "positions": 131,
  "worlds": 523,
  "rollouts": 5499,
  "comparisons": {
    "half": {
      "changed": 0,
      "meanPipCost": 0,
      "meanSeverityReduction": 0,
      "examples": []
    },
    "full": {
      "changed": 0,
      "meanPipCost": 0,
      "meanSeverityReduction": 0,
      "examples": []
    }
  }
}
```

Next: test score-floor-aware opponent minus by seat and actual score scenarios; native gates remain priority.


## 2026-12-07 21:46 Asia/Baku — score-floor-aware finish proxy

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 CommonJS execution, native gates not run. Latest eligible position per independent seed, exact pass-conditioned labeled worlds, identical worlds and continuation policies across candidates. Score contexts are focal/clockwise/other; minimize worst-policy finish-win regret, then worst-policy mean own remainder minus own realizable finish bonus plus opponent realizable finish bonus, each capped at current score. This is a declared proxy, not match ranking; ignores opponent remaining pips, bust and block allocation. Branch unlock, block allocation and loneZero remain provisional. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. No live PWA or Actions changes.

```json
{
  "start": 42200000,
  "N": 350,
  "policies": [
    "min-hand-pips-orbit-v1",
    "fast-doubles-orbit-v1",
    "closed-branch-control-orbit-v1"
  ],
  "contexts": [
    [
      0,
      0,
      0
    ],
    [
      50,
      5,
      80
    ],
    [
      50,
      80,
      5
    ],
    [
      95,
      40,
      40
    ]
  ],
  "positions": 109,
  "worlds": 422,
  "rollouts": 4359,
  "summary": [
    {
      "changed": 0,
      "meanProxyGain": 0,
      "meanPipCost": 0,
      "examples": []
    },
    {
      "changed": 0,
      "meanProxyGain": 0,
      "meanPipCost": 0,
      "examples": []
    },
    {
      "changed": 0,
      "meanProxyGain": 0,
      "meanPipCost": 0,
      "examples": []
    },
    {
      "changed": 0,
      "meanProxyGain": 0,
      "meanPipCost": 0,
      "examples": []
    }
  ]
}
```

Reproduction (module exports in order engine, round-driver, turn-dispatcher, strategy-runner, hidden-world-enumeration, pass-history-conditioned-support):
```js
function run(e,rd,d,s,a,p){const start=42200000,N=350,policies=["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],contexts=[[0,0,0],[50,5,80],[50,80,5],[95,40,40]],rows=[];let worlds=0,rollouts=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){for(const snap of p.simulateSeed(seed).eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],acts=d.turnOptions(st.branchState,st.openingState,h,st.stock).actions;if(h.length<3||h.length>6||acts.length<2)continue;const seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);if(!snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t)))))continue;worlds++;vals.push(policies.map(policy=>acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer}));if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");rollouts++;const winner=end.outcome.kind==="finish"?end.outcome.playerIndex:-1;return {win:+(winner===f),pips:e.pipSum(end.hands[f]),winner,minus:winner<0?0:-(end.outcome.minus||0)}})));}if(!vals.length)throw Error("empty");const scores=acts.map((_,j)=>{const z=policies.map((_,k)=>vals.map(v=>v[k][j]));return {j,regret:Math.max(...z.map((v,k)=>Math.max(...acts.map((_,l)=>mean(vals.map(w=>w[k][l].win))))-mean(v.map(x=>x.win)))),pips:Math.max(...z.map(v=>mean(v.map(x=>x.pips)))),cost:contexts.map(c=>Math.max(...z.map(v=>mean(v.map(x=>x.pips+(x.winner===f?-Math.min(c[0],x.minus):x.winner===seats[0]?Math.min(c[1],x.minus):x.winner===seats[1]?Math.min(c[2],x.minus):0))))))}});const base=scores.slice().sort((x,y)=>x.regret-y.regret||x.pips-y.pips||x.j-y.j)[0];const picks=contexts.map((_,k)=>scores.slice().sort((x,y)=>x.regret-y.regret||x.cost[k]-y.cost[k]||x.j-y.j)[0]);rows.push({seed,base,picks});break;}}return {start,N,policies,contexts,positions:rows.length,worlds,rollouts,summary:contexts.map((_,k)=>({changed:rows.filter(x=>x.base.j!==x.picks[k].j).length,meanProxyGain:mean(rows.map(x=>x.base.cost[k]-x.picks[k].cost[k])),meanPipCost:mean(rows.map(x=>x.picks[k].pips-x.base.pips)),examples:rows.filter(x=>x.base.j!==x.picks[k].j).slice(0,5)}))}}
```
Next: evaluate score-context effects with explicit finish-only score-event order sensitivity; native validation remains priority.


## 2026-12-07 22:51 Asia/Baku — bust-first conservative diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 execution, not native gates. Same exact pass-conditioned labeled worlds and continuation policies across actions; latest eligible position per independent seed. Compare baseline minimax finish-win regret then pips with bust-first selection: worst policy mean of worst of six sequential PWA v16 score-entry orders. Block unscored; pessimistically count as risk 1, so risk is an upper-bound proxy, not actual bust probability. Finish scoring mapping provisional; branch unlock, block allocation and loneZero unresolved. orderSensitive counts rollout-context pairs, not independent deals. Recent strategy subtotal 15216 unchanged; legacy 180000 separate. No live PWA or Actions changes.

```json
{
  "result": {
    "start": 42300000,
    "N": 350,
    "policies": [
      "min-hand-pips-orbit-v1",
      "fast-doubles-orbit-v1",
      "closed-branch-control-orbit-v1"
    ],
    "contexts": [
      [
        95,
        40,
        40
      ],
      [
        40,
        95,
        40
      ],
      [
        40,
        40,
        95
      ],
      [
        95,
        95,
        95
      ]
    ],
    "positions": 110,
    "worlds": 469,
    "rollouts": 5688,
    "blocks": 45,
    "orderSensitive": 525,
    "summary": [
      {
        "changed": 7,
        "meanRiskReduction": 0.02272727272727273,
        "meanRegretCost": 0.01575757575757576,
        "examples": [
          {
            "seed": 42300038,
            "base": {
              "j": 1,
              "regret": 0,
              "pips": 5.333333333333333,
              "risk": [
                0.6666666666666666,
                0.3333333333333333,
                0.3333333333333333,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              }
            ]
          },
          {
            "seed": 42300108,
            "base": {
              "j": 0,
              "regret": 0.09999999999999998,
              "pips": 2.2,
              "risk": [
                0.1,
                0,
                0,
                0.1
              ]
            },
            "picks": [
              {
                "j": 1,
                "regret": 0.10000000000000003,
                "pips": 1.4,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              },
              {
                "j": 0,
                "regret": 0.09999999999999998,
                "pips": 2.2,
                "risk": [
                  0.1,
                  0,
                  0,
                  0.1
                ]
              },
              {
                "j": 0,
                "regret": 0.09999999999999998,
                "pips": 2.2,
                "risk": [
                  0.1,
                  0,
                  0,
                  0.1
                ]
              },
              {
                "j": 1,
                "regret": 0.10000000000000003,
                "pips": 1.4,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          },
          {
            "seed": 42300199,
            "base": {
              "j": 4,
              "regret": 0,
              "pips": 3.25,
              "risk": [
                0.5,
                0,
                0,
                0.5
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.25,
                "pips": 5,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              },
              {
                "j": 4,
                "regret": 0,
                "pips": 3.25,
                "risk": [
                  0.5,
                  0,
                  0,
                  0.5
                ]
              },
              {
                "j": 4,
                "regret": 0,
                "pips": 3.25,
                "risk": [
                  0.5,
                  0,
                  0,
                  0.5
                ]
              },
              {
                "j": 0,
                "regret": 0.25,
                "pips": 5,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        ]
      },
      {
        "changed": 2,
        "meanRiskReduction": 0.00909090909090909,
        "meanRegretCost": 0.0030303030303030303,
        "examples": [
          {
            "seed": 42300038,
            "base": {
              "j": 1,
              "regret": 0,
              "pips": 5.333333333333333,
              "risk": [
                0.6666666666666666,
                0.3333333333333333,
                0.3333333333333333,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              }
            ]
          },
          {
            "seed": 42300236,
            "base": {
              "j": 2,
              "regret": 0,
              "pips": 3,
              "risk": [
                0.6666666666666666,
                0.6666666666666666,
                0.6666666666666666,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 2,
                "regret": 0,
                "pips": 3,
                "risk": [
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666
                ]
              },
              {
                "j": 5,
                "regret": 0,
                "pips": 5.666666666666667,
                "risk": [
                  0.6666666666666666,
                  0,
                  0,
                  0.6666666666666666
                ]
              },
              {
                "j": 5,
                "regret": 0,
                "pips": 5.666666666666667,
                "risk": [
                  0.6666666666666666,
                  0,
                  0,
                  0.6666666666666666
                ]
              },
              {
                "j": 2,
                "regret": 0,
                "pips": 3,
                "risk": [
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666
                ]
              }
            ]
          }
        ]
      },
      {
        "changed": 2,
        "meanRiskReduction": 0.00909090909090909,
        "meanRegretCost": 0.0030303030303030303,
        "examples": [
          {
            "seed": 42300038,
            "base": {
              "j": 1,
              "regret": 0,
              "pips": 5.333333333333333,
              "risk": [
                0.6666666666666666,
                0.3333333333333333,
                0.3333333333333333,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              }
            ]
          },
          {
            "seed": 42300236,
            "base": {
              "j": 2,
              "regret": 0,
              "pips": 3,
              "risk": [
                0.6666666666666666,
                0.6666666666666666,
                0.6666666666666666,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 2,
                "regret": 0,
                "pips": 3,
                "risk": [
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666
                ]
              },
              {
                "j": 5,
                "regret": 0,
                "pips": 5.666666666666667,
                "risk": [
                  0.6666666666666666,
                  0,
                  0,
                  0.6666666666666666
                ]
              },
              {
                "j": 5,
                "regret": 0,
                "pips": 5.666666666666667,
                "risk": [
                  0.6666666666666666,
                  0,
                  0,
                  0.6666666666666666
                ]
              },
              {
                "j": 2,
                "regret": 0,
                "pips": 3,
                "risk": [
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666,
                  0.6666666666666666
                ]
              }
            ]
          }
        ]
      },
      {
        "changed": 7,
        "meanRiskReduction": 0.02272727272727273,
        "meanRegretCost": 0.01575757575757576,
        "examples": [
          {
            "seed": 42300038,
            "base": {
              "j": 1,
              "regret": 0,
              "pips": 5.333333333333333,
              "risk": [
                0.6666666666666666,
                0.3333333333333333,
                0.3333333333333333,
                0.6666666666666666
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              },
              {
                "j": 0,
                "regret": 0.3333333333333333,
                "pips": 3.3333333333333335,
                "risk": [
                  0.16666666666666666,
                  0,
                  0,
                  0.16666666666666666
                ]
              }
            ]
          },
          {
            "seed": 42300108,
            "base": {
              "j": 0,
              "regret": 0.09999999999999998,
              "pips": 2.2,
              "risk": [
                0.1,
                0,
                0,
                0.1
              ]
            },
            "picks": [
              {
                "j": 1,
                "regret": 0.10000000000000003,
                "pips": 1.4,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              },
              {
                "j": 0,
                "regret": 0.09999999999999998,
                "pips": 2.2,
                "risk": [
                  0.1,
                  0,
                  0,
                  0.1
                ]
              },
              {
                "j": 0,
                "regret": 0.09999999999999998,
                "pips": 2.2,
                "risk": [
                  0.1,
                  0,
                  0,
                  0.1
                ]
              },
              {
                "j": 1,
                "regret": 0.10000000000000003,
                "pips": 1.4,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          },
          {
            "seed": 42300199,
            "base": {
              "j": 4,
              "regret": 0,
              "pips": 3.25,
              "risk": [
                0.5,
                0,
                0,
                0.5
              ]
            },
            "picks": [
              {
                "j": 0,
                "regret": 0.25,
                "pips": 5,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              },
              {
                "j": 4,
                "regret": 0,
                "pips": 3.25,
                "risk": [
                  0.5,
                  0,
                  0,
                  0.5
                ]
              },
              {
                "j": 4,
                "regret": 0,
                "pips": 3.25,
                "risk": [
                  0.5,
                  0,
                  0,
                  0.5
                ]
              },
              {
                "j": 0,
                "regret": 0.25,
                "pips": 5,
                "risk": [
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "blobs": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "strategy-runner": "511e02ea7b3d33c34c04457a21e3c1b82706b07c",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "hidden-world-enumeration": "9227b23653cf34e56d93f442a692f52c60b33039",
    "pass-history-conditioned-support": "3355d3294c6fca8c586efada4487b3ba748a8749",
    "finish-score-match-integration-v16": "b6dd80cb2df07cea22b93220dd05f54b3c320682",
    "finish-score-match-integration": "c65202f6efa9d13fc41cbddffa9ed2134f53dd23",
    "match-scoring": "8e91a87672cca56d65fa6ac6e07d4eb3589d019b",
    "match-scoring-v16": "d6512c3fa683db5df7cdff53f57246a82788b093"
  }
}
```

Reproduction (module exports engine, round-driver, turn-dispatcher, strategy-runner, hidden-world-enumeration, pass-history-conditioned-support, finish-score-match-integration-v16):
```js
function(e,rd,d,s,a,p,m){const start=42300000,N=350,policies=["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],contexts=[[95,40,40],[40,95,40],[40,40,95],[95,95,95]],orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rows=[];let worlds=0,rollouts=0,blocks=0,orderSensitive=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){for(const snap of p.simulateSeed(seed).eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],acts=d.turnOptions(st.branchState,st.openingState,h,st.stock).actions;if(h.length<3||h.length>6||acts.length<2)continue;const seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0}),vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);if(!snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t)))))continue;worlds++;vals.push(policies.map(policy=>acts.map(act=>{const end=rd.runRound(rd.stepRound(world,()=>act),(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer}));if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");rollouts++;blocks+=+(end.outcome.kind==="block");const risks=contexts.map(c=>{if(end.outcome.kind==="block")return null;const entities=st.hands.map((_,i)=>({id:String(i),score:c[[f,...seats].indexOf(i)],exploded:false}));const b=orders.map(seatOrder=>+m.applyFinishOutcomeToMatch(entities,end.outcome,{seatOrder}).entities[f].exploded);orderSensitive+=+(Math.min(...b)!==Math.max(...b));return Math.max(...b)});return {win:+(end.outcome.kind==="finish"&&end.outcome.playerIndex===f),pips:e.pipSum(end.hands[f]),risks}})));}if(!vals.length)throw Error("empty");const scores=acts.map((_,j)=>{const z=policies.map((_,k)=>vals.map(v=>v[k][j]));return {j,regret:Math.max(...z.map((v,k)=>Math.max(...acts.map((_,l)=>mean(vals.map(w=>w[k][l].win))))-mean(v.map(x=>x.win)))),pips:Math.max(...z.map(v=>mean(v.map(x=>x.pips)))),risk:contexts.map((_,k)=>Math.max(...z.map(v=>mean(v.map(x=>x.risks[k]??1)))))}});const base=scores.slice().sort((x,y)=>x.regret-y.regret||x.pips-y.pips||x.j-y.j)[0];const picks=contexts.map((_,k)=>scores.slice().sort((x,y)=>x.risk[k]-y.risk[k]||x.regret-y.regret||x.pips-y.pips||x.j-y.j)[0]);rows.push({seed,base,picks});break;}}return {start,N,policies,contexts,positions:rows.length,worlds,rollouts,blocks,orderSensitive,summary:contexts.map((_,k)=>({changed:rows.filter(x=>x.base.j!==x.picks[k].j).length,meanRiskReduction:mean(rows.map(x=>x.base.risk[k]-x.picks[k].risk[k])),meanRegretCost:mean(rows.map(x=>x.picks[k].regret-x.base.regret)),examples:rows.filter(x=>x.base.j!==x.picks[k].j).slice(0,3)}))}}
```
Next: separate block uncertainty bounds from bust risk, and prioritize native checkout validation.

## 2026-12-08 05:51 Asia/Baku — hidden hand order metamorphic diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Actual fetched modules executed in isolated V8 CommonJS adapter, not native gates. 200 generation seeds 43100000..43100199; 63 selected positions, 275 exact pass-conditioned labeled allocations, 12,672 continuations (3,168 baseline + 9,504 reversed-hand variants), 9,504 comparisons, zero mismatches. Policies min-hand-pips-orbit-v1, fast-doubles-orbit-v1, closed-branch-control-orbit-v1. For each action and policy reverse either or both hidden hands, keeping focal hand/action fixed. Compare terminal outcome (including minus and remainders), turns, sorted seat hands, opening and labeled branch state. This tests reversal only, not all permutations or intermediate trajectories; no new strategy cohort or separate win/median/block/double/regret estimates. Existing strategy subtotal 15,216, historical 180,000 separate. Branch unlock, block allocation and loneZero remain provisional. Native gates not executed. Next: test cyclic rotations and intermediate trajectory invariance, then native validation.

Reproduction: use the same module loading and pass-conditioned selection as previous exact diagnostics; source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203, turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, strategy-runner 511e02ea7b3d33c34c04457a21e3c1b82706b07c, hidden-world-enumeration 9227b23653cf34e56d93f442a692f52c60b33039, pass-history-conditioned-support 3355d3294c6fca8c586efada4487b3ba748a8749, initializer 2fad29e516454580ec9a06115354e9866f3096e6, turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18.
For each seed use latest eligible snapshot with focal hand length 3..6 and >=2 actions. Enumerate hidden hands from deck minus played and focal stones, stock size zero, reject any reconstructed pass-time hand containing a forbiddenGlobal tile. For each accepted world, action and policy, run stepRound(world,()=>act) then runRound with chooseBy(policy,opts,{seed,state,turns:state.turns,player:state.currentPlayer}). Repeat after reversing hidden seat (f+1)%3, (f+2)%3, and both. Signature JSON.stringify([outcome,turns,hands.map(h=>h.map(tileKey).sort()),openingState,branchState]). No live PWA or Actions changes.


## 2026-12-08 07:47 Asia/Baku — cyclic hidden-hand trajectory diagnostic

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution, not native gates. {"start":43200000,"N":200,"policies":["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],"positions":66,"worlds":284,"rollouts":11904,"checks":8928,"steps":62240,"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}}. Zero trajectory mismatches. Same selection and exact pass-conditioned allocations as 05:51 diagnostic, disjoint seeds. For each candidate and policy, rotate either hidden hand left by one or both, compare every post-action state through terminal: outcome, turns, currentPlayer, consecutivePasses, sorted seat hands, stock, openingState and branchState. Focal hand fixed at initial decision. No new strategy cohort or win/median/block/minus/regret estimates; 15,216 recent strategy simulations and legacy 180,000 separate. Branch unlock, block allocation and loneZero provisional. Next: native checkout and formal gates; do not treat this narrow permutation check as full validation. No live PWA or Actions changes.


## 2026-12-08 08:49 Asia/Baku — isolated formal scoring and legality suite replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed fetched suite modules in isolated V8 CommonJS adapter with limited custom assertion shim (not native Node assert; deep equality normalizes object keys and Sets). Results and exact source blobs: `{"results":{"score-minus-regression":{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"minusCases":8,"floorCases":4,"terminalCases":3,"minusValues":[-10,-20,-30,-40],"blockWinner":"unassigned/provisional"},"pure-scoring-exhaustive-test":{"passed":true,"schema":"qosha-pure-scoring-exhaustive/v1","engine":"qosha-research-0.5.3","minusCases":98,"nonDoubleCases":7609,"floorCases":11211,"deals":0,"seeds":[],"strategies":[],"limitation":"Pure arithmetic only; no branch legality, block allocation, or physical score-event order is inferred."},"block-boundary-regression":{"passed":true,"schema":"qosha-block-boundary-regression/v1","engine":"qosha-research-0.5.3","deals":0,"playersChecked":[3,5],"checks":41,"blockWinner":"unassigned","limitation":"coded pass threshold and pip remainders only; no physical block winner/tie/scoring authentication"},"four-branch-lock-kernel-test":{"error":"TypeError: load(...).run is not a function"},"draw-enabled-action-contract-test":{"error":"TypeError: load(...).run is not a function"},"mixed-finish-exhaustive-contract-test":{"error":"TypeError: load(...).run is not a function"},"illegal-action-regression":{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"negativeCases":8,"positiveControls":1,"limitation":"constructed states; provisional branch-opening rules; no stochastic strategy result"},"terminal-minus-integration-test":{"passed":true,"engine":"qosha-research-0.5.3","deals":0,"terminalFixtures":5,"verifiedTerminalActions":35,"nonTerminalPrefixFixtures":1,"minusValues":[-10,-20,-30,-40],"limitation":"constructed states; branch-opening interpretation provisional"}},"blobs":{"score-minus-regression":"8e6651e5fcdeba26a0fb483538858bf59564eaad","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","pure-scoring-exhaustive-test":"f069c3551ecd5a29822cdbc7a5e2bf84f81df609","block-boundary-regression":"d78559079465de940204b607adbdd281487772cc","four-branch-lock-kernel-test":"c06fc39a13babd0dc70baa6ed217d92a094bac64","draw-enabled-action-contract-test":"dac6e9287518edefdc9e633e0cfd097e85cb58fb","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","mixed-finish-exhaustive-contract-test":"8aac88af43ce20af7ae1e4d183acb1b345e9c7bf","illegal-action-regression":"6ff165e1943acce3bdd2ff5282ea50d51846f251","terminal-minus-integration-test":"e0240f0da69fa9f3a0508332e70a72ba9e316a19"}}`. Zero new strategy deals, no new seed set or policies, no new win/pips/round/block/minus/regret estimates. Recent strategy subtotal 15,216; legacy 180,000 separate. This is partial suite execution only; native preflight and gates remain unverified. Branch unlock, block allocation and loneZero remain provisional. Next: native checkout and full gates; investigate any adapter failures before interpreting them as engine defects. No live PWA or Actions changes.


## 2026-12-08 09:46 Asia/Baku — repair isolated suite invocation

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Replayed the three suites whose previous adapter incorrectly invoked .run instead of their exported .test. Actual results and source blobs: `{"results":{"four-branch-lock-kernel-test":{"passed":true,"fullSequences":24,"minus":-40,"scope":"kernel only, real four-branch semantics provisional"},"draw-enabled-action-contract-test":{"passed":true,"assertions":71,"fixtures":["no draw when an in-hand action exists","draw enables ordinary single","draw enables double-sequence action","draw enables mixed finish","round-driver finish/pass integration","draw-and-pass retains unplayable tile","pass counter reset/increment and finish precedence"],"deals":0,"seeds":null,"scope":"qosa-1.0.0 coded-model integration contract; physical branch/opening semantics remain provisional"},"mixed-finish-exhaustive-contract-test":{"passed":true,"assertions":1095,"mixedFinishPermutations":33,"doubleCounts":[1,2,3,4],"scoreFloorPairs":408,"negativeFixtures":3,"scope":"qosa-1.0.0 coded-model implementation contract only; physical branch and scoring semantics remain unauthenticated"}},"blobs":{"four-branch-lock-kernel-test":"c06fc39a13babd0dc70baa6ed217d92a094bac64","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","draw-enabled-action-contract-test":"dac6e9287518edefdc9e633e0cfd097e85cb58fb","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","mixed-finish-exhaustive-contract-test":"8aac88af43ce20af7ae1e4d183acb1b345e9c7bf"}}`. V8 CommonJS adapter with strict equality, truthiness and JSON structural equality for arrays; not native Node gates. Zero new deals, seeds, policies or strategy metrics. Recent strategy subtotal 15,216; legacy 180,000 separate. Branch unlock, block allocation and loneZero remain provisional. Next: complete native checkout/preflight and both gates; no live PWA or Actions changes.


## 2026-12-08 17:45 Asia/Baku — pass-conditioned action selection holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Actual fetched CommonJS modules in isolated V8, not native gates. {"start":44500000,"N":180,"policy":"min-hand-pips-orbit-v1","positions":103,"raw":375,"accepted":246,"rollouts":1119,"changed":3,"improved":0,"meanConditionalWinGain":0,"blocks":25,"examples":[],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}}

Reproduction: for each seed take latest eligible snapshot from simulateSeed; enumerate all labeled hidden allocations of deck minus focal hand and played stones, stock zero. For each candidate run stepRound then runRound with min-hand-pips-orbit-v1 on all seats. Compare uniform raw support versus support filtered by every pass-time hand avoiding forbiddenGlobal; rank by finish-win count descending, terminal focal pip sum ascending, then action index. Evaluate both picks on filtered support. Blocks count as no finish win, not losses in a scored match. In-sample exact model comparison, not independent opponent validation; branch unlock, block allocation and loneZero provisional. No new strategy tournament; subtotal 15,216, legacy 180,000 separate. Next: repeat with multiple continuation policies and report action-orbit rather than labeled-action changes. Native validation still pending. No live PWA or Actions changes.


## 2026-12-08 18:46 Asia/Baku — multi-policy pass-conditioned holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution, not native gates. {"start":44600000,"N":180,"positions":92,"raw":325,"accepted":217,"rollouts":2586,"blocks":21,"summary":[{"policy":"min-hand-pips-orbit-v1","changed":1,"improved":0,"winGain":0,"pipGain":0.03260869565217391},{"policy":"fast-doubles-orbit-v1","changed":1,"improved":0,"winGain":0,"pipGain":0.03260869565217391},{"policy":"closed-branch-control-orbit-v1","changed":1,"improved":0,"winGain":0,"pipGain":0.03260869565217391}],"blobs":{"pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}}

Reproduction: same latest eligible snapshot, exact labeled allocation and pass-time filter as 17:45, on disjoint seeds above; for each candidate repeat with each listed policy on all seats. Rank by mean finish win descending, mean focal terminal pips ascending, then labeled action index. Compare raw-support and filtered-support picks on filtered support. Changes are labeled actions, not action orbits; blocks counted as no finish win, not scored losses. Gains are position-weighted, in-sample model comparisons, not independent opponent validation. No new strategy tournament; subtotal 15,216, legacy 180,000 separate. Branch unlock, block allocation and loneZero provisional. Next: canonical action-orbit comparison and native checkout gates. No live PWA or Actions changes.


## 2026-12-08 21:55 Asia/Baku — action-orbit continuation equivalence

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Fetched CommonJS modules executed in isolated V8, not native Node gates. {"start":44700000,"N":250,"policies":["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],"positions":103,"worlds":305,"pairs":1605,"rollouts":2877,"mismatches":0,"examples":[],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}}.

Reproduction: for each seed select latest eligible snapshot with duplicate strategy-runner.orbitKey actions; enumerate exact labeled allocations of deck minus focal and played stones, stock zero; filter by reconstructed pass-time forbiddenGlobal constraints. For each duplicate group and policy run each action on identical worlds using stepRound then runRound with chooseBy(policy,opts,{seed,state,turns:state.turns,player:state.currentPlayer}). Compare terminal outcome, turns, sorted hands by seat and sorted branch [active,end] pairs, against first action in group. Narrow model diagnostic, not proof for all positions or physical rules. No new strategy tournament; subtotal 15,216, legacy 180,000 separate. Native checkout still blocked by DNS; branch unlock, block allocation and loneZero provisional. Next: investigate mismatches if any, otherwise compare pass-conditioned selection at orbit level on fresh seeds and complete native gates. No live PWA or Actions changes.


## 2026-12-08 23:49 Asia/Baku — pass-conditioned orbit selection holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Actual fetched modules in isolated V8, not native gates. {"start":44800000,"N":240,"positions":92,"raw":360,"accepted":246,"rollouts":2562,"blocks":180,"summary":[{"policy":"min-hand-pips-orbit-v1","changed":4,"winGain":0.005434782608695652,"pipGain":0.06630434782608695,"minusGain":0},{"policy":"fast-doubles-orbit-v1","changed":4,"winGain":0.005434782608695652,"pipGain":0.06630434782608695,"minusGain":0},{"policy":"closed-branch-control-orbit-v1","changed":4,"winGain":0.005434782608695652,"pipGain":0.06630434782608695,"minusGain":0}],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}}.

Reproduction: latest eligible snapshot per seed; group actions by strategy-runner.orbitKey, retain last representative, sort keys lexically via localeCompare, skip positions with fewer than two orbits. Enumerate exact labeled hidden allocations, stock zero, filter by passTimeHand and forbiddenGlobal. Roll out each representative under each listed all-seat policy using stepRound then runRound and chooseBy with seed/state/turns/player. Rank by finish wins descending, terminal focal pips ascending, focal finish-minus magnitude descending, then sorted orbit index. Compare raw and filtered picks on filtered support; gains are position-weighted. Blocks count as no finish win, not scored losses. In-sample model diagnostic, not independent opponent validation. No new strategy tournament; subtotal 15,216, legacy 180,000 separate. Branch unlock, block allocation and loneZero provisional. Next: native checkout gates and earlier-position pass-conditioned sampling with larger hidden hands; no live PWA or Actions changes.


## 2026-12-09 00:46 Asia/Baku — earlier pass-conditioned orbit selection

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 actual fetched modules, native checkout still DNS blocked. Seeds 44900000..44900099, 100 deals, 40 eligible positions, 5044 exact labeled worlds, 1972 compatible (60.90% excluded), 16726 candidate rollouts, 71 blocks, zero actual allocations excluded. All-seat min-hand-pips-orbit-v1 continuation. 8/40 choices changed; position-weighted finish-win gain 0.2083333333/40 = 0.52 percentage points; pip reduction 0.694047619/40 = 0.01735. No minus tie-break or minus-risk measurement this run; blocks count as no finish win. In-sample posterior selection, not independent validation or causal evidence of real-game improvement.

Reproduce previous orbit selection protocol with these changes: in pass-history-conditioned-support.js simulateSeed replace opponents.every(n => n <= 3) with opponents.every(n => n <= 5) && opponents.some(n => n >= 4); select FIRST eligible snapshot with >=2 distinct strategy-runner.orbitKey actions. Enumerate exact worlds (no sampling), use last representative per orbit sorted localeCompare; filter all passes by passTimeHand and forbiddenGlobal, verify actual world survives. Rank by finish wins, then lowest focal terminal pips, then orbit index. Same continuation seed for all candidates. Blobs in order engine, round-driver, turn-dispatcher, strategy-runner, hidden-world-enumeration, pass-history-conditioned-support, initializer, turn-kernel: 82e5bd544a57683d5b4f7812beb2d4abf80da894, fbaad78865adbddde1ea6651e6a501dc0bde3203, 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, 511e02ea7b3d33c34c04457a21e3c1b82706b07c, 9227b23653cf34e56d93f442a692f52c60b33039, 3355d3294c6fca8c586efada4487b3ba748a8749, 2fad29e516454580ec9a06115354e9866f3096e6, 94657896e1f8e471ceb2e9a65d1842b6102dff18. No new tournament; subtotal 15,216, legacy 180,000 separate. Branch unlock, block allocation and loneZero provisional. Next: independent held-out hidden-world evaluation of raw versus conditioned selection, with multiple opponent policies; native gates remain priority. No live PWA or Actions changes.


## 2026-12-09 02:46 Asia/Baku — held-out pass-conditioned selection

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Native git DNS still fails; actual eight fetched CommonJS modules executed in isolated V8, same blob identities as 00:46 entry. Seeds 45000000..45000059, 60 deals, 17 positions, 2268 raw allocations, 1166 compatible, zero actual exclusions, 37275 candidate rollouts (including repeated evaluation). No new tournament; subtotal 15,216, legacy 180,000 separate.

Reproduction: modify simulateSeed eligibility exactly as 00:46; first eligible snapshot with >=2 strategy-runner.orbitKey groups, last representative per group, localeCompare sorted keys. Enumerate exact labeled allocations from deck minus played and focal hand. Filter by passTimeHand and forbiddenGlobal for every pass. Skip positions with fewer than four compatible worlds (none skipped). Rank raw worlds by engine.mixSeed32((seed ^ original enumeration index) >>> 0), ascending; hold out even-indexed compatible worlds in ranked order, train raw on all remaining worlds, train conditioned on compatible subset of same remaining worlds. For each all-seat policy below, clone state, replace hidden hands in clockwise order, stepRound with candidate, runRound with chooseBy(policy,opts,{state,seed,turns:state.turns,player:state.currentPlayer}). Rank training candidates by finish win descending, focal terminal pips ascending, orbit index ascending. Evaluate both selected moves on identical held-out compatible worlds. Position-weighted sums (divide by 17 for mean), positive gain favors conditioning:

| Policy | Changed | Win gain sum | Pip reduction sum | Opponent minus-risk reduction sum | Block rollouts |
|---|---:|---:|---:|---:|---:|
| min-hand-pips-orbit-v1 | 7 | -0.3738095238 | 1.8369047619 | 0.3095238095 | 80 |
| fast-doubles-orbit-v1 | 6 | -0.2349206349 | 1.3119047619 | -0.3650793651 | 83 |
| moderate-double-hold-orbit-v1 | 6 | -0.3738095238 | 1.8369047619 | 0.3095238095 | 85 |

Conditioning reduced held-out finish-win rate by 1.38–2.20 percentage points, while reducing mean remainder by 0.077–0.108 pips. No reliable improvement: only 17 positions, compatible training support smaller than raw, all-seat policies evaluated separately, not independent human traces; held-out allocations within same position are not independent deals. Blocks count as no finish win, not scored losses. Opponent minus risk means any other seat finishing with negative minus. No first-place/block allocation claim, branch unlock and loneZero provisional. Next: repeat with equal training sample sizes and multiple deterministic split salts on fresh seeds; report position-cluster uncertainty and compare mixed opponent policies. Native gates remain priority. No live PWA or Actions changes.


## 2026-12-09 03:51 Asia/Baku — equal-budget pass conditioning holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 actual fetched modules, not native gates. Seeds 45100000..45100079. Results: `{"deals":80,"positions":24,"raw":3676,"compatible":1498,"rollouts":10915,"blocks":141,"skipped":1,"rows":[{"seed":45100004,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100005,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100008,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100015,"gains":[[0,0,0,0],[1,0.09090909090909094,0.6363636363636364,0],[1,0.2727272727272727,1.9090909090909092,0]]},{"seed":45100020,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100022,"gains":[[1,-0.07936507936507936,-0.9999999999999999,0.031746031746031744],[1,-0.047619047619047616,-1.0476190476190477,0.031746031746031744],[0,0,0,0]]},{"seed":45100024,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100026,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100030,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100031,"gains":[[0,0,0,0],[1,0,0,0],[0,0,0,0]]},{"seed":45100035,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100036,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100037,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100040,"gains":[[1,0.07142857142857142,0.8214285714285712,0.03571428571428571],[1,0.035714285714285726,0.6071428571428572,0.07142857142857142],[1,0.07142857142857142,0.4642857142857144,0.03571428571428571]]},{"seed":45100042,"gains":[[1,0.3333333333333333,0.6666666666666667,1],[1,0,0,0.3333333333333333],[0,0,0,0]]},{"seed":45100049,"gains":[[1,0,-0.7142857142857144,-0.10714285714285712],[1,-0.03571428571428571,2.321428571428571,0.17857142857142858],[1,0,-1,0.035714285714285726]]},{"seed":45100053,"gains":[[0,0,0,0],[1,0.36363636363636365,1.272727272727273,0],[0,0,0,0]]},{"seed":45100054,"gains":[[0,0,0,0],[1,0,0,0],[0,0,0,0]]},{"seed":45100056,"gains":[[0,0,0,0],[1,0,0.375,0],[1,0,-1.625,0]]},{"seed":45100062,"gains":[[1,-0.33333333333333337,-2,0],[1,0.33333333333333337,2.3333333333333335,0],[1,0.33333333333333337,2.3333333333333335,0]]},{"seed":45100071,"gains":[[0,0,0,0],[1,-0.3636363636363637,-2.6363636363636362,0],[0,0,0,0]]},{"seed":45100075,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100076,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45100079,"gains":[[0,0,0,0],[1,0.18181818181818182,0.9090909090909092,0],[1,0.2727272727272727,0.2727272727272727,0]]}],"summary":[{"mean":0.3194444444444444,"se":0.07634770519164319},{"mean":0.02084335417668751,"se":0.012537994044559705},{"mean":0.06804653679653681,"se":0.08114079356173726},{"mean":0.02287257495590829,"se":0.018502161617097158}],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"},"policies":["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","moderate-double-hold-orbit-v1"]}`.

Reproduce 02:46 eligibility and orbit representatives. Mixed continuation policies by clockwise relative seat: focal min-hand-pips, next fast-doubles, last moderate-double-hold (all orbit-v1). Cache candidate outcomes for every exact world; assert actual world compatible. For each salt 0,12345,67890 rank indices by mixSeed32(seed XOR index XOR salt), tie index; hold out even compatible ranks, conditioned train odd compatible ranks, raw train first equally many ranked non-held-out worlds. Rank by finish win then pips then orbit index. Evaluate on common held-out compatible worlds. Gains order: changed indicator, finish win gain, pip reduction, opponent minus risk reduction. Summary averages splits within position then computes position-level mean and standard error. Small sample, splits not independent, synthetic policy/model only. Blocks no finish win, not scored losses. Branch unlock, block allocation and loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: replicate equal-budget mixed-policy comparison on disjoint seeds and reverse opponent seat policies; native gates still priority. No live PWA or Actions changes.


## 2026-12-09 05:49 Asia/Baku — reversed opponent seats equal-budget holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 fetched modules, native gates not executed. Seeds 45200000..45200039. Reproduce 03:51 protocol with reversed opponent policies, passing full round state (not branchState) to strategy-runner.orbitKey. Results: `{"deals":40,"positions":15,"raw":2107,"compatible":577,"skipped":0,"rollouts":6160,"blocks":11,"summary":[{"mean":0.2,"se":0.07834262018573375},{"mean":0.03270803270803271,"se":0.017575145266410717},{"mean":0.09942279942279943,"se":0.14394202366021436},{"mean":-0.000793650793650794,"se":0.0007936507936507937}],"rows":[{"seed":45200000,"gains":[[1,0.09090909090909094,0.5454545454545454,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200010,"gains":[[0,0,0,0],[0,0,0,0],[1,0,0,0]]},{"seed":45200014,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200017,"gains":[[1,0.0714285714285714,0.14285714285714285,0],[0,0,0,0],[1,0,0,0]]},{"seed":45200018,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200019,"gains":[[1,0.1428571428571429,-0.17857142857142855,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200020,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200023,"gains":[[1,0.2142857142857143,-0.5357142857142856,-0.035714285714285726],[1,0.07142857142857142,-1.0357142857142856,0],[1,0.2142857142857143,-0.4642857142857144,0]]},{"seed":45200024,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200025,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200026,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200031,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200034,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200036,"gains":[[0,0,0,0],[0,0,0,0],[0,0,0,0]]},{"seed":45200038,"gains":[[0,0,0,0],[1,0.6666666666666667,6,0],[0,0,0,0]]}],"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"},"policies":["min-hand-pips-orbit-v1","moderate-double-hold-orbit-v1","fast-doubles-orbit-v1"]}`.

All actual allocations retained; three split salts as before. Position-level SE, not independent split samples. Blocks no finish win; branch unlock, block allocation and loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: larger disjoint holdout with both opponent orders on same deals, native gates remain priority. No live PWA or Actions changes.


## 2026-12-09 10:49 Asia/Baku — split and influence sensitivity audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Reanalysis only: existing equal-budget mixed-policy cohorts 45100000..45100079 and 45200000..45200039 (120 deals, 39 eligible positions, 17,075 prior rollouts). Focal min-hand-pips-orbit-v1; opponents fast-doubles and moderate-double-hold orbit-v1 in opposite orders across cohorts. No new deals or rollouts. Source RESULTS blob e1869f1c6ac5b46c15aac569217b9a170be40a9f.

Across positions, finish-win gain by split salt 0, 12345, 67890 respectively +1.31, +3.32, +2.99 percentage points; positive/negative positions 6/2, 7/3, 5/0. Averaging three splits within each position gives 11 positive, 3 negative, 25 zero, mean +2.54 pp. Removing largest positive position gives +2.02 pp; removing three largest gives +1.25 pp. The three largest account for about 54.6% of summed gain. Reproduce by concatenating the two JSON rows arrays, taking gains[j][1], then averaging each position across j=0..2 and sorting descending for deletion sensitivity. This is exploratory influence analysis, not a new independent confirmation; deletion is post hoc, splits dependent, opponent order confounded with cohort, blocks not scored. No new remainder, minus, length or regret measurements. Strategy subtotal unchanged 15,216; legacy 180,000 separate. Native gates not executed this run; branch unlock, block allocation and loneZero remain provisional. Next: paired opponent-order comparison on fresh identical deals, and native checkout recovery. No live PWA or Actions changes.


## 2026-12-09 13:50 Asia/Baku — joint opponent pass support

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Fetched modules executed in isolated V8; native gates not executed. Seeds 45400000..45400299. Results: `{"deals":300,"positions":46,"raw":212,"joint":142,"onlyA":26,"onlyB":28,"neither":16,"actualExcluded":0,"bothPassed":0,"strictGain":0,"forced":21,"rows":[{"seed":45400006,"counts":[1,1,0,1]},{"seed":45400008,"counts":[0,0,0,2]},{"seed":45400014,"counts":[0,0,0,6]},{"seed":45400020,"counts":[3,0,2,1]},{"seed":45400021,"counts":[0,0,0,4]},{"seed":45400024,"counts":[0,1,0,1]},{"seed":45400025,"counts":[3,2,0,1]},{"seed":45400027,"counts":[0,0,0,10]},{"seed":45400032,"counts":[0,0,0,6]},{"seed":45400036,"counts":[0,0,0,3]},{"seed":45400042,"counts":[1,0,0,1]},{"seed":45400043,"counts":[2,0,0,1]},{"seed":45400046,"counts":[1,0,0,1]},{"seed":45400054,"counts":[0,0,0,3]},{"seed":45400056,"counts":[0,0,0,3]},{"seed":45400060,"counts":[0,3,0,3]},{"seed":45400066,"counts":[1,0,0,1]},{"seed":45400074,"counts":[0,0,0,10]},{"seed":45400078,"counts":[0,0,0,10]},{"seed":45400092,"counts":[0,1,0,2]},{"seed":45400098,"counts":[0,1,0,1]},{"seed":45400109,"counts":[0,2,0,1]},{"seed":45400110,"counts":[0,0,0,3]},{"seed":45400140,"counts":[0,0,2,1]},{"seed":45400143,"counts":[0,6,0,4]},{"seed":45400144,"counts":[0,0,0,6]},{"seed":45400154,"counts":[0,0,2,1]},{"seed":45400155,"counts":[2,0,0,1]},{"seed":45400164,"counts":[0,0,0,6]},{"seed":45400188,"counts":[0,0,2,2]},{"seed":45400200,"counts":[0,0,16,4]},{"seed":45400206,"counts":[0,0,0,10]},{"seed":45400207,"counts":[0,0,1,1]},{"seed":45400218,"counts":[0,0,0,10]},{"seed":45400228,"counts":[0,0,0,3]},{"seed":45400230,"counts":[0,0,1,1]},{"seed":45400231,"counts":[0,0,0,3]},{"seed":45400247,"counts":[2,0,0,1]},{"seed":45400254,"counts":[0,1,0,1]},{"seed":45400256,"counts":[0,0,1,1]},{"seed":45400258,"counts":[0,0,0,3]},{"seed":45400266,"counts":[0,0,1,1]},{"seed":45400274,"counts":[0,0,0,3]},{"seed":45400284,"counts":[0,5,0,1]},{"seed":45400288,"counts":[0,1,0,2]},{"seed":45400290,"counts":[0,2,0,1]}]}`. Source blobs: `{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039"}`.

Reproduce: pass-history-conditioned-support.simulateSeed(seed), latest eligible snapshot where both hidden seats have passed. Enumerate exact labeled allocations of deck minus played and focal hand, stock zero, clockwise hidden seat order. For each seat separately require every recorded pass-time hand (passTimeHand) to avoid forbiddenGlobal; counts indexed by +A + 2*B. Joint is index 3; strictGain counts positions where both single-seat supports strictly exceed joint; forced counts singleton joint support. Check actual hands against both masks. This measures information under the provisional global-ever-open model, not win improvement or independent human validation. No candidate continuations, new tournament or scoring metrics; strategy subtotal 15,216, legacy 180,000 separate. Branch unlock, block allocation and loneZero provisional. Next: compare single-seat versus joint pass-conditioned move selection on matched held-out worlds and complete native gates. No live PWA or Actions changes.


## 2026-12-09 14:49 Asia/Baku — paired late-position exact-support selection

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 fetched modules; native gates not executed. Seeds 45500000..45500149, 150 deals, 74 positions, 310 raw allocations, 225 compatible, 30 singleton supports, zero actual exclusions, 1534 candidate rollouts, 114 blocks. Both opponent orders produced identical position-level gains: 8/74 changed picks, finish-win gain 2/74 = 2.70 pp, mean pip reduction 0.231982, opponent minus-risk reduction zero. Nonzero changed seeds and [win gain,pip reduction]: 45500004 [1,4], 45500009 [1,2], 45500036 [0,0], 45500075 [0,3], 45500085 [0,0.5], 45500095 [0,2/3], 45500135 [0,3], 45500149 [0,4]. All other positions zero gain. Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, initializer 2fad29e516454580ec9a06115354e9866f3096e6, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, driver fbaad78865adbddde1ea6651e6a501dc0bde3203, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, allocator 9227b23653cf34e56d93f442a692f52c60b33039, pass support 3355d3294c6fca8c586efada4487b3ba748a8749, strategy runner 511e02ea7b3d33c34c04457a21e3c1b82706b07c.

Reproduce: simulateSeed, latest eligible snapshot with >=2 strategy-runner.orbitKey(action, full state) groups; retain last representative, sort keys localeCompare. Enumerate exact labeled allocations from deck minus played and focal hand, stock zero. Filter all hidden-seat passes by passTimeHand and forbiddenGlobal; assert actual allocation survives. For each of two clockwise policy orders (focal min-hand-pips-orbit-v1, opponents fast-doubles-orbit-v1 and moderate-double-hold-orbit-v1, then reverse opponents), cache every action/world continuation using stepRound/runRound and chooseBy with state, seed, turns, player. Rank on raw or compatible support by finish-win descending, focal remainder ascending, orbit index ascending. Evaluate both picks on compatible support. This is in-sample exact posterior diagnostic, not independent holdout; both win gains come from singleton supports, no causal human-game claim. Blocks count as no finish win, not scored losses. Branch unlock, block allocation and loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: evaluate chosen actions on independent actual deals or held-out compatible worlds; complete native gates. No live PWA or Actions changes.


## 2026-12-09 15:51 Asia/Baku — fresh-deal actual-world evaluation

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 fetched modules, native gates not executed. Seeds 45600000..45600199. Results: `{"deals":200,"positions":91,"raw":374,"compatible":264,"singletons":29,"rollouts":1738,"blocks":90,"rows":[{"seed":45600001,"n":6,"k":1,"gains":[[1,0,0,0],[1,0,0,0]]},{"seed":45600002,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600003,"n":6,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600004,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600006,"n":10,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600011,"n":10,"k":10,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600014,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600015,"n":10,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600016,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600017,"n":10,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600020,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600022,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600023,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600024,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600028,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600030,"n":6,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600031,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600032,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600034,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600038,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600041,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600044,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600047,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600048,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600050,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600052,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600056,"n":10,"k":10,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600057,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600058,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600059,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600063,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600068,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600070,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600072,"n":3,"k":1,"gains":[[1,0,1,0],[1,0,1,0]]},{"seed":45600074,"n":10,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600077,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600078,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600079,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600080,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600081,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600084,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600085,"n":3,"k":1,"gains":[[1,1,4,0],[1,1,4,0]]},{"seed":45600086,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600087,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600090,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600091,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600092,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600094,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600096,"n":6,"k":6,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600098,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600100,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600102,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600103,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600106,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600112,"n":20,"k":20,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600116,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600120,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600121,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600122,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600126,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600128,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600129,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600134,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600139,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600141,"n":6,"k":1,"gains":[[1,0,2,0],[1,0,2,0]]},{"seed":45600142,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600145,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600146,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600148,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600154,"n":6,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600156,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600161,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600162,"n":6,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600163,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600165,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600168,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600170,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600178,"n":3,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600180,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600181,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600182,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600185,"n":4,"k":4,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600187,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600188,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600191,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600192,"n":3,"k":3,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600193,"n":10,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600194,"n":2,"k":2,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600196,"n":4,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600198,"n":2,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]},{"seed":45600199,"n":10,"k":1,"gains":[[0,0,0,0],[0,0,0,0]]}]}`. Mean gains per opponent order (changed, finish-win, pip reduction, opponent minus-risk reduction): `[[0.04395604395604396,0.01098901098901099,0.07692307692307693,0],[0.04395604395604396,0.01098901098901099,0.07692307692307693,0]]`. Source blobs: `{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}`.

Reproduce 14:49 protocol, latest eligible snapshot, same orbit representatives, raw and compatible exact support selection, both opponent orders. Instead of averaging over compatible support, evaluate the selected actions only on the actual hidden allocation of each fresh deal; assert actual allocation survives. Actual world is included in selection support (not a held-out world); its identity is not used to select actions. This is a fresh-seed synthetic policy evaluation, not independent human validation; uniform compatible support ignores opponent choice likelihood. Blocks no finish win; branch unlock, block allocation and loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: replicate on fresh seeds with actual-world evaluation and compare against simple greedy move; native gates remain priority. No live PWA or Actions changes.


## 2026-12-10 05:46 Asia/Baku — fresh actual-world greedy comparison

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8, native gates not executed. Seeds 45700000..45700299. Policies ["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","moderate-double-hold-orbit-v1"]. Results: `{"deals":300,"positions":149,"raw":688,"compatible":467,"rollouts":1651,"blocks":90,"rows":[{"seed":45700000,"n":2,"k":1,"picks":[2,2,2],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700002,"n":3,"k":3,"picks":[0,0,0],"actual":[[0,4,0,3],[0,4,0,3],[0,4,0,3]]},{"seed":45700005,"n":10,"k":10,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700006,"n":10,"k":4,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,4],[1,0,0,4]]},{"seed":45700007,"n":10,"k":10,"picks":[1,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700008,"n":3,"k":1,"picks":[1,0,1],"actual":[[0,2,0,3],[0,4,0,3],[0,2,0,3]]},{"seed":45700012,"n":3,"k":1,"picks":[1,0,1],"actual":[[0,17,0,3],[0,19,0,3],[0,17,0,3]]},{"seed":45700013,"n":3,"k":1,"picks":[2,1,1],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700015,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700017,"n":6,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700020,"n":6,"k":3,"picks":[1,2,2],"actual":[[0,18,1,3],[0,12,0,5],[0,12,0,5]]},{"seed":45700022,"n":3,"k":1,"picks":[0,0,0],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700024,"n":3,"k":1,"picks":[2,2,0],"actual":[[0,3,0,2],[0,3,0,2],[1,0,0,4]]},{"seed":45700026,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700029,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700031,"n":4,"k":1,"picks":[1,0,0],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700032,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700034,"n":3,"k":3,"picks":[2,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700042,"n":2,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700044,"n":4,"k":4,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700047,"n":2,"k":1,"picks":[1,1,1],"actual":[[0,1,0,3],[0,1,0,3],[0,1,0,3]]},{"seed":45700048,"n":3,"k":1,"picks":[1,1,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700049,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700050,"n":6,"k":6,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700060,"n":3,"k":1,"picks":[2,2,0],"actual":[[0,2,0,2],[0,2,0,2],[1,0,0,4]]},{"seed":45700062,"n":10,"k":4,"picks":[2,1,1],"actual":[[0,2,0,6],[1,0,0,4],[1,0,0,4]]},{"seed":45700064,"n":10,"k":10,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700065,"n":2,"k":1,"picks":[1,1,1],"actual":[[0,2,0,2],[0,2,0,2],[0,2,0,2]]},{"seed":45700066,"n":3,"k":1,"picks":[2,2,2],"actual":[[0,7,0,2],[0,7,0,2],[0,7,0,2]]},{"seed":45700068,"n":2,"k":2,"picks":[1,0,0],"actual":[[0,5,0,2],[0,5,0,4],[0,5,0,4]]},{"seed":45700074,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700077,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700078,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700079,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700082,"n":4,"k":4,"picks":[2,1,1],"actual":[[0,8,0,2],[0,3,0,5],[0,3,0,5]]},{"seed":45700084,"n":3,"k":3,"picks":[0,0,0],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700085,"n":4,"k":1,"picks":[1,1,1],"actual":[[0,1,0,3],[0,1,0,3],[0,1,0,3]]},{"seed":45700088,"n":20,"k":20,"picks":[3,2,2],"actual":[[1,0,0,10],[0,9,0,11],[0,9,0,11]]},{"seed":45700090,"n":2,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700091,"n":3,"k":1,"picks":[3,2,2],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700092,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700094,"n":4,"k":4,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700095,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700099,"n":2,"k":2,"picks":[2,0,0],"actual":[[0,3,0,4],[0,3,0,2],[0,3,0,2]]},{"seed":45700102,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,6,0,2],[0,6,0,2],[0,6,0,2]]},{"seed":45700103,"n":3,"k":1,"picks":[3,3,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700104,"n":3,"k":3,"picks":[2,1,1],"actual":[[0,3,0,3],[1,0,0,4],[1,0,0,4]]},{"seed":45700110,"n":3,"k":1,"picks":[1,1,1],"actual":[[0,1,0,3],[0,1,0,3],[0,1,0,3]]},{"seed":45700111,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700112,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700114,"n":4,"k":4,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700115,"n":6,"k":6,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700116,"n":6,"k":6,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700118,"n":2,"k":1,"picks":[1,1,1],"actual":[[0,6,0,2],[0,6,0,2],[0,6,0,2]]},{"seed":45700119,"n":4,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700120,"n":2,"k":2,"picks":[3,3,3],"actual":[[0,7,0,2],[0,7,0,2],[0,7,0,2]]},{"seed":45700121,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,5,0,2],[0,5,0,2],[0,5,0,2]]},{"seed":45700122,"n":3,"k":1,"picks":[2,2,1],"actual":[[0,14,0,2],[0,14,0,2],[0,11,0,6]]},{"seed":45700124,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700125,"n":3,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700128,"n":6,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700131,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700133,"n":4,"k":1,"picks":[1,0,1],"actual":[[0,4,0,5],[0,6,0,2],[0,4,0,5]]},{"seed":45700136,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700137,"n":3,"k":1,"picks":[2,2,0],"actual":[[0,4,0,2],[0,4,0,2],[1,0,0,4]]},{"seed":45700138,"n":10,"k":4,"picks":[1,0,0],"actual":[[0,9,0,6],[0,4,0,6],[0,4,0,6]]},{"seed":45700142,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700144,"n":2,"k":1,"picks":[2,1,1],"actual":[[0,2,0,2],[0,2,0,2],[0,2,0,2]]},{"seed":45700145,"n":20,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700146,"n":4,"k":4,"picks":[1,1,1],"actual":[[0,1,0,2],[0,1,0,2],[0,1,0,2]]},{"seed":45700147,"n":4,"k":1,"picks":[1,0,1],"actual":[[0,8,0,3],[0,11,0,3],[0,8,0,3]]},{"seed":45700148,"n":10,"k":10,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,4],[1,0,0,4]]},{"seed":45700150,"n":10,"k":10,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,4],[1,0,0,4]]},{"seed":45700152,"n":10,"k":4,"picks":[1,1,0],"actual":[[0,18,0,6],[0,18,0,6],[0,18,0,6]]},{"seed":45700154,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700156,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700160,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700162,"n":2,"k":1,"picks":[1,1,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700163,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700164,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700167,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700168,"n":2,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700169,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,1,0,2],[0,1,0,2],[0,1,0,2]]},{"seed":45700170,"n":20,"k":4,"picks":[1,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700171,"n":20,"k":10,"picks":[1,2,2],"actual":[[0,3,0,8],[0,3,0,8],[0,3,0,8]]},{"seed":45700174,"n":3,"k":3,"picks":[4,4,4],"actual":[[0,5,0,5],[0,5,0,5],[0,5,0,5]]},{"seed":45700175,"n":10,"k":1,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700176,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700178,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700179,"n":2,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700182,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700183,"n":6,"k":3,"picks":[2,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700184,"n":6,"k":3,"picks":[3,2,2],"actual":[[0,10,0,5],[0,18,1,3],[0,18,1,3]]},{"seed":45700185,"n":3,"k":3,"picks":[1,0,0],"actual":[[0,5,0,3],[0,5,0,4],[0,5,0,4]]},{"seed":45700186,"n":3,"k":1,"picks":[2,1,1],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700188,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700190,"n":4,"k":1,"picks":[2,2,0],"actual":[[0,5,0,3],[0,5,0,3],[0,3,0,6]]},{"seed":45700194,"n":2,"k":1,"picks":[1,1,1],"actual":[[0,1,0,2],[0,1,0,2],[0,1,0,2]]},{"seed":45700195,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700200,"n":4,"k":4,"picks":[1,0,0],"actual":[[0,5,0,3],[1,0,0,7],[1,0,0,7]]},{"seed":45700201,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,5,0,3],[0,5,0,3],[0,5,0,3]]},{"seed":45700202,"n":2,"k":2,"picks":[2,2,2],"actual":[[0,4,0,2],[0,4,0,2],[0,4,0,2]]},{"seed":45700206,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700208,"n":10,"k":10,"picks":[2,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700210,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700214,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700216,"n":10,"k":10,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,4],[1,0,0,4]]},{"seed":45700217,"n":3,"k":2,"picks":[1,1,1],"actual":[[0,3,0,3],[0,3,0,3],[0,3,0,3]]},{"seed":45700222,"n":20,"k":20,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700223,"n":3,"k":3,"picks":[1,0,0],"actual":[[0,1,0,2],[1,0,0,4],[1,0,0,4]]},{"seed":45700224,"n":2,"k":2,"picks":[2,1,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700226,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,11,0,2],[0,11,0,2],[0,11,0,2]]},{"seed":45700227,"n":3,"k":1,"picks":[1,1,1],"actual":[[0,2,0,2],[0,2,0,2],[0,2,0,2]]},{"seed":45700232,"n":20,"k":1,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700234,"n":4,"k":1,"picks":[0,1,0],"actual":[[0,4,0,3],[0,5,0,3],[0,4,0,3]]},{"seed":45700236,"n":2,"k":1,"picks":[2,1,1],"actual":[[0,1,0,2],[0,1,0,2],[0,1,0,2]]},{"seed":45700237,"n":6,"k":6,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700238,"n":2,"k":2,"picks":[1,1,1],"actual":[[0,9,0,3],[0,9,0,3],[0,9,0,3]]},{"seed":45700239,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700244,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700246,"n":3,"k":3,"picks":[1,0,0],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]},{"seed":45700247,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,2,0,2],[0,2,0,2],[0,2,0,2]]},{"seed":45700248,"n":3,"k":2,"picks":[1,1,1],"actual":[[0,4,0,6],[0,4,0,6],[0,4,0,6]]},{"seed":45700252,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700254,"n":3,"k":1,"picks":[1,0,1],"actual":[[0,2,0,3],[0,6,0,3],[0,2,0,3]]},{"seed":45700255,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700256,"n":2,"k":2,"picks":[3,1,1],"actual":[[0,3,0,2],[0,3,0,3],[0,3,0,3]]},{"seed":45700257,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700258,"n":3,"k":1,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700260,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700262,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700263,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700264,"n":20,"k":10,"picks":[1,0,0],"actual":[[1,0,0,7],[1,0,0,7],[1,0,0,7]]},{"seed":45700269,"n":4,"k":4,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700271,"n":6,"k":6,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700272,"n":6,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,4],[1,0,0,4]]},{"seed":45700278,"n":10,"k":3,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700279,"n":2,"k":1,"picks":[3,1,1],"actual":[[0,1,0,2],[0,1,0,3],[0,1,0,3]]},{"seed":45700280,"n":2,"k":2,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700282,"n":3,"k":3,"picks":[3,1,1],"actual":[[0,2,0,3],[0,2,0,3],[0,2,0,3]]},{"seed":45700286,"n":20,"k":20,"picks":[1,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700287,"n":4,"k":4,"picks":[1,1,1],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700288,"n":3,"k":1,"picks":[1,0,0],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700290,"n":3,"k":3,"picks":[1,0,0],"actual":[[1,0,0,4],[1,0,0,4],[1,0,0,4]]},{"seed":45700292,"n":4,"k":1,"picks":[1,0,0],"actual":[[0,4,0,3],[0,4,0,3],[0,4,0,3]]},{"seed":45700293,"n":2,"k":2,"picks":[3,1,1],"actual":[[0,4,0,2],[0,4,0,2],[0,4,0,2]]},{"seed":45700294,"n":3,"k":3,"picks":[1,1,1],"actual":[[1,0,0,1],[1,0,0,1],[1,0,0,1]]},{"seed":45700295,"n":3,"k":3,"picks":[1,1,1],"actual":[[0,5,0,2],[0,5,0,2],[0,5,0,2]]},{"seed":45700296,"n":2,"k":1,"picks":[4,2,2],"actual":[[0,3,0,2],[0,3,0,2],[0,3,0,2]]}]}`. Means [finish-win, remainder, opponent minus risk, remaining turns] for greedy, raw exact support, pass-conditioned exact support: `[[0.5033557046979866,2.1476510067114094,0.006711409395973154,2.38255033557047],[0.5234899328859061,2.174496644295302,0.006711409395973154,2.5436241610738257],[0.5436241610738255,1.9865771812080537,0.006711409395973154,2.651006711409396]]`. Source blobs: `{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}`.

Reproduce previous fresh actual-world protocol: latest eligible snapshot with >=2 orbit groups, last representative sorted by key, exact labeled worlds, filter every pass by reconstructed pass-time hand and forbiddenGlobal; assert actual allocation survives. Cache candidate/world outcomes under fixed clockwise policies above; select raw and conditioned by finish wins then lower pips then orbit index. Greedy chooseBy on original options, map to orbit representative. Evaluate all three on actual allocation, not its identity during selection. Blocks no finish win; no independent human validation; actual world included in support. Branch unlock, block allocation and loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: native checkout/gates, then paired early-position comparison with bounded world sampling. No live PWA or Actions changes.


## 2026-12-10 10:49 Asia/Baku — pass-time forward oracle

See [run report](runs/20261210-1049-pass-time-forward-oracle.md): 500 forward-oracle deals plus 500 mask smoke deals; zero mismatches. Native gates remain unexecuted.


## 2026-12-10 11:51 Asia/Baku — adversarial public trace audit

See [executable checkpoint](simulator/pass-trace-structural-audit-20261210.js): 11 malformed synthetic histories rejected, two structurally valid histories accepted. A plausible tile substitution remains undetectable without legality replay. Zero new deals or strategy rollouts; 15,216 prior strategy simulations, legacy separate. Native gates pending. Next: integrate and test on actual simulator traces.


## 2026-12-10 12:45 Asia/Baku — structural audit on generated traces

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Executed fetched CommonJS modules in isolated V8 adapter. Seeds 46100000..46100199, 200 deals, 194 finishes, 6 blocks, 259 eligible snapshots plus 200 terminal traces, 720 pass records counted across snapshots (repeated passes included), zero structural audit failures. Generation: even seed min-hand-pips, odd fast-doubles, existing orbit tie-break. Reproduction: for each seed call pass-history-conditioned-support.simulateSeed(seed); for each q of [...r.eligible,r] call pass-trace-structural-audit-20261210.audit({starter:q.playedEvents[0].player,turns:q.state.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:q.state.hands.map(h=>h.length)}). This validates compatibility of the structural audit with generated traces, not independent physical legality or detection of plausible tile substitutions. No strategy comparison or hidden-world rollouts; prior strategy subtotal 15,216, legacy 180,000 separate. Native gates not executed; branch unlock, block allocation and loneZero provisional. Next: add a guarded snapshot-analysis entry point and test corrupted actual traces before posterior enumeration. No live PWA or Actions changes.


## 2026-12-11 08:54 Asia/Baku — plausible branch-end mutation audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9; isolated V8, native gates pending. Seeds 46290000..46290199, simulateSeed alternating min-hand-pips/fast-doubles. {"deals":200,"positions":282,"passes":443,"plausibleMutationsAccepted":443,"maskChanges":383,"unchanged":60}. For every eligible snapshot and each recorded pass (repeated records across snapshots counted), replace up end with (end+1)%7; structural audit accepts all such mutations. Independent mask oracle: remove tiles played before pass (canonical keys); double legal iff its number is an end and not opened; non-double legal iff either endpoint is both a branch end and opened. All original masks matched. Compare mutated mask with original. Examples of unchanged masks: [{"seed":46290045,"turn":20,"old":{"up":2,"left":2,"right":3,"down":0},"new":{"up":3,"left":2,"right":3,"down":0},"opened":[0,1,2,3,4,5,6]},{"seed":46290045,"turn":20,"old":{"up":2,"left":2,"right":3,"down":0},"new":{"up":3,"left":2,"right":3,"down":0},"opened":[0,1,2,3,4,5,6]},{"seed":46290054,"turn":20,"old":{"up":0,"left":0,"right":1,"down":0},"new":{"up":1,"left":0,"right":1,"down":0},"opened":[1,2,3,4,5,6]}]. Source blobs {"pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23"}. Finding: mask consistency alone cannot detect every plausible branch corruption; full placement replay or explicit branch provenance needed. This is a diagnostic under global-ever-open, not physical rule validation; branch unlock, block allocation, loneZero provisional. No new strategy tournament or rollouts; prior subtotal 15,216, legacy 180,000 separate. Next: retain side/from/to for each generated play and replay branch ends independently before pass validation. No live PWA or Actions changes.


## 2026-12-11 09:49 Asia/Baku — side provenance replay

See [run report](runs/20261211-0949-side-provenance.md): 200 deals, 278 snapshots plus 200 terminal traces; 721/721 branch mutations rejected. Native gates pending.

## 2026-12-11 16:49 Asia/Baku — matched hidden-world decision holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution of fetched modules; native gates remain pending. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Fresh seeds 46380000..46380199. Latest eligible snapshot per deal; skip fewer than two action orbits. Exact labeled hidden allocations; raw vs global pass-conditioned support; identical candidate continuation using min-hand-pips-orbit-v1 for all seats. Actual allocation used only for evaluation, not selection. Counts (actual arrays raw then conditioned; regret is sum of conditional finish-probability regret): {"deals":200,"positions":68,"worlds":349,"compatible":225,"rollouts":851,"changed":1,"actual":[{"wins":38,"pips":165,"minusRisk":1,"turns":186},{"wins":38,"pips":165,"minusRisk":1,"turns":186}],"regret":[0,0],"blocks":4}. Blocks not assigned winners; branch unlock, block allocation and loneZero provisional. Selected late positions, synthetic opponents, no independent human validation. No new tournament; prior strategy subtotal 15,216, legacy 180,000 separate. Next: repeat with fast-doubles continuation and compare recommendation stability on same worlds. No live PWA or Actions changes.

Reproduction (load resolves simulator CommonJS modules):
```js
function experiment(load,start=46380000,count=200){
const e=load('engine'),p=load('pass-history-conditioned-support'),a=load('hidden-world-enumeration'),d=load('turn-dispatcher'),r=load('round-driver'),s=load('strategy-runner');
const m={deals:count,positions:0,worlds:0,compatible:0,rollouts:0,changed:0,actual:[{wins:0,pips:0,minusRisk:0,turns:0},{wins:0,pips:0,minusRisk:0,turns:0}],regret:[0,0],blocks:0};
for(let seed=start;seed<start+count;seed++){
const q=p.simulateSeed(seed);const snap=q.eligible.at(-1);if(!snap)continue;
const st=snap.state,f=st.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...st.hands[f]].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)),),worlds=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>st.hands[i].length),stockSize:0});
const opts=d.turnOptions(st.branchState,st.openingState,st.hands[f],st.stock),groups=new Map();for(const x of opts.actions)groups.set(s.orbitKey(x,st),x);const actions=[...groups.entries()].sort((x,y)=>x[0].localeCompare(y[0])).map(x=>x[1]);if(actions.length<2)continue;
const actual=a.allocationFingerprint({hiddenHands:seats.map(i=>st.hands[i]),stock:[]});
const rows=[];for(const w of worlds){const h=r.cloneRoundState(st);seats.forEach((i,j)=>h.hands[i]=w.hiddenHands[j].map(t=>t.slice()));const ok=snap.passHistory.every(pass=>!p.passTimeHand(h.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))));
const vals=actions.map(x=>{const next=r.stepRound(h,()=>x),out=r.runRound(next,(o,z)=>s.chooseBy('min-hand-pips-orbit-v1',o,{state:z,seed,turns:z.turns,player:z.currentPlayer}));if(out.outcome.kind==='unresolved')throw Error('unresolved');m.rollouts++;return {wins:+(out.outcome.kind==='finish'&&out.outcome.playerIndex===f),pips:e.pipSum(out.hands[f]),minusRisk:+(out.outcome.kind==='finish'&&out.outcome.playerIndex!==f&&out.outcome.minus<0),turns:out.turns-st.turns,block:+(out.outcome.kind==='block')};});rows.push({ok,fp:a.allocationFingerprint(w),vals});}
const truth=rows.find(x=>x.fp===actual);if(!truth?.ok)throw Error('actual excluded');const conditioned=rows.filter(x=>x.ok);m.positions++;m.worlds+=rows.length;m.compatible+=conditioned.length;
function pick(rs){return actions.map((_,i)=>({i,w:rs.reduce((z,x)=>z+x.vals[i].wins,0),p:rs.reduce((z,x)=>z+x.vals[i].pips,0)})).sort((x,y)=>y.w-x.w||x.p-y.p||x.i-y.i)[0].i}
const picks=[pick(rows),pick(conditioned)];m.changed+=+(picks[0]!==picks[1]);const best=Math.max(...actions.map((_,i)=>conditioned.reduce((z,x)=>z+x.vals[i].wins,0)/conditioned.length));picks.forEach((i,j)=>{for(const k of Object.keys(m.actual[j]))m.actual[j][k]+=truth.vals[i][k];m.regret[j]+=best-conditioned.reduce((z,x)=>z+x.vals[i].wins,0)/conditioned.length;});m.blocks+=truth.vals[picks[1]].block;
}return m;}
```


## 2026-12-11 17:55 Asia/Baku — fast-doubles matched continuation replay

Engine qosha-research-0.5.3 / qosa-1.0.0; 3x9. Replayed the preceding experiment on identical seeds 46380000..46380199, replacing only continuation policy with fast-doubles-orbit-v1 for all seats. Isolated V8 CommonJS execution, not native gates. Results: `{"deals":200,"positions":68,"worlds":349,"compatible":225,"rollouts":851,"changed":1,"actual":[{"wins":38,"pips":150,"minusRisk":0,"turns":189},{"wins":38,"pips":150,"minusRisk":0,"turns":189}],"regret":[0,0],"blocks":4}`. Raw then conditioned arrays; regret is summed conditional finish-probability regret. Compare previous min-hand-pips replay: 68 positions, 349 worlds, 225 compatible, 851 rollouts, 1 changed recommendation, 38/38 actual finish wins. Same deals, not independent evidence. Blocks not assigned winners; global unlock, block allocation, loneZero provisional. No new tournament; subtotal 15,216, legacy 180,000 separate. Next: compare per-position policy disagreement and test mixed opponent policies on fresh seeds. No live PWA or Actions changes.


## 2026-12-11 18:48 Asia/Baku — mixed opponent seat-policy holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Fresh seeds 46381000..46381199. Same selection, exact allocation enumeration, pass filter, orbit grouping and tie-breaking as 17:00 reproduction above. Only conditioned worlds rolled out. Focal continuation min-hand-pips-orbit-v1; scenario 0 next clockwise opponent min-hand-pips-orbit-v1 and other fast-doubles-orbit-v1; scenario 1 swaps opponent policies. For each scenario and candidate use identical worlds and deterministic continuation. Rank by finish wins descending, pips ascending, canonical orbit index ascending. Cross regret = best scenario finish probability minus probability of other scenario's selected action, summed over positions. Actual evaluation uses the original allocation under each scenario, not human play.

Results: 200 deals, 70 selected positions, 329 worlds, 216 compatible, 1050 candidate continuations; zero recommendation disagreements, summed cross regret [0,0]; actual finish wins [36,36], terminal pip sums [155,155] (mean 2.214), opponent minus risks [1,1], blocks [2,2]. Actual allocation retained in every position. Isolated V8 CommonJS execution, not native gates. No new tournament; strategy subtotal 15,216, legacy 180,000 separate. No claim of general policy invariance: selected late positions, small exact supports, two synthetic policies, branch unlock/block allocation/loneZero provisional. Block winners not assigned. Next: earlier positions with larger supports, compare all-min versus all-fast and mixed policies on matched sampled worlds; report disagreement and held-out regret. No live PWA or Actions changes.


## 2026-12-11 20:53 Asia/Baku — playable double retention pilot

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; 3x9, isolated V8 CommonJS execution, native gates pending. Seeds 46400000..46400199, 200 deals, 15 eligible positions, 30 matched actual-world continuations. First eligible snapshot per deal from pass-history-conditioned-support.simulateSeed; group legal actions by strategy-runner.orbitKey, retain last representative. Compare best pip-removal action containing a double versus best pip-removal action containing no double (ties ascending orbit key). Continue both with min-hand-pips-orbit-v1 for every seat, same seed. Count focal finish wins, terminal pips, focal minus finishes and blocks. All 15 qualifying positions had exactly one double in focal hand; no multi-double subgroup. Results (play double, retain double): wins [7,9], terminal pip sums [38,30], own minus finishes [0,7], blocks [0,0]. Means 2.53 vs 2.00 pips. Exploratory, tiny selected sample, actual-world continuation only (not hidden-world decision oracle), no human validation. Global unlock, block allocation, loneZero provisional. No new tournament; 15,216 strategy subtotal, 180,000 legacy separate. Source blobs unchanged from 16:49 checkpoint. Next: expand fresh matched seeds, stratify by hand size and double number, compare under fast-doubles continuation and hidden-world support before recommending retention. No live PWA or Actions changes.


## 2026-12-11 21:47 Asia/Baku — double retention fresh holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution, native gates pending. 500 fresh seeds 46401000..46401499. First qualifying eligible snapshot per deal; compare best pip-removal action containing a double vs best without, canonical orbit tie-break. Both all-min-hand-pips and all-fast-doubles continuation, matched actual world, not hidden-world inference. Mixed finish counts as double-containing. Metrics order [finish wins, terminal pips sum, own minus finishes, blocks, remaining turns sum]; outer policy order min then fast; inner action order play then retain. Results: `{"total":{"n":63,"metrics":[[[14,200,0,0,378],[28,108,16,0,395]],[[14,198,0,0,381],[26,129,15,0,388]]]},"byHand":{"3":{"n":44,"metrics":[[[13,105,0,0,249],[24,58,15,0,245]],[[13,105,0,0,249],[24,58,15,0,245]]]},"4":{"n":19,"metrics":[[[1,95,0,0,129],[4,50,1,0,150]],[[1,93,0,0,132],[2,71,0,0,143]]]}},"byDouble":{"0":{"n":44,"metrics":[[[8,146,0,0,252],[23,60,14,0,260]],[[8,144,0,0,255],[21,72,13,0,255]]]},"1":{"n":0,"metrics":[[[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0]]]},"2":{"n":15,"metrics":[[[4,40,0,0,98],[3,38,2,0,107]],[[4,40,0,0,98],[3,47,2,0,105]]]},"3":{"n":3,"metrics":[[[1,14,0,0,21],[1,10,0,0,21]],[[1,14,0,0,21],[1,10,0,0,21]]]},"4":{"n":0,"metrics":[[[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0]]]},"5":{"n":0,"metrics":[[[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0]]]},"6":{"n":0,"metrics":[[[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0]]]}},"multi":{"n":1,"metrics":[[[1,0,0,0,7],[1,0,0,0,7]],[[1,0,0,0,7],[1,0,0,0,7]]]},"seeds":[46401000,46401006,46401016,46401020,46401022,46401023,46401032,46401035,46401043,46401045,46401062,46401064,46401080,46401092,46401110,46401116,46401126,46401129,46401144,46401156,46401162,46401169,46401186,46401192,46401196,46401202,46401211,46401214,46401230,46401236,46401254,46401262,46401276,46401287,46401296,46401298,46401308,46401310,46401316,46401347,46401348,46401354,46401360,46401362,46401364,46401372,46401380,46401389,46401390,46401392,46401422,46401423,46401434,46401436,46401440,46401454,46401459,46401462,46401472,46401480,46401482,46401486,46401488]}`. Source blobs: `{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}`. Exploratory selected late positions; global unlock, block allocation, loneZero provisional; blocks not assigned winners. No new tournament; 15,216 strategy subtotal, legacy 180,000 separate. Next: compare on exact pass-conditioned hidden worlds, stratify by double number only when sample adequate. No live PWA or Actions changes.

Reproduction:
```js
function experiment(){const stats={},all=[];for(let seed=46401000;seed<46401500;seed++){const q=p.simulateSeed(seed);for(const snap of q.eligible){const st=snap.state,f=st.currentPlayer,h=st.hands[f],opts=d.turnOptions(st.branchState,st.openingState,h,st.stock),groups=new Map();for(const a of opts.actions)groups.set(s.orbitKey(a,st),a);const tiles=a=>a.type==="single"?[a.tile]:a.type==="mixed-finish"?[a.tile,...(a.finishDoubles||[])]:a.tiles||[];const ds=a=>tiles(a).some(t=>t[0]===t[1]);const rank=xs=>xs.sort((a,b)=>e.pipSum(tiles(b))-e.pipSum(tiles(a))||s.orbitKey(a,st).localeCompare(s.orbitKey(b,st)))[0];const a=rank([...groups.values()].filter(ds)),b=rank([...groups.values()].filter(x=>!ds(x)));if(!a||!b)continue;const doubles=h.filter(t=>t[0]===t[1]);const vals=[];for(const policy of ["min-hand-pips-orbit-v1","fast-doubles-orbit-v1"]){vals.push([a,b].map(x=>{const out=r.runRound(r.stepRound(st,()=>x),(o,z)=>s.chooseBy(policy,o,{state:z,seed,turns:z.turns,player:z.currentPlayer}));if(out.outcome.kind==="unresolved")throw Error("unresolved");const win=out.outcome.kind==="finish"&&out.outcome.playerIndex===f;return [+win,e.pipSum(out.hands[f]),+(win&&out.outcome.minus<0),+(out.outcome.kind==="block"),out.turns-st.turns]}));}all.push({seed,hand:h.length,doubles:doubles.map(t=>t[0]),vals});break;}}return all;}
```


## 2026-12-11 22:52 Asia/Baku — zero-double conditional support holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9; same source blobs as preceding checkpoint. Isolated V8 CommonJS execution, native gates pending. Fresh seeds 46402000..46402299 (300 deals). First qualifying eligible snapshot per deal with exactly one double, 0-0. Same action ranking and orbit grouping as 21:47 reproduction; compare double-containing vs no-double action. Enumerate exact labeled hidden allocations with stockSize=0 and filter via passTimeHand and forbiddenGlobal as 16:49 reproduction. Force each candidate on each compatible allocation, all seats min-hand-pips-orbit-v1. Stratify by number of other zero connectors in focal hand. Equal weight per position, not per world. 23 positions, 145 compatible worlds, 290 continuations. Results: subgroup connector count 0: n=2, worlds=4, summed per-position means [win,pips,own minus] play [0,13,0], retain [1.333333,2.666667,1]; count 1: n=11, worlds=80, play [4.1,31.433333,0], retain [7.833333,12.166667,5.333333]; count 2: n=10, worlds=61, play [2.45,36.75,0], retain [3.8,22.9,1]. Overall position-weighted finish probability 28.48% vs 56.38%, mean remainder 3.53 vs 1.64, own minus probability 0 vs 31.88%. No independent actual-world holdout evaluation this run; posterior model assumes uniform compatible allocations and synthetic continuation. Small selected late-position sample, no causal connector-count comparison, global unlock/block allocation/loneZero provisional. Blocks not counted as wins; block rates and length not collected this run. No new tournament; 15,216 strategy subtotal, legacy 180,000 separate. Next: fresh larger cohort with exactly one zero connector, compare whether playing that connector versus another ordinary tile changes minus probability, with mixed opponent policies and actual-world evaluation. No live PWA or Actions changes.


## 2026-12-11 23:49 Asia/Baku — zero connector choice holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution; native gates pending. Fresh seeds 46403000..46403999. Exactly one double (0-0) and exactly one ordinary zero connector; compare playing connector versus nonzero ordinary tile, both retain double. First qualifying eligible late snapshot per deal. Exact pass-conditioned labeled worlds, two mixed opponent policy assignments (fast-doubles for one opponent, min-hand-pips for other and focal, then swap). Metrics [finish wins, terminal pip sum, own minus finishes, blocks, remaining turns]; outer scenario, inner connector then nonzero. Posterior sums of per-position means; actual sums on original allocation, not independent human play. Results: {"deals":1000,"positions":18,"worlds":127,"rollouts":508,"seeds":[46403045,46403048,46403052,46403110,46403217,46403241,46403354,46403399,46403419,46403511,46403606,46403622,46403649,46403670,46403725,46403744,46403846,46403960],"actual":[[[10,53,9,0,98],[12,18,10,0,93]],[[10,53,9,0,98],[12,18,10,0,93]]],"posterior":[[[10.666666666666668,46.53333333333333,9,0,98.71666666666667],[12.5,17,9.75,0,94]],[[10.666666666666668,46.53333333333333,9,0,98.71666666666667],[12.5,17,9.75,0,94]]]}. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Global unlock, block allocation and loneZero provisional; blocks not counted as wins. No new tournament; 15,216 strategy subtotal, legacy 180,000 separate. Small selected sample, no causal generalization. Next: expand connector comparison to earlier snapshots with bounded unique hidden-world samples; retain actual-world holdout and test branch-model sensitivity. No live PWA or Actions changes.

Reproduction (load modules as preceding checkpoints):
```js
function experiment(start,count){const m={deals:count,positions:0,worlds:0,rollouts:0,actual:[],posterior:[],seeds:[]};const zero=t=>t.includes(0);const tiles=x=>x.type==="single"?[x.tile]:x.type==="mixed-finish"?[x.tile,...(x.finishDoubles||[])]:x.tiles||[];for(let seed=start;seed<start+count;seed++){for(const snap of p.simulateSeed(seed).eligible){const st=snap.state,f=st.currentPlayer,h=st.hands[f],ds=h.filter(t=>t[0]===t[1]);if(ds.length!==1||ds[0][0]!==0||h.filter(t=>zero(t)&&t[0]!==t[1]).length!==1)continue;const groups=new Map();for(const x of d.turnOptions(st.branchState,st.openingState,h,st.stock).actions)groups.set(s.orbitKey(x,st),x);const rank=xs=>xs.sort((x,y)=>e.pipSum(tiles(y))-e.pipSum(tiles(x))||s.orbitKey(x,st).localeCompare(s.orbitKey(y,st)))[0];const actions=[rank([...groups.values()].filter(x=>x.type==="single"&&zero(x.tile)&&x.tile[0]!==x.tile[1])),rank([...groups.values()].filter(x=>x.type==="single"&&!zero(x.tile)&&x.tile[0]!==x.tile[1]))];if(actions.some(x=>!x))continue;const seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)));const worlds=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>st.hands[i].length),stockSize:0});const actual=a.allocationFingerprint({hiddenHands:seats.map(i=>st.hands[i]),stock:[]});let n=0,truth;const sums=Array.from({length:2},()=>Array.from({length:2},()=>[0,0,0,0,0]));for(const w of worlds){const z=r.cloneRoundState(st);seats.forEach((i,j)=>z.hands[i]=w.hiddenHands[j].map(t=>t.slice()));if(!snap.passHistory.every(pass=>!p.passTimeHand(z.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t)))))continue;n++;const vals=[0,1].map(k=>actions.map(x=>{const out=r.runRound(r.stepRound(z,()=>x),(o,v)=>s.chooseBy(v.currentPlayer===seats[k]?"fast-doubles-orbit-v1":"min-hand-pips-orbit-v1",o,{state:v,seed,turns:v.turns,player:v.currentPlayer}));if(out.outcome.kind==="unresolved")throw Error("unresolved");const win=out.outcome.kind==="finish"&&out.outcome.playerIndex===f;m.rollouts++;return [+win,e.pipSum(out.hands[f]),+(win&&out.outcome.minus<0),+(out.outcome.kind==="block"),out.turns-st.turns]}));vals.forEach((v,i)=>v.forEach((q,j)=>q.forEach((t,k)=>sums[i][j][k]+=t)));if(a.allocationFingerprint(w)===actual)truth=vals;}if(!truth)throw Error("actual excluded");m.positions++;m.worlds+=n;m.seeds.push(seed);m.actual.push(truth);m.posterior.push(sums.map(v=>v.map(q=>q.map(t=>t/n))));break;}}return m}
```


## 2026-12-12 01:49 Asia/Baku — earlier zero connector actual-world pilot

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Isolated V8 CommonJS execution; native gates pending. Fresh seeds 46405000..46405499; 500 deals, 70 selected positions, 280 continuations. First qualifying snapshot with focal hand 4–6, exactly one double (0-0) and exactly one ordinary zero connector. In-memory selector-only change in pass-history-conditioned-support: replace "opponents.every(n => n <= 3) &&\n        passHistory.some(pass => pass.player !== player)" with state.hands[player].length >= 4 && state.hands[player].length <= 6. No requirement for prior pass. Compare connector vs nonzero ordinary single, both retain 0-0, highest pips then orbit key. Actual allocation only, no posterior or hidden-world sampling; not a real-game decision estimator. Two homogeneous continuation policies min-hand-pips and fast-doubles. Metrics [finish wins, terminal pips, own minus finishes, blocks, remaining turns]; outer policy, inner connector then nonzero. Sums [[[31,265,16,0,806],[33,197,22,1,782]],[[19,354,0,0,829],[20,261,4,1,805]]]. Per-position rows [{"seed":46405002,"hand":5,"vals":[[[1,0,1,0,10],[1,0,1,0,13]],[[1,0,0,0,13],[0,2,0,0,15]]]},{"seed":46405004,"hand":4,"vals":[[[1,0,1,0,7],[1,0,1,0,7]],[[1,0,0,0,10],[1,0,1,0,7]]]},{"seed":46405009,"hand":6,"vals":[[[0,5,0,0,14],[0,8,0,0,14]],[[0,5,0,0,14],[0,5,0,0,14]]]},{"seed":46405017,"hand":6,"vals":[[[0,13,0,0,12],[0,4,0,0,12]],[[0,13,0,0,12],[0,4,0,0,15]]]},{"seed":46405023,"hand":4,"vals":[[[0,13,0,0,5],[0,6,0,0,8]],[[0,13,0,0,5],[0,12,0,0,5]]]},{"seed":46405027,"hand":5,"vals":[[[0,7,0,0,12],[0,8,0,0,9]],[[0,12,0,0,9],[0,8,0,0,9]]]},{"seed":46405029,"hand":4,"vals":[[[1,0,0,0,10],[0,5,0,0,9]],[[0,5,0,0,9],[0,5,0,0,9]]]},{"seed":46405031,"hand":4,"vals":[[[0,8,0,0,9],[1,0,1,0,7]],[[0,5,0,0,8],[0,5,0,0,8]]]},{"seed":46405036,"hand":6,"vals":[[[0,5,0,0,15],[0,5,0,0,15]],[[0,5,0,0,15],[0,5,0,0,15]]]},{"seed":46405042,"hand":6,"vals":[[[0,12,0,0,14],[0,12,0,0,11]],[[0,12,0,0,14],[0,12,0,0,11]]]},{"seed":46405052,"hand":5,"vals":[[[0,4,0,0,11],[0,5,0,0,11]],[[0,4,0,0,11],[0,5,0,0,11]]]},{"seed":46405072,"hand":6,"vals":[[[1,0,0,0,16],[0,7,0,0,15]],[[0,3,0,0,15],[0,4,0,0,15]]]},{"seed":46405075,"hand":6,"vals":[[[1,0,1,0,13],[1,0,1,0,13]],[[0,10,0,0,18],[1,0,1,0,13]]]},{"seed":46405092,"hand":6,"vals":[[[0,3,0,0,14],[0,4,0,0,11]],[[0,8,0,0,11],[0,4,0,0,11]]]},{"seed":46405104,"hand":4,"vals":[[[1,0,1,0,7],[0,6,0,0,8]],[[0,6,0,0,8],[0,6,0,0,8]]]},{"seed":46405106,"hand":6,"vals":[[[0,6,0,0,15],[1,0,1,0,13]],[[0,6,0,0,15],[0,6,0,0,14]]]},{"seed":46405110,"hand":5,"vals":[[[1,0,0,0,13],[1,0,1,0,10]],[[1,0,0,0,13],[1,0,1,0,10]]]},{"seed":46405130,"hand":4,"vals":[[[0,7,0,0,8],[0,7,0,0,8]],[[0,7,0,0,8],[0,7,0,0,8]]]},{"seed":46405138,"hand":6,"vals":[[[0,5,0,0,17],[0,5,0,0,14]],[[0,5,0,0,14],[0,5,0,0,14]]]},{"seed":46405139,"hand":6,"vals":[[[0,7,0,0,14],[1,0,1,0,13]],[[0,7,0,0,14],[0,6,0,0,14]]]},{"seed":46405143,"hand":6,"vals":[[[0,3,0,0,17],[0,4,0,0,14]],[[0,3,0,0,14],[0,3,0,0,14]]]},{"seed":46405146,"hand":4,"vals":[[[0,5,0,0,9],[0,5,0,0,9]],[[0,5,0,0,8],[0,5,0,0,8]]]},{"seed":46405154,"hand":4,"vals":[[[0,4,0,0,12],[1,0,1,0,7]],[[1,0,0,0,10],[1,0,0,0,10]]]},{"seed":46405156,"hand":4,"vals":[[[1,0,0,0,10],[1,0,0,0,10]],[[1,0,0,0,10],[0,3,0,0,9]]]},{"seed":46405159,"hand":6,"vals":[[[0,6,0,0,14],[0,6,0,0,14]],[[0,11,0,0,11],[0,10,0,0,11]]]},{"seed":46405172,"hand":4,"vals":[[[0,6,0,0,5],[1,0,1,0,7]],[[0,14,0,0,5],[0,11,0,0,5]]]},{"seed":46405184,"hand":5,"vals":[[[1,0,0,0,13],[1,0,1,0,10]],[[0,4,0,0,14],[1,0,0,0,13]]]},{"seed":46405193,"hand":6,"vals":[[[0,7,0,0,15],[0,1,0,0,15]],[[0,6,0,0,15],[0,1,0,0,15]]]},{"seed":46405197,"hand":4,"vals":[[[1,0,0,0,10],[1,0,0,0,10]],[[1,0,0,0,10],[0,4,0,0,11]]]},{"seed":46405199,"hand":5,"vals":[[[1,0,0,0,13],[1,0,1,0,10]],[[0,4,0,0,12],[0,4,0,0,12]]]},{"seed":46405213,"hand":6,"vals":[[[0,9,0,0,15],[1,0,1,0,13]],[[0,3,0,0,15],[1,0,0,0,16]]]},{"seed":46405214,"hand":5,"vals":[[[1,0,1,0,10],[1,0,1,0,10]],[[1,0,0,0,13],[1,0,0,0,13]]]},{"seed":46405222,"hand":4,"vals":[[[0,5,0,0,12],[1,0,0,0,10]],[[0,5,0,0,12],[1,0,0,0,10]]]},{"seed":46405224,"hand":6,"vals":[[[0,8,0,0,15],[0,1,0,0,15]],[[0,5,0,0,15],[0,5,0,0,15]]]},{"seed":46405230,"hand":6,"vals":[[[1,0,1,0,13],[1,0,1,0,13]],[[0,8,0,0,18],[1,0,0,0,16]]]},{"seed":46405235,"hand":4,"vals":[[[1,0,0,0,10],[1,0,0,0,10]],[[1,0,0,0,10],[1,0,0,0,10]]]},{"seed":46405244,"hand":6,"vals":[[[0,12,0,0,12],[0,13,0,0,12]],[[0,11,0,0,12],[0,7,0,0,12]]]},{"seed":46405254,"hand":6,"vals":[[[1,0,1,0,13],[1,0,0,0,16]],[[1,0,0,0,16],[0,6,0,0,17]]]},{"seed":46405270,"hand":6,"vals":[[[0,7,0,0,15],[0,5,0,0,12]],[[0,7,0,0,15],[0,12,0,0,12]]]},{"seed":46405275,"hand":4,"vals":[[[1,0,0,0,13],[1,0,0,0,10]],[[1,0,0,0,10],[1,0,0,0,10]]]},{"seed":46405278,"hand":6,"vals":[[[0,9,0,0,11],[0,5,0,0,11]],[[0,9,0,0,11],[0,4,0,0,15]]]},{"seed":46405282,"hand":4,"vals":[[[0,4,0,0,9],[1,0,1,0,7]],[[0,4,0,0,9],[0,4,0,0,9]]]},{"seed":46405291,"hand":5,"vals":[[[0,8,0,0,12],[0,3,0,0,12]],[[0,8,0,0,12],[0,3,0,0,12]]]},{"seed":46405295,"hand":5,"vals":[[[0,6,0,0,12],[0,4,0,0,11]],[[0,5,0,0,11],[0,4,0,0,11]]]},{"seed":46405302,"hand":4,"vals":[[[1,0,1,0,7],[1,0,1,0,7]],[[0,6,0,0,9],[0,3,0,0,9]]]},{"seed":46405308,"hand":4,"vals":[[[1,0,1,0,7],[0,3,0,0,11]],[[0,3,0,0,8],[0,3,0,0,8]]]},{"seed":46405315,"hand":5,"vals":[[[0,9,0,0,12],[1,0,0,0,13]],[[0,9,0,0,15],[1,0,0,0,13]]]},{"seed":46405326,"hand":5,"vals":[[[1,0,0,0,13],[1,0,1,0,10]],[[1,0,0,0,13],[1,0,0,0,13]]]},{"seed":46405332,"hand":6,"vals":[[[1,0,0,0,16],[1,0,0,0,16]],[[0,13,0,0,11],[0,5,0,0,14]]]},{"seed":46405335,"hand":4,"vals":[[[1,0,0,0,10],[0,1,0,0,9]],[[0,8,0,0,9],[0,1,0,0,9]]]},{"seed":46405336,"hand":4,"vals":[[[1,0,1,0,7],[1,0,1,0,7]],[[1,0,0,0,10],[1,0,1,0,7]]]},{"seed":46405340,"hand":4,"vals":[[[0,6,0,0,8],[0,6,0,0,8]],[[0,5,0,0,8],[0,9,0,0,5]]]},{"seed":46405343,"hand":5,"vals":[[[1,0,1,0,10],[0,5,0,0,12]],[[1,0,0,0,13],[0,5,0,0,12]]]},{"seed":46405347,"hand":6,"vals":[[[1,0,1,0,13],[1,0,1,0,13]],[[1,0,0,0,16],[1,0,0,0,16]]]},{"seed":46405363,"hand":4,"vals":[[[0,11,0,0,9],[0,3,0,0,9]],[[0,11,0,0,9],[0,3,0,0,9]]]},{"seed":46405364,"hand":5,"vals":[[[0,3,0,0,12],[0,9,0,0,14]],[[0,3,0,0,12],[1,0,0,0,13]]]},{"seed":46405375,"hand":5,"vals":[[[0,5,0,0,12],[0,5,0,0,12]],[[0,5,0,0,12],[0,5,0,0,12]]]},{"seed":46405381,"hand":6,"vals":[[[0,11,0,0,12],[0,6,0,0,14]],[[0,10,0,0,12],[0,1,0,0,14]]]},{"seed":46405388,"hand":4,"vals":[[[1,0,1,0,7],[1,0,1,0,7]],[[1,0,0,0,10],[0,2,0,0,9]]]},{"seed":46405397,"hand":4,"vals":[[[0,3,0,0,12],[0,3,0,0,9]],[[0,3,0,0,12],[0,3,0,0,9]]]},{"seed":46405399,"hand":4,"vals":[[[1,0,1,0,7],[1,0,0,0,13]],[[0,4,0,0,18],[1,0,0,0,13]]]},{"seed":46405405,"hand":6,"vals":[[[0,6,0,0,15],[0,6,0,0,17]],[[0,3,0,0,15],[0,6,0,0,15]]]},{"seed":46405426,"hand":4,"vals":[[[0,7,0,0,9],[1,0,1,0,7]],[[0,7,0,0,8],[0,6,0,0,8]]]},{"seed":46405438,"hand":5,"vals":[[[1,0,0,0,13],[1,0,0,0,13]],[[1,0,0,0,13],[1,0,0,0,13]]]},{"seed":46405443,"hand":4,"vals":[[[1,0,0,0,10],[1,0,0,0,10]],[[1,0,0,0,10],[1,0,0,0,10]]]},{"seed":46405459,"hand":6,"vals":[[[0,7,0,0,14],[0,7,0,0,14]],[[0,9,0,0,12],[0,8,0,0,12]]]},{"seed":46405462,"hand":4,"vals":[[[1,0,1,0,7],[1,0,1,0,7]],[[1,0,0,0,10],[1,0,0,0,10]]]},{"seed":46405466,"hand":5,"vals":[[[1,0,0,0,13],[0,4,0,1,14]],[[1,0,0,0,13],[0,4,0,1,13]]]},{"seed":46405470,"hand":5,"vals":[[[0,3,0,0,12],[0,3,0,0,12]],[[0,10,0,0,12],[0,3,0,0,12]]]},{"seed":46405473,"hand":6,"vals":[[[1,0,1,0,13],[0,7,0,0,15]],[[0,7,0,0,15],[0,7,0,0,15]]]}]. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b"}. Exploratory selected cohort, synthetic policies, global unlock/block allocation/loneZero provisional; blocks not counted as wins. No new tournament; strategy subtotal 15,216, legacy 180,000 separate. Next: bounded uniform unique hidden allocations conditioned on observed passes for these earlier positions, with actual-world evaluation and branch sensitivity. No live PWA or Actions changes.

Reproduction:
```js
function(load,start,count){const e=load("engine"),p=load("pass-history-conditioned-support"),d=load("turn-dispatcher"),r=load("round-driver"),s=load("strategy-runner");const rows=[];for(let seed=start;seed<start+count;seed++){for(const snap of p.simulateSeed(seed).eligible){const st=snap.state,f=st.currentPlayer,h=st.hands[f],ds=h.filter(t=>t[0]===t[1]);if(ds.length!==1||ds[0][0]!==0||h.filter(t=>t.includes(0)&&t[0]!==t[1]).length!==1)continue;const groups=new Map();for(const x of d.turnOptions(st.branchState,st.openingState,h,st.stock).actions)groups.set(s.orbitKey(x,st),x);const rank=xs=>xs.sort((x,y)=>e.pipSum([y.tile])-e.pipSum([x.tile])||s.orbitKey(x,st).localeCompare(s.orbitKey(y,st)))[0];const actions=[true,false].map(z=>rank([...groups.values()].filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]&&x.tile.includes(0)===z)));if(actions.some(x=>!x))continue;const vals=["min-hand-pips-orbit-v1","fast-doubles-orbit-v1"].map(policy=>actions.map(x=>{const out=r.runRound(r.stepRound(st,()=>x),(o,v)=>s.chooseBy(policy,o,{state:v,seed,turns:v.turns,player:v.currentPlayer}));if(out.outcome.kind==="unresolved")throw Error("unresolved");const win=out.outcome.kind==="finish"&&out.outcome.playerIndex===f;return [+win,e.pipSum(out.hands[f]),+(win&&out.outcome.minus<0),+(out.outcome.kind==="block"),out.turns-st.turns];}));rows.push({seed,hand:h.length,vals});break;}}return rows;}
```


## 2026-12-12 02:50 Asia/Baku — earlier zero connector bounded posterior

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Isolated V8 CommonJS execution, native gates pending. Fresh seeds 46406000..46406199. Same selector-only change as 01:49; first qualifying position per deal. Exact labeled allocation enumeration and pass-time filtering, then deterministic partial Fisher-Yates sample of up to 16 unique compatible worlds per position; actual world evaluated separately (may overlap sample). Two homogeneous continuation policies, same worlds per candidate. Metrics [finish wins, terminal pips, own minus, blocks, remaining turns, opponent minus]; outer policy min-pips then fast-doubles, inner play connector then preserve. Posterior sums of equally weighted position means, actual sums. {"deals":200,"positions":27,"worlds":411,"raw":6752,"compatible":6003,"posterior":[[[11.5625,106.3875,6.875,0,312.0875,0],[14.625,54.6875,9.3125,0.25,304.425,0]],[[7.75,137.4875,0,0.125,317.3625,0.1875],[8.375,95.8875,1.9375,0.25,306.975,0.125]]],"actual":[[[13,97,7,0,306,0],[14,69,9,0,309,0]],[[9,144,0,0,314,0],[9,95,3,0,306,0]]],"passPositions":5}. Candidate continuations 1752 including actual evaluation. Rows [{"seed":46406002,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.1875,5.3125,0.125,0,11.9375,0],[0.8125,1.0625,0.8125,0,10.625,0]],[[0.1875,4.9375,0,0,12.3125,0],[0,4.375,0,0,12.125,0]]],"actual":[[[1,0,0,0,13,0],[1,0,1,0,10,0]],[[1,0,0,0,13,0],[0,4,0,0,12,0]]]},{"seed":46406006,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.375,4,0.375,0,13.8125,0],[0.4375,3.5,0.375,0,13.875,0]],[[0,6.0625,0,0,14.0625,0],[0,6.0625,0,0,14.25,0]]],"actual":[[[0,6,0,0,14,0],[0,6,0,0,14,0]],[[0,6,0,0,14,0],[0,6,0,0,14,0]]]},{"seed":46406007,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.125,4.125,0.125,0,13.875,0],[0.125,1.3125,0.125,0,14.4375,0]],[[0,5.6875,0,0,14,0],[0,2.6875,0,0,14.1875,0]]],"actual":[[[0,5,0,0,14,0],[0,5,0,0,14,0]],[[0,6,0,0,14,0],[0,1,0,0,14,0]]]},{"seed":46406013,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.125,5.25,0.125,0,14.3125,0],[0.125,3.1875,0.125,0,13.125,0]],[[0,10.9375,0,0,12.25,0.0625],[0,6.375,0,0,11.1875,0.125]]],"actual":[[[0,4,0,0,14,0],[0,4,0,0,14,0]],[[0,13,0,0,11,0],[0,6,0,0,11,0]]]},{"seed":46406031,"hand":6,"passes":0,"raw":210,"compatible":210,"n":16,"means":[[[0.375,3.875,0.0625,0,15.0625,0],[0.25,3.0625,0.125,0,13.6875,0]],[[0,8.625,0,0,12.9375,0],[0,5.0625,0,0,12.375,0]]],"actual":[[[0,3,0,0,15,0],[0,5,0,0,12,0]],[[0,13,0,0,12,0],[0,5,0,0,12,0]]]},{"seed":46406034,"hand":6,"passes":0,"raw":1716,"compatible":1716,"n":16,"means":[[[0.75,1.6875,0.4375,0,15.4375,0],[1,0,0.9375,0,13.1875,0]],[[0.8125,1.3125,0,0,16.375,0],[1,0,0.375,0,14.875,0]]],"actual":[[[1,0,1,0,13,0],[1,0,1,0,13,0]],[[0,5,0,0,18,0],[1,0,1,0,13,0]]]},{"seed":46406044,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.0625,9.375,0.0625,0,14.4375,0],[0.375,6,0.3125,0.125,14.0625,0]],[[0.0625,4.6875,0,0,14.5,0],[0,8.875,0,0.1875,14.25,0]]],"actual":[[[0,17,0,0,15,0],[0,8,0,0,15,0]],[[0,9,0,0,14,0],[0,8,0,0,15,0]]]},{"seed":46406052,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.125,5.3125,0,0,11.4375,0],[0.4375,1.875,0.375,0,10.75,0]],[[0.0625,5.5625,0,0,11.125,0],[0,4.625,0,0,11,0]]],"actual":[[[0,6,0,0,11,0],[0,6,0,0,11,0]],[[0,6,0,0,11,0],[0,6,0,0,11,0]]]},{"seed":46406053,"hand":5,"passes":1,"raw":70,"compatible":70,"n":16,"means":[[[0.125,5.8125,0.125,0,11.3125,0],[0,6.25,0,0,11.0625,0]],[[0,6.125,0,0.0625,11.1875,0],[0,5,0,0,11.0625,0]]],"actual":[[[0,5,0,0,11,0],[0,5,0,0,11,0]],[[0,5,0,0,11,0],[0,5,0,0,11,0]]]},{"seed":46406062,"hand":4,"passes":0,"raw":10,"compatible":10,"n":10,"means":[[[0,7.2,0,0,5.9,0],[0,3,0,0,7.8,0]],[[0,9.3,0,0,5.3,0],[0,6.2,0,0,5.6,0]]],"actual":[[[0,10,0,0,5,0],[0,3,0,0,9,0]],[[0,10,0,0,5,0],[0,3,0,0,8,0]]]},{"seed":46406065,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.125,7,0.0625,0,13.375,0],[0.125,6.5,0.0625,0,12.375,0]],[[0,10.6875,0,0,11.4375,0],[0,7.9375,0,0,11.6875,0]]],"actual":[[[0,6,0,0,14,0],[0,8,0,0,14,0]],[[0,14,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46406067,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0,8,0,0,11.375,0],[0.1875,2.875,0,0,11.9375,0]],[[0,5.25,0,0,11.3125,0],[0,3.75,0,0,11,0]]],"actual":[[[0,8,0,0,11,0],[0,8,0,0,11,0]],[[0,5,0,0,11,0],[0,5,0,0,11,0]]]},{"seed":46406094,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.4375,4.5,0,0,8.875,0],[0.25,2.25,0.0625,0,8.3125,0]],[[0.3125,5.5,0,0,8.625,0],[0,4.125,0,0,8,0]]],"actual":[[[0,8,0,0,8,0],[1,0,0,0,10,0]],[[0,8,0,0,8,0],[0,8,0,0,8,0]]]},{"seed":46406095,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.875,1.25,0.875,0,7.25,0],[1,0,1,0,7,0]],[[0.125,9.3125,0,0,9.25,0],[0.5,2,0,0,9.5,0]]],"actual":[[[1,0,1,0,7,0],[1,0,1,0,7,0]],[[0,13,0,0,9,0],[0,4,0,0,9,0]]]},{"seed":46406096,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.125,2.625,0.0625,0,12,0],[0.25,3.8125,0,0,12.375,0]],[[0,3,0,0,11.0625,0],[0.0625,4.3125,0,0,11.5,0]]],"actual":[[[0,3,0,0,11,0],[1,0,0,0,13,0]],[[0,3,0,0,11,0],[0,3,0,0,12,0]]]},{"seed":46406116,"hand":5,"passes":2,"raw":252,"compatible":21,"n":16,"means":[[[1,0,0.4375,0,11.6875,0],[1,0,0.1875,0,12.4375,0]],[[0.875,1,0,0,13.125,0],[0.9375,0.5,0,0,13.0625,0]]],"actual":[[[1,0,0,0,13,0],[1,0,1,0,10,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46406117,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.8125,1,0.5,0,8.75,0],[1,0,0.6875,0,7.9375,0]],[[0.75,1.375,0,0,10.3125,0],[1,0,0,0,10,0]]],"actual":[[[1,0,1,0,7,0],[0,5,0,0,12,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46406119,"hand":4,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[1,0,0.8125,0,7.9375,0],[0.875,0.875,0.8125,0,8.5,0]],[[1,0,0,0,10,0],[1,0,0.9375,0,7.1875,0]]],"actual":[[[1,0,1,0,7,0],[1,0,1,0,7,0]],[[1,0,0,0,10,0],[1,0,1,0,7,0]]]},{"seed":46406125,"hand":5,"passes":1,"raw":462,"compatible":210,"n":16,"means":[[[0.8125,0.75,0.5625,0,11.9375,0],[0.875,0.3125,0.5,0,11.875,0]],[[0.625,1.75,0,0,13.375,0],[0.875,0.3125,0.4375,0,12.0625,0]]],"actual":[[[1,0,1,0,10,0],[1,0,1,0,10,0]],[[1,0,0,0,13,0],[1,0,1,0,10,0]]]},{"seed":46406136,"hand":4,"passes":1,"raw":15,"compatible":1,"n":1,"means":[[[0,11,0,0,9,0],[0,1,0,0,6,0]],[[0,11,0,0,9,0],[0,6,0,0,6,0]]],"actual":[[[0,11,0,0,9,0],[0,1,0,0,6,0]],[[0,11,0,0,9,0],[0,6,0,0,6,0]]]},{"seed":46406145,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.625,2,0.625,0,7.375,0],[0.9375,0.1875,0.9375,0,7.0625,0]],[[0,5.125,0,0,8.125,0],[0,4.875,0,0,8.125,0]]],"actual":[[[1,0,1,0,7,0],[1,0,1,0,7,0]],[[0,5,0,0,8,0],[0,5,0,0,8,0]]]},{"seed":46406153,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.75,0.75,0.3125,0,12.3125,0],[0.6875,1.3125,0.1875,0.125,13.1875,0]],[[0.6875,1.1875,0,0,13.3125,0],[0.6875,1.125,0.0625,0.0625,13.375,0]]],"actual":[[[1,0,1,0,10,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46406155,"hand":6,"passes":0,"raw":924,"compatible":924,"n":16,"means":[[[1,0,0.625,0,14.125,0],[1,0,0.5,0,14.6875,0]],[[0.9375,0.4375,0,0,16.125,0],[1,0,0.125,0,15.625,0]]],"actual":[[[1,0,0,0,16,0],[1,0,1,0,13,0]],[[1,0,0,0,16,0],[0,6,0,0,17,0]]]},{"seed":46406162,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.3125,6.125,0.125,0,8.9375,0],[0.625,2.25,0.5,0,8.5,0]],[[0.25,6.5,0,0,9.25,0],[0.3125,4,0,0,9.3125,0]]],"actual":[[[1,0,0,0,10,0],[1,0,1,0,7,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46406167,"hand":6,"passes":1,"raw":462,"compatible":210,"n":16,"means":[[[0.1875,5.375,0.1875,0,14.625,0],[0.375,3.6875,0.125,0,15.1875,0]],[[0,5.6875,0,0,15,0],[0,4.3125,0,0,15.4375,0]]],"actual":[[[0,5,0,0,15,0],[0,5,0,0,20,0]],[[0,5,0,0,15,0],[1,0,0,0,16,0]]]},{"seed":46406181,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.875,0.625,0.1875,0,9.5625,0],[1,0,0.375,0,8.875,0]],[[0.9375,0.3125,0,0.0625,10.125,0],[0.9375,0.3125,0,0,10.0625,0]]],"actual":[[[1,0,0,0,10,0],[1,0,0,0,10,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46406199,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.375,3.4375,0.0625,0,15.4375,0],[0.875,0.375,0.1875,0,15.5625,0]],[[0.125,6.125,0,0,13.875,0.125],[0.0625,3.0625,0,0,14.125,0]]],"actual":[[[1,0,0,0,16,0],[1,0,0,0,16,0]],[[0,7,0,0,14,0],[0,7,0,0,14,0]]]}]. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b"}. Small exploratory cohort; uniform pass-compatible prior ignores choice likelihood, bounded sample noise, synthetic policies, global unlock/block allocation/loneZero provisional. Blocks not counted as wins. No new tournament; 15,216 strategy subtotal, legacy 180,000 separate. Next: independent larger holdout, stratify by pass evidence and compare branch models before promotion. No live PWA or Actions changes.

Reproduction (same loader and selector patch as prior run):
```js
function experiment(load,start,count){const e=load("engine"),p=load("pass-history-conditioned-support"),d=load("turn-dispatcher"),r=load("round-driver"),s=load("strategy-runner"),a=load("hidden-world-enumeration");const rows=[];for(let seed=start;seed<start+count;seed++){for(const snap of p.simulateSeed(seed).eligible){const st=snap.state,f=st.currentPlayer,h=st.hands[f],ds=h.filter(t=>t[0]===t[1]);if(ds.length!==1||ds[0][0]!==0||h.filter(t=>t.includes(0)&&t[0]!==t[1]).length!==1)continue;const groups=new Map();for(const x of d.turnOptions(st.branchState,st.openingState,h,st.stock).actions)groups.set(s.orbitKey(x,st),x);const rank=xs=>xs.sort((x,y)=>e.pipSum([y.tile])-e.pipSum([x.tile])||s.orbitKey(x,st).localeCompare(s.orbitKey(y,st)))[0];const actions=[true,false].map(z=>rank([...groups.values()].filter(x=>x.type==="single"&&x.tile[0]!==x.tile[1]&&x.tile.includes(0)===z)));if(actions.some(x=>!x))continue;const seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)));const spec={pool,hiddenHandSizes:seats.map(i=>st.hands[i].length),stockSize:0};const worlds=a.enumerateAllocations(spec,{maxWorlds:100000});const good=worlds.filter(w=>{const hs=st.hands.slice();seats.forEach((i,j)=>hs[i]=w.hiddenHands[j]);return snap.passHistory.every(pass=>!p.passTimeHand(hs[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))))});const actual=a.allocationFingerprint({hiddenHands:seats.map(i=>st.hands[i]),stock:[]});if(!good.some(w=>a.allocationFingerprint(w)===actual))throw Error("actual excluded");let rng=e.mixSeed32(seed^0x91ab)||1;const chosen=good.slice();for(let i=0;i<Math.min(16,chosen.length);i++){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;const j=i+Math.floor((rng>>>0)/4294967296*(chosen.length-i));[chosen[i],chosen[j]]=[chosen[j],chosen[i]]}const sample=chosen.slice(0,16);function evalWorld(w){const z=r.cloneRoundState(st);seats.forEach((i,j)=>z.hands[i]=w.hiddenHands[j].map(t=>t.slice()));return ["min-hand-pips-orbit-v1","fast-doubles-orbit-v1"].map(policy=>actions.map(x=>{const out=r.runRound(r.stepRound(z,()=>x),(o,v)=>s.chooseBy(policy,o,{state:v,seed,turns:v.turns,player:v.currentPlayer}));if(out.outcome.kind==="unresolved")throw Error("unresolved");const win=out.outcome.kind==="finish"&&out.outcome.playerIndex===f;return [+win,e.pipSum(out.hands[f]),+(win&&out.outcome.minus<0),+(out.outcome.kind==="block"),out.turns-st.turns,+(out.outcome.kind==="finish"&&!win&&out.outcome.minus<0)]}))}const vals=sample.map(evalWorld);const means=vals[0].map((v,i)=>v.map((q,j)=>q.map((_,k)=>vals.reduce((sum,t)=>sum+t[i][j][k],0)/vals.length)));rows.push({seed,hand:h.length,passes:snap.passHistory.length,raw:worlds.length,compatible:good.length,n:sample.length,means,actual:evalWorld({hiddenHands:seats.map(i=>st.hands[i])})});break;}}return rows}
```


## 2026-12-12 03:54 Asia/Baku — independent zero connector exception holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Isolated V8 CommonJS; native gates pending. Fresh seeds 46407000..46407299 (300 deals). Exact same selector patch, experiment function, candidate ranking and 16-world bounded sampling as 02:50 above. Group sums of position means (divide by n), policies min-hand-pips then fast-doubles, candidates break then preserve, metrics as prior run; exceptions count positions where preserve has strictly lower estimated finish probability. {"all":{"n":48,"worlds":734,"sums":[[[18.70416666666667,223.04999999999998,9.5625,0.25,584.0416666666667,1],[22.34166666666667,133.7375,13.229166666666668,0.0625,563.2583333333334,0.5625]],[[10.904166666666667,287.91249999999997,0,0.1875,581.4541666666667,0],[13.3625,189.2375,2.5,0.375,568.5291666666667,0.0625]]],"exceptions":[15,5]},"no-pass":{"n":38,"worlds":596,"sums":[[[14.225,180.89999999999998,6.725,0.0625,469.9375,0.9375],[16.7875,111.96249999999999,9.125,0.0625,454.7,0.5]],[[8.75,227.42499999999998,0,0,467.34999999999997,0],[9.8125,154.55,2.25,0.375,456.72499999999997,0]]],"exceptions":[13,5]},"hand6":{"n":23,"worlds":368,"sums":[[[7.875,115.3125,4.125,0.1875,331.9375,0.5],[10.625,68.3125,6,0,321.6875,0.375]],[[4.5625,154.8125,0,0.1875,323.1875,0],[6,97.5,1.25,0.125,318.75,0.0625]]],"exceptions":[5,3]},"pass":{"n":10,"worlds":138,"sums":[[[4.479166666666667,42.15,2.8375000000000004,0.1875,114.10416666666667,0.0625],[5.554166666666667,21.775,4.104166666666666,0,108.55833333333334,0.0625]],[[2.154166666666667,60.4875,0,0.1875,114.10416666666666,0],[3.55,34.6875,0.25,0,111.80416666666667,0.0625]]],"exceptions":[2,0]},"hand5":{"n":13,"worlds":197,"sums":[[[6.175,47.5625,2.8,0.0625,153.0125,0.4375],[5.5,35.4375,3.5,0.0625,144.3125,0.125]],[[2.75,69.775,0,0,151.8125,0],[2.75,49.2125,0.5,0.25,148.9375,0]]],"exceptions":[7,2]},"hand4":{"n":12,"worlds":169,"sums":[[[4.654166666666667,60.175,2.6375,0,99.09166666666667,0.0625],[6.216666666666667,29.9875,3.7291666666666665,0,97.25833333333334,0.0625]],[[3.591666666666667,63.325,0,0,106.45416666666667,0],[4.6125,42.525000000000006,0.75,0,100.84166666666667,0]]],"exceptions":[3,0]}}. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Per-position rows [{"seed":46407009,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0,4.6875,0,0,14.4375,0],[0.375,2.875,0.25,0,14.0625,0]],[[0,4.75,0,0,14.1875,0],[0,4,0,0,14,0]]],"actual":[[[0,4,0,0,17,0],[0,4,0,0,14,0]],[[0,7,0,0,14,0],[0,4,0,0,14,0]]]},{"seed":46407017,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.0625,7.375,0.0625,0,12.75,0],[0.0625,4.875,0,0,12.75,0]],[[0,10.625,0,0,11.1875,0],[0,5.8125,0,0.125,12.5,0]]],"actual":[[[0,9,0,0,11,0],[0,7,0,0,11,0]],[[0,11,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46407020,"hand":6,"passes":1,"raw":252,"compatible":252,"n":16,"means":[[[0.0625,7,0.0625,0,14.1875,0],[0.375,2.875,0.375,0,13.875,0]],[[0,7.1875,0,0,14.25,0],[0.125,4.375,0,0,14.3125,0]]],"actual":[[[0,6,0,0,14,0],[1,0,1,0,13,0]],[[0,6,0,0,14,0],[0,4,0,0,14,0]]]},{"seed":46407021,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.0625,6.75,0.0625,0,15,0.0625],[0.5,0.875,0.25,0,14.625,0.0625]],[[0.125,5.8125,0,0,15.5,0],[0.1875,1.25,0,0,15,0]]],"actual":[[[0,11,0,0,15,0],[1,0,0,0,16,0]],[[0,11,0,0,15,0],[0,1,0,0,15,0]]]},{"seed":46407034,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.875,0.625,0.125,0,13.0625,0],[1,0,0.8125,0,10.5625,0]],[[1,0,0,0,13,0],[1,0,0.1875,0,12.4375,0]]],"actual":[[[0,5,0,0,14,0],[1,0,1,0,10,0]],[[0,5,0,0,14,0],[1,0,0,0,13,0]]]},{"seed":46407039,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.4375,2.0625,0.375,0,11.3125,0],[0.25,2.25,0.1875,0,11.6875,0]],[[0,3.6875,0,0,12,0],[0.0625,2.8125,0.0625,0,11.875,0]]],"actual":[[[0,3,0,0,12,0],[0,3,0,0,12,0]],[[0,3,0,0,12,0],[0,3,0,0,12,0]]]},{"seed":46407043,"hand":5,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.875,0.75,0.375,0,12.3125,0],[0.8125,1,0.5,0.0625,12,0]],[[0.875,0.75,0,0,13.4375,0],[0.8125,1,0.25,0.0625,12.75,0]]],"actual":[[[1,0,0,0,16,0],[0,5,0,1,17,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46407047,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.5,2.8125,0.5,0,13.75,0],[0.4375,2.6875,0.4375,0,13.125,0.1875]],[[0,3.9375,0,0,14,0],[0,1.75,0,0,14,0]]],"actual":[[[0,6,0,0,14,0],[0,3,0,0,14,0]],[[0,7,0,0,14,0],[0,3,0,0,14,0]]]},{"seed":46407059,"hand":6,"passes":1,"raw":210,"compatible":210,"n":16,"means":[[[0.5625,4,0.1875,0,14.375,0],[0.6875,1.3125,0.6875,0,12.375,0]],[[0,9.375,0,0,11.75,0],[0.0625,3.6875,0,0,12.0625,0]]],"actual":[[[1,0,1,0,13,0],[1,0,1,0,13,0]],[[0,9,0,0,11,0],[0,5,0,0,11,0]]]},{"seed":46407078,"hand":4,"passes":2,"raw":6,"compatible":6,"n":6,"means":[[[0,11,0,0,5.5,0],[0,7,0,0,5.166666666666667,0]],[[0,11,0,0,5.5,0],[0,7,0,0,5.166666666666667,0]]],"actual":[[[0,11,0,0,5,0],[0,7,0,0,5,0]],[[0,11,0,0,5,0],[0,7,0,0,5,0]]]},{"seed":46407090,"hand":4,"passes":1,"raw":70,"compatible":15,"n":15,"means":[[[0.8666666666666667,0.4,0.6,0,8.466666666666667,0],[0.8666666666666667,0.4,0.6666666666666666,0,8.266666666666667,0]],[[0.4666666666666667,2.4,0,0,10.666666666666666,0],[0.8,0.6,0,0,10.2,0]]],"actual":[[[1,0,1,0,7,0],[1,0,1,0,7,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46407096,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.375,4.375,0.3125,0,8.1875,0],[0.125,4.4375,0,0,8.625,0]],[[0.0625,6.5625,0,0,8.625,0],[0.125,3.875,0,0,8.3125,0]]],"actual":[[[0,7,0,0,9,0],[0,7,0,0,8,0]],[[0,7,0,0,8,0],[0,7,0,0,8,0]]]},{"seed":46407100,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.25,6.75,0.25,0,9.6875,0.4375],[0,4.125,0,0,10.875,0.125]],[[0,5.5,0,0,11.1875,0],[0,3,0,0,11,0]]],"actual":[[[0,3,0,0,11,0],[0,3,0,0,11,0]],[[0,3,0,0,11,0],[0,3,0,0,11,0]]]},{"seed":46407101,"hand":6,"passes":0,"raw":3432,"compatible":3432,"n":16,"means":[[[0.9375,0.4375,0.3125,0,16.3125,0],[1,0,0.125,0,15.625,0]],[[1,0,0,0,16.9375,0],[0.9375,0.25,0,0,16.4375,0]]],"actual":[[[1,0,1,0,13,0],[1,0,0,0,16,0]],[[1,0,0,0,19,0],[1,0,0,0,16,0]]]},{"seed":46407106,"hand":5,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.4375,3.5,0.375,0,10.375,0],[0.0625,6.5625,0,0,9.125,0]],[[0,6.8125,0,0,9.375,0],[0,8.375,0,0,8.375,0]]],"actual":[[[0,9,0,0,8,0],[0,9,0,0,8,0]],[[0,9,0,0,8,0],[0,9,0,0,8,0]]]},{"seed":46407113,"hand":6,"passes":0,"raw":924,"compatible":924,"n":16,"means":[[[0.875,1.8125,0.125,0,15.75,0],[1,0,0.3125,0,15.0625,0]],[[0.75,3.25,0,0,16.25,0],[0.9375,0.25,0.0625,0,15.875,0]]],"actual":[[[1,0,0,0,16,0],[1,0,0,0,16,0]],[[1,0,0,0,16,0],[1,0,0,0,16,0]]]},{"seed":46407116,"hand":4,"passes":1,"raw":210,"compatible":210,"n":16,"means":[[[0.5625,2.4375,0.3125,0,10.25,0.0625],[0.5,0.8125,0,0,11.5625,0.0625]],[[0.625,1.625,0,0,10.75,0],[1,0,0,0,10,0]]],"actual":[[[1,0,1,0,7,0],[0,1,0,0,15,0]],[[1,0,0,0,10,0],[1,0,0,0,13,0]]]},{"seed":46407117,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.3125,5.375,0,0,12.3125,0],[0.3125,2.1875,0.3125,0,11.375,0]],[[0.125,9.6875,0,0,12.125,0],[0.0625,3.1875,0,0,12.0625,0]]],"actual":[[[0,5,0,0,12,0],[0,3,0,0,12,0]],[[0,5,0,0,12,0],[0,5,0,0,12,0]]]},{"seed":46407121,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.375,4.0625,0.3125,0,14.375,0.1875],[0.5,3.25,0.125,0,14.9375,0.0625]],[[0.125,3.5,0,0,15.3125,0],[0.125,2.625,0,0,15.125,0]]],"actual":[[[1,0,1,0,13,0],[1,0,1,0,13,0]],[[1,0,0,0,16,0],[0,5,0,0,15,0]]]},{"seed":46407126,"hand":4,"passes":1,"raw":252,"compatible":126,"n":16,"means":[[[0.875,0.5,0.5,0,9.75,0],[1,0,0.5,0,8.5,0]],[[1,0,0,0,11.875,0],[1,0,0,0,10.9375,0]]],"actual":[[[0,4,0,0,14,0],[1,0,0,0,10,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46407129,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.625,1.5,0.125,0,14.1875,0],[0.9375,0.25,0.25,0,12.5,0]],[[0.5,2.1875,0,0,13.8125,0],[0.5,2.5625,0,0.1875,13.75,0]]],"actual":[[[0,4,0,0,14,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46407131,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.3125,3.3125,0.0625,0,9.125,0],[0.8125,0.375,0.75,0,7.5625,0]],[[0,4.1875,0,0,9,0],[0,3.25,0,0,9,0]]],"actual":[[[0,4,0,0,9,0],[1,0,1,0,7,0]],[[0,4,0,0,9,0],[0,4,0,0,9,0]]]},{"seed":46407139,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.4375,3.75,0.4375,0,13.1875,0],[0.25,4.375,0.1875,0,13.5625,0]],[[0,7.1875,0,0,13,0],[0,6.875,0,0,13,0]]],"actual":[[[0,6,0,0,15,0],[0,5,0,0,15,0]],[[0,10,0,0,12,0],[0,9,0,0,12,0]]]},{"seed":46407142,"hand":6,"passes":1,"raw":210,"compatible":84,"n":16,"means":[[[0.0625,6,0.0625,0.125,15.3125,0],[0.375,4,0.1875,0,14,0]],[[0,10.6875,0,0.125,12.8125,0],[0.25,6.3125,0,0,13.1875,0.0625]]],"actual":[[[0,6,0,0,18,0],[1,0,1,0,13,0]],[[0,10,0,0,12,0],[0,9,0,0,12,0]]]},{"seed":46407146,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.3125,5.125,0,0,12.4375,0],[0.5625,1.375,0.1875,0,12,0]],[[0.125,5.25,0,0,12.125,0],[0.125,2.25,0,0,12.125,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,13,0]],[[0,6,0,0,12,0],[1,0,0,0,13,0]]]},{"seed":46407153,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.4375,4.5,0.0625,0.0625,12.6875,0],[0.1875,2.375,0,0,11.375,0]],[[0.125,7.6875,0,0,11.25,0],[0.1875,2.1875,0,0,11.375,0]]],"actual":[[[1,0,1,0,10,0],[0,2,0,0,11,0]],[[1,0,0,0,13,0],[0,2,0,0,11,0]]]},{"seed":46407154,"hand":6,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0,12.3125,0,0,10.875,0],[0,7.5,0,0,10.4375,0]],[[0,21.5625,0,0,8.5625,0],[0,12.9375,0,0,8.1875,0]]],"actual":[[[0,11,0,0,11,0],[0,8,0,0,11,0]],[[0,18,0,0,8,0],[0,13,0,0,8,0]]]},{"seed":46407162,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.125,5.75,0.0625,0,14.1875,0],[0.375,3.4375,0.3125,0,13.5625,0]],[[0,5.25,0,0,14,0],[0,6.6875,0,0,12.5625,0]]],"actual":[[[0,6,0,0,14,0],[0,4,0,0,14,0]],[[0,4,0,0,14,0],[0,4,0,0,14,0]]]},{"seed":46407163,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.4375,3.75,0.1875,0,15.125,0],[0.625,2.4375,0.5625,0,14.0625,0]],[[0.125,5.8125,0,0,15.25,0],[0.4375,4.125,0.0625,0,15.25,0]]],"actual":[[[1,0,0,0,16,0],[1,0,1,0,13,0]],[[0,6,0,0,15,0],[0,5,0,0,15,0]]]},{"seed":46407164,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.5,3.25,0.1875,0,15.5625,0],[0.4375,3.5625,0.125,0,14.5,0]],[[0.1875,4.5625,0,0,14.375,0],[0.1875,3.25,0,0,14.375,0]]],"actual":[[[0,4,0,0,14,0],[1,0,0,0,16,0]],[[1,0,0,0,16,0],[1,0,0,0,16,0]]]},{"seed":46407172,"hand":6,"passes":0,"raw":210,"compatible":210,"n":16,"means":[[[0.125,4.6875,0,0,14.3125,0],[0.3125,6.625,0.25,0,13.1875,0]],[[0,12.0625,0,0,12,0],[0.1875,12.75,0,0,12.5625,0]]],"actual":[[[0,7,0,0,12,0],[0,6,0,0,12,0]],[[0,11,0,0,12,0],[0,13,0,0,12,0]]]},{"seed":46407182,"hand":4,"passes":0,"raw":10,"compatible":10,"n":10,"means":[[[0.1,9.2,0.1,0,6.3,0],[0.1,3.6,0,0,8,0]],[[0,9.6,0,0,6.4,0],[0,8,0,0,6.4,0]]],"actual":[[[0,11,0,0,6,0],[1,0,0,0,10,0]],[[0,11,0,0,6,0],[0,4,0,0,8,0]]]},{"seed":46407190,"hand":6,"passes":0,"raw":1716,"compatible":1716,"n":16,"means":[[[0.75,2.875,0.6875,0,14.5625,0],[0.9375,1.25,0.3125,0,15.1875,0]],[[0.875,2.1875,0,0,16.25,0],[1,0,0,0,16,0]]],"actual":[[[1,0,0,0,19,0],[1,0,1,0,13,0]],[[1,0,0,0,16,0],[1,0,0,0,16,0]]]},{"seed":46407199,"hand":5,"passes":1,"raw":70,"compatible":70,"n":16,"means":[[[0.625,2.625,0.3125,0,11.6875,0],[0.3125,4.8125,0.25,0,11,0]],[[0,7,0,0,11.125,0],[0,5.625,0,0,11.0625,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,13,0]],[[0,7,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46407201,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.1875,8.3125,0.125,0,14.9375,0],[0.5,3.8125,0.0625,0,15.3125,0]],[[0.125,6.5,0,0,15.125,0],[0.125,3.5,0,0,15.125,0]]],"actual":[[[0,9,0,0,15,0],[0,9,0,0,15,0]],[[0,7,0,0,15,0],[0,7,0,0,15,0]]]},{"seed":46407202,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.0625,6.875,0,0,8.375,0],[0,2.75,0,0,8.9375,0]],[[0,7.1875,0,0,8.25,0],[0,4.5,0,0,8,0]]],"actual":[[[0,12,0,0,8,0],[0,1,0,0,8,0]],[[0,12,0,0,8,0],[0,5,0,0,8,0]]]},{"seed":46407207,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.0625,5.75,0.0625,0,13.5625,0.125],[0.0625,3.75,0.0625,0,13.125,0]],[[0,8.625,0,0,11.5625,0],[0,6.75,0,0,11.1875,0]]],"actual":[[[0,3,0,0,14,0],[0,3,0,0,14,0]],[[0,16,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46407213,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.375,7,0.25,0,14.625,0],[0.125,6.375,0.125,0,15.0625,0]],[[0.0625,11.4375,0,0,15.0625,0],[0,7.1875,0,0,15.3125,0]]],"actual":[[[0,6,0,0,15,0],[0,6,0,0,15,0]],[[0,6,0,0,15,0],[0,6,0,0,15,0]]]},{"seed":46407220,"hand":6,"passes":1,"raw":462,"compatible":84,"n":16,"means":[[[0.0625,7.1875,0,0.0625,14.375,0],[0.4375,0.5625,0.4375,0,13.8125,0]],[[0.0625,5.8125,0,0.0625,14.375,0],[0.3125,1.6875,0.25,0,13.875,0]]],"actual":[[[0,5,0,0,14,0],[0,8,0,0,14,0]],[[0,5,0,0,14,0],[0,1,0,0,17,0]]]},{"seed":46407230,"hand":5,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.0625,9.875,0,0,11,0],[0.0625,6.375,0,0,10.625,0]],[[0,11.25,0,0,10.375,0],[0,8.4375,0,0,10.125,0]]],"actual":[[[0,6,0,0,11,0],[0,5,0,0,12,0]],[[0,6,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46407233,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.0625,5.5,0,0,8.4375,0],[0.875,1,0.875,0,7.125,0]],[[0,4,0,0,8.1875,0],[0,5,0,0,8.25,0]]],"actual":[[[0,8,0,0,9,0],[1,0,1,0,7,0]],[[0,4,0,0,8,0],[0,5,0,0,8,0]]]},{"seed":46407235,"hand":4,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.875,0.625,0.5,0,8.75,0],[0.9375,0.3125,0.75,0,7.875,0]],[[0.75,1.3125,0,0,10.6875,0],[0.875,0.625,0.5625,0,8.75,0]]],"actual":[[[0,5,0,0,12,0],[1,0,0,0,10,0]],[[0,5,0,0,12,0],[1,0,0,0,13,0]]]},{"seed":46407241,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.4375,4.875,0,0,15.4375,0.125],[0.25,1.875,0.125,0,14.9375,0.0625]],[[0.25,3.9375,0,0,15.25,0],[0.1875,1.125,0.125,0,14.8125,0]]],"actual":[[[1,0,0,0,16,0],[1,0,0,0,16,0]],[[0,5,0,0,15,0],[0,6,0,0,15,0]]]},{"seed":46407249,"hand":5,"passes":1,"raw":70,"compatible":5,"n":5,"means":[[[0.8,1,0.8,0,10.2,0],[1,0,1,0,10,0]],[[0,5.4,0,0,11,0],[0,5.4,0,0,11,0]]],"actual":[[[1,0,1,0,10,0],[1,0,1,0,10,0]],[[0,5,0,0,11,0],[0,5,0,0,11,0]]]},{"seed":46407258,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.125,3.875,0,0,11.75,0],[0,4.125,0,0,11.1875,0]],[[0,4.5625,0,0,11,0],[0,4.375,0,0,11,0]]],"actual":[[[0,5,0,0,12,0],[0,2,0,0,12,0]],[[0,3,0,0,11,0],[0,3,0,0,11,0]]]},{"seed":46407276,"hand":4,"passes":0,"raw":10,"compatible":10,"n":10,"means":[[[0,14.2,0,0,6.2,0],[0,9.3,0,0,6.2,0]],[[0,14.2,0,0,6.2,0],[0,9.3,0,0,6.2,0]]],"actual":[[[0,15,0,0,6,0],[0,10,0,0,6,0]],[[0,15,0,0,6,0],[0,10,0,0,6,0]]]},{"seed":46407280,"hand":6,"passes":0,"raw":3432,"compatible":3432,"n":16,"means":[[[0.875,0.875,0.4375,0,14.9375,0],[1,0,0.6875,0,14.5,0]],[[0.875,0.75,0,0,16.1875,0],[0.9375,0.3125,0.75,0,14,0]]],"actual":[[[1,0,1,0,13,0],[1,0,1,0,13,0]],[[1,0,0,0,16,0],[1,0,1,0,13,0]]]},{"seed":46407293,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.5625,1.75,0.25,0,9.75,0],[1,0,0.1875,0,9.4375,0]],[[0.6875,1.25,0,0,10.3125,0],[0.8125,0.375,0.1875,0,9.625,0]]],"actual":[[[0,4,0,0,11,0],[1,0,0,0,10,0]],[[0,4,0,0,11,0],[1,0,0,0,10,0]]]}]. Exploratory, uniform pass-compatible prior, synthetic policies, bounded sample noise, global unlock/block allocation/loneZero provisional. No new tournament; 15,216 strategy subtotal, legacy 180,000 separate. Next: inspect exceptions for visible branch geometry and connector pip rank, then independent holdout of a prespecified exception rule. No live PWA or Actions changes.


## 2026-12-12 04:50 Asia/Baku — zero connector exception feature audit

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Replayed selector for all 48 recorded positions from seeds 46407000..46407299 (48 selected seeds, no new independent deals or rollouts). Same selector patch and candidate ranking as 02:50; verified hand size and pass count match each stored row. Reused existing 734 sampled worlds and two policy outcome means, not new samples. Group metrics n, d=sum of preserve-minus-break finish probability, p=sum of preserve-minus-break terminal pips, negative=count of negative finish differences; policy order min-pips, fast-doubles. Divide sums by n. Groups overlap; exploratory only. {"all":{"n":48,"d":[3.6375,2.4583333333333335],"p":[-89.3125,-98.67499999999998],"negative":[15,5]},"no-zero-end":{"n":30,"d":[1.5625,1.3125],"p":[-42.5,-63.0625],"negative":[11,4]},"connector-end":{"n":48,"d":[3.6375,2.4583333333333335],"p":[-89.3125,-98.67499999999998],"negative":[15,5]},"connector-high":{"n":23,"d":[1.7,1.1875],"p":[-25.1625,-23.975],"negative":[7,3]},"alternative-heavier":{"n":45,"d":[2.5625,2.3333333333333335],"p":[-83.5,-98.98749999999998],"negative":[15,5]},"connector-linked":{"n":38,"d":[1.75,1.8958333333333335],"p":[-60.2125,-84.38749999999999],"negative":[13,4]},"connector-low":{"n":25,"d":[1.9375,1.2708333333333335],"p":[-64.15,-74.69999999999999],"negative":[8,2]},"zero-end":{"n":18,"d":[2.075,1.1458333333333335],"p":[-46.8125,-35.6125],"negative":[4,1]},"connector-isolated":{"n":10,"d":[1.8875,0.5625],"p":[-29.1,-14.2875],"negative":[2,1]},"alternative-not-heavier":{"n":3,"d":[1.075,0.125],"p":[-5.8125,0.3125],"negative":[0,0]}}. Features: k is nonzero endpoint of unique zero connector; high k>=4; ends from active branches; linked if another hand tile contains k; alternative-heavier if selected nonzero tile pip sum > k. Source blobs {"pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Per-position feature replay [{"seed":46407009,"k":5,"ends":[1,2,3,5],"hand":["2-6","3-4","0-0","2-5","0-5","1-3"],"actions":[{"tile":[0,5],"side":"down"},{"tile":[2,6],"side":"left"}],"diff":[0.375,0],"pip":[-1.8125,-0.75]},{"seed":46407017,"k":3,"ends":[4,4,3,1],"hand":["2-5","0-0","2-3","2-6","0-3","1-3"],"actions":[{"tile":[0,3],"side":"right"},{"tile":[2,3],"side":"right"}],"diff":[0,0],"pip":[-2.5,-4.8125]},{"seed":46407020,"k":4,"ends":[4,5,1,0],"hand":["2-4","4-5","0-0","3-6","4-6","0-4"],"actions":[{"tile":[0,4],"side":"up"},{"tile":[4,6],"side":"up"}],"diff":[0.3125,0.125],"pip":[-4.125,-2.8125]},{"seed":46407021,"k":1,"ends":[1,0,5,6],"hand":["2-4","2-6","1-2","3-6","0-0","0-1"],"actions":[{"tile":[0,1],"side":"up"},{"tile":[3,6],"side":"down"}],"diff":[0.4375,0.0625],"pip":[-5.875,-4.5625]},{"seed":46407034,"k":2,"ends":[2,5,3,1],"hand":["0-2","4-5","2-3","1-6","0-0"],"actions":[{"tile":[0,2],"side":"up"},{"tile":[4,5],"side":"left"}],"diff":[0.125,0],"pip":[-0.625,0]},{"seed":46407039,"k":4,"ends":[2,4,1,6],"hand":["1-2","2-4","2-3","0-4","0-0"],"actions":[{"tile":[0,4],"side":"left"},{"tile":[2,4],"side":"up"}],"diff":[-0.1875,0.0625],"pip":[0.1875,-0.875]},{"seed":46407043,"k":5,"ends":[4,6,1,5],"hand":["0-0","4-6","0-5","1-6","2-4"],"actions":[{"tile":[0,5],"side":"down"},{"tile":[4,6],"side":"up"}],"diff":[-0.0625,-0.0625],"pip":[0.25,0.25]},{"seed":46407047,"k":1,"ends":[4,1,4,3],"hand":["0-1","1-6","2-4","0-0","2-3","1-2"],"actions":[{"tile":[0,1],"side":"left"},{"tile":[1,6],"side":"left"}],"diff":[-0.0625,0],"pip":[-0.125,-2.1875]},{"seed":46407059,"k":1,"ends":[1,1,4,3],"hand":["4-6","0-1","1-4","1-5","1-3","0-0"],"actions":[{"tile":[0,1],"side":"left"},{"tile":[4,6],"side":"right"}],"diff":[0.125,0.0625],"pip":[-2.6875,-5.6875]},{"seed":46407078,"k":2,"ends":[2,0,0,2],"hand":["2-3","0-2","2-4","0-0"],"actions":[{"tile":[0,2],"side":"down"},{"tile":[2,4],"side":"down"}],"diff":[0,0],"pip":[-4,-4]},{"seed":46407090,"k":3,"ends":[1,3,0,1],"hand":["1-2","0-0","0-3","1-3"],"actions":[{"tile":[0,3],"side":"left"},{"tile":[1,3],"side":"down"}],"diff":[0,0.33333333333333337],"pip":[0,-1.7999999999999998]},{"seed":46407096,"k":4,"ends":[0,1,0,4],"hand":["0-4","3-4","0-0","2-5"],"actions":[{"tile":[0,4],"side":"down"},{"tile":[3,4],"side":"down"}],"diff":[-0.25,0.0625],"pip":[0.0625,-2.6875]},{"seed":46407100,"k":3,"ends":[6,3,0,1],"hand":["1-2","0-0","2-3","1-3","0-3"],"actions":[{"tile":[0,3],"side":"left"},{"tile":[2,3],"side":"left"}],"diff":[-0.25,0],"pip":[-2.625,-2.5]},{"seed":46407101,"k":4,"ends":[1,4,2,0],"hand":["3-4","4-6","0-0","2-6","0-4","2-5"],"actions":[{"tile":[0,4],"side":"left"},{"tile":[4,6],"side":"left"}],"diff":[0.0625,-0.0625],"pip":[-0.4375,0.25]},{"seed":46407106,"k":5,"ends":[5,5,6,1],"hand":["1-4","4-5","0-5","0-0","1-3"],"actions":[{"tile":[0,5],"side":"left"},{"tile":[4,5],"side":"left"}],"diff":[-0.375,0],"pip":[3.0625,1.5625]},{"seed":46407113,"k":4,"ends":[3,5,1,4],"hand":["3-6","5-6","0-4","2-3","3-5","0-0"],"actions":[{"tile":[0,4],"side":"down"},{"tile":[5,6],"side":"left"}],"diff":[0.125,0.1875],"pip":[-1.8125,-3]},{"seed":46407116,"k":1,"ends":[3,3,0,1],"hand":["0-0","1-3","0-1","1-2"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[1,3],"side":"down"}],"diff":[-0.0625,0.375],"pip":[-1.625,-1.625]},{"seed":46407117,"k":3,"ends":[1,3,6,2],"hand":["0-0","3-6","0-3","2-6","2-3"],"actions":[{"tile":[0,3],"side":"left"},{"tile":[3,6],"side":"left"}],"diff":[0,-0.0625],"pip":[-3.1875,-6.5]},{"seed":46407121,"k":3,"ends":[4,0,3,1],"hand":["0-3","1-2","2-5","0-0","2-3","3-4"],"actions":[{"tile":[0,3],"side":"right"},{"tile":[3,4],"side":"right"}],"diff":[0.125,0],"pip":[-0.8125,-0.875]},{"seed":46407126,"k":3,"ends":[0,2,2,3],"hand":["1-3","0-3","0-0","2-6"],"actions":[{"tile":[0,3],"side":"down"},{"tile":[1,3],"side":"down"}],"diff":[0.125,0],"pip":[-0.5,0]},{"seed":46407129,"k":4,"ends":[0,0,1,4],"hand":["2-5","3-4","0-4","1-3","0-0"],"actions":[{"tile":[0,4],"side":"down"},{"tile":[3,4],"side":"down"}],"diff":[0.3125,0],"pip":[-1.25,0.375]},{"seed":46407131,"k":2,"ends":[1,6,4,2],"hand":["1-3","2-5","0-2","0-0"],"actions":[{"tile":[0,2],"side":"down"},{"tile":[2,5],"side":"down"}],"diff":[0.5,0],"pip":[-2.9375,-0.9375]},{"seed":46407139,"k":5,"ends":[5,6,1,5],"hand":["1-5","0-5","4-5","0-0","2-4","1-3"],"actions":[{"tile":[0,5],"side":"down"},{"tile":[4,5],"side":"down"}],"diff":[-0.1875,0],"pip":[0.625,-0.3125]},{"seed":46407142,"k":4,"ends":[5,4,0,2],"hand":["1-3","0-0","2-4","0-4","2-3","2-5"],"actions":[{"tile":[0,4],"side":"left"},{"tile":[2,5],"side":"up"}],"diff":[0.3125,0.25],"pip":[-2,-4.375]},{"seed":46407146,"k":2,"ends":[2,1,2,1],"hand":["0-0","4-6","0-2","2-4","1-5"],"actions":[{"tile":[0,2],"side":"right"},{"tile":[1,5],"side":"down"}],"diff":[0.25,0],"pip":[-3.75,-3]},{"seed":46407153,"k":2,"ends":[2,6,4,1],"hand":["0-0","0-2","4-5","3-5","1-2"],"actions":[{"tile":[0,2],"side":"up"},{"tile":[4,5],"side":"right"}],"diff":[-0.25,0.0625],"pip":[-2.125,-5.5]},{"seed":46407154,"k":2,"ends":[3,2,6,4],"hand":["0-2","2-5","0-0","2-4","2-3","4-5"],"actions":[{"tile":[0,2],"side":"left"},{"tile":[4,5],"side":"down"}],"diff":[0,0],"pip":[-4.8125,-8.625]},{"seed":46407162,"k":4,"ends":[1,3,3,4],"hand":["0-4","2-4","2-3","2-6","1-3","0-0"],"actions":[{"tile":[0,4],"side":"down"},{"tile":[2,4],"side":"down"}],"diff":[0.25,0],"pip":[-2.3125,1.4375]},{"seed":46407163,"k":5,"ends":[5,3,1,2],"hand":["0-5","2-4","3-4","2-6","0-0","2-5"],"actions":[{"tile":[0,5],"side":"up"},{"tile":[2,6],"side":"down"}],"diff":[0.1875,0.3125],"pip":[-1.3125,-1.6875]},{"seed":46407164,"k":1,"ends":[6,2,1,1],"hand":["0-1","4-6","3-4","1-6","0-0","1-3"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[4,6],"side":"up"}],"diff":[-0.0625,0],"pip":[0.3125,-1.3125]},{"seed":46407172,"k":6,"ends":[3,3,6,1],"hand":["0-0","0-6","3-6","1-3","2-6","2-5"],"actions":[{"tile":[0,6],"side":"right"},{"tile":[3,6],"side":"right"}],"diff":[0.1875,0.1875],"pip":[1.9375,0.6875]},{"seed":46407182,"k":5,"ends":[5,1,3,0],"hand":["1-3","3-4","0-0","0-5"],"actions":[{"tile":[0,5],"side":"up"},{"tile":[3,4],"side":"right"}],"diff":[0,0],"pip":[-5.6,-1.5999999999999996]},{"seed":46407190,"k":1,"ends":[4,1,2,1],"hand":["5-6","1-6","2-6","0-0","3-6","0-1"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[2,6],"side":"right"}],"diff":[0.1875,0.125],"pip":[-1.625,-2.1875]},{"seed":46407199,"k":5,"ends":[6,3,5,3],"hand":["0-0","3-4","4-5","0-5","3-5"],"actions":[{"tile":[0,5],"side":"right"},{"tile":[4,5],"side":"right"}],"diff":[-0.3125,0],"pip":[2.1875,-1.375]},{"seed":46407201,"k":1,"ends":[6,4,2,1],"hand":["0-1","2-6","4-5","0-0","5-6","3-4"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[5,6],"side":"up"}],"diff":[0.3125,0],"pip":[-4.5,-3]},{"seed":46407202,"k":1,"ends":[1,0,4,6],"hand":["2-3","0-0","3-4","0-1"],"actions":[{"tile":[0,1],"side":"up"},{"tile":[3,4],"side":"right"}],"diff":[-0.0625,0],"pip":[-4.125,-2.6875]},{"seed":46407207,"k":5,"ends":[4,5,1,4],"hand":["3-5","1-2","0-5","2-3","1-3","0-0"],"actions":[{"tile":[0,5],"side":"left"},{"tile":[3,5],"side":"left"}],"diff":[0,0],"pip":[-2,-1.875]},{"seed":46407213,"k":4,"ends":[5,4,1,4],"hand":["0-0","3-5","0-4","2-4","4-5","2-5"],"actions":[{"tile":[0,4],"side":"down"},{"tile":[4,5],"side":"down"}],"diff":[-0.25,-0.0625],"pip":[-0.625,-4.25]},{"seed":46407220,"k":1,"ends":[6,2,3,1],"hand":["3-6","0-1","2-6","2-5","2-3","0-0"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[3,6],"side":"up"}],"diff":[0.375,0.25],"pip":[-6.625,-4.125]},{"seed":46407230,"k":5,"ends":[5,0,2,0],"hand":["5-6","0-5","2-4","0-0","2-5"],"actions":[{"tile":[0,5],"side":"up"},{"tile":[5,6],"side":"up"}],"diff":[0,0],"pip":[-3.5,-2.8125]},{"seed":46407233,"k":5,"ends":[4,0,1,5],"hand":["1-3","0-0","2-6","0-5"],"actions":[{"tile":[0,5],"side":"down"},{"tile":[1,3],"side":"right"}],"diff":[0.8125,0],"pip":[-4.5,1]},{"seed":46407235,"k":6,"ends":[1,5,4,6],"hand":["2-4","2-3","0-6","0-0"],"actions":[{"tile":[0,6],"side":"down"},{"tile":[2,4],"side":"right"}],"diff":[0.0625,0.125],"pip":[-0.3125,-0.6875]},{"seed":46407241,"k":1,"ends":[1,4,2,1],"hand":["1-4","0-0","0-1","1-6","2-6","2-4"],"actions":[{"tile":[0,1],"side":"down"},{"tile":[1,6],"side":"down"}],"diff":[-0.1875,-0.0625],"pip":[-3,-2.8125]},{"seed":46407249,"k":6,"ends":[6,0,1,1],"hand":["3-4","0-6","2-3","0-0","1-5"],"actions":[{"tile":[0,6],"side":"up"},{"tile":[1,5],"side":"down"}],"diff":[0.19999999999999996,0],"pip":[-1,0]},{"seed":46407258,"k":2,"ends":[3,2,4,1],"hand":["1-4","0-0","1-2","2-3","0-2"],"actions":[{"tile":[0,2],"side":"left"},{"tile":[1,4],"side":"down"}],"diff":[-0.125,0],"pip":[0.25,-0.1875]},{"seed":46407276,"k":3,"ends":[2,3,0,2],"hand":["0-0","3-5","0-3","3-4"],"actions":[{"tile":[0,3],"side":"left"},{"tile":[3,5],"side":"left"}],"diff":[0,0],"pip":[-4.899999999999999,-4.899999999999999]},{"seed":46407280,"k":5,"ends":[5,1,6,4],"hand":["2-3","0-5","3-4","3-6","1-6","0-0"],"actions":[{"tile":[0,5],"side":"up"},{"tile":[1,6],"side":"left"}],"diff":[0.125,0.0625],"pip":[-0.875,-0.4375]},{"seed":46407293,"k":2,"ends":[2,4,1,6],"hand":["2-3","0-0","1-3","0-2"],"actions":[{"tile":[0,2],"side":"up"},{"tile":[2,3],"side":"up"}],"diff":[0.4375,0.125],"pip":[-1.75,-0.875]}]. Uniform pass-compatible prior, synthetic policies, global unlock/block allocation/loneZero provisional; native gates not executed. No new tournament, 15,216 strategy subtotal, legacy 180,000 separate. Next: independent holdout of connector-linked vs isolated and alternative-heavier vs not, prespecified groups, report uncertainty at deal level; do not infer causality from overlapping subgroups. No live PWA or Actions changes.


## 2026-12-12 05:54 Asia/Baku — independent zero connector feature holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Fresh seeds 46408000..46408299. Same 02:50 reproduction and selector patch, adding linked/heavier flags as defined in 04:50. First qualifying position per deal; up to 16 pass-compatible worlds, paired candidate continuations, min-pips then fast-doubles. Position-weighted preserve-minus-break finish probability (d) and pips (p), sample SE across deals, not across worlds. {"deals":300,"positions":41,"worlds":649,"rollouts":2760,"summary":{"all":{"n":41,"d":[{"mean":0.06930894308943089,"se":0.039687164872142286},{"mean":0.028353658536585367,"se":0.026919540481337215}],"p":[{"mean":-1.2236788617886178,"se":0.22900351911698258},{"mean":-1.6177845528455284,"se":0.470489298555969}]},"linked":{"n":29,"d":[{"mean":0.04410919540229886,"se":0.05200775190883809},{"mean":0.0228448275862069,"se":0.036754017771127634}],"p":[{"mean":-1.1912356321839082,"se":0.2614115515481074},{"mean":-1.9488505747126437,"se":0.6522418255294218}]},"heavier":{"n":38,"d":[{"mean":0.0682017543859649,"se":0.042510255067610886},{"mean":0.024013157894736844,"se":0.02843717643957741}],"p":[{"mean":-1.2462719298245615,"se":0.24319304012681664},{"mean":-1.6698464912280702,"se":0.5061763997150402}]},"isolated":{"n":12,"d":[{"mean":0.13020833333333334,"se":0.049535205506750044},{"mean":0.041666666666666664,"se":0.025899231687835877}],"p":[{"mean":-1.3020833333333333,"se":0.4799996876314219},{"mean":-0.8177083333333334,"se":0.22580065003071387}]},"not-heavier":{"n":3,"d":[{"mean":0.08333333333333333,"se":0.08333333333333334},{"mean":0.08333333333333333,"se":0.08333333333333334}],"p":[{"mean":-0.9375,"se":0.6564979690245304},{"mean":-0.9583333333333334,"se":0.4805234414446165}]}}}. Source blobs {"pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Rows [{"seed":46408008,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.1875,5.125,0.1875,0,11.25,0],[0.3125,4.0625,0.3125,0,10.875,0]],[[0,5.5625,0,0,11.0625,0],[0,3.3125,0,0,11.0625,0]]],"actual":[[[0,7,0,0,12,0],[0,7,0,0,11,0]],[[0,9,0,0,11,0],[0,7,0,0,11,0]]]},{"seed":46408028,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.3125,5.0625,0.125,0,14.9375,0],[0.1875,4.875,0,0,14.75,0]],[[0.0625,7.75,0,0,14.8125,0],[0,6,0,0.0625,14.625,0]]],"actual":[[[0,6,0,0,14,0],[1,0,0,0,16,0]],[[0,21,0,0,14,0],[0,6,0,0,14,0]]]},{"seed":46408030,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":924,"compatible":924,"n":16,"means":[[[0.75,1.625,0.1875,0,14.125,0.0625],[0.8125,0.9375,0.125,0,14.75,0]],[[0.8125,1.125,0,0.0625,14.4375,0],[0.9375,0.375,0.375,0,12.3125,0]]],"actual":[[[1,0,1,0,7,0],[1,0,0,0,10,0]],[[1,0,0,0,13,0],[1,0,0,0,16,0]]]},{"seed":46408041,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.6875,2.5,0,0,14,0],[1,0,0.125,0,12.625,0]],[[0.6875,2.5,0,0,14,0],[1,0,0,0,13,0]]],"actual":[[[1,0,1,0,10,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46408048,"linked":false,"heavier":false,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0,3.25,0,0,8.125,0],[0,3,0,0,8.1875,0]],[[0,3.25,0,0,8,0],[0,3,0,0,8,0]]],"actual":[[[0,3,0,0,8,0],[0,3,0,0,8,0]],[[0,3,0,0,8,0],[0,3,0,0,8,0]]]},{"seed":46408054,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.75,1.25,0.75,0,10.3125,0],[1,0,1,0,10,0]],[[0,7.5625,0,0,11.0625,0],[0.0625,1.875,0,0,11.3125,0]]],"actual":[[[1,0,1,0,10,0],[1,0,1,0,10,0]],[[0,7,0,0,11,0],[0,2,0,0,11,0]]]},{"seed":46408057,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":210,"compatible":210,"n":16,"means":[[[0.5625,2.6875,0.125,0,15.1875,0],[0.3125,1.5625,0.125,0,13.8125,0]],[[0.0625,17.3125,0,0,12.25,0.125],[0.0625,7.5,0,0,12.25,0.0625]]],"actual":[[[0,5,0,0,15,0],[0,1,0,0,15,0]],[[0,12,0,0,12,0],[0,8,0,0,12,0]]]},{"seed":46408059,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.5,2.75,0.375,0,14.4375,0],[0.375,3.125,0.0625,0,14.5625,0]],[[0.0625,5.4375,0,0,14.375,0],[0.3125,3.4375,0.0625,0,14.4375,0]]],"actual":[[[1,0,1,0,13,0],[0,5,0,0,14,0]],[[0,11,0,0,14,0],[0,5,0,0,14,0]]]},{"seed":46408078,"linked":true,"heavier":true,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[1,0,0,0,10,0],[1,0,0.0625,0,9.8125,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]],"actual":[[[1,0,0,0,10,0],[1,0,0,0,10,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46408079,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.625,2.25,0.5625,0,14.0625,0],[0.75,0.5,0.4375,0,14.4375,0]],[[0.125,4.0625,0,0,15.125,0],[0,2.1875,0,0,15,0]]],"actual":[[[1,0,1,0,13,0],[0,2,0,0,15,0]],[[0,3,0,0,15,0],[0,3,0,0,15,0]]]},{"seed":46408082,"linked":true,"heavier":true,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.5,2.3125,0,0.0625,10.5,0],[0.9375,0.25,0,0,10.0625,0]],[[0.4375,2.625,0,0.0625,10.625,0],[0.9375,0.25,0,0,10.0625,0]]],"actual":[[[0,4,0,0,11,0],[1,0,0,0,10,0]],[[0,4,0,0,11,0],[1,0,0,0,10,0]]]},{"seed":46408084,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.0625,7.4375,0,0,11.0625,0],[0.0625,6.5,0,0.0625,10.125,0]],[[0,8.375,0,0,10,0],[0,10.8125,0,0,8.5625,0]]],"actual":[[[0,5,0,0,8,0],[0,5,0,0,8,0]],[[0,14,0,0,8,0],[0,11,0,0,8,0]]]},{"seed":46408091,"linked":true,"heavier":true,"hand":4,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.9375,0.4375,0.625,0,8.75,0],[1,0,0.3125,0,9.25,0]],[[0.8125,2,0,0,11.875,0],[1,0,0,0,10.375,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,10,0]],[[1,0,0,0,13,0],[1,0,0,0,10,0]]]},{"seed":46408099,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[0.6875,1.25,0.375,0,9.1875,0],[0.875,0.5,0.5,0,8.625,0]],[[0.875,0.5,0,0,10.125,0],[0.8125,0.75,0.1875,0,9.625,0]]],"actual":[[[0,4,0,0,11,0],[0,4,0,0,11,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46408108,"linked":false,"heavier":true,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.4375,5.8125,0.125,0,13.1875,0],[1,0,0.8125,0,10.5625,0]],[[0.875,1.6875,0,0,13.125,0],[1,0,0.625,0,11.125,0]]],"actual":[[[0,20,0,0,14,0],[1,0,1,0,10,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46408130,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.25,3.25,0.1875,0,8.25,0],[0.375,1.875,0.125,0,9.5625,0]],[[0.0625,4.0625,0,0,8.375,0],[0.125,2.625,0,0,8.5,0]]],"actual":[[[0,3,0,0,8,0],[0,3,0,0,11,0]],[[0,3,0,0,8,0],[0,3,0,0,8,0]]]},{"seed":46408135,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.125,3.875,0,0,12.625,0],[0.5625,0.625,0.375,0,11.4375,0]],[[0.1875,3.875,0,0,12.1875,0],[0.1875,1.375,0,0,12.1875,0]]],"actual":[[[0,4,0,0,14,0],[1,0,1,0,10,0]],[[1,0,0,0,13,0],[0,4,0,0,12,0]]]},{"seed":46408141,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.5625,2.8125,0.5625,0,11,0],[0.625,1.5,0.5625,0,11.0625,0]],[[0.1875,3.25,0,0,12.1875,0],[0.25,3,0.1875,0,11.6875,0]]],"actual":[[[1,0,1,0,10,0],[1,0,1,0,10,0]],[[0,4,0,0,12,0],[0,4,0,0,12,0]]]},{"seed":46408143,"linked":true,"heavier":true,"hand":6,"passes":1,"raw":792,"compatible":330,"n":16,"means":[[[0.625,2.75,0.125,0,16.125,0],[0.75,0.9375,0.3125,0,14.8125,0]],[[0.25,5,0,0,15.4375,0],[0.375,1.25,0.0625,0,15.1875,0]]],"actual":[[[1,0,1,0,13,0],[1,0,0,0,16,0]],[[0,4,0,0,15,0],[0,1,0,0,15,0]]]},{"seed":46408145,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":70,"compatible":70,"n":16,"means":[[[1,0,0.5625,0,8.3125,0],[0.9375,0.375,0.6875,0,8.0625,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]],"actual":[[[1,0,0,0,10,0],[1,0,1,0,7,0]],[[1,0,0,0,10,0],[1,0,0,0,10,0]]]},{"seed":46408154,"linked":false,"heavier":true,"hand":5,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.125,4.125,0,0,12.125,0],[0.3125,2.75,0.0625,0,12.25,0]],[[0.1875,3.375,0,0,12.1875,0],[0.25,3.4375,0.1875,0,11.6875,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,13,0]],[[0,4,0,0,12,0],[0,4,0,0,12,0]]]},{"seed":46408157,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.625,3.4375,0.625,0,12.625,0],[0.25,5.6875,0.25,0,12.25,0]],[[0.0625,8.375,0,0,11.5,0],[0,9.875,0,0,11,0]]],"actual":[[[0,4,0,0,14,0],[0,4,0,0,14,0]],[[0,9,0,0,11,0],[0,9,0,0,11,0]]]},{"seed":46408160,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.4375,3.5625,0.3125,0,14.3125,0],[0.4375,3.5625,0.4375,0,13.75,0]],[[0.0625,5.375,0,0,14.125,0],[0.0625,5,0,0,14.125,0]]],"actual":[[[1,0,1,0,13,0],[0,5,0,0,18,0]],[[0,5,0,0,14,0],[0,5,0,0,18,0]]]},{"seed":46408171,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":924,"compatible":924,"n":16,"means":[[[0.625,2.875,0.125,0,15.8125,0.0625],[0.625,1.5,0.25,0,15.625,0]],[[0.6875,2.0625,0,0,16.5,0],[0.6875,1.25,0,0,16.3125,0]]],"actual":[[[0,4,0,0,17,0],[1,0,1,0,13,0]],[[0,4,0,0,17,0],[1,0,1,0,13,0]]]},{"seed":46408172,"linked":false,"heavier":false,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.1875,3.9375,0,0,8.5625,0],[0.4375,1.6875,0.0625,0,8.6875,0]],[[0,3.25,0,0,8.1875,0],[0.25,2.5,0,0,8.5,0]]],"actual":[[[1,0,0,0,10,0],[1,0,0,0,10,0]],[[0,3,0,0,8,0],[1,0,0,0,10,0]]]},{"seed":46408178,"linked":false,"heavier":true,"hand":5,"passes":1,"raw":126,"compatible":21,"n":16,"means":[[[0.125,3.75,0.125,0,11.4375,0],[0.3125,2.0625,0.25,0,11.25,0]],[[0.0625,4.25,0,0,11.125,0],[0.0625,3.3125,0,0,11.125,0]]],"actual":[[[0,3,0,0,14,0],[0,3,0,0,14,0]],[[0,3,0,0,11,0],[0,3,0,0,11,0]]]},{"seed":46408180,"linked":true,"heavier":true,"hand":4,"passes":1,"raw":15,"compatible":15,"n":15,"means":[[[0.4666666666666667,5.066666666666666,0.26666666666666666,0,8.6,0],[0.5333333333333333,3.1333333333333333,0.5333333333333333,0,6.733333333333333,0]],[[0.2,8,0,0,8.333333333333334,0],[0,5.733333333333333,0,0,7,0]]],"actual":[[[1,0,1,0,7,0],[1,0,1,0,7,0]],[[0,11,0,0,6,0],[0,2,0,0,9,0]]]},{"seed":46408184,"linked":true,"heavier":true,"hand":4,"passes":2,"raw":10,"compatible":10,"n":10,"means":[[[1,0,1,0,7,0],[0.9,0.2,0.9,0,6.9,0]],[[0.7,2.1,0,0,9.7,0],[0,4.1,0,0,7.7,0]]],"actual":[[[1,0,1,0,7,0],[0,2,0,0,6,0]],[[1,0,0,0,10,0],[0,9,0,0,6,0]]]},{"seed":46408209,"linked":false,"heavier":false,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0,3.3125,0,0,8.125,0],[0,3,0,0,8.1875,0]],[[0,4.875,0,0,8,0],[0,3,0,0,8,0]]],"actual":[[[0,3,0,0,8,0],[0,3,0,0,9,0]],[[0,3,0,0,8,0],[0,3,0,0,8,0]]]},{"seed":46408214,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0,11.875,0,0,12.875,0],[0,10.375,0,0,12.6875,0.0625]],[[0,9.125,0,0,12.25,0],[0,8.875,0,0,11.625,0]]],"actual":[[[0,3,0,0,14,0],[0,13,0,0,11,0]],[[0,3,0,0,15,0],[0,8,0,0,11,0]]]},{"seed":46408239,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.4375,5,0.1875,0,15.125,0],[0.375,3.25,0.25,0,14.4375,0.0625]],[[0.0625,5.75,0,0,15.0625,0],[0.0625,4.625,0,0,15.1875,0]]],"actual":[[[0,22,0,0,15,0],[0,4,0,0,15,0]],[[0,5,0,0,15,0],[0,4,0,0,15,0]]]},{"seed":46408240,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.4375,3.4375,0.25,0,14.9375,0],[0.5,2.875,0.25,0,14.75,0]],[[0.0625,3.5,0,0,15.25,0],[0,4.375,0,0,15,0]]],"actual":[[[1,0,0,0,16,0],[1,0,0,0,16,0]],[[0,3,0,0,15,0],[0,3,0,0,15,0]]]},{"seed":46408244,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.8125,0.9375,0.125,0,12.8125,0],[1,0,0.5625,0,11.3125,0]],[[0.875,0.9375,0,0,13.125,0],[0.9375,0.1875,0.0625,0,12.875,0]]],"actual":[[[1,0,1,0,10,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46408261,"linked":true,"heavier":true,"hand":5,"passes":1,"raw":252,"compatible":252,"n":16,"means":[[[0.9375,0.5,0.1875,0,12.5,0],[1,0,0.375,0,12.25,0]],[[0.75,2,0,0,13.25,0],[0.875,1,0,0,13.1875,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46408268,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":20,"compatible":20,"n":16,"means":[[[0.125,6.125,0.125,0,8,0],[0.0625,6.5625,0.0625,0,8.125,0]],[[0,7,0,0,8.125,0],[0,5,0,0,8,0]]],"actual":[[[1,0,1,0,7,0],[0,7,0,0,9,0]],[[0,7,0,0,8,0],[0,5,0,0,8,0]]]},{"seed":46408269,"linked":false,"heavier":true,"hand":4,"passes":0,"raw":35,"compatible":35,"n":16,"means":[[[0.125,3.6875,0,0.0625,9.25,0],[0.25,1.75,0,0,9.4375,0]],[[0.0625,3.9375,0,0.0625,9.1875,0],[0,3.5,0,0,9,0]]],"actual":[[[0,4,0,0,9,0],[0,2,0,0,9,0]],[[0,4,0,0,9,0],[0,2,0,0,9,0]]]},{"seed":46408283,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.8125,1.4375,0.6875,0,13.5625,0],[0,2.375,0,0.125,14.8125,0]],[[0,17.4375,0,0,14.125,0],[0,2,0,0.1875,14.75,0]]],"actual":[[[1,0,1,0,13,0],[0,2,0,0,15,0]],[[0,7,0,0,14,0],[0,2,0,0,14,0]]]},{"seed":46408285,"linked":true,"heavier":true,"hand":5,"passes":1,"raw":70,"compatible":35,"n":16,"means":[[[0.4375,3.875,0.125,0,11.75,0],[0.25,1.5625,0.0625,0,11.75,0]],[[0,3.125,0,0,11,0],[0,2.5625,0,0,11,0]]],"actual":[[[0,3,0,0,11,0],[0,2,0,0,12,0]],[[0,3,0,0,11,0],[0,2,0,0,11,0]]]},{"seed":46408289,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":462,"compatible":462,"n":16,"means":[[[0.3125,4.5625,0.0625,0,15.25,0],[0.25,3.4375,0.1875,0,14.6875,0]],[[0.0625,3.0625,0,0,15.0625,0],[0,4.0625,0,0,15,0]]],"actual":[[[0,7,0,0,15,0],[0,6,0,0,15,0]],[[0,3,0,0,15,0],[0,3,0,0,15,0]]]},{"seed":46408292,"linked":true,"heavier":true,"hand":5,"passes":0,"raw":252,"compatible":252,"n":16,"means":[[[0.25,4.0625,0,0,13.625,0.125],[1,0,0.25,0,12.4375,0]],[[0.6875,1.8125,0,0,13.5,0],[0.9375,0.0625,0.0625,0,12.875,0]]],"actual":[[[1,0,0,0,13,0],[1,0,0,0,13,0]],[[1,0,0,0,13,0],[1,0,0,0,13,0]]]},{"seed":46408297,"linked":true,"heavier":true,"hand":6,"passes":0,"raw":126,"compatible":126,"n":16,"means":[[[0.0625,9.4375,0.0625,0,11.9375,0],[0.375,4.875,0.3125,0,13.4375,0]],[[0,9.25,0,0,12.1875,0],[0,6,0,0,11.75,0]]],"actual":[[[0,11,0,0,11,0],[1,0,1,0,13,0]],[[0,13,0,0,11,0],[0,7,0,0,11,0]]]}]. Uniform pass-compatible prior, synthetic policies, bounded sampling, provisional global unlock/block allocation/loneZero; native gates not executed. No new tournament; 15,216 strategy subtotal and legacy 180,000 separate. Next: compare isolated-minus-linked contrasts with deal-level uncertainty and test branch model sensitivity. No live PWA or Actions changes.


## 2026-12-12 06:47 Asia/Baku — holdout contrast uncertainty audit

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Reanalysis only of 05:54 holdout seeds 46408000..46408299 (300 source deals, 41 positions, 649 worlds, 2760 prior continuations; zero new deals/worlds/rollouts). Policies min-hand-pips and fast-doubles. For each position subtract break finish probability from preserve finish probability, then compare isolated minus linked group means. Independent deal-level SE = hypot(group SEs); approximate conservative interval uses 2.1 SE (not exact Welch quantile). Results [{"policy":0,"isolated":{"n":12,"mean":0.13020833333333334,"se":0.049535205506750044},"linked":{"n":29,"mean":0.04410919540229886,"se":0.05200775190883809},"contrast":0.08609913793103449,"se":0.07182299661812512,"approx95":[-0.06472915496702827,0.23692743082909726]},{"policy":1,"isolated":{"n":12,"mean":0.041666666666666664,"se":0.025899231687835877},"linked":{"n":29,"mean":0.0228448275862069,"se":0.036754017771127634},"contrast":0.018821839080459764,"se":0.044962517993775306,"approx95":[-0.07559944870646837,0.11324312686738791]}]. Neither interaction interval excludes zero: evidence for isolated connector being especially beneficial is not established, despite positive point estimates. Do not treat worlds as independent observations. Uniform pass-compatible prior, synthetic policies, provisional global unlock/block/loneZero; native gates not executed. Strategy subtotal 15,216, legacy 180,000 separate. Next: run matched branch-model sensitivity on fixed public positions; separately increase independent deal count for interaction, without selecting by observed effect. No live PWA or Actions changes.


## 2026-12-12 08:46 Asia/Baku — isolated round-driver conservation smoke

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Executed exact connector-fetched engine, turn-kernel, turn-dispatcher, initializer and round-driver modules in isolated V8 CommonJS loader (not native full checkout). Seeds 46500000..46500499, previous winner seed modulo 3, first enumerated legal action, canonical opening follow-up. Checked per-transition hand+stock count reduction against played action tile count, and termination within 200 turns. Results {"n":500,"turns":12829,"blocks":21,"fin":{"0":383,"-10":92,"-20":4},"bad":0,"pass":1818}. This is diagnostic, not matched strategy evidence; first-action policy is label/order sensitive. No physical branch/block/loneZero authentication, no native gates, no regret or first-place comparison. Strategy subtotal 15,216 and legacy 180,000 remain separate. Next: test inventory identity (not only count), then matched branch-model sensitivity; obtain full checkout and execute gates. No live PWA or Actions changes.


## 2026-12-12 10:47 Asia/Baku — multi-side unlock exposure diagnostic

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Read core docs and STATUS; executed connector-fetched engine, turn-kernel, turn-dispatcher and round-driver in isolated V8 CommonJS adapter, not native gates. Blobs respectively 82e5bd544a57683d5b4f7812beb2d4abf80da894, 94657896e1f8e471ceb2e9a65d1842b6102dff18, 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, fbaad78865adbddde1ea6651e6a501dc0bde3203. Seeds 46503000..46503499; manually initialize later-round opening: dealThreeByNine, remove 1-1 from holder and append stock, or if stock holds 1-1 use seed modulo 3 as previous winner; empty stock, four active ends 1, openedNumbers={1}, starter acts first. First enumerated action policy, label/order sensitive. At each chosen double sequence or mixed finish, count numbers with more than one active matching end (after ordinary placement for mixed finish). 500 deals, 13304 turns, 2986 double-containing turns, 1255 of those (42.03%) exposed to simultaneous multi-side unlock; per-number counts [215,0,208,183,235,202,212]. 15 blocks; finishes 0:401, -10:82, -20:1, -30:1, -40:0. This measures exposure, not actual strategy sensitivity or physical rule correctness. Separate exploratory 500 deals seeds 46502000..46502499 used a crude side-flag shadow model (13291 turns, 3012 divergent flags, 1929 zero-pair turns, 177 flagged); discard its divergence metric for inference because transitions used global opening state and mixed finish side assignment was not fully modeled. No matched strategy comparison, no hidden worlds, no regret or first-place metrics. Strategy subtotal 15,216 and historical 180,000 separate. Next: specify explicit alternative side-local state transitions and fixtures for duplicate endpoints and mixed finish before matched comparison; native gates remain unexecuted, block allocation and loneZero provisional. No live PWA or Actions changes.


## 2026-12-12 11:46 Asia/Baku — explicit side-local stress model

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Matched seeds 46504000..46504499, 500 source deals, 1000 diagnostic rounds. First enumerated action in each model (ordering differs, so not a pure causal comparison). Alternative: a double unlocks exactly one existing matching side; other matching sides remain permanently locked; future arrivals at a previously opened number are open. This is an intentionally restrictive stress assumption, not authenticated physical rules. Duplicate-end fixture passed; hand-count checks and termination passed. Results {"n":500,"global":{"block":10,"minus":{"0":419,"-10":68,"-20":3},"turns":13347},"local":{"block":78,"minus":{"0":409,"-10":11,"-20":2},"turns":14900},"differentWinner":264,"differentOutcome":298}. No strategy tournament or hidden-world rollouts; strategy subtotal 15,216, legacy 180,000 separate. Native gates not executed; block allocation/loneZero provisional. Next: align candidate ordering by canonical action identity, add mixed-finish and side permutation fixtures, then compare matched policies. No live PWA or Actions changes.

Reproduction (isolated V8; pass exact engine, dispatcher and round-driver modules):
```js
// Diagnostic alternative: only one existing matching side unlocks per double.
// Future arrivals at a number whose double was played are open. Other existing
// matching sides remain locked permanently. This is a stress model, NOT a rule.
module.exports=function(e,d,rd,start=46504000,n=500){
const sides=e.SIDES, key=e.tileKey, dbl=t=>t[0]===t[1];
function init(seed){let {hands,stock}=e.dealThreeByNine(seed),p=hands.findIndex(h=>h.some(t=>key(t)==='1-1'));if(p<0)p=seed%3;else{hands[p]=hands[p].filter(t=>key(t)!=='1-1');hands[p].push(stock[0]);}return {hands,stock:[],branchState:e.createBranchState([1,1]),openingState:e.createOpeningState([1]),currentPlayer:p,turns:0,consecutivePasses:0,outcome:null};}
function actions(s,h){let out=[];function seq(b,o,rem,prefix=[]){let a=prefix.length?[prefix]:[];for(const t of rem.filter(dbl)){let v=t[0];if(o.has(v))continue;for(const side of sides.filter(k=>b[k].end===v&&!b[k].open)){let nb={...b,[side]:{end:v,open:true}},no=new Set([...o,v]);a.push(...seq(nb,no,rem.filter(x=>key(x)!==key(t)),[...prefix,{tile:t,side}]));}}return a;}
for(const t of h.filter(t=>!dbl(t)))for(const side of sides){let x=s.b[side];if(!x.open||!t.includes(x.end))continue;let v=t[0]===x.end?t[1]:t[0],b={...s.b,[side]:{end:v,open:s.o.has(v)}},rem=h.filter(z=>key(z)!==key(t)),q=rem.length&&rem.every(dbl)?seq(b,s.o,rem).filter(z=>z.length===rem.length):[];if(q.length)for(const z of q)out.push([{tile:t,side},...z]);else out.push([{tile:t,side}]);}
let q=seq(s.b,s.o,h),full=h.every(dbl)?q.filter(z=>z.length===h.length):[];return out.concat(full.length?full:q);}
function apply(s,a){for(const {tile,side} of a){let x=s.b[side];if(dbl(tile)){if(x.open||x.end!==tile[0]||s.o.has(tile[0]))throw Error('illegal double');s.o.add(tile[0]);s.b[side]={end:x.end,open:true};}else{if(!x.open||!tile.includes(x.end))throw Error('illegal single');let v=tile[0]===x.end?tile[1]:tile[0];s.b[side]={end:v,open:s.o.has(v)};}s.h[s.p]=s.h[s.p].filter(t=>key(t)!==key(tile));}}
let fixture={b:Object.fromEntries(sides.map((k,i)=>[k,{end:i<2?2:1,open:i>=2}])),o:new Set([1]),h:[[[2,2],[1,3]],[],[]],p:0};let q=actions(fixture,fixture.h[0]).filter(a=>dbl(a[0].tile));if(q.length!==2)throw Error('duplicate fixture');apply(fixture,q[0]);if(fixture.b.left.open||!fixture.b.up.open)throw Error('local unlock fixture');
let stats={n,global:{block:0,minus:{},turns:0},local:{block:0,minus:{},turns:0},differentWinner:0,differentOutcome:0};
function record(k,o,turns){let z=stats[k];z.turns+=turns;if(o.kind==='block')z.block++;else z.minus[o.minus]=(z.minus[o.minus]||0)+1;}
for(let seed=start;seed<start+n;seed++){let a=init(seed),g=rd.runRound(a,o=>o.actions[0]);if(g.outcome.kind==='unresolved')throw Error('global limit');let s={b:Object.fromEntries(sides.map(k=>[k,{end:1,open:true}])),o:new Set([1]),h:a.hands.map(h=>h.slice()),p:a.currentPlayer},passes=0,turns=0,o;while(!o&&turns<200){let q=actions(s,s.h[s.p]),z=q[0];turns++;if(z){let before=s.h[s.p].length;apply(s,z);if(before-s.h[s.p].length!==z.length)throw Error('inventory');passes=0;if(!s.h[s.p].length)o={kind:'finish',playerIndex:s.p,minus:-10*z.filter(x=>dbl(x.tile)).length};}else if(++passes===3)o={kind:'block',playerIndex:null,minus:0};s.p=(s.p+1)%3;}if(!o)throw Error('local limit');record('global',g.outcome,g.turns);record('local',o,turns);if(o.playerIndex!==g.outcome.playerIndex)stats.differentWinner++;if(o.kind!==g.outcome.kind||o.minus!==g.outcome.minus||o.playerIndex!==g.outcome.playerIndex)stats.differentOutcome++;}
return stats;};
```


## 2026-12-12 13:47 Asia/Baku — existing four-model fixture replay and holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Existing branch-current-full-round.js test passed in isolated V8 CommonJS adapter (including -40, mixed -20, score floor and deterministic pilot replay). 100 source deals, seeds 46508000..46508099, 2400 diagnostic rounds (four models, two mixes, three rotations). No unresolved rounds. Global block 27/600; current-only all matching sides 553/600; persistent side-local first 590/600, last 591/600. Unlike the recent stress model, these alternatives lock future arrivals on previously unopened sides; do not pool. Existing policies retain side priority and random action-index confounds. Not physical-rule evidence or strategy promotion; native gates unexecuted, block scoring and loneZero unresolved. Strategy subtotal 15,216, legacy 180,000 separate. Next: align canonical action/orbit selection and isolate future-arrival lock assumption. No live PWA or Actions changes.

Reproduction: `node qosha-research/simulator/branch-current-full-round.js 46508000 100` (native command not executed here). Source hashes and actual adapter output:
```json
{
  "test": {
    "passed": true,
    "pilotDeals": 5,
    "pilotModelRounds": 120,
    "fixtures": [
      "all currently matching ends",
      "future side stays locked",
      "side unlock persistence",
      "four-double -40",
      "mixed finish -20",
      "score floor",
      "conservation",
      "replay"
    ]
  },
  "sha": {
    "branch-current-full-round": "729ccfb3a55328a960e5a3a9a10ea3bcbb45e412",
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "strategy-runner": "511e02ea7b3d33c34c04457a21e3c1b82706b07c",
    "branch-side-full-round": "19d9a20c64db756353e1afeb62e3ca67ba6b34f8"
  },
  "result": {
    "schema": "qosha-branch-current-full-round/v2",
    "timestampAsiaBaku": "2026-12-12T13:48:22+04:00",
    "engine": "qosa-research-0.5.3+branch-current-counterfactual",
    "rules": "recovered qosa-1.0.0; all branch opening models PROVISIONAL",
    "startSeed": 46508000,
    "endSeed": 46508099,
    "deals": 100,
    "seatRotations": 3,
    "mixes": [
      [
        "random-legal",
        "min-hand-pips",
        "closed-branch-control"
      ],
      [
        "fast-doubles",
        "moderate-double-hold",
        "closed-branch-control"
      ]
    ],
    "models": {
      "global": {
        "rounds": 600,
        "finishes": 573,
        "blocks": 27,
        "blockTies": 1,
        "unresolved": 0,
        "turns": 15226,
        "minus": {
          "0": 499,
          "-10": 72,
          "-20": 2,
          "-30": 0,
          "-40": 0
        },
        "byPolicy": {
          "random-legal": {
            "appearances": 300,
            "firstFinish": 101,
            "startDoubles": 600,
            "endDoubles": 1,
            "firstFinishRate": 0.33666666666666667,
            "meanRemainingPips": 7.03,
            "medianRemainingPips": 5,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.0033333333333333335
          },
          "min-hand-pips": {
            "appearances": 300,
            "firstFinish": 70,
            "startDoubles": 600,
            "endDoubles": 3,
            "firstFinishRate": 0.23333333333333334,
            "meanRemainingPips": 5.723333333333334,
            "medianRemainingPips": 5,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.01
          },
          "closed-branch-control": {
            "appearances": 600,
            "firstFinish": 236,
            "startDoubles": 1200,
            "endDoubles": 13,
            "firstFinishRate": 0.3933333333333333,
            "meanRemainingPips": 3.8,
            "medianRemainingPips": 3,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.021666666666666667
          },
          "fast-doubles": {
            "appearances": 300,
            "firstFinish": 55,
            "startDoubles": 600,
            "endDoubles": 3,
            "firstFinishRate": 0.18333333333333332,
            "meanRemainingPips": 6.23,
            "medianRemainingPips": 5,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.01
          },
          "moderate-double-hold": {
            "appearances": 300,
            "firstFinish": 111,
            "startDoubles": 600,
            "endDoubles": 2,
            "firstFinishRate": 0.37,
            "meanRemainingPips": 4,
            "medianRemainingPips": 2,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.006666666666666667
          }
        },
        "counters": {
          "multiSideOpenings": 0,
          "openedSides": 0,
          "futureLockedTransitions": 0,
          "passesWithGlobalOption": 0
        },
        "meanTurns": 25.376666666666665,
        "blockRate": 0.045
      },
      "currentAll": {
        "rounds": 600,
        "finishes": 47,
        "blocks": 553,
        "blockTies": 33,
        "unresolved": 0,
        "turns": 14023,
        "minus": {
          "0": 41,
          "-10": 6,
          "-20": 0,
          "-30": 0,
          "-40": 0
        },
        "byPolicy": {
          "random-legal": {
            "appearances": 300,
            "firstFinish": 5,
            "startDoubles": 600,
            "endDoubles": 22,
            "firstFinishRate": 0.016666666666666666,
            "meanRemainingPips": 18.286666666666665,
            "medianRemainingPips": 18,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.07333333333333333
          },
          "min-hand-pips": {
            "appearances": 300,
            "firstFinish": 8,
            "startDoubles": 600,
            "endDoubles": 20,
            "firstFinishRate": 0.02666666666666667,
            "meanRemainingPips": 15.306666666666667,
            "medianRemainingPips": 15,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.06666666666666667
          },
          "closed-branch-control": {
            "appearances": 600,
            "firstFinish": 24,
            "startDoubles": 1200,
            "endDoubles": 61,
            "firstFinishRate": 0.04,
            "meanRemainingPips": 14.083333333333334,
            "medianRemainingPips": 14,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.10166666666666667
          },
          "fast-doubles": {
            "appearances": 300,
            "firstFinish": 5,
            "startDoubles": 600,
            "endDoubles": 39,
            "firstFinishRate": 0.016666666666666666,
            "meanRemainingPips": 17.22,
            "medianRemainingPips": 17,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.13
          },
          "moderate-double-hold": {
            "appearances": 300,
            "firstFinish": 5,
            "startDoubles": 600,
            "endDoubles": 35,
            "firstFinishRate": 0.016666666666666666,
            "meanRemainingPips": 15.65,
            "medianRemainingPips": 15,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.11666666666666667
          }
        },
        "counters": {
          "multiSideOpenings": 900,
          "openedSides": 4480,
          "futureLockedTransitions": 2313,
          "passesWithGlobalOption": 2651
        },
        "meanTurns": 23.371666666666666,
        "blockRate": 0.9216666666666666
      },
      "localFirst": {
        "rounds": 600,
        "finishes": 10,
        "blocks": 590,
        "blockTies": 39,
        "unresolved": 0,
        "turns": 12387,
        "minus": {
          "0": 7,
          "-10": 3,
          "-20": 0,
          "-30": 0,
          "-40": 0
        },
        "byPolicy": {
          "random-legal": {
            "appearances": 300,
            "firstFinish": 0,
            "startDoubles": 600,
            "endDoubles": 55,
            "firstFinishRate": 0,
            "meanRemainingPips": 22.656666666666666,
            "medianRemainingPips": 23,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.18333333333333332
          },
          "min-hand-pips": {
            "appearances": 300,
            "firstFinish": 1,
            "startDoubles": 600,
            "endDoubles": 61,
            "firstFinishRate": 0.0033333333333333335,
            "meanRemainingPips": 22.723333333333333,
            "medianRemainingPips": 21.5,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.20333333333333334
          },
          "closed-branch-control": {
            "appearances": 600,
            "firstFinish": 7,
            "startDoubles": 1200,
            "endDoubles": 121,
            "firstFinishRate": 0.011666666666666667,
            "meanRemainingPips": 19.453333333333333,
            "medianRemainingPips": 19,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.20166666666666666
          },
          "fast-doubles": {
            "appearances": 300,
            "firstFinish": 1,
            "startDoubles": 600,
            "endDoubles": 74,
            "firstFinishRate": 0.0033333333333333335,
            "meanRemainingPips": 21.786666666666665,
            "medianRemainingPips": 22,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.24666666666666667
          },
          "moderate-double-hold": {
            "appearances": 300,
            "firstFinish": 1,
            "startDoubles": 600,
            "endDoubles": 82,
            "firstFinishRate": 0.0033333333333333335,
            "meanRemainingPips": 22.45,
            "medianRemainingPips": 22,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.2733333333333333
          }
        },
        "counters": {
          "multiSideOpenings": 0,
          "openedSides": 0,
          "futureLockedTransitions": 0,
          "passesWithGlobalOption": 0
        },
        "meanTurns": 20.645,
        "blockRate": 0.9833333333333333
      },
      "localLast": {
        "rounds": 600,
        "finishes": 9,
        "blocks": 591,
        "blockTies": 37,
        "unresolved": 0,
        "turns": 12356,
        "minus": {
          "0": 7,
          "-10": 2,
          "-20": 0,
          "-30": 0,
          "-40": 0
        },
        "byPolicy": {
          "random-legal": {
            "appearances": 300,
            "firstFinish": 0,
            "startDoubles": 600,
            "endDoubles": 57,
            "firstFinishRate": 0,
            "meanRemainingPips": 22.773333333333333,
            "medianRemainingPips": 23,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.19
          },
          "min-hand-pips": {
            "appearances": 300,
            "firstFinish": 0,
            "startDoubles": 600,
            "endDoubles": 65,
            "firstFinishRate": 0,
            "meanRemainingPips": 22.916666666666668,
            "medianRemainingPips": 22,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.21666666666666667
          },
          "closed-branch-control": {
            "appearances": 600,
            "firstFinish": 5,
            "startDoubles": 1200,
            "endDoubles": 120,
            "firstFinishRate": 0.008333333333333333,
            "meanRemainingPips": 19.688333333333333,
            "medianRemainingPips": 19,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.2
          },
          "fast-doubles": {
            "appearances": 300,
            "firstFinish": 2,
            "startDoubles": 600,
            "endDoubles": 68,
            "firstFinishRate": 0.006666666666666667,
            "meanRemainingPips": 21.656666666666666,
            "medianRemainingPips": 22,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.22666666666666666
          },
          "moderate-double-hold": {
            "appearances": 300,
            "firstFinish": 2,
            "startDoubles": 600,
            "endDoubles": 83,
            "firstFinishRate": 0.006666666666666667,
            "meanRemainingPips": 22.30666666666667,
            "medianRemainingPips": 22,
            "meanStartingDoubles": 2,
            "meanEndingDoubles": 0.27666666666666667
          }
        },
        "counters": {
          "multiSideOpenings": 0,
          "openedSides": 0,
          "futureLockedTransitions": 0,
          "passesWithGlobalOption": 0
        },
        "meanTurns": 20.593333333333334,
        "blockRate": 0.985
      }
    },
    "paired": {
      "globalVsCurrent": {
        "rounds": 600,
        "kindChanged": 530,
        "globalFinishAlternativeBlock": 528,
        "globalBlockAlternativeFinish": 2,
        "bothFinishedDifferentWinner": 10,
        "meanTurnDelta": -2.005,
        "meanPipDelta": 10.674444444444438
      },
      "globalVsFirst": {
        "rounds": 600,
        "kindChanged": 563,
        "globalFinishAlternativeBlock": 563,
        "globalBlockAlternativeFinish": 0,
        "bothFinishedDifferentWinner": 4,
        "meanTurnDelta": -4.7316666666666665,
        "meanPipDelta": 16.323333333333345
      },
      "globalVsLast": {
        "rounds": 600,
        "kindChanged": 564,
        "globalFinishAlternativeBlock": 564,
        "globalBlockAlternativeFinish": 0,
        "bothFinishedDifferentWinner": 4,
        "meanTurnDelta": -4.783333333333333,
        "meanPipDelta": 16.40777777777778
      },
      "currentVsFirst": {
        "rounds": 600,
        "kindChanged": 51,
        "globalFinishAlternativeBlock": 44,
        "globalBlockAlternativeFinish": 7,
        "bothFinishedDifferentWinner": 0,
        "meanTurnDelta": -2.7266666666666666,
        "meanPipDelta": 5.648888888888887
      }
    },
    "byMix": {
      "mix1": {
        "models": {
          "global": {
            "rounds": 300,
            "finishes": 288,
            "blocks": 12,
            "blockTies": 0,
            "unresolved": 0,
            "turns": 7601,
            "minus": {
              "0": 253,
              "-10": 33,
              "-20": 2,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "random-legal": {
                "appearances": 300,
                "firstFinish": 101,
                "startDoubles": 600,
                "endDoubles": 1,
                "firstFinishRate": 0.33666666666666667,
                "meanRemainingPips": 7.03,
                "medianRemainingPips": 5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.0033333333333333335
              },
              "min-hand-pips": {
                "appearances": 300,
                "firstFinish": 70,
                "startDoubles": 600,
                "endDoubles": 3,
                "firstFinishRate": 0.23333333333333334,
                "meanRemainingPips": 5.723333333333334,
                "medianRemainingPips": 5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.01
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 117,
                "startDoubles": 600,
                "endDoubles": 8,
                "firstFinishRate": 0.39,
                "meanRemainingPips": 3.5633333333333335,
                "medianRemainingPips": 3,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.02666666666666667
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 25.336666666666666,
            "blockRate": 0.04
          },
          "currentAll": {
            "rounds": 300,
            "finishes": 25,
            "blocks": 275,
            "blockTies": 16,
            "unresolved": 0,
            "turns": 7091,
            "minus": {
              "0": 22,
              "-10": 3,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "random-legal": {
                "appearances": 300,
                "firstFinish": 5,
                "startDoubles": 600,
                "endDoubles": 22,
                "firstFinishRate": 0.016666666666666666,
                "meanRemainingPips": 18.286666666666665,
                "medianRemainingPips": 18,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.07333333333333333
              },
              "min-hand-pips": {
                "appearances": 300,
                "firstFinish": 8,
                "startDoubles": 600,
                "endDoubles": 20,
                "firstFinishRate": 0.02666666666666667,
                "meanRemainingPips": 15.306666666666667,
                "medianRemainingPips": 15,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.06666666666666667
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 12,
                "startDoubles": 600,
                "endDoubles": 21,
                "firstFinishRate": 0.04,
                "meanRemainingPips": 13.513333333333334,
                "medianRemainingPips": 13,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.07
              }
            },
            "counters": {
              "multiSideOpenings": 477,
              "openedSides": 2299,
              "futureLockedTransitions": 1154,
              "passesWithGlobalOption": 1324
            },
            "meanTurns": 23.636666666666667,
            "blockRate": 0.9166666666666666
          },
          "localFirst": {
            "rounds": 300,
            "finishes": 4,
            "blocks": 296,
            "blockTies": 19,
            "unresolved": 0,
            "turns": 6263,
            "minus": {
              "0": 2,
              "-10": 2,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "random-legal": {
                "appearances": 300,
                "firstFinish": 0,
                "startDoubles": 600,
                "endDoubles": 55,
                "firstFinishRate": 0,
                "meanRemainingPips": 22.656666666666666,
                "medianRemainingPips": 23,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.18333333333333332
              },
              "min-hand-pips": {
                "appearances": 300,
                "firstFinish": 1,
                "startDoubles": 600,
                "endDoubles": 61,
                "firstFinishRate": 0.0033333333333333335,
                "meanRemainingPips": 22.723333333333333,
                "medianRemainingPips": 21.5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.20333333333333334
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 3,
                "startDoubles": 600,
                "endDoubles": 44,
                "firstFinishRate": 0.01,
                "meanRemainingPips": 19.22,
                "medianRemainingPips": 19,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.14666666666666667
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 20.876666666666665,
            "blockRate": 0.9866666666666667
          },
          "localLast": {
            "rounds": 300,
            "finishes": 3,
            "blocks": 297,
            "blockTies": 19,
            "unresolved": 0,
            "turns": 6218,
            "minus": {
              "0": 2,
              "-10": 1,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "random-legal": {
                "appearances": 300,
                "firstFinish": 0,
                "startDoubles": 600,
                "endDoubles": 57,
                "firstFinishRate": 0,
                "meanRemainingPips": 22.773333333333333,
                "medianRemainingPips": 23,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.19
              },
              "min-hand-pips": {
                "appearances": 300,
                "firstFinish": 0,
                "startDoubles": 600,
                "endDoubles": 65,
                "firstFinishRate": 0,
                "meanRemainingPips": 22.916666666666668,
                "medianRemainingPips": 22,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.21666666666666667
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 3,
                "startDoubles": 600,
                "endDoubles": 47,
                "firstFinishRate": 0.01,
                "meanRemainingPips": 19.563333333333333,
                "medianRemainingPips": 19,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.15666666666666668
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 20.726666666666667,
            "blockRate": 0.99
          }
        },
        "paired": {
          "globalVsCurrent": {
            "rounds": 300,
            "kindChanged": 265,
            "globalFinishAlternativeBlock": 264,
            "globalBlockAlternativeFinish": 1,
            "bothFinishedDifferentWinner": 6,
            "meanTurnDelta": -1.7,
            "meanPipDelta": 10.263333333333337
          },
          "globalVsFirst": {
            "rounds": 300,
            "kindChanged": 284,
            "globalFinishAlternativeBlock": 284,
            "globalBlockAlternativeFinish": 0,
            "bothFinishedDifferentWinner": 1,
            "meanTurnDelta": -4.46,
            "meanPipDelta": 16.094444444444424
          },
          "globalVsLast": {
            "rounds": 300,
            "kindChanged": 285,
            "globalFinishAlternativeBlock": 285,
            "globalBlockAlternativeFinish": 0,
            "bothFinishedDifferentWinner": 2,
            "meanTurnDelta": -4.61,
            "meanPipDelta": 16.312222222222214
          },
          "currentVsFirst": {
            "rounds": 300,
            "kindChanged": 25,
            "globalFinishAlternativeBlock": 23,
            "globalBlockAlternativeFinish": 2,
            "bothFinishedDifferentWinner": 0,
            "meanTurnDelta": -2.76,
            "meanPipDelta": 5.831111111111111
          }
        }
      },
      "mix2": {
        "models": {
          "global": {
            "rounds": 300,
            "finishes": 285,
            "blocks": 15,
            "blockTies": 1,
            "unresolved": 0,
            "turns": 7625,
            "minus": {
              "0": 246,
              "-10": 39,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "fast-doubles": {
                "appearances": 300,
                "firstFinish": 55,
                "startDoubles": 600,
                "endDoubles": 3,
                "firstFinishRate": 0.18333333333333332,
                "meanRemainingPips": 6.23,
                "medianRemainingPips": 5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.01
              },
              "moderate-double-hold": {
                "appearances": 300,
                "firstFinish": 111,
                "startDoubles": 600,
                "endDoubles": 2,
                "firstFinishRate": 0.37,
                "meanRemainingPips": 4,
                "medianRemainingPips": 2,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.006666666666666667
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 119,
                "startDoubles": 600,
                "endDoubles": 5,
                "firstFinishRate": 0.39666666666666667,
                "meanRemainingPips": 4.036666666666667,
                "medianRemainingPips": 2.5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.016666666666666666
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 25.416666666666668,
            "blockRate": 0.05
          },
          "currentAll": {
            "rounds": 300,
            "finishes": 22,
            "blocks": 278,
            "blockTies": 17,
            "unresolved": 0,
            "turns": 6932,
            "minus": {
              "0": 19,
              "-10": 3,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "fast-doubles": {
                "appearances": 300,
                "firstFinish": 5,
                "startDoubles": 600,
                "endDoubles": 39,
                "firstFinishRate": 0.016666666666666666,
                "meanRemainingPips": 17.22,
                "medianRemainingPips": 17,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.13
              },
              "moderate-double-hold": {
                "appearances": 300,
                "firstFinish": 5,
                "startDoubles": 600,
                "endDoubles": 35,
                "firstFinishRate": 0.016666666666666666,
                "meanRemainingPips": 15.65,
                "medianRemainingPips": 15,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.11666666666666667
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 12,
                "startDoubles": 600,
                "endDoubles": 40,
                "firstFinishRate": 0.04,
                "meanRemainingPips": 14.653333333333334,
                "medianRemainingPips": 15,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.13333333333333333
              }
            },
            "counters": {
              "multiSideOpenings": 423,
              "openedSides": 2181,
              "futureLockedTransitions": 1159,
              "passesWithGlobalOption": 1327
            },
            "meanTurns": 23.106666666666666,
            "blockRate": 0.9266666666666666
          },
          "localFirst": {
            "rounds": 300,
            "finishes": 6,
            "blocks": 294,
            "blockTies": 20,
            "unresolved": 0,
            "turns": 6124,
            "minus": {
              "0": 5,
              "-10": 1,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "fast-doubles": {
                "appearances": 300,
                "firstFinish": 1,
                "startDoubles": 600,
                "endDoubles": 74,
                "firstFinishRate": 0.0033333333333333335,
                "meanRemainingPips": 21.786666666666665,
                "medianRemainingPips": 22,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.24666666666666667
              },
              "moderate-double-hold": {
                "appearances": 300,
                "firstFinish": 1,
                "startDoubles": 600,
                "endDoubles": 82,
                "firstFinishRate": 0.0033333333333333335,
                "meanRemainingPips": 22.45,
                "medianRemainingPips": 22,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.2733333333333333
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 4,
                "startDoubles": 600,
                "endDoubles": 77,
                "firstFinishRate": 0.013333333333333334,
                "meanRemainingPips": 19.686666666666667,
                "medianRemainingPips": 20,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.25666666666666665
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 20.413333333333334,
            "blockRate": 0.98
          },
          "localLast": {
            "rounds": 300,
            "finishes": 6,
            "blocks": 294,
            "blockTies": 18,
            "unresolved": 0,
            "turns": 6138,
            "minus": {
              "0": 5,
              "-10": 1,
              "-20": 0,
              "-30": 0,
              "-40": 0
            },
            "byPolicy": {
              "fast-doubles": {
                "appearances": 300,
                "firstFinish": 2,
                "startDoubles": 600,
                "endDoubles": 68,
                "firstFinishRate": 0.006666666666666667,
                "meanRemainingPips": 21.656666666666666,
                "medianRemainingPips": 22,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.22666666666666666
              },
              "moderate-double-hold": {
                "appearances": 300,
                "firstFinish": 2,
                "startDoubles": 600,
                "endDoubles": 83,
                "firstFinishRate": 0.006666666666666667,
                "meanRemainingPips": 22.30666666666667,
                "medianRemainingPips": 22,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.27666666666666667
              },
              "closed-branch-control": {
                "appearances": 300,
                "firstFinish": 2,
                "startDoubles": 600,
                "endDoubles": 73,
                "firstFinishRate": 0.006666666666666667,
                "meanRemainingPips": 19.813333333333333,
                "medianRemainingPips": 19.5,
                "meanStartingDoubles": 2,
                "meanEndingDoubles": 0.24333333333333335
              }
            },
            "counters": {
              "multiSideOpenings": 0,
              "openedSides": 0,
              "futureLockedTransitions": 0,
              "passesWithGlobalOption": 0
            },
            "meanTurns": 20.46,
            "blockRate": 0.98
          }
        },
        "paired": {
          "globalVsCurrent": {
            "rounds": 300,
            "kindChanged": 265,
            "globalFinishAlternativeBlock": 264,
            "globalBlockAlternativeFinish": 1,
            "bothFinishedDifferentWinner": 4,
            "meanTurnDelta": -2.31,
            "meanPipDelta": 11.08555555555556
          },
          "globalVsFirst": {
            "rounds": 300,
            "kindChanged": 279,
            "globalFinishAlternativeBlock": 279,
            "globalBlockAlternativeFinish": 0,
            "bothFinishedDifferentWinner": 3,
            "meanTurnDelta": -5.003333333333333,
            "meanPipDelta": 16.55222222222223
          },
          "globalVsLast": {
            "rounds": 300,
            "kindChanged": 279,
            "globalFinishAlternativeBlock": 279,
            "globalBlockAlternativeFinish": 0,
            "bothFinishedDifferentWinner": 2,
            "meanTurnDelta": -4.956666666666667,
            "meanPipDelta": 16.50333333333334
          },
          "currentVsFirst": {
            "rounds": 300,
            "kindChanged": 26,
            "globalFinishAlternativeBlock": 21,
            "globalBlockAlternativeFinish": 5,
            "bothFinishedDifferentWinner": 0,
            "meanTurnDelta": -2.6933333333333334,
            "meanPipDelta": 5.466666666666668
          }
        }
      }
    },
    "assumptions": [
      "Global model unlocks a played double number on all sides, including sides reaching that number later.",
      "Current-all model unlocks the number on EVERY side whose end matches the double AT PLAY TIME, never on other sides arriving at that number later.",
      "Current-all per-side number unlock persists if that side later leaves and returns to the same number; no second copy of the double exists.",
      "One-side-only first/last models select one currently matching side by up,left,right,down order.",
      "Initial 1-1 opens all four sides in every model; non-double placement changes only its side end.",
      "Same initial hands, opening followup, deterministic policies, seeds and seat rotations; later paths can diverge.",
      "Block winner/ties are counted but NOT resolved as first place; 101 match scoring and authentic opening rule are not verified.",
      "Random-legal action indices can differ across models; this is not a pure causal intervention on subsequent moves."
    ]
  }
}
```


## 2026-12-13 08:49 Asia/Baku — first branch divergence decision audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3×9. Seeds 1626000–1626199; 200 deals, 600 matched prefixes (three rotations), deterministic min-hand-pips, fast-doubles, closed-branch-control. Global-ever-open versus current-all side-specific persistent unlock. Stop at first differing legal action set; no completed strategy cohort or hidden-world rollouts. Isolated V8 CommonJS execution, exact deterministic repeat; native gates not executed. Action identity retains side and ordered double sequence; tile-group identity ignores side and sequence order. No block allocation, loneZero or match scoring assumption used. Results are conditional on these provisional branch models, not physical-rule validation. Next: force the common legal alternatives at first divergence and compare continuation outcomes separately by model, retaining deal clusters. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

```json
{
  "deals": 200,
  "rounds": 600,
  "firstDifference": 594,
  "noDifference": 6,
  "choiceChanged": 465,
  "tileChanged": 336,
  "passFlip": 121,
  "globalChosenUnavailable": 465,
  "localOnlyActions": 0,
  "byPolicy": {
    "closed-branch-control": {
      "n": 162,
      "changed": 138,
      "tileChanged": 94,
      "passFlip": 10
    },
    "min-hand-pips": {
      "n": 247,
      "changed": 192,
      "tileChanged": 136,
      "passFlip": 58
    },
    "fast-doubles": {
      "n": 185,
      "changed": 135,
      "tileChanged": 106,
      "passFlip": 53
    }
  },
  "examples": [
    {
      "seed": 1626000,
      "rotation": 0,
      "turn": 11,
      "policy": "closed-branch-control",
      "global": "single:up:3::3-5",
      "current": "double-sequence:::3:",
      "ends": [
        5,
        0,
        3,
        0
      ]
    },
    {
      "seed": 1626000,
      "rotation": 1,
      "turn": 17,
      "policy": "min-hand-pips",
      "global": "single:up:2::2-6",
      "current": "double-sequence:::3:",
      "ends": [
        6,
        4,
        3,
        4
      ]
    },
    {
      "seed": 1626001,
      "rotation": 0,
      "turn": 6,
      "policy": "min-hand-pips",
      "global": "single:left:4::4-6",
      "current": "double-sequence:::3:",
      "ends": [
        4,
        6,
        1,
        3
      ]
    },
    {
      "seed": 1626002,
      "rotation": 0,
      "turn": 13,
      "policy": "fast-doubles",
      "global": "single:down:2::2-4",
      "current": "single:up:0::0-3",
      "ends": [
        3,
        0,
        5,
        4
      ]
    },
    {
      "seed": 1626002,
      "rotation": 1,
      "turn": 7,
      "policy": "closed-branch-control",
      "global": "single:up:2::2-6",
      "current": "single:down:2::2-5",
      "ends": [
        6,
        1,
        1,
        5
      ]
    }
  ]
}
```

Reproduce from simulator directory with this function and `console.log(experiment(require))`:

```js
function experiment(require,start=1626000,count=200){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const group=a=>a?[a.type,(a.numbers||[]).slice().sort().join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
let z={deals:count,rounds:0,firstDifference:0,noDifference:0,choiceChanged:0,tileChanged:0,passFlip:0,globalChosenUnavailable:0,localOnlyActions:0,byPolicy:{},examples:[]};
for(let seed=start;seed<start+count;seed++)for(let rotation=0;rotation<3;rotation++){
 let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.rounds++;let found=false;
 while(!s.outcome&&s.turns<200){
 const seat=s.currentPlayer,policy=policies[(seat+rotation)%3],ctx={seed,rotation,salt:1,turns:s.turns,player:seat};
 if(l.currentPlayer!==seat||JSON.stringify(l.hands)!==JSON.stringify(s.hands)||JSON.stringify(l.branchState)!==JSON.stringify(s.branchState))throw Error('prefix mismatch');
 const g=d.turnOptions(s.branchState,s.openingState,s.hands[seat],s.stock),a=c.actions(l,l.hands[seat]);if(s.stock.length)throw Error('unexpected stock');
 const gk=new Set(g.actions.map(key)),ak=new Set(a.map(key));const diff=[...gk].some(k=>!ak.has(k))||[...ak].some(k=>!gk.has(k));
 const ga=g.actions.length?st.chooseBy(policy,g,ctx):null,la=a.length?st.chooseBy(policy,{...g,actions:a},ctx):null;
 if(diff){found=true;z.firstDifference++;let b=z.byPolicy[policy]||(z.byPolicy[policy]={n:0,changed:0,tileChanged:0,passFlip:0});b.n++;
 const changed=key(ga)!==key(la),tile=group(ga)!==group(la),pass=!!ga!==!!la;
 z.choiceChanged+=+changed;z.tileChanged+=+tile;z.passFlip+=+pass;b.changed+=+changed;b.tileChanged+=+tile;b.passFlip+=+pass;
 z.globalChosenUnavailable+=+(!!ga&&!ak.has(key(ga)));z.localOnlyActions+=[...ak].filter(k=>!gk.has(k)).length;
 if(z.examples.length<5&&tile)z.examples.push({seed,rotation,turn:s.turns,policy,global:key(ga),current:key(la),ends:e.SIDES.map(x=>s.branchState.branches[x].end)});
 break;}
 if(key(ga)!==key(la))throw Error('equal sets different deterministic choice');
 s=rr.stepRound(s,()=>ga);c.currentStep(l,policy,ctx);
 }
 if(!found)z.noDifference++;
}
return z;
}
```


## 2026-12-15 06:49 Asia/Baku — common-action counterfactual at first branch divergence

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3×9. Seeds 1627000–1627059, 60 deals, three rotations, min-hand-pips / fast-doubles / closed-branch-control. At first divergent legal set, force every shared labeled action if at least two exist, then continue with identical deterministic policies separately under global-ever-open and current-all. Exact repeat in isolated V8 CommonJS adapter; native gates not executed. Full-information oracle, not hidden-world advice. Block allocation and match scoring excluded; finish means empty hand only. Pip regret uses terminal raw pips, not score delta. Counts of rotations/actions are correlated within deal; no independence or physical-rule claim. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412"}.

```json
{
  "deals": 60,
  "prefixes": 180,
  "divergences": 180,
  "eligible": 108,
  "commonActions": 416,
  "rollouts": 832,
  "bestPipDisjoint": 32,
  "bestFinishDisjoint": 2,
  "baselinePipRegretGlobal": 186,
  "baselinePipRegretCurrent": 211,
  "clustersWithPipDisagreement": 28,
  "blocksGlobal": 10,
  "blocksCurrent": 387
}
```

Next: deduplicate equivalent double-order actions, replicate on disjoint seeds, and compare robust common-action minimax regret with policy baseline; native validation remains pending. No live PWA changes.

Reproduction (from simulator directory):
```js
function experiment(require,start=1627000,count=60){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'],choose=st.chooseBy;
let z={deals:count,prefixes:0,divergences:0,eligible:0,commonActions:0,rollouts:0,bestPipDisjoint:0,bestFinishDisjoint:0,baselinePipRegretGlobal:0,baselinePipRegretCurrent:0,clustersWithPipDisagreement:0,blocksGlobal:0,blocksCurrent:0};
function copy(l){return {...l,branchState:e.cloneBranchState(l.branchState),hands:l.hands.map(h=>h.map(t=>[...t])),stock:l.stock.map(t=>[...t]),usedNumbers:new Set(l.usedNumbers),openBySide:Object.fromEntries(Object.entries(l.openBySide).map(([k,v])=>[k,new Set(v)])),counters:{...l.counters}};}
for(let seed=start;seed<start+count;seed++){let cluster=false;for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const ctx={seed,rotation,salt:1},policy=p=>policies[(p+rotation)%3];
while(!s.outcome&&s.turns<200){
const p=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=c.actions(l,l.hands[p]);if(s.stock.length)throw Error('stock');
if(l.currentPlayer!==p||JSON.stringify(l.hands)!==JSON.stringify(s.hands)||JSON.stringify(l.branchState)!==JSON.stringify(s.branchState))throw Error('prefix');
const ak=new Set(a.map(key)),gk=new Set(g.actions.map(key)),ga=g.actions.length?choose(policy(p),g,{...ctx,turns:s.turns,player:p}):null;
if([...gk].some(k=>!ak.has(k))||[...ak].some(k=>!gk.has(k))){
z.divergences++;const common=g.actions.filter(x=>ak.has(key(x)));if(common.length<2)break;z.eligible++;z.commonActions+=common.length;
let rows=[];for(const action of common){
let G=rr.stepRound(s,()=>action);G=rr.runRound(G,(o,t)=>choose(policy(t.currentPlayer),o,{...ctx,turns:t.turns,player:t.currentPlayer}));
let L=copy(l);try{st.chooseBy=(name,o)=>{const match=o.actions.find(x=>key(x)===key(action));if(!match)throw Error('forced action missing');return match;};c.currentStep(L,policy(p),ctx);}finally{st.chooseBy=choose;}
while(!L.outcome&&L.turns<200)c.currentStep(L,policy(L.currentPlayer),ctx);
if(!L.outcome||G.outcome.kind==='unresolved')throw Error('unresolved');
z.rollouts+=2;z.blocksGlobal+=+(G.outcome.kind==='block');z.blocksCurrent+=+(L.outcome.kind==='block');
rows.push({k:key(action),g:e.pipSum(G.hands[p]),l:e.pipSum(L.hands[p]),gw:+(G.outcome.kind==='finish'&&G.outcome.playerIndex===p),lw:+(L.outcome.kind==='finish'&&L.outcome.playerIndex===p)});
}
const mg=Math.min(...rows.map(x=>x.g)),ml=Math.min(...rows.map(x=>x.l)),wg=Math.max(...rows.map(x=>x.gw)),wl=Math.max(...rows.map(x=>x.lw));
const dis=!rows.some(x=>x.g===mg&&x.l===ml);z.bestPipDisjoint+=+dis;cluster||=dis;z.bestFinishDisjoint+=+!rows.some(x=>x.gw===wg&&x.lw===wl);
const baseline=choose(policy(p),{...g,actions:common},{...ctx,turns:s.turns,player:p}),b=rows.find(x=>x.k===key(baseline));z.baselinePipRegretGlobal+=b.g-mg;z.baselinePipRegretCurrent+=b.l-ml;break;
}
s=rr.stepRound(s,()=>ga);c.currentStep(l,policy(p),ctx);
}
}z.clustersWithPipDisagreement+=+cluster;}
return z;
}
console.log(experiment(require));
```


## 2026-12-15 10:51 Asia/Baku — common-action minimax holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9, disjoint seeds 1628000–1628119, three rotations, min-hand-pips / fast-doubles / closed-branch-control. Same eight source modules and prefix/continuation procedure as 06:49 run. Minimax selects action minimizing maximum terminal raw-pip regret across global-ever-open and current-all, ties by sum of pips then action key. Full-information retrospective oracle, not deployable hidden-world strategy; improvement in worst regret is by construction. Labeled actions retained (double order not deduplicated); rotations correlated. Block scoring excluded; branch semantics provisional; native gates not run. Exact repeat in V8 adapter.

```json
{
  "deals": 120,
  "prefixes": 360,
  "divergences": 359,
  "eligible": 214,
  "commonActions": 815,
  "rollouts": 1630,
  "bestPipDisjoint": 76,
  "bestFinishDisjoint": 4,
  "baselinePipRegretGlobal": 430,
  "baselinePipRegretCurrent": 548,
  "clustersWithPipDisagreement": 60,
  "blocksGlobal": 29,
  "blocksCurrent": 770,
  "robustG": 143,
  "robustL": 108,
  "baselineWorst": 839,
  "robustWorst": 247,
  "changed": 106
}
```

Next: evaluate minimax selection on independent hidden-world samples rather than the same worlds used for choice; deduplicate action orbits and report deal-clustered uncertainty. No live PWA changes.

Reproduction:
```js
function experiment(require,start=1628000,count=120){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'],choose=st.chooseBy;
let z={deals:count,prefixes:0,divergences:0,eligible:0,commonActions:0,rollouts:0,bestPipDisjoint:0,bestFinishDisjoint:0,baselinePipRegretGlobal:0,baselinePipRegretCurrent:0,clustersWithPipDisagreement:0,blocksGlobal:0,blocksCurrent:0,robustG:0,robustL:0,baselineWorst:0,robustWorst:0,changed:0};
function copy(l){return {...l,branchState:e.cloneBranchState(l.branchState),hands:l.hands.map(h=>h.map(t=>[...t])),stock:l.stock.map(t=>[...t]),usedNumbers:new Set(l.usedNumbers),openBySide:Object.fromEntries(Object.entries(l.openBySide).map(([k,v])=>[k,new Set(v)])),counters:{...l.counters}};}
for(let seed=start;seed<start+count;seed++){let cluster=false;for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const ctx={seed,rotation,salt:1},policy=p=>policies[(p+rotation)%3];
while(!s.outcome&&s.turns<200){
const p=s.currentPlayer,g=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=c.actions(l,l.hands[p]);if(s.stock.length)throw Error('stock');
if(l.currentPlayer!==p||JSON.stringify(l.hands)!==JSON.stringify(s.hands)||JSON.stringify(l.branchState)!==JSON.stringify(s.branchState))throw Error('prefix');
const ak=new Set(a.map(key)),gk=new Set(g.actions.map(key)),ga=g.actions.length?choose(policy(p),g,{...ctx,turns:s.turns,player:p}):null;
if([...gk].some(k=>!ak.has(k))||[...ak].some(k=>!gk.has(k))){
z.divergences++;const common=g.actions.filter(x=>ak.has(key(x)));if(common.length<2)break;z.eligible++;z.commonActions+=common.length;
let rows=[];for(const action of common){
let G=rr.stepRound(s,()=>action);G=rr.runRound(G,(o,t)=>choose(policy(t.currentPlayer),o,{...ctx,turns:t.turns,player:t.currentPlayer}));
let L=copy(l);try{st.chooseBy=(name,o)=>{const match=o.actions.find(x=>key(x)===key(action));if(!match)throw Error('forced action missing');return match;};c.currentStep(L,policy(p),ctx);}finally{st.chooseBy=choose;}
while(!L.outcome&&L.turns<200)c.currentStep(L,policy(L.currentPlayer),ctx);
if(!L.outcome||G.outcome.kind==='unresolved')throw Error('unresolved');
z.rollouts+=2;z.blocksGlobal+=+(G.outcome.kind==='block');z.blocksCurrent+=+(L.outcome.kind==='block');
rows.push({k:key(action),g:e.pipSum(G.hands[p]),l:e.pipSum(L.hands[p]),gw:+(G.outcome.kind==='finish'&&G.outcome.playerIndex===p),lw:+(L.outcome.kind==='finish'&&L.outcome.playerIndex===p)});
}
const mg=Math.min(...rows.map(x=>x.g)),ml=Math.min(...rows.map(x=>x.l)),wg=Math.max(...rows.map(x=>x.gw)),wl=Math.max(...rows.map(x=>x.lw));
const dis=!rows.some(x=>x.g===mg&&x.l===ml);z.bestPipDisjoint+=+dis;cluster||=dis;z.bestFinishDisjoint+=+!rows.some(x=>x.gw===wg&&x.lw===wl);
const baseline=choose(policy(p),{...g,actions:common},{...ctx,turns:s.turns,player:p}),b=rows.find(x=>x.k===key(baseline));const worst=x=>Math.max(x.g-mg,x.l-ml);const robust=rows.slice().sort((a,b)=>worst(a)-worst(b)||(a.g+a.l)-(b.g+b.l)||a.k.localeCompare(b.k))[0];z.robustG+=robust.g-mg;z.robustL+=robust.l-ml;z.baselineWorst+=worst(b);z.robustWorst+=worst(robust);z.changed+=+(robust.k!==b.k);z.baselinePipRegretGlobal+=b.g-mg;z.baselinePipRegretCurrent+=b.l-ml;break;
}
s=rr.stepRound(s,()=>ga);c.currentStep(l,policy(p),ctx);
}
}z.clustersWithPipDisagreement+=+cluster;}
return z;
}

console.log(experiment(require));
```


## 2026-12-15 11:52 Asia/Baku — hidden allocation holdout pilot

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; same eight module blobs as preceding common-action minimax holdout. Executed actual fetched CommonJS modules in isolated V8 adapter, not native validation gates. 40 new deal seeds 1629000..1629039, rotation 0, seat policies min-hand-pips / fast-doubles / closed-branch-control. First action-set divergence between global-ever-open and current-all models; retain positions with at least two common labeled actions (24/40). No deduplication. Stock empty. Fix acting hand, branch state and opponent hand sizes; sort remaining unknown tiles by tileKey, Fisher-Yates shuffle using LCG state=(seed XOR 0xabc123) unsigned, update state=(imul(state,1664525)+1013904223) unsigned, uniform index floor(state/2^32*(i+1)). Assign first opponent (ascending seat index) its known hand size and remainder to second. Twelve training and twelve subsequent test draws per position, with replacement; random streams disjoint in draw order, not guaranteed distinct allocations. No conditioning on historical passes or choices, hence potentially history-inconsistent worlds; provisional snapshot prior, not a calibrated real-game posterior. No actual opponent allocation used for choosing candidate beyond union of unknown stones and public hand sizes.

For each training world force each common action in both models, then continue same seat policies with context {seed,rotation:0,salt:1,turns,player}. Minimize maximum of the two model-specific expected raw-pip regrets relative to best training action for each model; ties by sum of expected pips then action key. Baseline chooses its seat policy restricted to common actions. Test only selected baseline and robust action on same twelve new worlds in both models. Action key and prefix traversal as preceding run. No block score allocation or loneZero interpretation used. Test worst metric is max of the two model mean raw pips per position (NOT oracle regret).

Results: 288 training and 288 test world draws, 2,976 model continuations; 10/24 choices changed. Test sums over 288 worlds per model: baseline global 1076, current 5433; robust global 1048, current 5098. Mean worst-model remainder 18.865 -> 17.701 (delta -1.163 pips; approximate deal-clustered SE 0.497, exploratory 95% t interval -2.191 to -0.135). Across 576 model-world outcomes, acting-seat first finishes 100 -> 112, opponent minus finishes 19 -> 27. Tradeoff: lower raw remainder but higher opponent-minus risk. No claim of physical-game benefit or calibrated win rate. No median/length/double-value metrics in this targeted pilot. No native gate run. Previous 180 deal/2462 continuation common-action cohorts separate; this pilot adds 40 deals and 2976 continuations, not interchangeable estimands.

Per-deal test sums [seed, baseline global, baseline current, robust global, robust current]:
```json
[[1629000,24,253,24,253],[1629003,24,175,24,175],[1629004,21,129,21,129],[1629005,49,223,60,177],[1629006,97,244,97,244],[1629007,72,350,20,256],[1629008,39,216,39,216],[1629009,36,234,30,147],[1629011,10,166,22,162],[1629013,45,121,51,142],[1629014,11,243,11,243],[1629015,9,230,9,230],[1629017,85,359,92,359],[1629019,61,155,92,133],[1629021,28,241,19,192],[1629022,73,255,54,206],[1629023,21,191,21,191],[1629024,190,315,181,310],[1629027,26,136,26,136],[1629028,9,132,9,132],[1629029,24,163,24,163],[1629030,64,212,64,212],[1629032,24,380,24,380],[1629034,34,310,34,310]]
```

Next: replay observed prefix to reject impossible hidden allocations, then replicate on disjoint deals with larger train/test world counts and explicit opponent-minus penalty sensitivity. Persist standalone runner and native gate recovery remain pending. No live PWA or Actions changes.


## 2026-12-20 10:45 Asia/Baku — P01 repertoire frequency ceiling

Reference qosha-research-0.5.3 / qosa-1.0.0; exact combinatorial enumeration in isolated JS, not gameplay engine validation. P01 (PATTERNS.md) requires four doubles, a triangle through opening pip 1 and two other digits, and two 1-connectors to two of the four double digits. Relabel only the six digits other than 1; do not assume scoring symmetry (zero and pip values differ). This counts recognizable hand shapes, not successful finishes. For each of C(6,2)=15 unordered loop-digit pairs, the four remaining digits uniquely determine the doubles; choose C(4,2)=6 spoke pairs. Enumerated 90 variants, 90 distinct nine-tile hands. For a designated nonstarter under uniform accepted first-round deals, conditional on not holding 1-1, all C(27,9)=4,686,825 hands are equally likely by tile-label symmetry among non-1-1 tiles. Thus exact P01 shape or any relabeling occurs in 90/4,686,825 = 0.00192028% (about 1 in 52,076 nonstarter hands). Among hands with exactly four doubles excluding 1-1, denominator C(6,4)*C(21,5)=305,235; 90/305,235 = 0.0294855%. Opening placements and subsequent responses can only reduce opportunity frequency for this exact repertoire family; do not multiply by the earlier 3243/12870 certificate without modeling opening choice. No claim about other −40 patterns or starter hands. Practical finding: memorize P01 as a rare special case, prioritize broader two-double and defensive patterns rather than optimizing its exact nine-tile opening indefinitely.

Reproduction (Node):
```js
const digits=[0,2,3,4,5,6], hands=new Set();
const tile=(a,b)=>[a,b].sort((x,y)=>x-y).join("");
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const a=digits[i],b=digits[j],d=digits.filter(x=>x!==a&&x!==b);
 for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)
 hands.add([...d.map(x=>tile(x,x)),tile(1,a),tile(a,b),tile(1,b),tile(1,d[k]),tile(1,d[l])].sort().join(","));
}
const C=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)};
if(hands.size!==90)throw Error("shape count");
console.log({unique:hands.size,den:C(27,9),conditionalFour:C(6,4)*C(21,5)});
```

New deals/rollouts/hidden-world samples: 0; 90 exact hand shapes, no seeds, no strategy comparison. No win/pip/length/block/minus/regret metrics measured. Prior 12,870 P01 snapshot allocations and 3,243 certificates remain separate; cumulative gameplay count unchanged, not independently reconciled here. High confidence in combinatorial count only; branch/block/loneZero remain provisional; native gates not run. Next: enumerate a broader two-double endgame shape using public ends and own remaining tiles, then compare candidate moves with pass-consistent hidden worlds; resume native validation when executable checkout is available. No live PWA or Actions changes.


## 2026-12-20 21:51 Asia/Baku — two-lock inactive-branch invariant

Reference qosha-research-0.5.3 / qosa-1.0.0; actual fetched dispatcher in isolated V8 CommonJS adapter. Fixed hand 1-5,2-2,5-5; exhaustive 7^4 labeled ends × 16 active masks × 3 opened sets (1; 0,1; 1,3,4,6). Own doubles unplayed; abstract geometry includes unreachable states, not a deal-frequency estimate. Independent predicate: an active 1 and an active 2 suffice; inactive 2 does not count, and existing 5 is unnecessary. Compare exact mixed-finish side set; execute every emitted mixed action and verify empty hand and −20. No seeds, new deals, hidden worlds, strategy rollouts, match or regret metrics. Native gates still pending; global branch semantics provisional. Source blobs engine: 82e5bd544a57683d5b4f7812beb2d4abf80da894; turn-kernel: 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher: 55b0bcf3f1653c64b4e06bc95d7e917a480562a0.

```json
{"cases":115248,"expected":6090,"actual":6090,"mismatch":0,"finishChecks":13128,"byActive":{"0":{"cases":7203,"success":0},"1":{"cases":28812,"success":0},"2":{"cases":43218,"success":1764},"3":{"cases":28812,"success":3024},"4":{"cases":7203,"success":1302}}}
```

Reproduce from simulator directory:
```js
function experiment(e,d){let z={cases:0,expected:0,actual:0,mismatch:0,finishChecks:0,byActive:{}};const hand=[[1,5],[2,2],[5,5]];for(let k=0;k<2401;k++){let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);for(let mask=0;mask<16;mask++){let active=e.SIDES.filter((_,i)=>mask>>i&1);let b=e.createBranchState([1,1],active);e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);for(let opened of [[1],[0,1],[1,3,4,6]]){let o=e.createOpeningState(opened);let expected=e.SIDES.filter((s,i)=>active.includes(s)&&ends[i]===1&&ends.some((v,j)=>v===2&&active.includes(e.SIDES[j])));let actions=d.actionsForHand(b,o,hand).filter(a=>a.type==="mixed-finish");let actual=[...new Set(actions.map(a=>a.side))];z.cases++;z.expected+=+(expected.length>0);z.actual+=+(actual.length>0);if(expected.sort().join()!=actual.sort().join())z.mismatch++;let n=active.length;let q=z.byActive[n]??={cases:0,success:0};q.cases++;q.success+=+(actual.length>0);for(let a of actions){let t=d.applyTurn(b,o,hand,[],a);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error("finish");z.finishChecks++;}}}}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```

Next: measure this predicate in reachable matched deal prefixes, then compare hold versus immediate finish with pass-consistent hidden worlds. No live files or Actions changed.


## 2026-12-21 22:49 Asia/Baku — third-lock reachable holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, actual fetched modules in V8 adapter. 2000 new seeds 61730000–61731999, first eligible position per deal; three doubles, at least five tiles, exactly two double digits on active ends; compare first legal ordinary move exposing all three against seat baseline. Matched actual allocations, no hidden-hand conditioning or opponent choice calibration; selection uses only own hand and public ends. No block scoring, native gates, median or regret measured. Different eligibility from previous third-lock pilot; do not pool. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}.

Results: `{"deals":2000,"positions":207,"changed":146,"rollouts":414,"arms":{"gain":{"wins":155,"pips":259,"blocks":1,"minus":{"0":122,"-10":29,"-20":3,"-30":1},"turns":5083},"base":{"wins":134,"pips":299,"blocks":3,"minus":{"0":94,"-10":37,"-20":3},"turns":5194}},"paired":[[61730004,1,0,1,0],[61730014,0,1,0,1],[61730016,1,0,0,4],[61730020,0,6,0,1],[61730029,1,0,1,0],[61730032,1,0,0,2],[61730043,1,0,1,0],[61730044,1,0,1,0],[61730050,1,0,1,0],[61730068,0,4,1,0],[61730079,1,0,1,0],[61730085,0,6,1,0],[61730093,0,4,0,4],[61730108,1,0,1,0],[61730120,1,0,1,0],[61730151,1,0,1,0],[61730154,0,5,1,0],[61730155,1,0,1,0],[61730184,1,0,1,0],[61730195,0,7,1,0],[61730201,0,2,1,0],[61730206,0,6,0,5],[61730207,1,0,1,0],[61730244,0,5,0,5],[61730252,1,0,1,0],[61730267,1,0,0,4],[61730280,1,0,1,0],[61730284,1,0,1,0],[61730297,1,0,1,0],[61730315,1,0,0,1],[61730318,1,0,1,0],[61730329,1,0,1,0],[61730342,1,0,0,3],[61730347,1,0,1,0],[61730360,0,3,1,0],[61730366,1,0,1,0],[61730373,1,0,1,0],[61730374,1,0,1,0],[61730385,1,0,0,5],[61730393,1,0,0,2],[61730408,1,0,1,0],[61730417,1,0,1,0],[61730422,1,0,1,0],[61730425,0,6,1,0],[61730432,0,11,0,11],[61730446,0,1,1,0],[61730473,0,5,1,0],[61730475,1,0,1,0],[61730476,1,0,1,0],[61730480,1,0,1,0],[61730481,1,0,1,0],[61730485,1,0,1,0],[61730489,1,0,1,0],[61730501,1,0,1,0],[61730504,1,0,1,0],[61730513,0,7,0,4],[61730533,1,0,1,0],[61730534,0,8,0,1],[61730545,1,0,0,19],[61730546,1,0,1,0],[61730549,1,0,1,0],[61730556,1,0,1,0],[61730561,1,0,0,1],[61730603,0,7,0,7],[61730620,1,0,1,0],[61730622,1,0,1,0],[61730640,0,4,0,4],[61730647,1,0,1,0],[61730672,1,0,0,3],[61730681,1,0,1,0],[61730686,1,0,1,0],[61730740,1,0,0,5],[61730770,1,0,1,0],[61730771,1,0,1,0],[61730792,1,0,1,0],[61730812,1,0,0,3],[61730818,1,0,1,0],[61730823,0,6,0,6],[61730829,1,0,0,4],[61730837,1,0,1,0],[61730846,1,0,1,0],[61730848,1,0,1,0],[61730849,1,0,1,0],[61730861,1,0,1,0],[61730866,1,0,1,0],[61730871,1,0,0,12],[61730882,1,0,1,0],[61730887,1,0,0,1],[61730896,0,15,0,4],[61730904,0,3,0,2],[61730933,1,0,0,4],[61730941,1,0,1,0],[61730942,1,0,1,0],[61730949,0,7,1,0],[61730959,1,0,1,0],[61730962,1,0,1,0],[61730964,1,0,1,0],[61730978,1,0,1,0],[61730988,0,5,0,1],[61730994,1,0,0,4],[61731008,1,0,0,3],[61731009,1,0,0,5],[61731021,1,0,1,0],[61731029,1,0,1,0],[61731036,1,0,1,0],[61731045,1,0,1,0],[61731046,0,1,0,1],[61731057,0,6,0,6],[61731061,1,0,1,0],[61731070,1,0,0,12],[61731075,1,0,1,0],[61731095,0,3,0,3],[61731099,1,0,0,4],[61731101,1,0,1,0],[61731114,0,2,1,0],[61731126,1,0,1,0],[61731127,1,0,0,5],[61731135,1,0,0,5],[61731142,1,0,1,0],[61731146,1,0,1,0],[61731147,1,0,0,5],[61731160,1,0,1,0],[61731162,1,0,1,0],[61731186,1,0,0,4],[61731191,1,0,1,0],[61731206,1,0,1,0],[61731212,0,5,1,0],[61731216,1,0,0,3],[61731235,1,0,0,2],[61731236,0,3,0,3],[61731244,1,0,1,0],[61731255,1,0,1,0],[61731262,0,4,0,4],[61731268,1,0,1,0],[61731295,1,0,1,0],[61731311,0,9,1,0],[61731318,0,6,1,0],[61731320,0,2,1,0],[61731325,1,0,0,6],[61731329,1,0,1,0],[61731331,1,0,1,0],[61731334,1,0,1,0],[61731340,1,0,1,0],[61731347,1,0,1,0],[61731360,0,1,0,1],[61731361,0,1,0,1],[61731370,1,0,1,0],[61731378,1,0,1,0],[61731380,1,0,1,0],[61731384,1,0,1,0],[61731388,1,0,1,0],[61731411,1,0,0,4],[61731415,1,0,1,0],[61731442,1,0,1,0],[61731444,1,0,1,0],[61731456,0,8,0,1],[61731461,0,1,0,1],[61731465,0,15,0,3],[61731471,1,0,1,0],[61731476,1,0,1,0],[61731479,1,0,1,0],[61731524,1,0,0,2],[61731527,0,3,0,5],[61731529,0,3,1,0],[61731541,0,6,1,0],[61731583,1,0,0,6],[61731586,0,5,0,5],[61731589,1,0,1,0],[61731594,0,8,0,8],[61731601,1,0,1,0],[61731604,0,4,1,0],[61731625,0,4,0,1],[61731627,1,0,0,1],[61731644,1,0,1,0],[61731675,0,6,1,0],[61731700,1,0,0,6],[61731701,0,5,0,13],[61731702,1,0,1,0],[61731708,1,0,1,0],[61731723,1,0,0,1],[61731732,1,0,1,0],[61731752,1,0,0,3],[61731758,0,2,0,2],[61731764,1,0,0,7],[61731776,1,0,1,0],[61731793,0,5,0,5],[61731805,1,0,0,5],[61731818,1,0,1,0],[61731821,1,0,1,0],[61731840,1,0,1,0],[61731842,1,0,0,3],[61731844,1,0,1,0],[61731857,0,2,0,2],[61731870,1,0,1,0],[61731874,1,0,1,0],[61731890,1,0,1,0],[61731896,1,0,1,0],[61731903,1,0,1,0],[61731906,1,0,1,0],[61731914,1,0,1,0],[61731926,1,0,1,0],[61731935,0,5,0,5],[61731946,1,0,1,0],[61731951,1,0,0,1],[61731953,1,0,0,3],[61731956,1,0,1,0],[61731962,1,0,1,0]]}`.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner');let z={deals:2000,positions:0,changed:0,rollouts:0,arms:{gain:{wins:0,pips:0,blocks:0,minus:{},turns:0},base:{wins:0,pips:0,blocks:0,minus:{},turns:0}},paired:[]};const policies=['min-hand-pips','fast-doubles','closed-branch-control'];for(let seed=61730000;seed<61732000;seed++){let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const choose=(o,t)=>st.chooseBy(policies[t.currentPlayer],o,{seed,rotation:0,salt:1,turns:t.turns,player:t.currentPlayer});while(!s.outcome){let p=s.currentPlayer,h=s.hands[p],o=d.turnOptions(s.branchState,s.openingState,h,s.stock);let base=o.actions.length?choose(o,s):null;let ds=h.filter(t=>t[0]===t[1]);if(ds.length===3&&h.length>=5&&base){const ends=b=>new Set(e.SIDES.filter(k=>b.branches[k].active).map(k=>b.branches[k].end));const count=b=>ds.filter(t=>ends(b).has(t[0])).length;if(count(s.branchState)===2){let gain=o.actions.find(a=>a.type==='single'&&count(e.applySinglePlacement(s.branchState,a))===3);if(gain){z.positions++;z.changed+=+(gain!==base);let row=[seed];for(let [name,a] of [['gain',gain],['base',base]]){let t=rr.runRound(rr.stepRound(s,()=>a),choose);let q=z.arms[name],w=t.outcome.kind==='finish'&&t.outcome.playerIndex===p,v=e.pipSum(t.hands[p]);q.wins+=+w;q.pips+=v;q.blocks+=+(t.outcome.kind==='block');q.turns+=t.turns;if(w)q.minus[t.outcome.minus]=(q.minus[t.outcome.minus]||0)+1;row.push(+w,v);z.rollouts++;}z.paired.push(row);break;}}}s=rr.stepRound(s,()=>base);}}return z}
console.log(experiment(require));
```

Next: repeat on pass-consistent hidden worlds and compare all gain moves rather than first labeled action. No live files or Actions changed.


## 2026-12-22 01:47 Asia/Baku — third-lock alternate policy holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open; actual fetched modules in isolated V8 adapter, native gates not run. 1000 new seeds 61740000–61740999; first eligible position per deal, three doubles, at least five tiles, exactly two double digits on active ends; first legal ordinary move exposing all three vs baseline. Rotating moderate-double-hold / closed-branch-control / fast-doubles policies. Matched actual allocations, no hidden-world sampling or choice likelihood; selection uses own hand and public ends. No block scoring or regret. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. Results: `{"deals":1000,"positions":132,"changed":97,"rollouts":264,"arms":{"gain":{"wins":99,"pips":188,"blocks":4,"minus":{"0":83,"-10":16},"turns":3234,"oppMinus":6,"median":0},"base":{"wins":76,"pips":293,"blocks":5,"minus":{"0":66,"-10":10},"turns":3379,"oppMinus":6,"median":0}},"paired":[[61740002,1,0,1,0],[61740003,1,0,0,23],[61740010,1,0,0,5],[61740011,1,0,1,0],[61740022,1,0,1,0],[61740023,1,0,1,0],[61740029,1,0,0,3],[61740041,0,7,1,0],[61740050,0,1,0,6],[61740052,1,0,1,0],[61740061,1,0,0,3],[61740070,1,0,1,0],[61740082,0,2,0,2],[61740096,1,0,1,0],[61740101,1,0,1,0],[61740117,1,0,1,0],[61740120,0,10,0,10],[61740140,0,2,0,2],[61740155,1,0,1,0],[61740156,1,0,0,1],[61740169,0,3,1,0],[61740172,0,10,0,10],[61740185,1,0,1,0],[61740192,1,0,0,4],[61740194,1,0,1,0],[61740199,1,0,1,0],[61740200,1,0,1,0],[61740210,1,0,1,0],[61740211,1,0,1,0],[61740215,1,0,0,11],[61740238,0,6,0,9],[61740246,1,0,1,0],[61740248,1,0,1,0],[61740253,0,6,0,6],[61740254,1,0,0,7],[61740262,1,0,0,4],[61740275,1,0,1,0],[61740278,1,0,0,5],[61740283,1,0,0,8],[61740333,1,0,1,0],[61740352,0,1,0,1],[61740353,1,0,0,3],[61740357,1,0,0,3],[61740389,1,0,1,0],[61740390,1,0,0,7],[61740395,1,0,1,0],[61740405,1,0,0,2],[61740431,1,0,1,0],[61740444,1,0,1,0],[61740452,1,0,0,5],[61740459,1,0,1,0],[61740466,1,0,1,0],[61740474,1,0,1,0],[61740487,1,0,1,0],[61740506,0,10,0,4],[61740514,1,0,0,1],[61740516,1,0,0,7],[61740517,0,4,0,4],[61740557,1,0,0,6],[61740565,1,0,1,0],[61740567,1,0,1,0],[61740577,0,3,0,4],[61740578,1,0,1,0],[61740580,0,4,1,0],[61740583,1,0,1,0],[61740586,1,0,1,0],[61740600,0,3,0,9],[61740604,0,6,1,0],[61740614,1,0,1,0],[61740623,0,13,0,1],[61740626,1,0,1,0],[61740629,1,0,0,10],[61740634,1,0,0,5],[61740640,1,0,1,0],[61740643,1,0,0,1],[61740645,0,4,0,4],[61740649,1,0,0,1],[61740650,1,0,1,0],[61740658,1,0,1,0],[61740664,1,0,1,0],[61740672,1,0,0,4],[61740681,1,0,0,5],[61740683,0,20,0,20],[61740687,0,4,0,4],[61740694,1,0,1,0],[61740697,1,0,1,0],[61740710,1,0,1,0],[61740720,1,0,1,0],[61740730,1,0,1,0],[61740731,0,5,0,5],[61740734,1,0,1,0],[61740740,1,0,1,0],[61740742,0,3,0,3],[61740746,1,0,1,0],[61740762,1,0,0,6],[61740764,1,0,1,0],[61740769,0,5,0,5],[61740774,0,3,1,0],[61740786,1,0,1,0],[61740788,1,0,1,0],[61740789,1,0,1,0],[61740798,1,0,1,0],[61740807,0,2,1,0],[61740811,1,0,0,1],[61740813,0,3,0,3],[61740817,1,0,1,0],[61740821,1,0,1,0],[61740826,1,0,1,0],[61740827,0,14,1,0],[61740845,1,0,1,0],[61740883,1,0,1,0],[61740884,1,0,0,13],[61740887,0,6,0,6],[61740890,1,0,1,0],[61740896,0,7,1,0],[61740904,1,0,1,0],[61740907,1,0,1,0],[61740916,0,2,0,2],[61740921,1,0,0,2],[61740927,1,0,1,0],[61740929,1,0,0,2],[61740933,0,5,0,5],[61740934,1,0,1,0],[61740935,0,11,1,0],[61740939,1,0,1,0],[61740940,1,0,1,0],[61740941,1,0,0,3],[61740972,1,0,1,0],[61740977,1,0,1,0],[61740981,0,3,0,3],[61740986,1,0,1,0],[61740997,1,0,0,4]]}`.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner');let z={deals:1000,positions:0,changed:0,rollouts:0,arms:{gain:{wins:0,pips:0,blocks:0,minus:{},turns:0,remainders:[],oppMinus:0},base:{wins:0,pips:0,blocks:0,minus:{},turns:0,remainders:[],oppMinus:0}},paired:[]};const policies=['moderate-double-hold','closed-branch-control','fast-doubles'];for(let seed=61740000;seed<61741000;seed++){let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const choose=(o,t)=>st.chooseBy(policies[(t.currentPlayer+seed%3)%3],o,{seed,rotation:0,salt:1,turns:t.turns,player:t.currentPlayer});while(!s.outcome){let p=s.currentPlayer,h=s.hands[p],o=d.turnOptions(s.branchState,s.openingState,h,s.stock);let base=o.actions.length?choose(o,s):null;let ds=h.filter(t=>t[0]===t[1]);if(ds.length===3&&h.length>=5&&base){const ends=b=>new Set(e.SIDES.filter(k=>b.branches[k].active).map(k=>b.branches[k].end));const count=b=>ds.filter(t=>ends(b).has(t[0])).length;if(count(s.branchState)===2){let gain=o.actions.find(a=>a.type==='single'&&count(e.applySinglePlacement(s.branchState,a))===3);if(gain){z.positions++;z.changed+=+(gain!==base);let row=[seed];for(let [name,a] of [['gain',gain],['base',base]]){let t=rr.runRound(rr.stepRound(s,()=>a),choose);let q=z.arms[name],w=t.outcome.kind==='finish'&&t.outcome.playerIndex===p,v=e.pipSum(t.hands[p]);q.wins+=+w;q.pips+=v;q.remainders.push(v);q.blocks+=+(t.outcome.kind==='block');q.turns+=t.turns;q.oppMinus+=+(t.outcome.kind==='finish'&&!w&&t.outcome.minus<0);if(w)q.minus[t.outcome.minus]=(q.minus[t.outcome.minus]||0)+1;row.push(+w,v);z.rollouts++;}z.paired.push(row);break;}}}s=rr.stepRound(s,()=>base);}}for(let q of Object.values(z.arms)){q.remainders.sort((a,b)=>a-b);q.median=(q.remainders[Math.floor((q.remainders.length-1)/2)]+q.remainders[Math.floor(q.remainders.length/2)])/2;delete q.remainders}return z}
console.log(experiment(require));
```

Next: compare all gain candidates against alternate opponent policies on matched pass-consistent hidden worlds; do not pool different policy cohorts. No live files or Actions changed. Cumulative all-time count not reconciled.


## 2026-12-22 11:46 Asia/Baku — P01 deviation rescue holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched modules in V8 adapter; native gates not run. 300 snapshot draws with replacement, seeds 61822000..61822299, 1200 matched continuations, zero new full deals. Fixed forward loop vs same loop with rescue on unavailable planned action: immediate finish then maximize distinct own double digits on ends, otherwise moderate-double-hold. Two opponent policies. Uniform snapshot prior, not choice-conditioned; no match scoring, regret or independent validation. Raw pip and turn sums, median and minus counts: `{"worlds":300,"rows":{"min-hand-pips/forward":{"wins":289,"minus":{"0":156,"-40":89,"-10":44},"pips":63,"blocks":5,"turns":5442,"median":0},"min-hand-pips/rescue":{"wins":296,"minus":{"0":137,"-40":89,"-10":70},"pips":25,"blocks":4,"turns":5328,"median":0},"closed-branch-control/forward":{"wins":259,"minus":{"0":131,"-40":89,"-10":39},"pips":237,"blocks":9,"turns":5609,"median":0},"closed-branch-control/rescue":{"wins":271,"minus":{"0":145,"-40":89,"-10":37},"pips":189,"blocks":2,"turns":6001,"median":0}}}`. Exact 12870 certificates separate; all-time count unreconciled. Next: test rescue on exhaustive rejected allocations and alternate branch semantics. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),st=req('./strategy-runner');const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!["1-1","1-4","1-5"].includes(e.tileKey(t)));let z={worlds:0,rows:{}};const policies=['min-hand-pips','closed-branch-control'],arms=['forward','rescue'];for(const p of policies)for(const a of arms)z.rows[p+'/'+a]={wins:0,minus:{},pips:0,blocks:0,turns:0,rem:[]};for(let seed=61822000;seed<61822300;seed++){z.worlds++;let h=pool.slice(),state=seed;for(let j=15;j>0;j--){state=(Math.imul(state,1664525)+1013904223)>>>0;let k=Math.floor(state/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]]}let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h.slice(0,8),h.slice(8)],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};for(const p of policies)for(const a of arms){let k=0,plan=['0-1','0-6','1-6','1-2','1-3'];let out=r.runRound(s,(o,t)=>{if(t.currentPlayer===0){if(k<plan.length){let x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);if(x){k++;return x}k=plan.length}if(a==='rescue'){let f=o.actions.find(x=>x.type==='mixed-finish'||(x.type==='double-sequence'&&x.tiles.length===t.hands[0].length));if(f)return f;let ds=new Set(t.hands[0].filter(x=>x[0]===x[1]).map(x=>x[0]));let ss=o.actions.filter(x=>x.type==='single');if(ss.length&&ds.size>=2){let score=x=>new Set(e.SIDES.map(side=>side===x.side?x.to:t.branchState.branches[side].end).filter(n=>ds.has(n))).size;return ss.slice().sort((x,y)=>score(y)-score(x))[0]}}}return st.chooseBy(t.currentPlayer===0?'moderate-double-hold':p,o,{seed,turns:t.turns,player:t.currentPlayer})});let m=z.rows[p+'/'+a],v=e.pipSum(out.hands[0]);m.pips+=v;m.rem.push(v);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===0){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}}}for(const m of Object.values(z.rows)){m.rem.sort((a,b)=>a-b);m.median=(m.rem[149]+m.rem[150])/2;delete m.rem}return z}
console.log(experiment(require));
```


## 2026-12-22 16:51 Asia/Baku — P01 rescue across opening models

Engine qosha-research-0.5.3 / qosa-1.0.0. Actual fetched engine, dispatcher, round-driver, strategy-runner, initializer and side/current adapters executed in isolated V8 CommonJS loader. Same P01 snapshot as 15:46 certificate, 200 hidden allocations sampled with replacement (seeds 61922000..61922199), 1600 matched continuations, zero new full deals. Opponents closed-branch-control; forward plan then moderate-double-hold baseline versus immediate finish / maximize distinct own double digits on active ends after deviation. Four provisional opening models. Raw counts (wins, minus0, minus10, minus40, blocks, pip sum, turn sum, median remainder):
- global/base: 156,97,27,32,8,210,4024,0; rescue: 177,117,28,32,1,117,4364,0.
- current/base: 75,34,9,32,124,1031,3929,7; rescue: 122,81,9,32,78,652,4289,0.
- first/base: 40,0,8,32,160,2450,2926,17; rescue: 64,24,8,32,136,1693,3832,6.
- last/base: 45,5,8,32,155,2399,2967,17; rescue: 69,29,8,32,131,1616,3917,6.
No unresolved rounds, no -20/-30. Rescue improves finish incidence in all models but does not improve -40. Blocks not scored; no match wins or regret inferred. Uniform snapshot prior, not choice-conditioned; policy-specific, no paired uncertainty computed. Native gates not run; cumulative count unreconciled. Previous exact 12870 allocations separate. Next: exhaustive rejected-world rescue comparison with paired discordance counts, then pass-conditioned public-information policy. No live files or Actions changed.

Reproduction: same LCG shuffle and forward/rescue policy as 11:46 entry, change seed range to above and opponent policy to closed-branch-control. For each model initialize fresh snapshot; global stepRound, current currentInit/currentStep, first/last localInit/localStep. Inject chooseBy only in local/current adapters, retaining original chooseBy for fallback; restore after experiment. Rescue score counts distinct own double digits on active ends after candidate single; stable first maximum. Cap 200 turns. Record empty-hand finish by seat 0 only.


## 2026-12-22 21:54 Asia/Baku — P01 alternate opening paired holdout

Engine 0.5.3 / qosa-1.0.0; actual fetched modules executed in V8 adapter. 200 snapshot draws with replacement, seeds 62022000..62022199, 1200 matched continuations, zero full deals. Opponent closed-branch-control, baseline forward then moderate-double-hold versus rescue; three provisional branch models. Uniform snapshot prior, not choice-conditioned. Paired gain/loss counts refer to seat 0 empty-hand finish, not match wins. Blocks unscored; native gates not run; cumulative total unreconciled. Results: `{"worlds":200,"rows":{"current":{"base":{"wins":92,"blocks":107,"pips":992,"turns":3554,"minus":{"0":9,"-40":67,"-10":16},"median":7},"rescue":{"wins":116,"blocks":84,"pips":806,"turns":3665,"minus":{"0":33,"-40":67,"-10":16},"median":0},"gain":27,"loss":3},"first":{"base":{"wins":83,"blocks":117,"pips":1705,"turns":2952,"minus":{"-40":67,"-10":16},"median":11},"rescue":{"wins":88,"blocks":112,"pips":1439,"turns":3255,"minus":{"0":5,"-40":67,"-10":16},"median":6},"gain":5,"loss":0},"last":{"base":{"wins":88,"blocks":112,"pips":1636,"turns":3026,"minus":{"0":5,"-40":67,"-10":16},"median":11},"rescue":{"wins":93,"blocks":107,"pips":1356,"turns":3332,"minus":{"0":10,"-40":67,"-10":16},"median":6},"gain":5,"loss":0}}}`. Next: exhaustive rejected allocations, with paired discordance and pass-conditioned policy. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),st=require('./strategy-runner'),l=require('./branch-side-full-round'),c=require('./branch-current-full-round');
const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!['1-1','1-4','1-5'].includes(e.tileKey(t)));
function experiment(){let z={worlds:0,rows:{}};const models=["current","first","last"];let orig=st.chooseBy,selected;st.chooseBy=(...a)=>selected(...a);
function run(h,model,rescue,seed){let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h,pool.filter(t=>!h.includes(t))],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};s=model==="current"?c.currentInit(s):l.localInit(s);let k=0,plan=["0-1","0-6","1-6","1-2","1-3"];while(!s.outcome&&s.turns<200){selected=(name,o,ctx)=>{if(s.currentPlayer===0){if(k<plan.length){let x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);if(x){k++;return x}k=plan.length}if(rescue){let f=o.actions.find(x=>x.type==="mixed-finish"||(x.type==="double-sequence"&&x.tiles.length===s.hands[0].length));if(f)return f;let ds=new Set(s.hands[0].filter(x=>x[0]===x[1]).map(x=>x[0]));let ss=o.actions.filter(x=>x.type==="single");if(ss.length&&ds.size>=2){let score=x=>new Set(e.SIDES.filter(side=>s.branchState.branches[side].active).map(side=>side===x.side?x.to:s.branchState.branches[side].end).filter(n=>ds.has(n))).size;return ss.slice().sort((x,y)=>score(y)-score(x))[0]}}}return orig(s.currentPlayer===0?"moderate-double-hold":"closed-branch-control",o,ctx)};if(model==="current")c.currentStep(s,"fast-doubles",{seed,rotation:0});else l.localStep(s,"fast-doubles",model,{seed,rotation:0});}if(!s.outcome)throw Error("unresolved");return {win:+(s.outcome.kind==="finish"&&s.outcome.playerIndex===0),minus:s.outcome.minus,block:+(s.outcome.kind==="block"),pips:e.pipSum(s.hands[0]),turns:s.turns}}
for(let m of models)z.rows[m]={base:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},rescue:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},gain:0,loss:0};try{for(let seed=62022000;seed<62022200;seed++){let h=pool.slice(),state=seed;for(let j=15;j>0;j--){state=(Math.imul(state,1664525)+1013904223)>>>0;let k=Math.floor(state/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]]}z.worlds++;for(let m of models){let a=run(h.slice(0,8),m,false,seed),b=run(h.slice(0,8),m,true,seed),q=z.rows[m];q.gain+=+(b.win&&!a.win);q.loss+=+(a.win&&!b.win);for(let [key,x] of [["base",a],["rescue",b]]){let t=q[key];t.wins+=x.win;t.blocks+=x.block;t.pips+=x.pips;t.turns+=x.turns;t.rem.push(x.pips);if(x.win)t.minus[x.minus]=(t.minus[x.minus]||0)+1}}}}finally{st.chooseBy=orig}for(let q of Object.values(z.rows))for(let t of [q.base,q.rescue]){t.rem.sort((a,b)=>a-b);t.median=(t.rem[99]+t.rem[100])/2;delete t.rem}return z}
console.log(experiment());
```


## 2026-12-22 23:53 Asia/Baku — P01 exhaustive alternate opening comparison

Engine 0.5.3 / qosa-1.0.0; fetched modules executed in V8 CommonJS adapter. All 12,870 seat-labelled snapshot allocations, including certified worlds; 77,220 matched continuations across three provisional opening models. Lexicographic combination index, policy seed 62122000+index; no new full deals. Same policies as 21:54, no choice conditioning. Empty-hand finish, not match win; blocks unscored. Native gates pending. Results: `{"worlds":12870,"rows":{"current":{"base":{"wins":5092,"blocks":7719,"pips":65537,"turns":241029,"minus":{"0":1404,"-40":3243,"-10":445},"median":7},"rescue":{"wins":8181,"blocks":4680,"pips":40729,"turns":257720,"minus":{"0":4550,"-40":3243,"-10":388},"median":0},"gain":3366,"loss":277},"first":{"base":{"wins":3630,"blocks":9240,"pips":140063,"turns":186113,"minus":{"0":7,"-40":3243,"-10":380},"median":13},"rescue":{"wins":4540,"blocks":8330,"pips":103245,"turns":228658,"minus":{"0":917,"-40":3243,"-10":380},"median":6},"gain":917,"loss":7},"last":{"base":{"wins":3768,"blocks":9102,"pips":137642,"turns":189346,"minus":{"0":145,"-40":3243,"-10":380},"median":13},"rescue":{"wins":4693,"blocks":8177,"pips":99022,"turns":232780,"minus":{"0":1070,"-40":3243,"-10":380},"median":6},"gain":925,"loss":0}}}`. Next: isolate rejected certificate worlds and test alternate opponent policies, then public pass-conditioned rescue. No live files or Actions changed. All-time count unreconciled.

Reproduction from simulator directory (wrap in function or replace final return with console.log):
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),st=require('./strategy-runner'),l=require('./branch-side-full-round'),c=require('./branch-current-full-round');
const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!['1-1','1-4','1-5'].includes(e.tileKey(t)));
function experiment(){let z={worlds:0,rows:{}};const models=["current","first","last"];let orig=st.chooseBy,selected;st.chooseBy=(...a)=>selected(...a);
function run(h,model,rescue,seed){let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h,pool.filter(t=>!h.includes(t))],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};s=model==="current"?c.currentInit(s):l.localInit(s);let k=0,plan=["0-1","0-6","1-6","1-2","1-3"];while(!s.outcome&&s.turns<200){selected=(name,o,ctx)=>{if(s.currentPlayer===0){if(k<plan.length){let x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);if(x){k++;return x}k=plan.length}if(rescue){let f=o.actions.find(x=>x.type==="mixed-finish"||(x.type==="double-sequence"&&x.tiles.length===s.hands[0].length));if(f)return f;let ds=new Set(s.hands[0].filter(x=>x[0]===x[1]).map(x=>x[0]));let ss=o.actions.filter(x=>x.type==="single");if(ss.length&&ds.size>=2){let score=x=>new Set(e.SIDES.filter(side=>s.branchState.branches[side].active).map(side=>side===x.side?x.to:s.branchState.branches[side].end).filter(n=>ds.has(n))).size;return ss.slice().sort((x,y)=>score(y)-score(x))[0]}}}return orig(s.currentPlayer===0?"moderate-double-hold":"closed-branch-control",o,ctx)};if(model==="current")c.currentStep(s,"fast-doubles",{seed,rotation:0});else l.localStep(s,"fast-doubles",model,{seed,rotation:0});}if(!s.outcome)throw Error("unresolved");return {win:+(s.outcome.kind==="finish"&&s.outcome.playerIndex===0),minus:s.outcome.minus,block:+(s.outcome.kind==="block"),pips:e.pipSum(s.hands[0]),turns:s.turns}}
for(let m of models)z.rows[m]={base:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},rescue:{wins:0,blocks:0,pips:0,turns:0,minus:{},rem:[]},gain:0,loss:0};try{for(let idx=0;idx<allocations.length;idx++){let seed=62122000+idx,h=allocations[idx];z.worlds++;for(let m of models){let a=run(h.slice(0,8),m,false,seed),b=run(h.slice(0,8),m,true,seed),q=z.rows[m];q.gain+=+(b.win&&!a.win);q.loss+=+(a.win&&!b.win);for(let [key,x] of [["base",a],["rescue",b]]){let t=q[key];t.wins+=x.win;t.blocks+=x.block;t.pips+=x.pips;t.turns+=x.turns;t.rem.push(x.pips);if(x.win)t.minus[x.minus]=(t.minus[x.minus]||0)+1}}}}finally{st.chooseBy=orig}for(let q of Object.values(z.rows))for(let t of [q.base,q.rescue]){t.rem.sort((a,b)=>a-b);t.median=(t.rem[Math.floor((t.rem.length-1)/2)]+t.rem[Math.floor(t.rem.length/2)])/2;delete t.rem}return z}
const allocations=[];function walk(i,h){if(h.length===8){allocations.push([...h,...pool.filter(t=>!h.includes(t))]);return}for(let j=i;j<=pool.length-8+h.length;j++)walk(j+1,[...h,pool[j]])}walk(0,[]);return experiment();

```


## 2026-12-23 02:51 Asia/Baku — P01 systematic alternate opponent check

Engine 0.5.3 / qosa-1.0.0; fetched modules in V8 adapter. Every 13th lexicographic allocation from previous exhaustive experiment (index 0,13,...), policy seed 62322000+index; opponent min-hand-pips instead of closed-branch-control; otherwise identical previous runner. Three provisional models, paired baseline/rescue. No new full deals, no native gates, blocks unscored, uniform snapshot not choice-conditioned. Results: `{"worlds":990,"rows":{"current":{"base":{"wins":371,"blocks":619,"pips":6670,"turns":17563,"minus":{"0":90,"-40":240,"-10":41},"median":7},"rescue":{"wins":388,"blocks":602,"pips":5179,"turns":18424,"minus":{"0":104,"-40":240,"-10":44},"median":6},"gain":81,"loss":64},"first":{"base":{"wins":279,"blocks":711,"pips":11108,"turns":14480,"minus":{"0":4,"-40":240,"-10":35},"median":13},"rescue":{"wins":370,"blocks":620,"pips":7509,"turns":16758,"minus":{"0":95,"-40":240,"-10":35},"median":6},"gain":95,"loss":4},"last":{"base":{"wins":287,"blocks":703,"pips":10967,"turns":14764,"minus":{"0":12,"-40":240,"-10":35},"median":13},"rescue":{"wins":378,"blocks":612,"pips":7227,"turns":17131,"minus":{"0":103,"-40":240,"-10":35},"median":6},"gain":98,"loss":7}}}`. 5940 continuations. Systematic subset, not independent random sample; cumulative historical count unreconciled. Next: exact full enumeration with alternative opponents and pass-conditioned rescue. No live files or Actions changed.

Reproduction: previous 23:53 runner with opponent min-hand-pips, seed 62322000+idx, and loop increment idx+=13.


## 2026-12-23 18:53 Asia/Baku — P01 reverse-loop posterior symmetry

Reference engine 0.5.3 / qosa-1.0.0. Exact independent combinatorial oracle, same 12,870 allocations per direction, no seeds. After 1-x, first opponent plays x-x and second passes: first owns all four hidden x connectors. Then play x-y (other of 0,6). First must pass and second must play y-y iff y-y is in second hand. All ones exhausted; 4 and 5 locked. Reverse direction gives identical posterior. Results {"0":{"worlds":165,"passDouble":120,"doublePass":0,"other":45},"6":{"worlds":165,"passDouble":120,"doublePass":0,"other":45}}. The other 45 worlds have y-y in first hand; no claim about subsequent opponent choices. Under uniform snapshot prior, 120/165 = 72.73% for the favorable signal in either direction. This is a public-information ownership inference, not new full-game evidence or calibrated odds. Global-ever-open provisional; same path has distinct ends so side opening alternatives do not change this inference. No new deals/rollouts, cumulative unchanged; native gates not executed, no win/pips/length/block/regret measured. Next: compare exact-history rescue policy on the 45 unfavorable worlds in actual adapters, including reverse direction. No live files or Actions modified.

Reproduce standalone Node:
```js
function experiment(){const own=["22","33","44","55","01","06","16","12","13"],pool=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++){let t=""+a+b;if(!own.includes(t)&&!["11","14","15"].includes(t))pool.push(t)}let out={};for(let [x,y] of [[0,6],[6,0]]){let q=out[x]={worlds:0,passDouble:0,doublePass:0,other:0};let connectors=pool.filter(t=>t.includes(""+x)&&t!==`${x}${x}`);function walk(i,h){if(h.length===8){if(!h.includes(`${x}${x}`)||!connectors.every(t=>h.includes(t)))return;q.worlds++;if(!h.includes(`${y}${y}`))q.passDouble++;else q.other++;return}for(let j=i;j<=pool.length-8+h.length;j++)walk(j+1,[...h,pool[j]])}walk(0,[])}return out}
console.log(experiment());
```


## 2026-12-24 00:48 Asia/Baku — «Два ключа»: точный финиш −20

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Public late-position certificate: hand exactly 1-3,3-3,5-5, opened number 1, distinct active ends 1 and 5. Play 1-3 on 1, then both doubles in the same mixed-finish action. No opponent response between tiles. If 5 is absent or inactive, abandon this immediate finish; do not confuse preparation with guarantee. Equivalent 1 sides tested. No alternative nonfinishing policy compared. Actual fetched engine/dispatcher/kernel executed in V8 CommonJS adapter: 38,416 geometries/masks, 2,030 eligible, 4,376 mixed actions executed, zero predicate mismatches. Conditional success 100% in eligible geometry under this model, not initial-hand success probability; geometries include unreachable states. No seeds (exhaustive), new deals, full rollouts, win/pips/length/block/regret metrics. Native gates pending, cumulative gameplay unchanged/unreconciled. Next: collect reachable positions with two keys and compare retaining versus disposing doubles on matched seeded deals after validation. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');
let z={cases:0,eligible:0,actions:0,mismatch:0};
for(let k=0;k<2401;k++){
 let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);
 for(let mask=0;mask<16;mask++){
 let active=e.SIDES.filter((_,i)=>mask>>i&1),b=e.createBranchState([1,1],active);
 e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);
 let o=e.createOpeningState([1]),h=[[1,3],[3,3],[5,5]];
 let expected=e.SIDES.filter((s,i)=>active.includes(s)&&ends[i]===1&&ends.some((v,j)=>v===5&&active.includes(e.SIDES[j])));
 let a=d.actionsForHand(b,o,h).filter(x=>x.type==="mixed-finish");
 z.cases++;z.eligible+=+(a.length>0);
 z.mismatch+=+(expected.sort().join()!=[...new Set(a.map(x=>x.side))].sort().join());
 for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error("finish");z.actions++}
 }}
console.log(z);
```


## 2026-12-24 01:50 Asia/Baku — P02 reachable two-key precursor pilot

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched modules in V8 adapter, native gates pending. 200 subsequent-round seeds 62401000..62401199, previous winner seed%3, default opening, all moderate-double-hold until first reachable focal hand with exactly two doubles and two singles, each double linked to a single and vice versa. Compare moderate hold versus immediate finish priority and single maximizing distinct double targets on active ends; two opponent policies. One position per deal, no hidden-hand access in policy. Results {"deals":200,"positions":19,"rows":{"fast-doubles":{"base":{"wins":16,"minus":{"0":14,"-10":2},"pips":10,"blocks":0,"turns":150,"median":0},"keys":{"wins":16,"minus":{"0":13,"-20":1,"-10":2},"pips":10,"blocks":0,"turns":141,"median":0}},"min-hand-pips":{"base":{"wins":16,"minus":{"0":15,"-10":1},"pips":10,"blocks":0,"turns":159,"median":0},"keys":{"wins":16,"minus":{"0":14,"-20":1,"-10":1},"pips":10,"blocks":0,"turns":150,"median":0}}}}. 76 matched continuations; 200 deal prefixes (not 200 complete rounds), historical totals separate and unreconciled. Small selected cohort, not calibrated odds; block unscored, no match ranking or regret. Next: expand holdout and separate positions by already covered targets, compare paired win/minus tradeoff. No live files or Actions changed.

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:0,positions:0,rows:{}};for(let p of ['fast-doubles','min-hand-pips'])z.rows[p]={base:{wins:0,minus:{},pips:0,blocks:0,turns:0,rem:[]},keys:{wins:0,minus:{},pips:0,blocks:0,turns:0,rem:[]}};for(let seed=62401000;seed<62401200;seed++){z.deals++;let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let found=false;while(!s.outcome&&!found){let p=s.currentPlayer,h=s.hands[p],ds=h.filter(t=>t[0]===t[1]),ns=h.filter(t=>t[0]!==t[1]);if(ds.length===2&&ns.length===2&&ns.every(t=>ds.some(d=>t.includes(d[0])))&&ds.every(d=>ns.some(t=>t.includes(d[0])))){found=true;z.positions++;for(let opp of Object.keys(z.rows))for(let mode of ['base','keys']){let out=r.runRound(s,(o,t)=>{let who=t.currentPlayer,ctx={seed,turns:t.turns,player:who};if(who===p&&mode==='keys'){let f=o.actions.find(a=>a.type==='mixed-finish'||(a.type==='double-sequence'&&a.tiles.length===t.hands[p].length));if(f)return f;let d=t.hands[p].filter(x=>x[0]===x[1]),ss=o.actions.filter(a=>a.type==='single');if(d.length===2&&ss.length){let score=a=>new Set(e.SIDES.filter(side=>t.branchState.branches[side].active).map(side=>side===a.side?a.to:t.branchState.branches[side].end).filter(n=>d.some(x=>x[0]===n))).size;return ss.slice().sort((a,b)=>score(b)-score(a))[0]}}return st.chooseBy(who===p?'moderate-double-hold':opp,o,ctx)});let m=z.rows[opp][mode],pip=e.pipSum(out.hands[p]);m.pips+=pip;m.rem.push(pip);m.turns+=out.turns-s.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===p){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}}}else s=r.stepRound(s,(o,t)=>st.chooseBy('moderate-double-hold',o,{seed,turns:t.turns,player:t.currentPlayer}));}}for(let q of Object.values(z.rows))for(let m of Object.values(q)){m.rem.sort((a,b)=>a-b);m.median=(m.rem[Math.floor((m.rem.length-1)/2)]+m.rem[Math.floor(m.rem.length/2)])/2;delete m.rem}return z}
console.log(experiment(require));
```


## 2026-12-24 03:50 Asia/Baku — P02 coverage holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, actual six fetched CommonJS modules executed in isolated V8, native gates pending. Repeat 01:50 pilot verbatim except seeds 62403000..62403999 and stratify each first eligible position by count of distinct double values already on active ends (Set of active end values intersecting own double values). 1000 deal prefixes, 89 positions, 356 paired continuations. No new independent full-round tournament. For coverage 2 (65 positions), fast-doubles opponent baseline/keys wins 48/50, total remainder pips 68/60, turns 460/470, blocks 1/1, all wins minus 0; min-hand-pips opponent wins 47/49, pips 70/62, turns 474/484, blocks 1/1, all wins minus 0. For coverage 1 (24 positions), both opponent policies independently gave baseline/keys wins 14/16, pips 39/33, turns 224/210, blocks 4/3, minus counts (0,-10,-20)=(5,8,1)/(8,7,1). All median pips zero. Coverage 0 absent. No evidence of increased -20; exploratory finding: both targets already present did not produce any minus in this cohort, and retaining doubles modestly improved finish rate but not minus. No claim of causal subgroup effect or calibrated odds. Blocks unscored, regret and match rank not measured. Cumulative reported P02 continuations 800 including prior 444 (prior total not independently reconciled). Historical baseline separate. Next: compare target-preserving single versus immediate double disposal with explicit opponent reply risk, on fresh seeds. No live files or Actions changed.


## 2026-12-25 00:47 Asia/Baku — «Два ключа»: потолок выбора хода

Engine 0.5.3 / qosa-1.0.0, 3×9, provisional global-ever-open. Actual fetched CommonJS modules in V8. 500 new subsequent-round seeds 62500000..62500499; all seats min-hand-pips; first position per deal with four tiles, exactly two doubles and multiple legal actions. 50 positions, 202 candidate continuations (baseline included). Baseline 39/50 finishes, full-information hindsight oracle 46/50; own minus magnitude sum 80 vs 240, raw remainder sum 44 vs 12 (means 0.88 vs 0.24), baseline blocks 1. Oracle ranks finish, then minus magnitude, then lower remainder; uses actual hidden hands and cannot be deployed as public policy. Seven additional wins are a hindsight opportunity, not a strategy effect. Median/length/minus histogram not collected; native gates not run, block allocation and loneZero unresolved. Cumulative all-time count unreconciled; add 202 candidate continuations only, not 202 independent deals. Next: sample pass-consistent hidden worlds for these same positions, choose by expected finish/minus and evaluate on held-out true worlds. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),s=require('./strategy-runner'),init=require('./initializer');
let z={deals:500,positions:0,actions:0,baselineWins:0,oracleWins:0,baselineMinus:0,oracleMinus:0,blocks:0,baselinePips:0,oraclePips:0};
for(let seed=62500000;seed<62500500;seed++){let q=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});if(q.kind!=="ready")continue;const choose=(o,t)=>s.chooseBy("min-hand-pips",o,{seed,state:t});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h);if(h.length===4&&h.filter(d.isDouble).length===2&&a.length>1){z.positions++;let rows=a.map(x=>{let t=r.runRound(r.stepRound(q,()=>x),choose);return {win:+(t.outcome.playerIndex===p),minus:t.outcome.playerIndex===p?-t.outcome.minus:0,pips:e.pipSum(t.hands[p]),block:+(t.outcome.kind==="block")}});let b=rows[a.indexOf(choose({actions:a,hand:h},q))],best=rows.slice().sort((a,b)=>b.win-a.win||b.minus-a.minus||a.pips-b.pips)[0];z.actions+=rows.length;z.baselineWins+=b.win;z.oracleWins+=best.win;z.baselineMinus+=b.minus;z.oracleMinus+=best.minus;z.baselinePips+=b.pips;z.oraclePips+=best.pips;z.blocks+=b.block;break}q=r.stepRound(q,choose)}}
console.log(z);
```


## 2026-12-25 07:46 Asia/Baku — «Два ключа»: точный финиш −20

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9, provisional global-ever-open. Actual fetched engine, turn-kernel and dispatcher executed in isolated V8 CommonJS loader. Hand 1-2,2-2,3-3; opened numbers {1}. If active ends include 1 and 3, play 1-2 on the 1 and immediately finish with 2-2 and 3-3. Two active branches suffice; no opponent response between tiles. In this model, conditional on these public conditions, success is certain independently of hidden hands. If 3 is absent or inactive, abandon this immediate finish; preparation not guaranteed. Equivalent relabelings require distinct hub and double numbers and unopened double values. Alternative placements on active 1 ends equivalent for finish; early double disposal not compared.

Exhaustive 7^4 ends × 16 active masks: 38416 cases, 2030 eligible (588 with two active branches, 1008 with three, 434 with four), zero predicate discrepancies, 4376 emitted mixed actions executed with empty hand and −20. Abstract geometry includes unreachable states; counts are not real-game frequencies. No seeds (exhaustive), new deals, hidden-world samples or strategy rollouts. Cumulative gameplay unchanged/unreconciled; historical 180000 separate. Native gates not run; block allocation/loneZero unresolved; no win/pips/length/block/regret comparison. Next: find reachable positions with two doubles and one connector, compare preceding preparation moves on matched pass-consistent worlds. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');
let z={cases:0,eligible:0,mismatch:0,actions:0,byEnds:[0,0,0,0,0]};
for(let k=0;k<2401;k++){
 let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);
 for(let mask=0;mask<16;mask++){
 let active=e.SIDES.filter((s,i)=>mask>>i&1),b=e.createBranchState([1,1],active);
 e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);
 let o=e.createOpeningState([1]),h=[[1,2],[2,2],[3,3]];
 let expected=e.SIDES.filter((s,i)=>active.includes(s)&&ends[i]===1&&ends.some((v,j)=>v===3&&active.includes(e.SIDES[j])));
 let a=d.actionsForHand(b,o,h).filter(x=>x.type==="mixed-finish");
 z.cases++;z.eligible+=+(expected.length>0);z.byEnds[active.length]+=+(expected.length>0);
 z.mismatch+=+(expected.sort().join()!=[...new Set(a.map(x=>x.side))].sort().join());
 for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error("finish");z.actions++}
 }}
console.log(z);
```


## 2026-12-25 08:48 Asia/Baku — «Два ключа»: резервные концы

Reference engine 0.5.3 / qosa-1.0.0. Actual dispatcher replay in isolated V8: hand 1-2,2-2,3-3; opened 1,4; 38,416 abstract geometries, 2,030 eligible, 4,376 mixed actions executed, all empty hand and −20. Independent endpoint census: {"eligible":2030,"oneMoveBreak":2024,"robust":6,"by":{"1,1":1728,"2,1":144,"1,2":144,"3,1":4,"2,2":6,"1,3":4}}. If both 1 and 3 occur twice on active ends, changing any single end cannot destroy the mixed finish geometry; otherwise removing the sole required end can break it. This is a geometric sensitivity test, NOT a legal opponent move or probability: 3 is locked while we own 3-3, and all four ends may not be reachable. In particular do not recommend attacking locked 3 with a non-double. No seeds (exhaustive), no new deals or strategy rollouts; no win/pips/length/block/regret metrics. Cumulative gameplay unchanged/unreconciled; native gates pending. Next: test reachable predecessor positions and legal opponent moves, distinguishing sole playable 1 from locked 3. No live files or Actions changed.

Reproduce endpoint census (Node):
```js
function experiment(){let z={eligible:0,oneMoveBreak:0,robust:0,by:{}};for(let k=0;k<2401;k++){let a=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);for(let m=0;m<16;m++){let b=a.filter((_,i)=>m>>i&1),n=b.filter(x=>x===1).length,p=b.filter(x=>x===3).length;if(!n||!p)continue;z.eligible++;let key=n+","+p;z.by[key]=(z.by[key]||0)+1;if(n===1||p===1)z.oneMoveBreak++;else z.robust++}}return z}
console.log(experiment());
```


## 2026-12-25 11:46 Asia/Baku — P02 reachable preparation survival

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, actual six modules in V8 CommonJS adapter. 1000 subsequent-round deal prefixes, seeds 62511000..62511999, min-hand-pips discovery and opponent replies, first four-tile/two-double position with legal single per deal. Force each single; retain only actions creating a mixed-finish geometry for focal remaining hand immediately after move, then simulate opponent turns until focal turn or terminal. Group by number of active ends whose numbers are opened (not necessarily key ends). Results {"deals":1000,"positions":56,"rows":{"1":{"prepared":13,"survived":7,"opponentFinish":0,"broken":6},"2":{"prepared":6,"survived":2,"opponentFinish":0,"broken":4}},"actions":19}. Candidate actions within a deal are dependent; true hidden hands used for replies, no calibrated public probability or alternative policy comparison. No full-round tournament, median/pips/regret not measured, cumulative full-game count unreconciled. Native validation pending. Next: stratify by multiplicity of the specific connector's playable source, not total open ends, and compare matched defensive replies. No live files or Actions changed.

Reproduce (from simulator directory, use require('./'+name)):
```js
function experiment(req){const e=req('engine'),d=req('turn-dispatcher'),r=req('round-driver'),s=req('strategy-runner'),init=req('initializer');let z={deals:1000,positions:0,rows:{},actions:0};for(let seed=62511000;seed<62512000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy('min-hand-pips',o,{seed,turns:t.turns,player:t.currentPlayer});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h),ds=h.filter(d.isDouble);if(h.length===4&&ds.length===2&&a.some(x=>x.type==='single')){z.positions++;for(let x of a.filter(x=>x.type==='single')){let t=r.stepRound(q,()=>x);if(t.outcome)continue;let ready=v=>d.actionsForHand(v.branchState,v.openingState,v.hands[p]).some(x=>x.type==='mixed-finish');if(!ready(t))continue;let key=String(e.SIDES.filter(side=>t.branchState.branches[side].active&&t.openingState.openedNumbers.has(t.branchState.branches[side].end)).length);let m=z.rows[key]??(z.rows[key]={prepared:0,survived:0,opponentFinish:0,broken:0});m.prepared++;z.actions++;while(!t.outcome&&t.currentPlayer!==p)t=r.stepRound(t,choose);if(t.outcome)m.opponentFinish++;else if(ready(t))m.survived++;else m.broken++;}break}q=r.stepRound(q,choose)}}return z}
console.log(experiment(n=>require('./'+n)));
```


## 2026-12-25 18:52 Asia/Baku — P02 pass-aware defense pilot

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules in V8 adapter; seeds 62518000..62519999, 2000 subsequent-round deal prefixes. First four-tile/two-double position per deal, force each single preparing mixed finish. Matched baseline min-hand-pips vs defense prioritizing active opened ends known absent from target hand after empty-stock passes. Defense uses only public pass history and its own legal actions, but experiment selection uses focal hidden hand. Score immediate own finish highest, otherwise all opened ends known absent, otherwise known minus unknown end count; baseline tie-break. Results {"deals":2000,"positions":83,"prepared":21,"passEvidence":0,"changed":0,"baseline":13,"defense":13,"helped":0,"hurt":0,"passSubset":{"n":0,"baseline":0,"defense":0},"violations":0}. Pass consistency violations count seat-state checks, expected zero. Survival is immediate mixed-finish availability at next focal turn, not actual full-round minus rate. Small dependent action sample; no calibrated posterior, no full tournament or regret metrics. Native gates pending; block/loneZero unused. Prior reported P02 10000 prefixes separate, all-time total unreconciled. Next: if pass evidence sparse, sample late positions with public three-tile target and compare pass-aware policy across all such positions, not just prepared P02. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('engine'),d=req('turn-dispatcher'),r=req('round-driver'),s=req('strategy-runner'),init=req('initializer');let z={deals:2000,positions:0,prepared:0,passEvidence:0,changed:0,baseline:0,defense:0,helped:0,hurt:0,passSubset:{n:0,baseline:0,defense:0},violations:0};const open=t=>e.SIDES.filter(k=>t.branchState.branches[k].active&&t.openingState.openedNumbers.has(t.branchState.branches[k].end)).map(k=>t.branchState.branches[k].end);for(let seed=62518000;seed<62520000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[new Set(),new Set(),new Set()];const choose=(o,t)=>s.chooseBy('min-hand-pips',o,{seed,turns:t.turns,player:t.currentPlayer});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h);if(!a.length&&!q.stock.length)for(const n of open(q))hist[p].add(n);for(let j=0;j<3;j++)if(q.hands[j].some(t=>t.some(n=>hist[j].has(n))))z.violations++;if(h.length===4&&h.filter(d.isDouble).length===2&&a.some(x=>x.type==='single')){z.positions++;for(const x of a.filter(x=>x.type==='single')){let t=r.stepRound(q,()=>x);const ready=v=>d.actionsForHand(v.branchState,v.openingState,v.hands[p]).some(x=>x.type==='mixed-finish');if(t.outcome||!ready(t))continue;z.prepared++;let evidence=hist[p].size>0;z.passEvidence+=+evidence;let changed=false;function defend(o,v){let base=choose(o,v);if(!evidence||base.type==='mixed-finish')return base;const score=x=>{const w=r.stepRound(v,()=>x);if(w.outcome?.kind==='finish')return 100;const ends=open(w);return ends.length&&ends.every(n=>hist[p].has(n))?10:ends.filter(n=>hist[p].has(n)).length-ends.filter(n=>!hist[p].has(n)).length};let best=base,b=score(base);for(const a of o.actions){let k=score(a);if(k>b){best=a;b=k}}if(best!==base)changed=true;return best}function run(policy){let v=t;while(!v.outcome&&v.currentPlayer!==p)v=r.stepRound(v,policy);return !v.outcome&&ready(v)}let b=run(choose),c=run(defend);z.baseline+=+b;z.defense+=+c;z.changed+=+changed;z.helped+=+(b&&!c);z.hurt+=+(!b&&c);if(evidence){z.passSubset.n++;z.passSubset.baseline+=+b;z.passSubset.defense+=+c}}break}q=r.stepRound(q,choose)}}return z}
console.log(experiment(n=>require('./'+n)));
```


## 2026-12-26 11:47 Asia/Baku — P02 hidden allocation sensitivity

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules in V8 adapter. Seeds 62611400..62611899, 500 deal prefixes; first four-tile/two-double position with legal single. Force each preparing single; shuffle remaining opponent tiles 64 times per candidate preserving seat counts, same seed across candidates. Uniform snapshot prior, NOT pass/choice conditioned; may include historically impossible worlds. Opponents min-hand-pips. Group by distinct playable mixed-finish source branches. Results {"deals":500,"positions":24,"prepared":8,"worlds":512,"rows":{"1":{"positions":6,"worlds":384,"survive":384,"finish":0},"2":{"positions":2,"worlds":128,"survive":128,"finish":0}}}. Survival means mixed finish still available at next focal turn; finish means opponent ended round. Dependent worlds/candidates, no calibrated odds or causal comparison. No full-round tournament, pips/median/regret not measured, cumulative gameplay unreconciled. Native gates pending. Next: reject worlds inconsistent with empty-stock passes and compare matched candidate placements within each position. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('engine'),d=req('turn-dispatcher'),r=req('round-driver'),s=req('strategy-runner'),init=req('initializer');let z={deals:500,positions:0,prepared:0,worlds:0,rows:{}};for(let seed=62611400;seed<62611900;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy('min-hand-pips',o,{seed,turns:t.turns,player:t.currentPlayer});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h);if(h.length===4&&h.filter(d.isDouble).length===2&&a.some(x=>x.type==='single')){z.positions++;for(let x of a.filter(x=>x.type==='single')){let t=r.stepRound(q,()=>x);const ready=v=>d.actionsForHand(v.branchState,v.openingState,v.hands[p]).filter(x=>x.type==='mixed-finish');let f=ready(t);if(t.outcome||!f.length)continue;z.prepared++;let key=String(new Set(f.map(x=>x.side)).size),m=z.rows[key]??(z.rows[key]={positions:0,worlds:0,survive:0,finish:0});m.positions++;let seats=[(p+1)%3,(p+2)%3],pool=seats.flatMap(j=>t.hands[j]),n=t.hands[seats[0]].length;for(let k=0;k<64;k++){let v=r.cloneRoundState(t),b=e.shuffledDeck(seed*64+k).filter(x=>pool.some(y=>e.tileKey(x)===e.tileKey(y)));v.hands[seats[0]]=b.slice(0,n);v.hands[seats[1]]=b.slice(n);while(!v.outcome&&v.currentPlayer!==p)v=r.stepRound(v,choose);m.worlds++;z.worlds++;if(v.outcome)m.finish++;else if(ready(v).length)m.survive++}}break}q=r.stepRound(q,choose)}}return z}
console.log(experiment(n=>require('./'+n)));
```


## 2026-12-26 13:47 Asia/Baku — P02 matched adversarial replay

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in V8 adapter. Replay of seeds 62611400..62611899 (500 previously sampled prefixes, zero new independent deals), 64 snapshot allocations per prepared action. Reject allocations violating earlier empty-stock passes on opened ends; this is a necessary filter only, not full history likelihood. Exhaust all legal opponent replies until focal turn; compare min-hand-pips on same worlds. Results {"deals":500,"positions":24,"prepared":8,"worlds":392,"rejected":120,"forced":392,"broken":0,"baseline":392,"passEvidence":2}. Forced means mixed finish remains available against every legal reply in that sampled world, not a public-information guarantee. No native gates, match ranking, pips/median or regret; cumulative full-round count unreconciled. Next: enumerate unique allocations for each candidate rather than sampling, and check locked-end double pass constraints. No live files or Actions changed.

```js
function experiment(req){const e=req('engine'),d=req('turn-dispatcher'),r=req('round-driver'),s=req('strategy-runner'),init=req('initializer');let z={deals:500,positions:0,prepared:0,worlds:0,rejected:0,forced:0,broken:0,baseline:0,passEvidence:0};for(let seed=62611400;seed<62611900;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hist=[new Set(),new Set(),new Set()];const choose=(o,t)=>s.chooseBy('min-hand-pips',o,{seed,turns:t.turns,player:t.currentPlayer});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h);if(!a.length&&!q.stock.length)for(const k of e.SIDES){let b=q.branchState.branches[k];if(b.active&&q.openingState.openedNumbers.has(b.end))hist[p].add(b.end)}if(h.length===4&&h.filter(d.isDouble).length===2&&a.some(x=>x.type==='single')){z.positions++;for(let x of a.filter(x=>x.type==='single')){let t=r.stepRound(q,()=>x);const ready=v=>!v.outcome&&d.actionsForHand(v.branchState,v.openingState,v.hands[p]).some(x=>x.type==='mixed-finish');if(!ready(t))continue;z.prepared++;let seats=[(p+1)%3,(p+2)%3],pool=seats.flatMap(j=>t.hands[j]),n=t.hands[seats[0]].length;z.passEvidence+=+seats.some(j=>hist[j].size);function visit(v){if(v.outcome)return false;if(v.currentPlayer===p)return ready(v);let o=d.turnOptions(v.branchState,v.openingState,v.hands[v.currentPlayer],v.stock);return (o.actions.length?o.actions:[null]).every(a=>visit(r.stepRound(v,()=>a)))}for(let k=0;k<64;k++){let v=r.cloneRoundState(t),b=e.shuffledDeck(seed*64+k).filter(x=>pool.some(y=>e.tileKey(x)===e.tileKey(y)));v.hands[seats[0]]=b.slice(0,n);v.hands[seats[1]]=b.slice(n);if(seats.some(j=>v.hands[j].some(t=>t.some(n=>hist[j].has(n))))){z.rejected++;continue}z.worlds++;let f=visit(v);z.forced+=+f;z.broken+=+!f;while(!v.outcome&&v.currentPlayer!==p)v=r.stepRound(v,choose);z.baseline+=+ready(v)}}break}q=r.stepRound(q,choose)}}return z}
console.log(experiment(n=>require('./'+n)));
```


## 2026-12-26 15:50 Asia/Baku — P02 public unseen-pool audit

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six modules in V8 adapter. Replay 500 prefixes seeds 62611400..62611899, zero new independent deals. Exhaustive seat-labelled allocations WITHOUT pass filtering (superset of feasible worlds). Public pool is complement of own hand and played stones with empty stock; source protection means no unseen tile contains at least one mixed-finish source number. All-pass means no legal action for the entire unseen pool, a sufficient condition for both opponents to pass and preserve the immediate finish. Source protection alone is not asserted sufficient (opponent may finish elsewhere). Results {"deals":500,"prepared":8,"protected":6,"allPass":6,"worlds":392,"fail":0,"rows":[{"seed":62611509,"protect":true,"pass":true,"worlds":70,"fail":0},{"seed":62611509,"protect":false,"pass":false,"worlds":70,"fail":0},{"seed":62611602,"protect":true,"pass":true,"worlds":56,"fail":0},{"seed":62611602,"protect":false,"pass":false,"worlds":56,"fail":0},{"seed":62611872,"protect":true,"pass":true,"worlds":35,"fail":0},{"seed":62611872,"protect":true,"pass":true,"worlds":35,"fail":0},{"seed":62611872,"protect":true,"pass":true,"worlds":35,"fail":0},{"seed":62611872,"protect":true,"pass":true,"worlds":35,"fail":0}]}. No native gates, block allocation, match ranking, pips/median/regret; cumulative gameplay unchanged/unreconciled. Next: derive a broader public certificate allowing harmless opponent moves and test on independent seeds. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('engine'),d=req('turn-dispatcher'),r=req('round-driver'),s=req('strategy-runner'),init=req('initializer');let z={deals:500,prepared:0,protected:0,allPass:0,worlds:0,fail:0,rows:[]};for(let seed=62611400;seed<62611900;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const choose=(o,t)=>s.chooseBy('min-hand-pips',o,{seed,turns:t.turns,player:t.currentPlayer});while(!q.outcome){let p=q.currentPlayer,h=q.hands[p],a=d.actionsForHand(q.branchState,q.openingState,h);if(h.length===4&&h.filter(d.isDouble).length===2&&a.some(x=>x.type==='single')){for(let x of a.filter(x=>x.type==='single')){let t=r.stepRound(q,()=>x);if(t.outcome)continue;let f=d.actionsForHand(t.branchState,t.openingState,t.hands[p]).filter(x=>x.type==='mixed-finish');if(!f.length)continue;z.prepared++;let seats=[(p+1)%3,(p+2)%3],pool=seats.flatMap(j=>t.hands[j]),n=t.hands[seats[0]].length;let protect=f.some(x=>!pool.some(y=>y.includes(x.from)));let pass=!d.actionsForHand(t.branchState,t.openingState,pool).length;z.protected+=+protect;z.allPass+=+pass;let row={seed,protect,pass,worlds:0,fail:0};function visit(v){if(v.outcome)return false;if(v.currentPlayer===p)return d.actionsForHand(v.branchState,v.openingState,v.hands[p]).some(x=>x.type==='mixed-finish');let o=d.turnOptions(v.branchState,v.openingState,v.hands[v.currentPlayer],v.stock);return(o.actions.length?o.actions:[null]).every(a=>visit(r.stepRound(v,()=>a)))}function walk(i,ix){if(ix.length===n){let v=r.cloneRoundState(t);v.hands[seats[0]]=ix.map(j=>pool[j]);v.hands[seats[1]]=pool.filter((_,j)=>!ix.includes(j));row.worlds++;row.fail+=+!visit(v);return}for(let j=i;j<=pool.length-n+ix.length;j++)walk(j+1,[...ix,j])}walk(0,[]);z.worlds+=row.worlds;z.fail+=row.fail;z.rows.push(row)}break}q=r.stepRound(q,choose)}}return z}
console.log(experiment(n=>require('./'+n)));
```


## 2026-12-26 16:52 Asia/Baku — P02 independent defense holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Executed six fetched modules in V8 CommonJS adapter. Same experiment as immediately preceding public unseen-pool audit, changing seed loop to 62611900..62612399 inclusive, removing source-protection counter only. 500 fresh seeded prefixes, min-hand-pips baseline, exhaustive seat-labelled hidden allocations without pass filtering, all legal opponent responses. Results: 6 prepared actions across two seeds (62612167: three × 56 worlds; 62612370: three × 70 worlds); 0 all-pass certificates; 378 candidate-world pairs, zero failures. Thus all six survive even though unseen pool permits opponent moves. Not six independent positions; only two deal clusters. Combined with previous audit: 1000 distinct seeded prefixes, 14 prepared actions, 770 candidate-world pairs, zero failures; not an all-time total. No native validation gates, full-round metrics or matched alternative-policy comparison. Next: extract public board/hand/pool signatures for these two seeds and test a sufficient certificate that permits harmless opponent moves, including opponent immediate finish exclusion. No live files or Actions changed.


## 2026-12-26 20:45 Asia/Baku — P02 «Два входа вместо одного»

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open, 3×9. Actual six fetched modules in isolated V8 CommonJS adapter. Fresh seed interval 62620500..62620999, 500 prefixes, min-hand-pips, first four-tile/two-double position with a single action. For each single preparing a mixed finish, enumerate all labeled opponent allocations (no pass filtering, conservative superset), and all legal replies before focal turn. Failure flags: opponent terminal outcome=1; lost mixed-finish geometry=2; OR over all replies. Results: 3 prepared actions, one deal cluster, 360 candidate-world pairs, 120 forced, 240 broken; 0 opponent terminal threats, 240 geometry threats. All three actions seed 62620581: 0-1 left and right each 0/120 forced; 0-6 up 120/120 forced. No calibrated probabilities or population inference.

### Practical pattern candidate: «Два входа вместо одного» (−20)
Own hand 3-3,0-0,0-1,0-6. Active ends up=6,left=1,right=1,down=3; opened numbers 1,6,2,5,4; stock empty. Unseen pool (derive from public played tiles and own hand): 3-4,4-6,4-5,0-4,2-3,0-5,3-6,0-3,1-3,0-2. Opponent sizes 7 and 3. Play 0-6 on 6, preserving both ones. Only unseen legal reply is 1-3, which can consume at most one of the two ones; 0 and 3 remain locked because their doubles are ours. On next turn play 0-1 on surviving one and finish 0-0,3-3 for −20. In contrast, playing 0-1 first leaves a single six entry vulnerable to 4-6 or 3-6. Exact snapshot certificate, not a hidden-hand witness: 120/120 allocations and all replies, under stated model. Abandon guarantee if additional unseen playable tiles can remove both entries, required double ends, or finish an opponent's hand. Broader rule not yet validated. No native gates, match ranking, full-round pips/median/length/block/regret; cumulative historical total unreconciled. Next: test redundant source-end certificate on independent seeds, explicitly checking opponent finish and locked double endpoints. No live files or Actions changed.

Reproduce using previous public unseen-pool audit runner (2026-12-26 15:50), seed interval above; replace visit with bitmask recursion: terminal outcome returns 1, focal turn returns mixed-finish available ? 0 : 2, otherwise OR child masks over all legal actions or pass. Count zero masks as forced and each bit separately. Expected per-action counts above.


## 2026-12-26 22:48 Asia/Baku — P02 independent holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, 3x9. Six fetched modules executed in V8 CommonJS adapter. Reproduce 2026-12-26 15:50 runner with seeds 62622500..62622999, min-hand-pips, previousWinnerIndex=seed%3; replace protect with f.some(y=>e.sidesEndingIn(t.branchState,y.from).length>=2), count forced worlds separately. No pass filtering; exhaustive labelled allocations and all legal replies before focal return. 500 seeded prefixes, 7 prepared actions in 4 deal clusters, 1008 candidate-world pairs, 378 forced, 630 failed. Rows [seed,tile,side,worlds,fail]: [62622629,1-2,right,252,252], [62622629,3-4,up,252,252], [62622888,2-4,up,56,0], [62622888,0-5,right,56,56], [62622896,0-5,down,252,0], [62622950,2-5,right,70,70], [62622950,1-3,left,70,0]. No redundant-source cases, so prior two-entry tactic not independently replicated. Three robust actions without redundant source demonstrate it is not necessary. Two positions have contrasting candidate outcomes. Together with 20:45 cohort: 1000 prefixes, 1368 candidate-world pairs (not independent or calibrated probabilities); all-time total unreconciled. No native gates or full-round metrics. Next: extract public pool/ends for seeds 62622888 and 62622950 and identify sufficient source-protection conditions. No live files or Actions changed.


## 2026-12-26 23:55 Asia/Baku — P02 «Запереть ответ» (public certificate extraction)

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open, 3×9. Executed actual engine, turn-dispatcher, turn-kernel, round-driver, strategy-runner and initializer in isolated V8 CommonJS adapter. Replayed three existing seeds 62622888, 62622950, 62622896 using min-hand-pips, previousWinnerIndex=seed%3 and the first four-tile/two-double single-action position as in 15:50 runner. Extracted five prepared actions and union-pool legal replies; no new independent deals or hidden-world enumeration. Prior holdout counts retained, not added again.

- 62622888: hand 2-4,0-5,0-0,2-2; ends up/left/right/down=4/0/5/2. Play 2-4 on 4; remaining ends 2/0/5/2. Unseen pool 0-4,1-4,1-2,0-3,2-3,2-6,0-2,0-6; sizes 3/5. No legal reply from entire pool; finish 0-5 then both doubles. Reverse order leaves 4 exposed to 0-4 or 1-4. Previous exact counts 56/56 vs 0/56.
- 62622950: hand 2-5,2-2,0-0,1-3; ends 2/3/5/0. Play 1-3 on 3; remaining ends 2/1/5/0. Pool 0-4,0-2,0-6,0-1,2-3,2-6,2-4,0-3; sizes 4/4. Only legal reply 0-1 on 1, leading to locked 0; 5 remains untouched. Finish 2-5 then both doubles. Reverse order leaves 3 exposed to 2-3 or 0-3. Previous exact counts 70/70 vs 0/70.
- 62622896: hand 4-4,0-5,3-3,3-5; ends 2/3/4/0. Play 0-5 on 0; remaining ends 2/3/4/5. Pool 0-4,0-2,4-6,2-3,2-4,1-4,0-6,1-3,0-3,3-4; sizes 5/5. Only replies 0-2,2-3,2-4 on 2. The latter two lead to locked own doubles; 0-2 leads to 0 and may permit a second reply, but cannot consume 5 because no unseen tile contains 5. Previous exact count 252/252.

Practical sufficient candidate: preserve a final connector source absent from the unseen pool, keep the required double ends locked by holding their doubles, and exclude opponent immediate finish. A reply may be harmless even without redundant source ends. Do not assume absence of initial legal replies is necessary. For 62622950 the only reply also locks itself; both opponents have four tiles and cannot finish with that single. This is a public-information certificate under provisional branch semantics, not a calibrated population probability. The 62622896 case needs explicit second-reply audit before generalizing. Reproduce using 15:50 runner, restrict seed loop to these three seeds and log h,q.branchState,x,t.branchState,f,pool,seat sizes and d.actionsForHand(t.branchState,t.openingState,pool) before walk. New deals 0; replayed prefixes 3; prepared actions 5; prior holdout 500 prefixes/1008 candidate-world pairs unchanged. No native gates or full-round metrics; cumulative historical total unreconciled. Next: implement conservative union-pool two-reply certificate with opponent terminal exclusion and test on fresh matched seeds. No live PWA or Actions changed.


## 2026-12-27 00:50 Asia/Baku — P02 fresh two-reply audit

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. Reproduce 2026-12-26 15:50 exact allocation runner with seeds 62624000..62624499 inclusive, min-hand-pips, previousWinnerIndex=seed%3, skip nonempty stock. 500 fresh seeded prefixes, one prepared action (seed 62624098, 1-4 right), 70 labelled allocations, 70/70 survive all legal opponent replies. No pass-history filtering. Combined with 22:48 holdout: 1000 prefixes, 1078 candidate-world pairs, 448 forced; not independent samples or calibrated probabilities. Historical total unreconciled.

Exploratory union-pool shortcut also accepted this action: merge remaining opponent hands into current opponent, enumerate dispatcher actions, reject any action removing at least that seat's original hand size, recurse after removal for second opponent, check focal mixed finish. **Not a sound general certificate yet:** union legal moves may suppress a real seat's pass or ordinary move due to mixed-finish priority; artificial empty hand and pass/block handling also need review. Exact allocation recursion, not shortcut, supports the 70/70 result. Next: implement explicit pass branches and subset-aware action generation, then compare shortcut against exact enumeration on disjoint seeds. No native gates, full-round metrics or strategy promotion; no live files or Actions changed.


## 2026-12-27 09:55 Asia/Baku — P02 conservative two-reply certificate replay

Reference engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched engine, kernel and dispatcher in isolated V8 adapter. Reconstructed four previously recorded public snapshots; opened numbers inferred as doubles absent from own hand and unseen pool (empty stock). Superset search allows pass unconditionally, every opened ordinary placement even when mixed finish suppresses it, and every double sequence even when full finish suppresses shorter ones. Removes used tiles from union pool; rejects any possible opponent terminal action by seat size, including connector plus enough available doubles. Thus false negatives possible; no opponent ownership or pass-history constraints used. Results [seed,tile,side,certificate,nodes]: `[[62622888,"2-4","up",true,3],[62622888,"0-5","right",false,4],[62622950,"2-5","right",false,4],[62622950,"1-3","left",true,6],[62622896,"0-5","down",true,15],[62620581,"0-1","left",false,4],[62620581,"0-1","right",false,4],[62620581,"0-6","up",true,9]]`. Replay only, zero fresh deals, no new hidden-world samples or full-round metrics; cumulative gameplay unchanged/unreconciled. Native gates not executed. Next: test on disjoint reachable seeded prefixes and compare with exact allocation recursion, including block/pass state. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(e,d){
const tile=s=>s.split("-").map(Number);
const rows=[
[62622888,"2-4,0-5,0-0,2-2",[4,0,5,2],"0-4,1-4,1-2,0-3,2-3,2-6,0-2,0-6",[3,5]],
[62622950,"2-5,2-2,0-0,1-3",[2,3,5,0],"0-4,0-2,0-6,0-1,2-3,2-6,2-4,0-3",[4,4]],
[62622896,"4-4,0-5,3-3,3-5",[2,3,4,0],"0-4,0-2,4-6,2-3,2-4,1-4,0-6,1-3,0-3,3-4",[5,5]],
[62620581,"3-3,0-0,0-1,0-6",[6,1,1,3],"3-4,4-6,4-5,0-4,2-3,0-5,3-6,0-3,1-3,0-2",[7,3]]];
let out=[];
for(let [seed,hs,ends,ps,sizes] of rows){let h=hs.split(",").map(tile),pool=ps.split(",").map(tile),b=e.createBranchState([1,1]);e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);let o=e.createOpeningState([0,1,2,3,4,5,6].filter(v=>![...h,...pool].some(t=>t[0]===v&&t[1]===v)));
for(let a of d.actionsForHand(b,o,h).filter(x=>x.type==="single")){let t=d.applyTurn(b,o,h,[],a);if(!d.mixedFinishActions(t.branchState,t.openingState,t.hand).length)continue;
let nodes=0;function safe(b,o,pool,i){nodes++;if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;if(!safe(b,o,pool,i+1))return false;for(let p of d.openedSinglesForHand(b,o,pool).filter(x=>x.tile[0]!==x.tile[1])){if(sizes[i]===1)return false;let nb=e.applySinglePlacement(b,p);let remaining=pool.filter((_,j)=>j!==p.handIndex);if(!safe(nb,o,remaining,i+1))return false; // possible mixed finish with connector plus doubles
let ds=e.candidateDoubleOpenings(nb,o,remaining);if(ds.length>=sizes[i]-1)return false;
}for(let seq of e.enumerateDoubleOpeningSequences(b,o,pool)){if(seq.length>sizes[i])continue;if(seq.length===sizes[i])return false;let next=e.applyDoubleOpeningSequence(b,o,seq),keys=new Set(seq.map(x=>e.tileKey(x.tile)));if(!safe(next.branchState,next.openingState,pool.filter(x=>!keys.has(e.tileKey(x))),i+1))return false;}return true}
out.push([seed,e.tileKey(a.tile),a.side,safe(t.branchState,t.openingState,pool,0),nodes]);}}
return out}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```


## 2026-12-27 12:54 Asia/Baku — P02 independent certificate holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, actual six fetched modules in isolated V8 adapter. 500 fresh seeded prefixes, 62630000..62630499, min-hand-pips, first four-tile/two-double position with single action. Exact labelled allocation and adversarial replies versus conservative union-pool certificate. No pass filtering; after focal single, at most two consecutive passes cannot block. Results: `{"deals":500,"positions":1,"rows":[[62630270,"1-3","right",252,0,true],[62630270,"0-6","up",252,252,false],[62630270,"0-6","down",252,252,false]],"worlds":756,"falsePositive":0,"falseNegative":0}`. No native gates, full-round metrics or calibrated probability; historical cumulative total unreconciled. Next: broaden independent holdout and inspect false negatives; no live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:500,positions:0,rows:[],worlds:0,falsePositive:0,falseNegative:0};for(let seed=62630000;seed<62630500;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState;if(h.length===4&&h.filter(d.isDouble).length===2){let a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');if(a.length){let sizes=[q.hands[(p+1)%3].length,q.hands[(p+2)%3].length],pool=[...q.hands[(p+1)%3],...q.hands[(p+2)%3]];let hits=0;for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(!d.mixedFinishActions(t.branchState,t.openingState,t.hand).length)continue;hits++;function safe(b,o,pool,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;if(!safe(b,o,pool,i+1))return false;for(let a of d.openedSinglesForHand(b,o,pool).filter(x=>!d.isDouble(x.tile))){let nb=e.applySinglePlacement(b,a),rem=pool.filter((_,j)=>j!==a.handIndex);if(sizes[i]===1||e.candidateDoubleOpenings(nb,o,rem).length>=sizes[i]-1||!safe(nb,o,rem,i+1))return false}for(let seq of e.enumerateDoubleOpeningSequences(b,o,pool)){if(seq.length>sizes[i])continue;if(seq.length===sizes[i])return false;let n=e.applyDoubleOpeningSequence(b,o,seq),keys=new Set(seq.map(x=>e.tileKey(x.tile)));if(!safe(n.branchState,n.openingState,pool.filter(x=>!keys.has(e.tileKey(x))),i+1))return false}return true}
let cert=safe(t.branchState,t.openingState,pool,0),n=0,fail=0;function visit(b,o,hands,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;let actions=d.actionsForHand(b,o,hands[i]);if(!actions.length)return visit(b,o,hands,i+1);return actions.every(a=>{let v=d.applyTurn(b,o,hands[i],[],a);return v.hand.length>0&&visit(v.branchState,v.openingState,hands,i+1)})}function walk(j,idx){if(idx.length===sizes[0]){n++;fail+=+!visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);z.worlds+=n;z.falsePositive+=+(cert&&fail>0);z.falseNegative+=+(!cert&&fail===0);z.rows.push([seed,e.tileKey(x.tile),x.side,n,fail,cert]);}if(hits)z.positions++;break;}}q=r.stepRound(q,(opts,state)=>st.chooseBy('min-hand-pips',opts,{seed,state}));}}return z}
console.log(experiment(require));
```


## 2026-12-27 13:49 Asia/Baku — P03 three-double preparation holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open; six actual modules executed in isolated V8 adapter. 1000 fresh seeded prefixes 62631000..62631999, min-hand-pips. Five-tile hand with three doubles; test singles leaving an immediate mixed finish in the unchanged post-move board, then exhaustively enumerate labelled opponent allocations and all legal replies for one circuit. No pass-history filtering, no calibrated probabilities. Native gates not executed; full-round metrics not collected, cumulative historical total unreconciled. No live files or Actions changed. Next: broaden to preparatory moves that require opponent branch changes, and compare alternatives on matched allocations.

```json
{
  "deals": 1000,
  "positions": 0,
  "rows": [],
  "worlds": 0
}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:1000,positions:0,rows:[],worlds:0};for(let seed=62631000;seed<62632000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState;if(h.length===5&&h.filter(d.isDouble).length===3){let a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');let sizes=[q.hands[(p+1)%3].length,q.hands[(p+2)%3].length],pool=[...q.hands[(p+1)%3],...q.hands[(p+2)%3]];let hits=0;for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(!d.mixedFinishActions(t.branchState,t.openingState,t.hand).length)continue;hits++;let n=0,fail=0;function visit(b,o,hands,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;let actions=d.actionsForHand(b,o,hands[i]);if(!actions.length)return visit(b,o,hands,i+1);return actions.every(a=>{let v=d.applyTurn(b,o,hands[i],[],a);return v.hand.length>0&&visit(v.branchState,v.openingState,hands,i+1)})}function walk(j,idx){if(idx.length===sizes[0]){n++;fail+=+!visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);z.worlds+=n;z.rows.push({seed,hand:h,ends:e.SIDES.map(s=>b.branches[s].end),opening:o,move:x,n,fail,sizes,pool});}if(hits){z.positions++;break;}}q=r.stepRound(q,(opts,state)=>st.chooseBy('min-hand-pips',opts,{seed,state}));}}return z}
console.log(experiment(require));
```


## 2026-12-27 14:53 Asia/Baku — P03 cooperative-reply upper bound

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in isolated V8 CommonJS adapter. Fresh 2000 seeded prefixes 62632000..62633999, min-hand-pips, subsequent-round initializer previousWinnerIndex=seed%3. First five-tile/three-double position with a legal ordinary single per deal. Unlike previous run, no immediate post-preparation mixed-finish filter: allow both opponents to change branches. Six positions, six labelled actions, 4488 exact labelled allocation-action checks, zero allocations with even one cooperative reply sequence enabling a mixed finish on focal next turn; zero adversarial guarantees. No pass-history filtering; uniform snapshot support, not a calibrated probability. This narrow one-circuit search is not a proof that three-double finishes are impossible. Native gates not executed; no full-round metrics; cumulative historical total unreconciled. Next: target earlier six-tile hands with three doubles and compare two-circuit preparation or immediate four-tile mixed finish incidence under moderate-double-hold vs min-hand-pips on matched seeds. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:2000,positions:0,actions:0,worlds:0,rows:[]};for(let seed=62632000;seed<62634000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState;if(h.length===5&&h.filter(d.isDouble).length===3){let a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');if(a.length){z.positions++;let sizes=[q.hands[(p+1)%3].length,q.hands[(p+2)%3].length],pool=[...q.hands[(p+1)%3],...q.hands[(p+2)%3]];for(let x of a){let t=d.applyTurn(b,o,h,[],x),n=0,any=0,all=0;function visit(b,o,hands,i){if(i===2){let ok=d.mixedFinishActions(b,o,t.hand).length>0;return [ok,ok]}let actions=d.actionsForHand(b,o,hands[i]);if(!actions.length)return visit(b,o,hands,i+1);let vAny=false,vAll=true;for(let a of actions){let v=d.applyTurn(b,o,hands[i],[],a),res=v.hand.length?visit(v.branchState,v.openingState,hands,i+1):[false,false];vAny||=res[0];vAll&&=res[1]}return [vAny,vAll]}function walk(j,idx){if(idx.length===sizes[0]){n++;let v=visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);any+=+v[0];all+=+v[1];return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);z.actions++;z.worlds+=n;z.rows.push({seed,hand:h,ends:e.SIDES.map(s=>b.branches[s].end),move:x,n,any,all});}break;}}q=r.stepRound(q,(opts,state)=>st.chooseBy('min-hand-pips',opts,{seed,state}));}}return z}
console.log(experiment(require));
```


## 2026-12-27 22:45 Asia/Baku — P02 matched-policy preparation holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Six actual fetched modules (engine, turn-dispatcher, round-driver, strategy-runner, initializer, turn-kernel) executed in isolated V8 CommonJS adapter. 500 matched subsequent-round seeds 62650000..62650499, previousWinnerIndex=seed%3; 1000 policy prefixes, not full games. First four-tile/two-double position with legal ordinary single per deal; all seats eligible. Exact labelled opponent allocation and all legal replies for one circuit, including cooperative and adversarial bounds; no pass-history filtering. Same algorithm as 14:53 entry, replace h.length===5 with 4 and double count 3 with 2, loop policies min-hand-pips and moderate-double-hold, seed range above, and aggregate any/all counts and examples where all===n. No immediate mixed-finish prefilter.

| Policy | Positions | Labelled actions | Allocation-action checks | Any reply succeeds | Every reply succeeds | Universal actions |
|---|---:|---:|---:|---:|---:|---:|
| min-hand-pips |13|16|959|140|140|2|
| moderate-double-hold |31|51|5978|1377|1092|15|

Universal actions occur in 2 vs 8 distinct seed positions; branch-label duplicates not independent. Example seed 62650003, moderate-double-hold: hand 1-3,0-1,0-0,3-3; ends [0,1,1,3] in SIDES order. Either 1-3 on a 1 or 0-1 on a 1 yields 56/56 allocations with every legal reply allowing next-turn mixed finish. This is a snapshot-support certificate under model, not a general hand/ends-only guarantee; public unseen pool and seat sizes must be checked. Moderate hold increases opportunity incidence in this cohort, not established overall win advantage. No calibrated probabilities, native gates or full-round metrics; cumulative historical scale unreconciled. Next: extract unseen-pool and seat-size conditions for seed 62650003 and test a generalized conservative certificate on independent prefixes; compare false negatives against exact allocation. No live files or Actions changed.


## 2026-12-27 23:50 Asia/Baku — P02 conservative certificate holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. 300 fresh subsequent-round seeds 62651000..62651299, previousWinnerIndex=seed%3, moderate-double-hold. Same exact one-circuit adversarial enumeration as 22:45 (first four-tile/two-double position with ordinary single; all labelled allocations, no pass-history filtering). 21 positions, 35 labelled actions, 5110 allocation-action checks, 4 universal actions. Tested deliberately restrictive sufficient filter after preparation: both opponents have >2 tiles, both own double numbers present on ends and absent from unseen pool, immediate mixed finish exists, and pooled opponents have no legal action. Filter accepted 0, false positives 0, false negatives 4: too restrictive, no evidence of useful recall. Example seed 62651254: own 0-0,0-6,2-6,2-2; ends [6,2,1,6]; play 0-6 on up 6; unseen pool 0-2,0-4,2-4,2-5,0-5,0-3,0-1,2-3; opponent sizes 5,3; 56/56 allocations universally permit next-turn mixed finish. The unseen pool consists entirely of connectors to locked own double numbers, suggesting a more useful lock-based certificate; verify legal opponent actions and alternate branch models before generalizing. No full-round metrics or calibrated probability, native gates not executed, cumulative all-time total unreconciled. Next: test lock-based certificate on independent seeds, compare exact false positives/negatives. No live files or Actions changed.


## 2026-12-28 02:51 Asia/Baku — P02 independent replication

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. Repeat 2026-12-27 23:50 exact enumeration with seeds 62654000..62654299, moderate-double-hold, first four-tile/two-double position with legal single, all labelled allocations and adversarial replies, no pass filtering. Results: {"deals":300,"positions":19,"worlds":3864,"actions":25,"universal":[{"seed":62654157,"h":[[0,0],[2,2],[0,5],[2,3]],"ends":[2,3,5,3],"x":{"type":"single","handIndex":2,"side":"right","tile":[0,5],"from":5,"to":0},"n":70,"fail":0,"sizes":[4,4],"pool":[[0,3],[0,4],[1,2],[0,1],[2,4],[0,6],[2,6],[0,2]]},{"seed":62654157,"h":[[0,0],[2,2],[0,5],[2,3]],"ends":[2,3,5,3],"x":{"type":"single","handIndex":3,"side":"left","tile":[2,3],"from":3,"to":2},"n":70,"fail":0,"sizes":[4,4],"pool":[[0,3],[0,4],[1,2],[0,1],[2,4],[0,6],[2,6],[0,2]]},{"seed":62654157,"h":[[0,0],[2,2],[0,5],[2,3]],"ends":[2,3,5,3],"x":{"type":"single","handIndex":3,"side":"down","tile":[2,3],"from":3,"to":2},"n":70,"fail":0,"sizes":[4,4],"pool":[[0,3],[0,4],[1,2],[0,1],[2,4],[0,6],[2,6],[0,2]]},{"seed":62654255,"h":[[2,2],[1,2],[0,5],[0,0]],"ends":[0,0,1,5],"x":{"type":"single","handIndex":2,"side":"down","tile":[0,5],"from":5,"to":0},"n":126,"fail":0,"sizes":[5,4],"pool":[[3,5],[3,6],[0,2],[2,6],[0,3],[2,3],[0,4],[2,5],[2,4]]}]}. No native gates or full-round metrics; cumulative historical total unreconciled. Snapshot support, not calibrated probability. Next: compare lock-based sufficient certificate with exact enumeration; no live files or Actions changed.


## 2026-12-28 10:53 Asia/Baku — P02 pooled-pass certificate holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open; six fetched modules executed in isolated V8. Fresh 400 subsequent-round seeds 62660000..62660399, moderate-double-hold. First four-tile/two-double position with ordinary single. Simplified sufficient certificate: after preparation, immediate mixed finish available on unchanged board and no legal action for pooled unseen opponent stones. Both opponents must pass, so next turn is safe (preparation resets pass count). Exact labelled allocations and all legal replies used as comparison, no pass-history filtering. Results: {"deals":400,"positions":24,"actions":35,"worlds":3926,"universal":0,"accepted":0,"fp":0,"fn":0}. No native gates or full-round metrics, no calibrated probability; all-time cumulative total unreconciled. Next: broaden certificate to harmless opponent actions using union-pool adversarial search. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:400,positions:0,actions:0,worlds:0,universal:0,accepted:0,fp:0,fn:0};for(let seed=62660000;seed<62660400;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState;if(h.length===4&&h.filter(d.isDouble).length===2){let a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');if(a.length){z.positions++;let sizes=[q.hands[(p+1)%3].length,q.hands[(p+2)%3].length],pool=[...q.hands[(p+1)%3],...q.hands[(p+2)%3]];for(let x of a){let t=d.applyTurn(b,o,h,[],x),n=0,fail=0;let cert=!!d.mixedFinishActions(t.branchState,t.openingState,t.hand).length&&d.actionsForHand(t.branchState,t.openingState,pool).length===0;function visit(b,o,hands,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;let actions=d.actionsForHand(b,o,hands[i]);if(!actions.length)return visit(b,o,hands,i+1);return actions.every(a=>{let v=d.applyTurn(b,o,hands[i],[],a);return v.hand.length>0&&visit(v.branchState,v.openingState,hands,i+1)})}function walk(j,idx){if(idx.length===sizes[0]){n++;fail+=+!visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);z.actions++;z.worlds+=n;z.universal+=+(fail===0);z.accepted+=+cert;z.fp+=+(cert&&fail>0);z.fn+=+(!cert&&fail===0);}break;}}q=r.stepRound(q,(opts,state)=>st.chooseBy('moderate-double-hold',opts,{seed,state}));}}return z}
console.log(experiment(require));
```


## 2026-12-28 15:45 Asia/Baku — P02 relaxed pooled certificate holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8. Fresh 300 subsequent-round seeds 62666000..62666299, moderate-double-hold, previousWinnerIndex=seed%3. Same first four-tile/two-double position and exact allocation comparator as 10:53. Relaxed sufficient certificate recursively allows either opponent to pass even when a move exists, or play any pooled legal action spending at most their public hand size; remove spent tiles from pool, reject if opponent empties, require mixed finish after both turns. This overapproximates replies (including impossible passes and allocations); false negatives expected. Results: {"deals":300,"positions":23,"actions":32,"worlds":5172,"universal":4,"accepted":4,"fp":0,"fn":0}. No pass-history filtering, native gates, calibrated probabilities or full-round metrics; all-time total unreconciled. Next: inspect false negatives and tighten pass feasibility using public hand sizes. No live files or Actions changed.


## 2026-12-28 16:52 Asia/Baku — P02 exact preparation holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six actual fetched modules executed in isolated V8. Repeat exact allocation/adversarial reply enumeration in 10:53 entry (omit certificate counters), fresh 400 subsequent-round seeds 62667000..62667399, moderate-double-hold, previousWinnerIndex=seed%3. Results: 26 eligible positions, 39 labelled preparation actions, 6952 allocation-action checks, one universal action. No pass-history filtering. Across the explicitly reported 10:53, 15:45 and current cohorts: 1100 deals, 16050 allocation-action checks, five universal actions; not an all-time total. No certificate classifier evaluated this run, no full-round metrics or calibrated probabilities; native gates not executed. Next: replay the single universal action with exact unseen pool and public seat sizes, then compare relaxed pooled certificate with exact enumeration and identify a human-readable condition. No live files or Actions changed.


## 2026-12-28 17:55 Asia/Baku — P02 exact witness replay

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. Replay (not independent new deals) of 16:52 seeds 62667000..62667399, moderate-double-hold, exact algorithm from 10:53 including pooled-pass certificate. 400 deals, 26 positions, 39 labelled actions, 6952 allocation-action checks, 1 universal, pooled-pass accepted 0, FP 0, FN 1. Witness seed 62667002: hand 0-6,2-3,0-0,4-4; ends in SIDES order 4,6,4,3; play 2-3 on down 3. Opponent sizes 5,4; unseen pool 0-3,2-4,0-4,2-5,0-2,3-4,0-5,1-4,0-1. All 126 labelled allocations permit next-turn mixed finish under every legal reply. No pass-history filter. Pooled-pass certificate misses this witness, so requiring both opponents to pass is too restrictive. Opening state Set was not serialized; reproduce from seed rather than assuming all ends open. No alternative opening models tested. No full-round metrics or native gates. Independent subtotal unchanged (1100 deals, 16050 checks across previously reported cohorts); replay not added. Next: extract openedNumbers and actual reply tree, test relaxed pooled certificate and derive human-readable sufficient condition. No live files or Actions changed.


## 2026-12-29 00:55 Asia/Baku — P02 opponent-double targeted holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. 800 subsequent-round seeds 62690000..62690799, moderate-double-hold, previousWinnerIndex=seed%3. Reproduce exact allocation/adversarial reply algorithm in 2026-12-28 10:53 entry, with additional eligibility condition pool.some(d.isDouble) before accepting the first four-tile/two-double position with legal single (continue stepping if not eligible). Omit certificate counters. Results: 3 eligible positions, 3 labelled preparation actions, 2310 allocation-action checks, 0 universal actions. No pass-history filtering. No evidence that opponent-double cases are safe; small selected cohort, not a proof of impossibility. No native gates, full-round metrics or calibrated probabilities. All-time total unreconciled. Next: target positions with unseen double number absent from all ends after preparation; compare exact universal replies against cases with immediately playable opponent double. No live files or Actions changed.


## 2026-12-29 09:52 Asia/Baku — «Два ключа»: точный поздний финиш

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched dispatcher/engine in isolated V8 CommonJS adapter, not native gate. Hand {1-x,x-x,y-y}, distinct x,y != 1; all four branches active, only 1 opened. If ends include 1 and y, play 1-x on a 1 end and immediately close both doubles for −20. Otherwise this specific mixed finish is unavailable. No opponent response within the turn; hidden hands irrelevant. All matching 1 sides equivalent. Exact 30 ordered pip pairs × 2401 labeled end geometries: 72,030 cases, 13,020 eligible, 30,480 emitted mixed actions executed, zero discrepancies. Some abstract geometries unreachable; not a frequency or initial-hand strategy advantage. No seeds, new deals, full rounds or hidden-world samples; cumulative gameplay unchanged/unreconciled, historical 180,000 separate. No win/pips/length/block/regret metrics. Native gates pending, block allocation/loneZero unresolved. Next: reachable late-position search and matched retention versus early disposal; test active masks and additional opened numbers. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');let z={cases:0,eligible:0,actions:0,mismatch:0};
for(let x of [0,2,3,4,5,6])for(let y of [0,2,3,4,5,6].filter(y=>y!==x)){
let h=[[1,x].sort((a,b)=>a-b),[x,x],[y,y]];
for(let k=0;k<2401;k++){let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);let b=e.createBranchState([1,1]);e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);let o=e.createOpeningState([1]);let a=d.actionsForHand(b,o,h).filter(a=>a.type==='mixed-finish');let expected=ends.includes(1)&&ends.includes(y);z.cases++;z.eligible+=+expected;z.mismatch+=+((a.length>0)!==expected);for(let m of a){let t=d.applyTurn(b,o,h,[],m);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error('bad');z.actions++}}}
console.log(z);
```


## 2026-12-29 16:47 Asia/Baku — P02 witness opening-mask sensitivity

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched dispatcher in isolated V8. Replay seed 62667002 snapshot from Dec 28, no new deals. Enumerate all 126 allocations per opening mask containing 1,3,6 and excluding own doubles 0,4; 2 and 5 varied. Every legal reply (or forced pass) checked after 2-3 on down. Results (mask bit n = opened n): `{"74":{"worlds":126,"paths":126,"fail":0,"first":{"pass":126},"second":{"pass":126}},"78":{"worlds":126,"paths":228,"fail":0,"first":{"2-4":70,"2-5":70,"0-2":70,"pass":6},"second":{"pass":210,"2-4":6,"2-5":6,"0-2":6}},"106":{"worlds":126,"paths":126,"fail":0,"first":{"pass":126},"second":{"pass":126}},"110":{"worlds":126,"paths":228,"fail":0,"first":{"2-4":70,"2-5":70,"0-2":70,"pass":6},"second":{"pass":175,"0-5":35,"2-4":6,"2-5":6,"0-2":6}},"worlds":0,"replyPaths":0,"fail":0,"first":{},"second":{}}`. Masks are sensitivity cases, not independently verified reachable histories. No pass-history conditioning, native gates, block scoring or full-round metrics. Next: recover actual opening mask from seed and verify other branch models. Cumulative independent gameplay unchanged/unreconciled. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(e,d){let z={worlds:0,replyPaths:0,fail:0,first:{},second:{}};const h=[[0,6],[2,3],[0,0],[4,4]],pool=[[0,3],[2,4],[0,4],[2,5],[0,2],[3,4],[0,5],[1,4],[0,1]];let b=e.createBranchState([1,1]);e.SIDES.forEach((s,i)=>b.branches[s].end=[4,6,4,3][i]);for(let mask=0;mask<128;mask++){if(!(mask&2)||!(mask&8)||!(mask&64)||mask&17)continue;let o=e.createOpeningState(Array.from({length:7},(_,i)=>i).filter(i=>mask>>i&1));let a=d.actionsForHand(b,o,h).find(a=>a.type==="single"&&a.side==="down"&&e.tileKey(a.tile)==="2-3");if(!a)continue;let t=d.applyTurn(b,o,h,[],a);let row={worlds:0,paths:0,fail:0,first:{},second:{}};function rec(i,p){if(p.length===5){row.worlds++;let q=pool.filter(x=>!p.includes(x));function walk(s,hand,other,depth){let opts=d.actionsForHand(s.branchState,s.openingState,hand);for(let a of opts.length?opts:[null]){let k=a? a.tiles?.map(e.tileKey).join("+")||e.tileKey(a.tile):"pass";let counts=depth===0?row.first:row.second;counts[k]=(counts[k]||0)+1;let u=d.applyTurn(s.branchState,s.openingState,hand,[],a);if(!u.hand.length){row.fail++;continue}if(depth===0)walk(u,other,null,1);else{row.paths++;if(!d.actionsForHand(u.branchState,u.openingState,t.hand).some(a=>a.type==="mixed-finish"))row.fail++}}}walk(t,p,q,0);return}for(let j=i;j<=pool.length-5+p.length;j++)rec(j+1,[...p,pool[j]])}rec(0,[]);z[mask]=row}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```


## 2026-12-30 01:53 Asia/Baku — focal double-retention risk holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8 CommonJS adapter. 500 matched subsequent-round seeds 62710000..62710499, previousWinnerIndex=seed%3; focal seat seed%3, both opponents min-hand-pips. 1000 full rounds, not match first-place; block winner unassigned. Results: {"min-hand-pips":{"wins":169,"opponentWins":317,"blocks":14,"minus":{"0":138,"-10":30,"-20":1},"turns":23.914,"ownMinus":-320,"mean":4.14,"median":3},"moderate-double-hold":{"wins":180,"opponentWins":305,"blocks":15,"minus":{"0":147,"-10":31,"-20":2},"turns":23.96,"ownMinus":-350,"mean":3.882,"median":3}}. Own minus is sum of finish deductions before score floor. Native gates not executed; no calibrated probabilities, regret or double-specific metrics. Cumulative all-time count unreconciled; legacy 180000 separate. Next: rotate focal seat through all three seats on fresh seeds and compare paired uncertainty. No live files or Actions changed.

Reproduce with simulator modules e, r, st, init (engine, round-driver, strategy-runner, initializer):
```js
function experiment(){let z={};for(let policy of ["min-hand-pips","moderate-double-hold"]){let a=z[policy]={wins:0,opponentWins:0,blocks:0,minus:{},pips:[],turns:0,ownMinus:0};for(let seed=62710000;seed<62710500;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let focal=seed%3;q=r.runRound(q,(opts,state)=>st.chooseBy(state.currentPlayer===focal?policy:"min-hand-pips",opts,{seed,state}));let o=q.outcome;if(o.kind==="block")a.blocks++;else if(o.kind==="finish"){if(o.playerIndex===focal){a.wins++;a.ownMinus+=o.minus;a.minus[o.minus]=(a.minus[o.minus]||0)+1}else a.opponentWins++}else throw Error("unresolved");a.pips.push(o.remainders[focal]);a.turns+=q.turns}a.mean=a.pips.reduce((s,x)=>s+x,0)/500;a.pips.sort((a,b)=>a-b);a.median=(a.pips[249]+a.pips[250])/2;delete a.pips;a.turns/=500}return z}
console.log(experiment());
```


## 2026-12-30 02:50 Asia/Baku — rotated focal double-retention holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in isolated V8 CommonJS adapter, not native gates. 500 fresh subsequent-round seeds 62720000..62720499, previousWinnerIndex=seed%3; all three focal seats, both opponents min-hand-pips, 3000 full rounds. Rows indexed by absolute focal seat; w=finish wins, p=sum terminal own pips, b=blocks, m=own finish-minus histogram, t=sum turns; discord=[hold-only wins,base-only wins]. Deal-clustered normal interval for finish-win difference (three seats averaged per seed). Block winner unassigned, no match first-place claim. Results: {"rows":[{"base":{"w":154,"p":2003,"b":15,"m":{"0":122,"-10":30,"-20":2},"t":12089},"hold":{"w":169,"p":1847,"b":17,"m":{"0":131,"-10":37,"-20":1},"t":12061},"discord":[44,29]},{"base":{"w":160,"p":2016,"b":15,"m":{"0":145,"-10":15},"t":12089},"hold":{"w":179,"p":1784,"b":10,"m":{"0":158,"-10":21},"t":12137},"discord":[42,23]},{"base":{"w":171,"p":1833,"b":15,"m":{"0":141,"-10":30},"t":12089},"hold":{"w":186,"p":1684,"b":15,"m":{"0":148,"-10":38},"t":12094},"discord":[37,22]}],"mean":0.032666666666666684,"se":0.008446407206647804,"ci":[0.016111708541636988,0.04922162479169638]}. No native gates, regret or hidden-world samples; branch/block/loneZero provisional. Prior 2000 rounds plus this 3000 = 5000 recent rounds; all-time unreconciled, legacy separate. Next: stratify by initial double count and compare hold versus baseline on fresh matched deals. No live files or Actions changed.

Reproduce with e,r,st,init from simulator modules engine, round-driver, strategy-runner, initializer:
```js
function experiment(){let rows=Array.from({length:3},()=>({base:{w:0,p:0,b:0,m:{},t:0},hold:{w:0,p:0,b:0,m:{},t:0},discord:[0,0]})),diff=[];for(let seed=62720000;seed<62720500;seed++){let d=0;for(let focal=0;focal<3;focal++){let q=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let wins=[];for(let [key,policy] of [["base","min-hand-pips"],["hold","moderate-double-hold"]]){let out=r.runRound(q,(opts,state)=>st.chooseBy(state.currentPlayer===focal?policy:"min-hand-pips",opts,{seed,state}));let o=out.outcome,a=rows[focal][key];if(!["finish","block"].includes(o.kind))throw Error("unresolved");let w=+(o.kind==="finish"&&o.playerIndex===focal);wins.push(w);a.w+=w;a.p+=o.remainders[focal];a.b+=+(o.kind==="block");a.t+=out.turns;if(w)a.m[o.minus]=(a.m[o.minus]||0)+1;}let delta=wins[1]-wins[0];d+=delta;if(delta)rows[focal].discord[delta>0?0:1]++;}diff.push(d/3)}let mean=diff.reduce((a,b)=>a+b,0)/diff.length,se=Math.sqrt(diff.reduce((a,b)=>a+(b-mean)**2,0)/(diff.length-1)/diff.length);return {rows,mean,se,ci:[mean-1.96*se,mean+1.96*se]}}
console.log(experiment());
```


## 2026-12-30 11:52 Asia/Baku — «Два ключа»: дополнительные открытые числа

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched engine/kernel/dispatcher executed in isolated V8. Both connector orientations, all numbers except held doubles opened. Hand a-x,x-x,y-y; distinct a,x,y; x,y != 1. Active ends a and y still suffice for immediate mixed -20; other opened numbers do not invalidate this finish. No opponent response inside turn. Exact abstract geometry: {"cases":614400,"eligible":88500,"actions":202800}; zero discrepancies. No seeds, full deals or hidden worlds; cumulative gameplay unchanged/unreconciled. Not a frequency estimate; abstract states may be unreachable. Native gates not executed; block/loneZero unresolved. No win/pips/length/block/regret metrics. Next: measure reachable frequency after native validation. No live files or Actions changed.

Reproduce in simulator directory:
```js
function experiment(e,d){let z={cases:0,eligible:0,actions:0};for(let a=0;a<7;a++)for(let x=0;x<7;x++)for(let y=0;y<7;y++){if(a===x||a===y||x===y||x===1||y===1)continue;let h=[e.canonicalTile(a,x),[x,x],[y,y]];for(let k=0;k<4096;k++){let ends=Array.from({length:4},(_,i)=>(k>>3*i)&7);let active=e.SIDES.filter((s,i)=>ends[i]!==7);let b=e.createBranchState([1,1],active);active.forEach(s=>b.branches[s].end=ends[e.SIDES.indexOf(s)]);let o=e.createOpeningState([...new Set([1,a,...Array.from({length:7},(_,i)=>i).filter(i=>i!==x&&i!==y)])]);let opts=d.mixedFinishActions(b,o,h);let expected=ends.includes(a)&&ends.includes(y);z.cases++;z.eligible+=+expected;if((opts.length>0)!==expected)throw Error("mismatch");for(let opt of opts){let t=d.applyTurn(b,o,h,[],opt);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error("finish");z.actions++}}}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```


## 2026-12-30 18:48 Asia/Baku — adaptive three-double retention holdout

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual six fetched modules in isolated V8 CommonJS adapter, not native gates. 500 subsequent-round seeds 62790000..62790499, all three focal seats, 4500 continuations; both opponents min-hand-pips. Adaptive uses moderate hold only if post-initializer focal hand has exactly three doubles; otherwise min-hand-pips. Compare unconditional hold and baseline. Results: {"rows":{"base":{"w":480,"b":60,"m":{"0":398,"-10":80,"-20":2},"t":35934,"mean":4.173333333333333,"median":3},"hold":{"w":526,"b":52,"m":{"0":419,"-10":103,"-20":4},"t":36108,"mean":3.804666666666667,"median":3},"adaptive":{"w":497,"b":53,"m":{"0":404,"-10":91,"-20":2},"t":35923,"mean":4.064666666666667,"median":3}},"mean":0.01133333333333333,"se":0.005756972286215449,"ci":[0.00004966765235105142,0.02261699901431561]}. w=first finish, b=blocks, m=own minus histogram, t=sum turns; mean/median raw remainder; CI deal-clustered normal interval adaptive minus baseline. Block winner unassigned; no match ranking, regret or calibrated probabilities. Native gates pending; all-time cumulative unreconciled, legacy separate. Next: compare adaptive against unconditional hold with paired intervals and opponent-policy sensitivity. No live files or Actions changed.

Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; initializer 2fad29e516454580ec9a06115354e9866f3096e6; strategy-runner 511e02ea7b3d33c34c04457a21e3c1b82706b07c.

Reproduce with e,r,st,init from engine, round-driver, strategy-runner, initializer:
```js
function experiment(){let rows={},diff=[];for(let seed=62790000;seed<62790500;seed++){let delta=0;for(let focal=0;focal<3;focal++){let q=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let n=q.hands[focal].filter(t=>t[0]===t[1]).length;let wins=[];for(let key of ["base","hold","adaptive"]){let a=rows[key]??=( {w:0,p:[],b:0,m:{},t:0});let out=r.runRound(q,(opts,state)=>st.chooseBy(state.currentPlayer!==focal?"min-hand-pips":key==="hold"||(key==="adaptive"&&n===3)?"moderate-double-hold":"min-hand-pips",opts,{seed,state}));let o=out.outcome;if(!["finish","block"].includes(o.kind))throw Error("unresolved");let w=+(o.kind==="finish"&&o.playerIndex===focal);wins.push(w);a.w+=w;a.p.push(o.remainders[focal]);a.b+=+(o.kind==="block");a.t+=out.turns;if(w)a.m[o.minus]=(a.m[o.minus]||0)+1;}delta+=wins[2]-wins[0]}diff.push(delta/3)}for(let a of Object.values(rows)){a.mean=a.p.reduce((s,x)=>s+x,0)/a.p.length;a.p.sort((a,b)=>a-b);a.median=(a.p[749]+a.p[750])/2;delete a.p}let mean=diff.reduce((a,b)=>a+b,0)/diff.length,se=Math.sqrt(diff.reduce((a,b)=>a+(b-mean)**2,0)/(diff.length-1)/diff.length);return {rows,mean,se,ci:[mean-1.96*se,mean+1.96*se]}}
console.log(experiment());
```


## 2026-12-30 22:51 Asia/Baku — retention threshold holdout

Engine 0.5.3 / qosa-1.0.0; actual six fetched modules in isolated V8, native gates pending. 200 subsequent-round deals, seeds 62830000..62830199, all three focal seats, 1800 continuations. Opponents min-hand-pips; focal moderate-double-hold until hand size <= threshold, then min-hand-pips. Results {"rows":{"3":{"w":217,"b":22,"m":{"0":170,"-20":2,"-10":45},"t":14430,"mean":3.7783333333333333,"median":3},"4":{"w":217,"b":22,"m":{"0":170,"-20":2,"-10":45},"t":14430,"mean":3.7783333333333333,"median":3},"5":{"w":222,"b":22,"m":{"0":174,"-20":2,"-10":46},"t":14385,"mean":3.7466666666666666,"median":2.5}},"mean":-0.008333333333333333,"se":0.00686371275359183,"ci":[-0.02178621033037332,0.005119543663706653]}. w=first finish, b=blocks, m=own minus counts, t=sum turns, mean/median raw pips; CI deal-clustered threshold 3 minus 5. No match ranking or regret; global-ever-open, block allocation and loneZero provisional. All-time cumulative unreconciled; historical separate. Next: compare threshold 3 to unconditional hold across opponent policies after native validation. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.
Reproduce from simulator directory:
```js
function experiment(r,st,init){let rows={},diff=[];for(let seed=62830000;seed<62830200;seed++){let delta=0;for(let focal=0;focal<3;focal++){let q=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let wins=[];for(let k of [3,4,5]){let a=rows[k]??={w:0,p:[],b:0,m:{},t:0};let out=r.runRound(q,(opts,state)=>st.chooseBy(state.currentPlayer!==focal||state.hands[focal].length<=k?"min-hand-pips":"moderate-double-hold",opts,{seed,state}));let o=out.outcome;if(!["finish","block"].includes(o.kind))throw Error("unresolved");let w=+(o.kind==="finish"&&o.playerIndex===focal);wins.push(w);a.w+=w;a.p.push(o.remainders[focal]);a.b+=+(o.kind==="block");a.t+=out.turns;if(w)a.m[o.minus]=(a.m[o.minus]||0)+1}delta+=wins[0]-wins[2]}diff.push(delta/3)}for(let a of Object.values(rows)){a.mean=a.p.reduce((s,x)=>s+x,0)/a.p.length;a.p.sort((a,b)=>a-b);a.median=(a.p[299]+a.p[300])/2;delete a.p}let mean=diff.reduce((a,b)=>a+b,0)/diff.length,se=Math.sqrt(diff.reduce((a,b)=>a+(b-mean)**2,0)/(diff.length-1)/diff.length);return {rows,mean,se,ci:[mean-1.96*se,mean+1.96*se]}}
console.log(experiment(require('./round-driver'),require('./strategy-runner'),require('./initializer')));
```


## 2026-12-30 23:49 Asia/Baku — transition conservation audit

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. V8 adapter, not native gates. 200 subsequent-round seeds 63120000..63120199, all seats moderate-double-hold; previous winner seed modulo 3. {"rounds":200,"turns":4597,"checks":27774,"blocks":8,"finishes":{"0":157,"-10":35}}. Checks: nonincreasing unplayed inventory, unique remaining stones, valid branch ends, monotone opening set, turn counter, input inventory preservation, empty finisher. Not a strategy comparison; no win-rate, remainder or regret estimate. Block allocation and loneZero unresolved. No reliable new tactical finding. Next: strengthen conservation to exact removed tile identities and replay native gates. Historical totals separate; prior reported strategy series 19,704, not independently reconciled. No live files or Actions changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function audit(e,d,r,i,st){let rounds=0,turns=0,checks=0,blocks=0,finishes={};const assert=(v)=>{checks++;if(!v)throw Error('invariant failed')};for(let seed=63120000;seed<63120200;seed++){let s=i.initializeThreePlayerRoundFromDeal({...e.dealThreeByNine(seed),previousWinnerIndex:seed%3});if(s.kind!=='ready'&& !s.branchState){s=s.state||s.roundState}if(!s.branchState)throw Error('initializer shape');while(!s.outcome){const before=s.hands.flat().length+s.stock.length;const p=s.currentPlayer;let chosen;const next=r.stepRound(s,(o,t)=>{chosen=st.chooseBy('moderate-double-hold',o,{seed,turns:t.turns,player:p});return chosen});const after=next.hands.flat().length+next.stock.length;assert(after<=before);assert(next.turns===s.turns+1);assert(new Set(next.hands.flat().concat(next.stock).map(e.tileKey)).size===after);assert(e.SIDES.every(k=>next.branchState.branches[k].end>=0&&next.branchState.branches[k].end<=6));assert([...s.openingState.openedNumbers].every(n=>next.openingState.openedNumbers.has(n)));assert(s.hands.flat().length+s.stock.length===before);turns++;s=next;if(turns>20000)throw Error('limit')}rounds++;if(s.outcome.kind==='block')blocks++;else {assert(s.hands[s.outcome.playerIndex].length===0);finishes[s.outcome.minus]=(finishes[s.outcome.minus]||0)+1}}return {rounds,turns,checks,blocks,finishes}}
console.log(audit(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'),require('./strategy-runner')));
```


## 2026-12-31 02:46 Asia/Baku — five-seat synthetic draw/pass oracle

Engine 0.5.3 / recovered qosa-1.0.0; provisional global-ever-open and one_then_play_or_pass for five seats. Actual fetched dispatcher executed in isolated V8 CommonJS adapter. 500 deterministic synthetic mid-round fixtures, seeds 64100000..64100499; four stones per seat, three stock, one center double, four omitted tiles. Not reachable-state validated, not initial 5x5 deals. First emitted action policy, no comparison. Independent tile-level legality predicate checks draw and pass, stock/hand sizes and terminal threshold. Results {"cases":9654,"checks":57924,"draws":1408,"passes":3042,"blocks":126,"drawPass":948,"drawPlay":460,"minus":{"0":204,"-30":8,"-40":1,"-10":119,"-20":42}}. No new primary-mode full deals or strategy rollouts; no win/pips/regret estimates. Prior reported 19,704 strategy rounds and 500 validation rounds unreconciled; native gates not run. No new tactical finding. Next: verify reachable five-player initialization and compare draw conventions before treating this mode as validated. No live files or Actions changed. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}.

Reproduce from simulator directory:
```js
function audit(req){const e=req('./engine'),d=req('./turn-dispatcher');let z={cases:0,checks:0,draws:0,passes:0,blocks:0,drawPass:0,drawPlay:0,minus:{}};function ck(x){z.checks++;if(!x)throw Error('oracle mismatch '+JSON.stringify(z))}for(let seed=64100000;seed<64100500;seed++){let deck=e.shuffledDeck(seed),center=deck.find(t=>t[0]===t[1]);deck=deck.filter(t=>t!==center);let hands=Array.from({length:5},(_,i)=>deck.slice(i*4,i*4+4)),stock=deck.slice(20,23),b=e.createBranchState(center),o=e.createOpeningState([center[0]]),p=0,passes=0; // synthetic 5-seat mid-round, four omitted public tiles
for(let turn=0;turn<100;turn++){let h=hands[p];let legal=t=>e.SIDES.some(s=>{let v=b.branches[s].end;return b.branches[s].active&&(t[0]===t[1]?v===t[0]&&!o.openedNumbers.has(v):o.openedNumbers.has(v)&&t.includes(v))});let draw=!h.some(legal)&&stock.length>0;let hh=draw?[...h,stock[0]]:h;let pass=!hh.some(legal);let opts=d.turnOptions(b,o,h,stock);ck(opts.drawn===draw);ck((opts.phase==='pass')===pass);let a=opts.actions[0]||null;let t=d.applyTurn(b,o,h,stock,a);ck(t.passed===pass);ck(t.stock.length===stock.length-+draw);ck(t.hand.length===hh.length-t.playedTiles.length);z.cases++;z.draws+=+draw;z.passes+=+pass;z.drawPass+=+(draw&&pass);z.drawPlay+=+(draw&&!pass);hands[p]=t.hand;stock=t.stock;b=t.branchState;o=t.openingState;passes=pass?passes+1:0;let outcome=d.roundOutcome({hands,stock,consecutivePasses:passes,lastPlayerIndex:p,lastTurnResult:t,players:5});ck(!!outcome===(!t.hand.length&&!pass||stock.length===0&&passes>=5));if(outcome){if(outcome.kind==='block')z.blocks++;else z.minus[outcome.minus]=(z.minus[outcome.minus]||0)+1;break}p=(p+1)%5;if(turn===99)throw Error('limit')}}return z}
console.log(audit(require));
```


## 2026-12-31 03:51 Asia/Baku — five-seat full-deal provisional audit

Engine 0.5.3 / qosa-1.0.0; actual fetched engine/kernel/dispatcher/driver in isolated V8, native gates not run. Seeds 64200000..64200499, 5x5+3, first emitted action. Explicit provisional initialization: reject stock 1-1, holder plays 1-1 and first legal connector without opening draw, clockwise; global-ever-open and one_then_play_or_pass. Not authenticated physical rules. 452 completed rounds, 48 rejected deals, 9206 post-opening turns, 46482 checks passed, 1220 stock stones consumed, zero blocks; finishes 0:258, -10:162, -20:30, -30:2. No strategy comparison, regret or match scoring; no new primary-mode rounds. Prior 19,704 strategy rounds and 1,000 validation scenarios unreconciled; legacy separate. Next: compare alternate five-seat opening and draw conventions, then return to primary-mode native validation. No live files or Actions changed.

Reproduce from simulator directory:
```js
function audit(req){const e=req('./engine'),r=req('./round-driver');let z={deals:0,redeals:0,turns:0,checks:0,blocks:0,minus:{},stockConsumed:0};function ck(v){z.checks++;if(!v)throw Error('invariant')}for(let seed=64200000;seed<64200500;seed++){let deck=e.shuffledDeck(seed),hands=Array.from({length:5},(_,i)=>deck.slice(i*5,i*5+5)),stock=deck.slice(25),p=hands.findIndex(h=>h.some(t=>e.tileKey(t)==='1-1'));if(p<0){z.redeals++;continue}hands[p]=hands[p].filter(t=>e.tileKey(t)!=='1-1');let b=e.createBranchState([1,1]),o=e.createOpeningState([1]);let follow=e.legalSinglesForHand(b,hands[p])[0];if(follow){b=e.applySinglePlacement(b,follow);hands[p].splice(follow.handIndex,1)}let s={hands,stock,branchState:b,openingState:o,currentPlayer:(p+1)%5,consecutivePasses:follow?0:1,turns:1,outcome:null};while(!s.outcome){let before=s.hands.flat().concat(s.stock).map(e.tileKey),next=r.stepRound(s,opts=>opts.actions[0]);let after=next.hands.flat().concat(next.stock).map(e.tileKey);ck(new Set(after).size===after.length);ck(after.every(k=>before.includes(k)));ck(next.stock.length<=s.stock.length);ck(next.turns===s.turns+1);z.stockConsumed+=s.stock.length-next.stock.length;z.turns++;s=next;ck(s.turns<100)}z.deals++;if(s.outcome.kind==='block')z.blocks++;else{ck(s.hands[s.outcome.playerIndex].length===0);z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}}return z}
console.log(audit(require));
```

## 2026-12-31 11:52 Asia/Baku — exact tile identity audit

Engine 0.5.3 / qosa-1.0.0; actual fetched six modules in isolated V8 adapter, not native gates. 200 subsequent-round 3x9 deals, seeds 64900000..64900199, previous winner seed modulo 3. Fixed seat policies min-hand-pips, moderate-double-hold, closed-branch-control. At every reached state replay every emitted legal action (or pass), checking exact actor hand, stock, other hands, inventory including removed tiles, and original inventory immutability. Results {"deals":200,"turns":4886,"checks":104342,"blocks":10,"minus":{"0":144,"-10":46},"passes":558,"mixed":46,"multi":119,"alternatives":16576}. Alternative transitions are not independent full rounds. No strategy comparison or regret; no new reliable tactical finding. Global-ever-open, block allocation and loneZero provisional. Prior cumulative strategy totals not reconciled; historical separate. Next: native gates and public-pass-conditioned threat comparison, using matched hidden allocations. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function audit(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),i=req('./initializer'),st=req('./strategy-runner');let z={deals:0,turns:0,checks:0,blocks:0,minus:{},passes:0,mixed:0,multi:0,alternatives:0};const keys=h=>h.map(e.tileKey).sort().join(',');function ck(v){z.checks++;if(!v)throw Error('identity mismatch '+JSON.stringify(z))}for(let seed=64900000;seed<64900200;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(;!s.outcome;){let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=o.phase==='play'?st.chooseBy(['min-hand-pips','moderate-double-hold','closed-branch-control'][p],o,{seed,state:s}):null;let before=keys(s.hands.flat().concat(s.stock));for(let x of o.actions.length?o.actions:[null]){let t=r.stepRound(s,()=>x);let removed=x?(x.type==='single'?[x.tile]:x.tiles):[];let expected=o.hand.filter(v=>!removed.some(u=>e.tileKey(u)===e.tileKey(v)));ck(keys(t.hands[p])===keys(expected));ck(keys(t.stock)===keys(o.stock));for(let q=0;q<3;q++)if(q!==p)ck(keys(t.hands[q])===keys(s.hands[q]));ck(keys(t.hands.flat().concat(t.stock,removed))===before);ck(keys(s.hands.flat().concat(s.stock))===before);z.alternatives++}s=r.stepRound(s,()=>a);z.turns++;z.passes+=+!a;z.mixed+=+(a?.type==='mixed-finish');z.multi+=+(a?.type==='double-sequence'&&a.tiles.length>1);ck(s.turns<200)}z.deals++;if(s.outcome.kind==='block')z.blocks++;else z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}return z}
console.log(audit(require));
```


## 2026-12-31 15:47 Asia/Baku — conservative pass-exclusion defense audit

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open, actual six fetched modules in isolated V8, native gates pending. 200 subsequent-round 3x9 seeds 65000000..65000199, all seats moderate-double-hold. Empty stock after initializer. Track public forced-pass exclusions permanently (no later draws); verify against actual hands only for audit. At focal decisions with next opponent holding one tile and prior exclusions, inspect nonterminal candidate successors; conservative possible tile pool excludes only pass-forbidden tiles and current focal hand (includes played tiles, hence overapproximation). A safe candidate is one where every tile in this superset is illegal. Results {"deals":200,"passes":380,"checks":68840,"eligible":37,"blockedNext":10,"violations":0,"finishThreats":32,"avoidable":5}. Candidate counts are not independent deals. No strategy comparison, calibrated probabilities, match scoring or regret. Historical cumulative unreconciled. Next: remove publicly played tiles from support and compare matched candidate continuations with exact hidden allocations; no tactic promotion from this audit. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function audit(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),i=req('./initializer'),st=req('./strategy-runner');let z={deals:0,passes:0,checks:0,eligible:0,blockedNext:0,violations:0,finishThreats:0,avoidable:0};for(let seed=65000000;seed<65000200;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),excluded=[new Set(),new Set(),new Set()];while(!s.outcome){let p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(o.phase==='pass'){z.passes++;for(let side of e.SIDES){let b=s.branchState.branches[side];if(!b.active)continue;for(let t of e.createDoubleSixDeck()){let legal=t[0]===t[1]?t[0]===b.end&&!s.openingState.openedNumbers.has(b.end):t.includes(b.end)&&s.openingState.openedNumbers.has(b.end);if(legal)excluded[p].add(e.tileKey(t))}}}for(let q=0;q<3;q++)for(let t of s.hands[q]){z.checks++;if(excluded[q].has(e.tileKey(t)))z.violations++}let q=(p+1)%3;if(s.hands[q].length===1&&o.actions.length>1&&excluded[q].size){let candidates=o.actions.map(a=>r.stepRound(s,()=>a)).filter(t=>!t.outcome);if(candidates.length){z.eligible++;let safe=0,threat=0;for(let t of candidates){let possible=e.createDoubleSixDeck().filter(v=>!excluded[q].has(e.tileKey(v))&&!t.hands[p].some(x=>e.tileKey(x)===e.tileKey(v)));let guaranteed=possible.every(v=>d.actionsForHand(t.branchState,t.openingState,[v]).length===0);let actual=d.actionsForHand(t.branchState,t.openingState,t.hands[q]).length>0;if(guaranteed){safe++;z.blockedNext++;if(actual)z.violations++}threat+=+actual}z.finishThreats+=+(threat>0);z.avoidable+=+(threat>0&&safe>0)}}s=r.stepRound(s,(opts,state)=>st.chooseBy('moderate-double-hold',opts,{seed,state}));}z.deals++}return z}
console.log(audit(require));
```


## 2026-12-31 17:53 Asia/Baku — pass defense with public inventory

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in V8 CommonJS adapter, native gates pending. 200 subsequent-round 3x9 seeds 65100000..65100199, all moderate-double-hold. At decisions with next seat holding one tile, prior pass exclusions and multiple actions, compare conservative pass-only support against support intersected with unplayed opponent inventory (equivalent to subtracting public played tiles and own hand from full deck, since stock empty). Actual allocation used only to audit safety and reconstruct the union, not distinguish seats. 46 eligible positions; 4 safe candidate transitions before inventory filtering, 15 after; 6 positions gained at least one safe action; zero false safety claims. Counts are candidate transitions, not independent wins. No win/pips/length/block/minus/regret estimates; historical cumulative unreconciled. Next: reconstruct public inventory explicitly from play history, constrain both opponents' pass masks, compare matched continuation outcomes. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),rdr=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:0,eligible:0,oldSafe:0,newSafe:0,violations:0,improved:0};for(let seed=65100000;seed<65100200;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),ex=[new Set(),new Set(),new Set()];while(!s.outcome){let p=s.currentPlayer,q=(p+1)%3,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(o.phase==='pass')for(let t of e.createDoubleSixDeck())if(d.actionsForHand(s.branchState,s.openingState,[t]).length)ex[p].add(e.tileKey(t));if(s.hands[q].length===1&&o.actions.length>1&&ex[q].size){z.eligible++;let improved=false;for(let a of o.actions){let t=rdr.stepRound(s,()=>a);if(t.outcome)continue;let old=e.createDoubleSixDeck().filter(v=>!ex[q].has(e.tileKey(v))&&!t.hands[p].some(x=>e.tileKey(x)===e.tileKey(v)));let hidden=s.hands.flatMap((h,j)=>j===p?[]:h);let pool=old.filter(v=>hidden.some(x=>e.tileKey(x)===e.tileKey(v)));let safe=h=>h.every(v=>!d.actionsForHand(t.branchState,t.openingState,[v]).length);let a0=safe(old),a1=safe(pool);z.oldSafe+=+a0;z.newSafe+=+a1;improved||=a1&&!a0;if(a1&&!safe(t.hands[q]))z.violations++}z.improved+=+improved}s=rdr.stepRound(s,(opts,state)=>st.chooseBy('moderate-double-hold',opts,{seed,state}))}z.deals++}console.log(z);
```


## 2026-12-31 22:53 Asia/Baku — two-opponent pass support

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open; six actual fetched modules executed in isolated V8 CommonJS adapter, not native gates. 500 subsequent-round 3x9 seeds 65200000..65200499, all moderate-double-hold. Explicit public played inventory including opening; stock empty. At multiple-action decisions with next opponent holding one tile, enumerate each possible last tile; remaining hidden tiles must all fit third seat's pass exclusions. Compare one-mask vs both-mask guaranteed immediate defense. Results {"deals":500,"turns":11655,"eligible":467,"candidates":1239,"oneMaskSafe":86,"bothMaskSafe":100,"improvedPositions":11,"actualMissing":0,"falseSafe":0,"forcedTile":96,"minus":{"0":398,"-10":87,"-20":4},"blocks":11}. Exact support under hard pass constraints, not calibrated probabilities; actual allocation used only for audit. No match scoring or regret; historical total unreconciled. Next: compare matched candidate continuations over exact feasible allocations, including two-tile opponent mixed finishes. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function audit(require){const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:0,turns:0,eligible:0,candidates:0,oneMaskSafe:0,bothMaskSafe:0,improvedPositions:0,actualMissing:0,falseSafe:0,forcedTile:0,minus:{},blocks:0};const deck=e.createDoubleSixDeck(),key=e.tileKey;for(let seed=65200000;seed<65200500;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),played=new Set(['1-1']),ex=[new Set(),new Set(),new Set()];if(s.openingFollowup)played.add(key(s.openingFollowup.tile));if(s.openingPassed)for(let v of deck)if(v.includes(1)&&v[0]!==v[1])ex[s.starter].add(key(v));while(!s.outcome){let p=s.currentPlayer,q=(p+1)%3,h=(p+2)%3,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(s.stock.length)throw Error('stock');if(o.phase==='pass')for(let v of deck)if(d.actionsForHand(s.branchState,s.openingState,[v]).length)ex[p].add(key(v));if(s.hands[q].length===1&&o.actions.length>1){let pool=deck.filter(v=>!played.has(key(v))&&!s.hands[p].some(x=>key(x)===key(v)));if(pool.length!==1+s.hands[h].length)throw Error('inventory');let one=pool.filter(v=>!ex[q].has(key(v))),both=one.filter(v=>pool.every(w=>key(w)===key(v)||!ex[h].has(key(w))));if(!both.some(v=>key(v)===key(s.hands[q][0])))z.actualMissing++;z.eligible++;z.forcedTile+=+(both.length===1);let improved=false;for(let a of o.actions){let t=r.stepRound(s,()=>a);if(t.outcome)continue;let safe=pool=>pool.every(v=>!d.actionsForHand(t.branchState,t.openingState,[v]).length);let x=safe(one),y=safe(both);z.candidates++;z.oneMaskSafe+=+x;z.bothMaskSafe+=+y;improved||=y&&!x;if(y&&!safe(s.hands[q]))z.falseSafe++}z.improvedPositions+=+improved}let a=o.phase==='play'?st.chooseBy('moderate-double-hold',o,{seed,state:s}):null;if(a)for(let v of a.type==='single'?[a.tile]:a.tiles)played.add(key(v));s=r.stepRound(s,()=>a);z.turns++;if(s.turns>200)throw Error('limit')}z.deals++;if(s.outcome.kind==='block')z.blocks++;else z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}return z}
console.log(audit(require));
```


## 2027-01-01 04:51 Asia/Baku — «Два ключа»: reachable census

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open, block/loneZero unresolved. Six fetched modules executed in isolated V8 CommonJS adapter, native gates pending. 1000 subsequent-round 3x9 seeds 65300000..65300999, all moderate-double-hold. 23169 turns, 2849 three-tile decisions, 24 with two doubles and a connector touching exactly one of them (24 distinct deals); 3 eligible immediate mixed -20 (3 distinct deals), all three actually finished -20. Zero predicate/dispatcher mismatches. 38 blocks, 781 ordinary finishes, 178 -10, 3 -20. Conditional observed eligibility 3/24; occurrence 3/1000 deals under this policy, not a retention strategy effect. Small sample, no alternative policy comparison, win/pips/regret not measured; historical cumulative unreconciled. Next: matched retention versus early disposal, stratify by initial connector/double shape. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');
let z={deals:0,turns:0,threeTile:0,shape:0,eligible:0,miss:0,actualMinus20:0,shapeDeals:0,eligibleDeals:0,blocks:0,minus:{}};
for(let seed=65300000;seed<65301000;seed++){
let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),seen=false,hit=false;
while(!s.outcome){let p=s.currentPlayer,h=s.hands[p],o=d.turnOptions(s.branchState,s.openingState,h,s.stock);
if(h.length===3){z.threeTile++;let doubles=h.filter(d.isDouble),singles=h.filter(t=>!d.isDouble(t));if(doubles.length===2&&singles.length===1){let [x,y]=doubles.map(t=>t[0]),v=singles[0];if(v.includes(x)!==v.includes(y)){z.shape++;seen=true;let b=v.includes(x)?x:y,c=b===x?y:x,a=v.find(t=>t!==b);let ends=e.SIDES.filter(k=>s.branchState.branches[k].active).map(k=>s.branchState.branches[k].end);let expected=s.openingState.openedNumbers.has(a)&&!s.openingState.openedNumbers.has(b)&&!s.openingState.openedNumbers.has(c)&&ends.includes(a)&&ends.includes(c);let actual=d.mixedFinishActions(s.branchState,s.openingState,h).length>0;z.miss+=+(expected!==actual);if(actual){z.eligible++;hit=true}}}}
let a=o.phase==='play'?st.chooseBy('moderate-double-hold',o,{seed,state:s}):null;let next=r.stepRound(s,()=>a);if(h.length===3&&next.outcome?.minus===-20)z.actualMinus20++;s=next;z.turns++;if(s.turns>200)throw Error('limit')}
z.deals++;z.shapeDeals+=+seen;z.eligibleDeals+=+hit;if(s.outcome.kind==='block')z.blocks++;else z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}
console.log(z);
```
Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18, dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0, driver fbaad78865adbddde1ea6651e6a501dc0bde3203, initializer 2fad29e516454580ec9a06115354e9866f3096e6, strategy 511e02ea7b3d33c34c04457a21e3c1b82706b07c.


## 2027-01-02 07:53 Asia/Baku — two-tile immediate minus defense

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8, native gates pending. 300 subsequent-round 3x9 seeds 65400000..65400299, all moderate-double-hold. Enumerate exact two-tile next-seat support using public inventory and both pass masks; compare candidate successors for possible immediate mixed or two-double finish. Results {"deals":300,"turns":6960,"positions":481,"worlds":2782,"candidates":1548,"safe":1392,"minusThreat":156,"avoidable":10,"missing":0,"blocks":6,"minus":{"0":235,"-10":57,"-20":2}}. Safe means no immediate minus in any feasible allocation, not no eventual loss; worlds and candidates are repeated positions, not independent deals. No calibrated probabilities, full continuation comparison, regret or match scoring. Historical cumulative unreconciled. Next: matched continuation rollouts for avoidable positions and catalog defense after validation. No live files or Actions changed.

Reproduce from simulator directory:
```js
function audit(require){const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:0,turns:0,positions:0,worlds:0,candidates:0,safe:0,minusThreat:0,avoidable:0,missing:0,blocks:0,minus:{}};const deck=e.createDoubleSixDeck(),key=e.tileKey;for(let seed=65400000;seed<65400300;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),played=new Set(['1-1']),ex=[new Set(),new Set(),new Set()];if(s.openingFollowup)played.add(key(s.openingFollowup.tile));if(s.openingPassed)for(let v of deck)if(v.includes(1)&&v[0]!==v[1])ex[s.starter].add(key(v));while(!s.outcome){let p=s.currentPlayer,q=(p+1)%3,h=(p+2)%3,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(s.stock.length)throw Error('stock');if(o.phase==='pass')for(let v of deck)if(d.actionsForHand(s.branchState,s.openingState,[v]).length)ex[p].add(key(v));if(s.hands[q].length===2&&o.actions.length>1){let pool=deck.filter(v=>!played.has(key(v))&&!s.hands[p].some(x=>key(x)===key(v))),worlds=[];if(pool.length!==2+s.hands[h].length)throw Error('inventory');for(let a=0;a<pool.length;a++)for(let b=a+1;b<pool.length;b++)if(!ex[q].has(key(pool[a]))&&!ex[q].has(key(pool[b]))&&pool.every((v,j)=>j===a||j===b||!ex[h].has(key(v))))worlds.push([pool[a],pool[b]]);if(!worlds.some(w=>w.every(v=>s.hands[q].some(t=>key(t)===key(v)))))z.missing++;z.positions++;z.worlds+=worlds.length;let safe=0,risky=0;for(let a of o.actions){let t=r.stepRound(s,()=>a);if(t.outcome)continue;let threats=worlds.filter(w=>d.actionsForHand(t.branchState,t.openingState,w).some(x=>x.type==='mixed-finish'||(x.type==='double-sequence'&&x.tiles.length===2))).length;z.candidates++;z.safe+=+(threats===0);z.minusThreat+=+(threats>0);safe+=+(threats===0);risky+=+(threats>0)}z.avoidable+=+(safe>0&&risky>0)}let a=o.phase==='play'?st.chooseBy('moderate-double-hold',o,{seed,state:s}):null;if(a)for(let v of a.type==='single'?[a.tile]:a.tiles)played.add(key(v));s=r.stepRound(s,()=>a);z.turns++;if(s.turns>200)throw Error('limit')}z.deals++;if(s.outcome.kind==='block')z.blocks++;else z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}return z}
console.log(audit(require));
```


## 2027-01-02 11:53 Asia/Baku — two keys: preserve connectors

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six fetched modules executed in isolated V8, native gates pending. Seeds 66000000..66000499, subsequent rounds, focal seat seed%3, filter exactly two doubles and at least one connector after opening. Matched baseline min-hand-pips versus opt-in discard unrelated ordinary tiles first while exactly two doubles remain; mixed finish takes priority. Opponents fast-doubles or min-hand-pips. Results {"deals":500,"accepted":183,"rows":{"fast-doubles":[{"n":183,"wins":84,"pips":489,"turns":4509,"blocks":9,"minus":{"0":78,"-10":6},"changed":0,"median":1},{"n":183,"wins":95,"pips":500,"turns":4433,"blocks":11,"minus":{"0":85,"-10":10},"changed":283,"median":0}],"min-hand-pips":[{"n":183,"wins":55,"pips":735,"turns":4482,"blocks":6,"minus":{"0":49,"-10":6},"changed":0,"median":3},{"n":183,"wins":74,"pips":715,"turns":4409,"blocks":9,"minus":{"0":63,"-10":11},"changed":239,"median":2}]}}. Pips and turns are sums; median is per focal seat. Wins are empty-hand finishes only, blocks not assigned. No hidden-world regret or match scoring. Conditional cohort, not population estimate; cumulative gameplay unreconciled. Next: isolate connector retention from double retention using a third arm that discards any ordinary tile first. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:0,accepted:0,rows:{}};for(let opp of ['fast-doubles','min-hand-pips']){let rows=z.rows[opp]=[0,1].map(()=>({n:0,wins:0,pips:0,remainders:[],turns:0,blocks:0,minus:{},changed:0}));for(let seed=66000000;seed<66000500;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let p=seed%3,h=b.hands[p],ds=h.filter(t=>t[0]===t[1]);if(opp==='fast-doubles')z.deals++;if(ds.length!==2||!h.some(t=>t[0]!==t[1]&&ds.some(d=>t.includes(d[0]))))continue;if(opp==='fast-doubles')z.accepted++;for(let mode=0;mode<2;mode++){let m=rows[mode];let out=r.runRound(b,(o,s)=>{let ctx={seed,state:s,player:s.currentPlayer,turns:s.turns};let a=st.chooseBy(s.currentPlayer===p?'min-hand-pips':opp,o,ctx);if(mode&&s.currentPlayer===p&&o.hand.filter(t=>t[0]===t[1]).length===2&&!o.actions.some(x=>x.type==='mixed-finish')){let d=o.hand.filter(t=>t[0]===t[1]).map(t=>t[0]);let choices=o.actions.filter(x=>x.type==='single'&&x.tile[0]!==x.tile[1]&&!d.some(v=>x.tile.includes(v)));if(choices.length){let next=st.chooseBy('min-hand-pips',{...o,actions:choices},ctx);m.changed+=+(next!==a);a=next}}return a});m.n++;m.wins+=+(out.outcome.kind==='finish'&&out.outcome.playerIndex===p);let v=e.pipSum(out.hands[p]);m.pips+=v;m.remainders.push(v);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===p)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}}for(let m of rows){m.remainders.sort((a,b)=>a-b);m.median=(m.remainders[Math.floor((m.n-1)/2)]+m.remainders[Math.floor(m.n/2)])/2;delete m.remainders}}return z}
console.log(experiment(require));
```


## 2027-01-02 13:50 Asia/Baku — two keys independent replication

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open, block allocation and loneZero unresolved. Six fetched modules executed in isolated V8, native gates pending. 500 fresh subsequent-round seeds 66200000..66200499, focal seed%3, exactly two doubles and connector after opening. Matched arms: min-hand-pips, discard any ordinary first, discard unrelated ordinary first; mixed finish priority. Results {"deals":500,"accepted":186,"rows":{"fast-doubles":[{"n":186,"wins":83,"pips":402,"turns":4552,"blocks":7,"minus":{"0":71,"-10":12},"median":1},{"n":186,"wins":129,"pips":222,"turns":4464,"blocks":10,"minus":{"0":127,"-10":2},"median":0},{"n":186,"wins":95,"pips":437,"turns":4482,"blocks":4,"minus":{"0":84,"-10":11},"median":0}],"min-hand-pips":[{"n":186,"wins":68,"pips":608,"turns":4498,"blocks":6,"minus":{"0":57,"-10":11},"median":2.5},{"n":186,"wins":97,"pips":457,"turns":4531,"blocks":7,"minus":{"0":94,"-10":3},"median":0},{"n":186,"wins":75,"pips":674,"turns":4457,"blocks":3,"minus":{"0":68,"-10":7},"median":2}]},"witnesses":[]}. Pips and turns are sums; wins empty-hand only. Witnesses are terminal public positions, not guarantees from initial hand. No regret or match scoring. Cumulative unreconciled. Next: extract public terminal conditions and compare paired win differences with uncertainty; complete native validation. No live files or Actions changed.
Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let z={deals:500,accepted:0,rows:{},witnesses:[]};for(let opp of ['fast-doubles','min-hand-pips']){let rows=z.rows[opp]=[0,1,2].map(()=>({n:0,wins:0,pips:0,turns:0,blocks:0,minus:{},rem:[]}));for(let seed=66200000;seed<66200500;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),p=seed%3,h=b.hands[p],ds=h.filter(t=>t[0]===t[1]);if(ds.length!==2||!h.some(t=>t[0]!==t[1]&&ds.some(d=>t.includes(d[0]))))continue;if(opp==='fast-doubles')z.accepted++;for(let mode=0;mode<3;mode++){let m=rows[mode],last;let out=r.runRound(b,(o,s)=>{let ctx={seed,state:s,player:s.currentPlayer,turns:s.turns};let a=st.chooseBy(s.currentPlayer===p?'min-hand-pips':opp,o,ctx);if(mode&&s.currentPlayer===p&&o.hand.filter(t=>t[0]===t[1]).length===2&&!o.actions.some(x=>x.type==='mixed-finish')){let d=o.hand.filter(t=>t[0]===t[1]).map(t=>t[0]);let choices=o.actions.filter(x=>x.type==='single'&&x.tile[0]!==x.tile[1]&&(mode===1||!d.some(v=>x.tile.includes(v))));if(choices.length)a=st.chooseBy('min-hand-pips',{...o,actions:choices},ctx)}if(s.currentPlayer===p)last={hand:o.hand,branches:s.branchState.branches,opened:[...s.openingState.openedNumbers],action:a};return a});m.n++;let win=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;m.wins+=+win;let v=e.pipSum(out.hands[p]);m.pips+=v;m.rem.push(v);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win){m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;if(out.outcome.minus===-20)z.witnesses.push({seed,opp,mode,last})}}}for(let m of rows){m.rem.sort((a,b)=>a-b);m.median=(m.rem[Math.floor((m.n-1)/2)]+m.rem[Math.floor(m.n/2)])/2;delete m.rem}}return z}
console.log(experiment(require));
```

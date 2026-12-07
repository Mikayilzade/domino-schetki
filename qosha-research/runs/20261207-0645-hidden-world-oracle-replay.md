# 2026-12-07 06:45 Asia/Baku — empirical hidden-world regression replay

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed existing empirical oracle suite in V8 CommonJS adapter with actual fetched dependency closure, strict equality and JSON structural equality assertion shim. Native checkout remains blocked by GitHub DNS; full gates not executed. No physical branch/block/loneZero claims.

Assertion calls: 84008. Output:
```json
{
  "schema": "qosha-hidden-world-empirical-oracle/v1",
  "passed": true,
  "rules": "recovered qosa-1.0.0 opening allocation only",
  "engine": "qosha-research-0.5.3",
  "seedStart": 24000000,
  "seedEnd": 24011999,
  "worlds": 12000,
  "strategies": [],
  "nextSeatCounts": {
    "zero": 2891,
    "one": 6325,
    "two": 2784
  },
  "oppositeSeatCounts": {
    "zero": 2784,
    "one": 6325,
    "two": 2891
  },
  "oppositeObserved": [
    0.232,
    0.5270833333333333,
    0.24091666666666667
  ],
  "observed": [
    0.24091666666666667,
    0.5270833333333333,
    0.232
  ],
  "expected": [
    0.23529411764705882,
    0.5294117647058824,
    0.23529411764705882
  ],
  "maxAbsoluteDeviation": 0.005622549019607848,
  "limitation": "Synthetic visible hand; unconditional uniform hidden worlds, no pass history or opponent choice likelihood; no gameplay rounds."
}
```
Source blob identifiers:
```json
{
  "hidden-world": "3562d39f2f7803f0b7f990270b636e5cee42d049",
  "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
  "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
  "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
  "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
  "decision-regret": "075d995f4029b9ed3e13e1cc529f3869aeea097a",
  "strategy-runner": "511e02ea7b3d33c34c04457a21e3c1b82706b07c",
  "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
  "hidden-world-empirical-oracle-test": "6e3ba12a4238ed7a7bb525f0ac9ac963cd8edc32"
}
```
Existing deterministic fixture replay, not independent new cohort. 0 gameplay deals/strategy rollouts; 12000 allocation samples, seeds as above. No win/remainder/length/block/minus/regret metrics. Historical 180000 and 15216 strategy subtotal remain separate. Next: native checkout recovery and strict pairing integration; no live files or Actions modified.

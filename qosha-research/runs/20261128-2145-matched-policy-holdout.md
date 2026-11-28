# Matched strategy holdout — 2026-11-28 21:45 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 CommonJS adapter executing fetched GitHub source; not native full gate. 3x9, first-round stock 1-1 redeals skipped. 500 accepted seeds, three rotations each, 1500 rounds. All policies share default initializer follow-up; finish first, then pip maximization (pip), double count then pips (fast), or pips then fewer doubles (hold). Ties use first enumerated action, so branch label/hand order sensitivity remains. No block winner assigned; win means first empty hand. Start doubles measured after initializer. Branch unlock, block scoring, loneZero provisional. Not exact replication of earlier policy definitions; independent exploratory cohort. No decision regret or branch-specific effects measured. Historical 180000 separate; no verified all-time total.

```json
{
  "accepted": 500,
  "attempts": 522,
  "seedStart": 39100000,
  "seedEnd": 39100521,
  "hashes": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0"
  },
  "stats": {
    "pip": {
      "n": 1500,
      "win": 0.35533333333333333,
      "mean": 3.8786666666666667,
      "median": 3,
      "turns": 24.117333333333335,
      "block": 0.034,
      "minus": {
        "0": 428,
        "-10": 101,
        "-20": 4
      },
      "startD": 2,
      "endD": 0.019333333333333334
    },
    "fast": {
      "n": 1500,
      "win": 0.23066666666666666,
      "mean": 5.544666666666667,
      "median": 4,
      "turns": 24.117333333333335,
      "block": 0.034,
      "minus": {
        "0": 331,
        "-10": 15
      },
      "startD": 2,
      "endD": 0
    },
    "hold": {
      "n": 1500,
      "win": 0.38,
      "mean": 3.3613333333333335,
      "median": 2,
      "turns": 24.117333333333335,
      "block": 0.034,
      "minus": {
        "0": 431,
        "-10": 133,
        "-20": 6
      },
      "startD": 2,
      "endD": 0.015333333333333332
    }
  },
  "pairedPipMinusFast": {
    "mean": -1.665999999999999,
    "se": 0.1312546685664377
  }
}
```

Paired difference is deal-clustered mean remainder pip minus fast; descriptive SE. Next: repeat with symmetric action tie-break and independent seed range; complete native 17+4 validation gates before promotion. RESULTS.md fetch returned empty with nonempty SHA; preserve it. No live files changed.

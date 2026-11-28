# 2026-11-28 22:49 Asia/Baku — side tie-break sensitivity

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Executed GitHub engine, initializer, round-driver, turn-kernel, turn-dispatcher and strategy-runner in isolated V8 CommonJS adapter. README, RULES, EXPERIMENTS, STATUS and gate sources read; RESULTS.md raw fetch rejected due to size. No native gate executed. Branch unlock, block allocation and loneZero remain provisional.

400 deterministic deals, seeds 281122480..281122879, three seat rotations, two arms = 2400 rounds. Same default opening and previousWinnerIndex=seed%3. Strategies moderate-double-hold, min-hand-pips, fast-doubles. Reverse-side arm replaces a selected ordinary single with the lexicographically greatest side among legal singles of identical tile and destination; all other choices unchanged. Canonical arm uses chooseBy unchanged. No block winner assigned. Raw terminal pips, not match score. Results (1200 appearances per strategy per arm):

```json
{
  "canonical": {
    "stats": {
      "moderate-double-hold": {
        "wins": 507,
        "pips": 3376,
        "minus": 78,
        "minusCounts": {
          "0": 429,
          "-10": 78
        },
        "mean": 2.8133333333333335,
        "median": 2
      },
      "min-hand-pips": {
        "wins": 414,
        "pips": 4552,
        "minus": 59,
        "minusCounts": {
          "0": 355,
          "-10": 57,
          "-20": 2
        },
        "mean": 3.7933333333333334,
        "median": 3
      },
      "fast-doubles": {
        "wins": 238,
        "pips": 6207,
        "minus": 6,
        "minusCounts": {
          "0": 232,
          "-10": 6
        },
        "mean": 5.1725,
        "median": 4
      }
    },
    "blocks": 41,
    "turns": 29103,
    "unresolved": 0
  },
  "reverse-side": {
    "stats": {
      "moderate-double-hold": {
        "wins": 517,
        "pips": 3187,
        "minus": 89,
        "minusCounts": {
          "0": 428,
          "-10": 89
        },
        "mean": 2.6558333333333333,
        "median": 1
      },
      "min-hand-pips": {
        "wins": 386,
        "pips": 4581,
        "minus": 58,
        "minusCounts": {
          "0": 328,
          "-10": 57,
          "-20": 1
        },
        "mean": 3.8175,
        "median": 3
      },
      "fast-doubles": {
        "wins": 238,
        "pips": 6061,
        "minus": 12,
        "minusCounts": {
          "0": 226,
          "-10": 12
        },
        "mean": 5.050833333333333,
        "median": 4
      }
    },
    "blocks": 59,
    "turns": 28992,
    "unresolved": 0
  }
}
```

Descriptive sensitivity only, no independent physical rule validation or confidence interval. No decision regret or starting-double strata measured. Historical 180000 rounds separate. Next: paired deal-cluster intervals and branch-model sensitivity after native validation. No PWA changes.

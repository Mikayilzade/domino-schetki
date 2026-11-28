# Isolated action regression replay — 2026-11-29 03:46 Asia/Baku

Engine qosha-research-0.5.3; recovered qosa-1.0.0, 3x9. Read README, RULES, EXPERIMENTS, STATUS, RESULTS via blob 131f175a1b06c7fc427aaadb9dd6bd7edefaf0cb, both gates and preflight. Fetched current engine, dispatcher, kernel and four suite sources from GitHub main. Executed exported run functions in isolated V8 CommonJS adapter with strict scalar equality, canonical structural equality and throws shim; not native Node or complete checkout. Results:

```json
[
  {
    "n": "illegal-action-regression.js",
    "r": {
      "passed": true,
      "engine": "qosha-research-0.5.3",
      "deals": 0,
      "negativeCases": 8,
      "positiveControls": 1,
      "limitation": "constructed states; provisional branch-opening rules; no stochastic strategy result"
    },
    "checks": 13
  },
  {
    "n": "hand-order-regression.js",
    "r": {
      "passed": true,
      "engine": "qosha-research-0.5.3",
      "deals": 0,
      "fixtures": 3,
      "comparisons": 15,
      "transitions": 79,
      "results": [
        {
          "comparisons": 6,
          "transitions": 30,
          "legalActions": 5
        },
        {
          "comparisons": 4,
          "transitions": 24,
          "legalActions": 6
        },
        {
          "comparisons": 5,
          "transitions": 25,
          "legalActions": 5
        }
      ],
      "limitation": "constructed states; provisional branch semantics; no strategy inference"
    },
    "checks": 492
  },
  {
    "n": "terminal-minus-integration-test.js",
    "r": {
      "passed": true,
      "engine": "qosha-research-0.5.3",
      "deals": 0,
      "terminalFixtures": 5,
      "verifiedTerminalActions": 35,
      "nonTerminalPrefixFixtures": 1,
      "minusValues": [
        -10,
        -20,
        -30,
        -40
      ],
      "limitation": "constructed states; branch-opening interpretation provisional"
    },
    "checks": 153
  },
  {
    "n": "branch-permutation-regression.js",
    "r": {
      "passed": true,
      "engine": "qosha-research-0.5.3",
      "fixtures": 4,
      "permutations": 96,
      "actionTransitions": 480,
      "results": [
        {
          "permutations": 24,
          "actionTransitions": 96,
          "coverage": {
            "single": 4,
            "doubleSequence": 0,
            "multiDouble": 0,
            "mixedFinish": 0
          }
        },
        {
          "permutations": 24,
          "actionTransitions": 120,
          "coverage": {
            "single": 1,
            "doubleSequence": 4,
            "multiDouble": 2,
            "mixedFinish": 0
          }
        },
        {
          "permutations": 24,
          "actionTransitions": 144,
          "coverage": {
            "single": 0,
            "doubleSequence": 4,
            "multiDouble": 2,
            "mixedFinish": 2
          }
        },
        {
          "permutations": 24,
          "actionTransitions": 120,
          "coverage": {
            "single": 1,
            "doubleSequence": 4,
            "multiDouble": 2,
            "mixedFinish": 0
          }
        }
      ],
      "coverageVerified": true
    },
    "checks": 3326
  }
]
```

Zero new deals, no seeds or strategies (constructed fixtures), no new win/pips/length/block/regret statistics. Historical 180,000 matched-seat rounds separate; do not add fixture checks to gameplay totals. Branch unlock, block allocation and loneZero remain provisional. No strategy promotion. Next: resolve any adapter errors using native Node, reconstruct SHA-verified complete checkout, run native preflight, 17+4 gates and fingerprint replays. No live files or Actions modified.

# Strict pass continuation holdout

2026-11-30 20:50 Asia/Baku. Engine qosha-research-0.5.3 / qosa-1.0.0. Executed existing `../simulator/pass-history-strict-continuation-20261130.js` run(30115900,1200) in isolated V8 CommonJS adapter. Disjoint from prior strict cohort. Same uniform pass-compatible worlds and deterministic pips/doubles continuations; first-action tie break. Global-ever-open provisional; block winner unassigned, no match scores. Native gates not executed. Historical 180000 separate. Prior strict cohort 600 deals; combined strict cohorts 1800 generation deals, not all-time total.

Summary (posterior minus prior, world-weighted descriptive counts, not independent observations):
```json
{
  "pips": {
    "n": 27,
    "win": -16,
    "pips": 70,
    "block": 0,
    "minus": 80
  },
  "doubles": {
    "n": 27,
    "win": -14,
    "pips": 62,
    "block": 1,
    "minus": 80
  }
}
```

Raw results:
```json
{
  "start": 30115900,
  "deals": 1200,
  "positions": 1276,
  "strict": 9,
  "changed": 98,
  "worlds": 27,
  "rollouts": 108,
  "finishes": 1129,
  "blocks": 71,
  "rows": [
    {
      "seed": 30115950,
      "turn": 19,
      "policy": "pips",
      "n": 10,
      "priorPass": 0,
      "posteriorPass": 0.1,
      "sums": [
        {
          "win": 10,
          "pips": 0,
          "minus": 0,
          "block": 0,
          "turns": 70,
          "oppMinus": 0
        },
        {
          "win": 2,
          "pips": 32,
          "minus": 0,
          "block": 0,
          "turns": 73,
          "oppMinus": -30
        }
      ]
    },
    {
      "seed": 30115950,
      "turn": 19,
      "policy": "doubles",
      "n": 10,
      "priorPass": 0,
      "posteriorPass": 0.1,
      "sums": [
        {
          "win": 10,
          "pips": 0,
          "minus": 0,
          "block": 0,
          "turns": 70,
          "oppMinus": 0
        },
        {
          "win": 4,
          "pips": 24,
          "minus": 0,
          "block": 1,
          "turns": 80,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116126,
      "turn": 25,
      "policy": "pips",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 1,
          "minus": 0,
          "block": 0,
          "turns": 3,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116126,
      "turn": 25,
      "policy": "doubles",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 1,
          "minus": 0,
          "block": 0,
          "turns": 3,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116193,
      "turn": 21,
      "policy": "pips",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 6,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 0,
          "turns": 5,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116193,
      "turn": 21,
      "policy": "doubles",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 6,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 0,
          "turns": 5,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116314,
      "turn": 18,
      "policy": "pips",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 5,
          "minus": 0,
          "block": 0,
          "turns": 8,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 8,
          "minus": 0,
          "block": 0,
          "turns": 9,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116314,
      "turn": 18,
      "policy": "doubles",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 5,
          "minus": 0,
          "block": 0,
          "turns": 8,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 8,
          "minus": 0,
          "block": 0,
          "turns": 9,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116333,
      "turn": 20,
      "policy": "pips",
      "n": 4,
      "priorPass": 0,
      "posteriorPass": 0.5,
      "sums": [
        {
          "win": 4,
          "pips": 0,
          "minus": -40,
          "block": 0,
          "turns": 16,
          "oppMinus": 0
        },
        {
          "win": 2,
          "pips": 10,
          "minus": 0,
          "block": 0,
          "turns": 24,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116333,
      "turn": 20,
      "policy": "doubles",
      "n": 4,
      "priorPass": 0,
      "posteriorPass": 0.5,
      "sums": [
        {
          "win": 4,
          "pips": 0,
          "minus": -40,
          "block": 0,
          "turns": 16,
          "oppMinus": 0
        },
        {
          "win": 2,
          "pips": 10,
          "minus": 0,
          "block": 0,
          "turns": 24,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116625,
      "turn": 26,
      "policy": "pips",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 6,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 11,
          "minus": 0,
          "block": 0,
          "turns": 3,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116625,
      "turn": 26,
      "policy": "doubles",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 6,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 11,
          "minus": 0,
          "block": 0,
          "turns": 3,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116705,
      "turn": 20,
      "policy": "pips",
      "n": 4,
      "priorPass": 0.25,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 2,
          "pips": 6,
          "minus": 0,
          "block": 1,
          "turns": 27,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 20,
          "minus": 0,
          "block": 0,
          "turns": 24,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116705,
      "turn": 20,
      "policy": "doubles",
      "n": 4,
      "priorPass": 0.25,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 2,
          "pips": 6,
          "minus": 0,
          "block": 1,
          "turns": 27,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 20,
          "minus": 0,
          "block": 0,
          "turns": 24,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116868,
      "turn": 20,
      "policy": "pips",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 4,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 1,
          "turns": 6,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116868,
      "turn": 20,
      "policy": "doubles",
      "n": 1,
      "priorPass": 0,
      "posteriorPass": 1,
      "sums": [
        {
          "win": 0,
          "pips": 4,
          "minus": 0,
          "block": 0,
          "turns": 2,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 3,
          "minus": 0,
          "block": 1,
          "turns": 6,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116888,
      "turn": 19,
      "policy": "pips",
      "n": 4,
      "priorPass": 0,
      "posteriorPass": 0.5,
      "sums": [
        {
          "win": 4,
          "pips": 0,
          "minus": -40,
          "block": 0,
          "turns": 16,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 12,
          "minus": 0,
          "block": 0,
          "turns": 32,
          "oppMinus": 0
        }
      ]
    },
    {
      "seed": 30116888,
      "turn": 19,
      "policy": "doubles",
      "n": 4,
      "priorPass": 0,
      "posteriorPass": 0.5,
      "sums": [
        {
          "win": 4,
          "pips": 0,
          "minus": -40,
          "block": 0,
          "turns": 16,
          "oppMinus": 0
        },
        {
          "win": 0,
          "pips": 12,
          "minus": 0,
          "block": 0,
          "turns": 32,
          "oppMinus": 0
        }
      ]
    }
  ]
}
```

Next: compare strict positions with alternative tie-breaks and stratify by remaining hand size; do not promote a policy from sparse selected positions.

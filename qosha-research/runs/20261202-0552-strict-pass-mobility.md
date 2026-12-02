# 2026-12-02 05:52 Asia/Baku — strict pass mobility probe

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9. Isolated V8 CommonJS adapter; native gates not run. Global-ever-open provisional; uniform pass-compatible worlds, first-action ties, block allocation and loneZero unresolved. Win means empty-hand finish, not match first place. Crypto shim unused for decision logic. Mobility counts actions at first focal policy callback (not necessarily next turn if forced pass); reached counts worlds with callback. No median/double strata. Historical 180000 separate. Replay 30121963 shows higher callback mobility yet lower finish rate; mobility alone insufficient. Next: instrument actual next turn including forced passes and retained doubles, then symmetric tie breaks. No PWA changes.

Reproduce using existing strict runner, insert `let first=null;` before runRound and `if(state.currentPlayer===p && first===null) first=opts.actions.length;` at callback start; after turns accumulation add `z.mob=(z.mob||0)+(first||0);z.reached=(z.reached||0)+ +(first!==null);`. Run both seed ranges below. Source hashes and raw results:

```json
{
  "hashes": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "hidden-world-enumeration": "06c3019e8581363c448244367d69bcb13c8432eb",
    "pass-history-conditioned-support": "3355d3294c6fca8c586efada4487b3ba748a8749",
    "pass-history-strict-continuation-20261130": "4e6a468201acc056e65a7adaa3c1437c4a00cadb"
  },
  "replay": {
    "start": 30121963,
    "deals": 1,
    "positions": 3,
    "strict": 1,
    "changed": 1,
    "worlds": 4,
    "rollouts": 16,
    "finishes": 1,
    "blocks": 0,
    "rows": [
      {
        "seed": 30121963,
        "turn": 20,
        "policy": "pips",
        "n": 4,
        "priorPass": 0,
        "posteriorPass": 0.25,
        "sums": [
          {
            "win": 1,
            "pips": 3,
            "minus": 0,
            "block": 2,
            "turns": 31,
            "oppMinus": 0,
            "mob": 11,
            "reached": 4
          },
          {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 24,
            "oppMinus": 0,
            "mob": 13,
            "reached": 4
          }
        ]
      },
      {
        "seed": 30121963,
        "turn": 20,
        "policy": "doubles",
        "n": 4,
        "priorPass": 0,
        "posteriorPass": 0.25,
        "sums": [
          {
            "win": 1,
            "pips": 3,
            "minus": 0,
            "block": 2,
            "turns": 31,
            "oppMinus": 0,
            "mob": 11,
            "reached": 4
          },
          {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 24,
            "oppMinus": 0,
            "mob": 13,
            "reached": 4
          }
        ]
      }
    ]
  },
  "out": {
    "start": 30135000,
    "deals": 400,
    "positions": 413,
    "strict": 8,
    "changed": 40,
    "worlds": 36,
    "rollouts": 144,
    "finishes": 385,
    "blocks": 15,
    "rows": [
      {
        "seed": 30135004,
        "turn": 17,
        "policy": "pips",
        "n": 4,
        "priorPass": 0.25,
        "posteriorPass": 1,
        "sums": [
          {
            "win": 4,
            "pips": 0,
            "minus": -40,
            "block": 0,
            "turns": 28,
            "oppMinus": 0,
            "mob": 12,
            "reached": 4
          },
          {
            "win": 2,
            "pips": 4,
            "minus": -10,
            "block": 0,
            "turns": 35,
            "oppMinus": 0,
            "mob": 8,
            "reached": 4
          }
        ]
      },
      {
        "seed": 30135004,
        "turn": 17,
        "policy": "doubles",
        "n": 4,
        "priorPass": 0.25,
        "posteriorPass": 1,
        "sums": [
          {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 34,
            "oppMinus": 0,
            "mob": 12,
            "reached": 4
          },
          {
            "win": 1,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 37,
            "oppMinus": 0,
            "mob": 8,
            "reached": 4
          }
        ]
      },
      {
        "seed": 30135026,
        "turn": 18,
        "policy": "pips",
        "n": 3,
        "priorPass": 0,
        "posteriorPass": 0.3333333333333333,
        "sums": [
          {
            "win": 0,
            "pips": 22,
            "minus": 0,
            "block": 0,
            "turns": 15,
            "oppMinus": -10,
            "mob": 2,
            "reached": 2
          },
          {
            "win": 0,
            "pips": 15,
            "minus": 0,
            "block": 0,
            "turns": 18,
            "oppMinus": 0,
            "mob": 6,
            "reached": 3
          }
        ]
      },
      {
        "seed": 30135026,
        "turn": 18,
        "policy": "doubles",
        "n": 3,
        "priorPass": 0,
        "posteriorPass": 0.3333333333333333,
        "sums": [
          {
            "win": 0,
            "pips": 22,
            "minus": 0,
            "block": 0,
            "turns": 12,
            "oppMinus": -10,
            "mob": 4,
            "reached": 2
          },
          {
            "win": 0,
            "pips": 15,
            "minus": 0,
            "block": 1,
            "turns": 19,
            "oppMinus": 0,
            "mob": 6,
            "reached": 3
          }
        ]
      },
      {
        "seed": 30135074,
        "turn": 17,
        "policy": "pips",
        "n": 3,
        "priorPass": 0,
        "posteriorPass": 0.3333333333333333,
        "sums": [
          {
            "win": 0,
            "pips": 18,
            "minus": 0,
            "block": 0,
            "turns": 20,
            "oppMinus": 0,
            "mob": 3,
            "reached": 3
          },
          {
            "win": 0,
            "pips": 31,
            "minus": 0,
            "block": 0,
            "turns": 14,
            "oppMinus": 0,
            "mob": 2,
            "reached": 1
          }
        ]
      },
      {
        "seed": 30135074,
        "turn": 17,
        "policy": "doubles",
        "n": 3,
        "priorPass": 0,
        "posteriorPass": 0.3333333333333333,
        "sums": [
          {
            "win": 0,
            "pips": 18,
            "minus": 0,
            "block": 0,
            "turns": 20,
            "oppMinus": 0,
            "mob": 3,
            "reached": 3
          },
          {
            "win": 0,
            "pips": 38,
            "minus": 0,
            "block": 0,
            "turns": 12,
            "oppMinus": 0,
            "mob": 2,
            "reached": 1
          }
        ]
      },
      {
        "seed": 30135182,
        "turn": 20,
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
            "turns": 5,
            "oppMinus": 0,
            "mob": 4,
            "reached": 1
          },
          {
            "win": 0,
            "pips": 9,
            "minus": 0,
            "block": 0,
            "turns": 3,
            "oppMinus": -10,
            "mob": 0,
            "reached": 0
          }
        ]
      },
      {
        "seed": 30135182,
        "turn": 20,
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
            "turns": 5,
            "oppMinus": 0,
            "mob": 4,
            "reached": 1
          },
          {
            "win": 0,
            "pips": 9,
            "minus": 0,
            "block": 0,
            "turns": 3,
            "oppMinus": -10,
            "mob": 0,
            "reached": 0
          }
        ]
      },
      {
        "seed": 30135209,
        "turn": 22,
        "policy": "pips",
        "n": 1,
        "priorPass": 0,
        "posteriorPass": 1,
        "sums": [
          {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2,
            "oppMinus": 0,
            "mob": 0,
            "reached": 0
          },
          {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 4,
            "oppMinus": 0,
            "mob": 2,
            "reached": 1
          }
        ]
      },
      {
        "seed": 30135209,
        "turn": 22,
        "policy": "doubles",
        "n": 1,
        "priorPass": 0,
        "posteriorPass": 1,
        "sums": [
          {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2,
            "oppMinus": 0,
            "mob": 0,
            "reached": 0
          },
          {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 4,
            "oppMinus": 0,
            "mob": 2,
            "reached": 1
          }
        ]
      },
      {
        "seed": 30135256,
        "turn": 19,
        "policy": "pips",
        "n": 10,
        "priorPass": 0,
        "posteriorPass": 0.1,
        "sums": [
          {
            "win": 5,
            "pips": 35,
            "minus": 0,
            "block": 0,
            "turns": 67,
            "oppMinus": -30,
            "mob": 14,
            "reached": 10
          },
          {
            "win": 1,
            "pips": 27,
            "minus": 0,
            "block": 0,
            "turns": 73,
            "oppMinus": -30,
            "mob": 14,
            "reached": 10
          }
        ]
      },
      {
        "seed": 30135256,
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
            "oppMinus": 0,
            "mob": 18,
            "reached": 10
          },
          {
            "win": 3,
            "pips": 21,
            "minus": 0,
            "block": 0,
            "turns": 78,
            "oppMinus": 0,
            "mob": 19,
            "reached": 10
          }
        ]
      },
      {
        "seed": 30135281,
        "turn": 17,
        "policy": "pips",
        "n": 10,
        "priorPass": 0,
        "posteriorPass": 0.1,
        "sums": [
          {
            "win": 10,
            "pips": 0,
            "minus": -100,
            "block": 0,
            "turns": 70,
            "oppMinus": 0,
            "mob": 34,
            "reached": 10
          },
          {
            "win": 1,
            "pips": 27,
            "minus": 0,
            "block": 0,
            "turns": 99,
            "oppMinus": 0,
            "mob": 20,
            "reached": 10
          }
        ]
      },
      {
        "seed": 30135281,
        "turn": 17,
        "policy": "doubles",
        "n": 10,
        "priorPass": 0,
        "posteriorPass": 0.1,
        "sums": [
          {
            "win": 0,
            "pips": 10,
            "minus": 0,
            "block": 0,
            "turns": 81,
            "oppMinus": 0,
            "mob": 34,
            "reached": 10
          },
          {
            "win": 0,
            "pips": 30,
            "minus": 0,
            "block": 1,
            "turns": 85,
            "oppMinus": 0,
            "mob": 20,
            "reached": 10
          }
        ]
      },
      {
        "seed": 30135392,
        "turn": 19,
        "policy": "pips",
        "n": 4,
        "priorPass": 0,
        "posteriorPass": 0.25,
        "sums": [
          {
            "win": 0,
            "pips": 24,
            "minus": 0,
            "block": 0,
            "turns": 23,
            "oppMinus": -10,
            "mob": 5,
            "reached": 3
          },
          {
            "win": 0,
            "pips": 26,
            "minus": 0,
            "block": 0,
            "turns": 29,
            "oppMinus": 0,
            "mob": 4,
            "reached": 2
          }
        ]
      },
      {
        "seed": 30135392,
        "turn": 19,
        "policy": "doubles",
        "n": 4,
        "priorPass": 0,
        "posteriorPass": 0.25,
        "sums": [
          {
            "win": 0,
            "pips": 24,
            "minus": 0,
            "block": 0,
            "turns": 17,
            "oppMinus": -10,
            "mob": 9,
            "reached": 3
          },
          {
            "win": 0,
            "pips": 21,
            "minus": 0,
            "block": 1,
            "turns": 24,
            "oppMinus": 0,
            "mob": 6,
            "reached": 3
          }
        ]
      }
    ]
  }
}
```

# 2026-12-26 19:50 Asia/Baku — P02 matched discovery policies

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Six actual simulator modules executed in isolated V8 adapter. Same public unseen-pool audit from RESULTS.md 15:50, seeds 62613900..62614399, three all-seat policies on matched deals. 500 distinct deals, 1500 prefix trajectories; first four-tile/two-double decision, exhaustive unseen allocations without pass filtering. maxReplies counts non-pass opponent actions reaching focal turn (early failure short-circuits). Results:

```json
{
  "min-hand-pips": {
    "deals": 500,
    "prepared": 7,
    "protected": 1,
    "allPass": 0,
    "worlds": 1414,
    "fail": 1344,
    "rows": [
      {
        "seed": 62613968,
        "protect": true,
        "pass": false,
        "worlds": 70,
        "fail": 0,
        "maxReplies": 1
      },
      {
        "seed": 62614008,
        "protect": false,
        "pass": false,
        "worlds": 252,
        "fail": 252,
        "maxReplies": 2
      },
      {
        "seed": 62614008,
        "protect": false,
        "pass": false,
        "worlds": 252,
        "fail": 252,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      }
    ]
  },
  "moderate-double-hold": {
    "deals": 500,
    "prepared": 9,
    "protected": 2,
    "allPass": 1,
    "worlds": 1554,
    "fail": 1414,
    "rows": [
      {
        "seed": 62614008,
        "protect": false,
        "pass": false,
        "worlds": 252,
        "fail": 252,
        "maxReplies": 2
      },
      {
        "seed": 62614008,
        "protect": false,
        "pass": false,
        "worlds": 252,
        "fail": 252,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614073,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614306,
        "protect": true,
        "pass": false,
        "worlds": 70,
        "fail": 0,
        "maxReplies": 1
      },
      {
        "seed": 62614362,
        "protect": false,
        "pass": false,
        "worlds": 70,
        "fail": 70,
        "maxReplies": 2
      },
      {
        "seed": 62614362,
        "protect": true,
        "pass": true,
        "worlds": 70,
        "fail": 0,
        "maxReplies": 0
      }
    ]
  },
  "closed-branch-control": {
    "deals": 500,
    "prepared": 6,
    "protected": 1,
    "allPass": 1,
    "worlds": 1085,
    "fail": 840,
    "rows": [
      {
        "seed": 62614000,
        "protect": true,
        "pass": true,
        "worlds": 35,
        "fail": 0,
        "maxReplies": 0
      },
      {
        "seed": 62614021,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614021,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614247,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614247,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 210,
        "maxReplies": 2
      },
      {
        "seed": 62614247,
        "protect": false,
        "pass": false,
        "worlds": 210,
        "fail": 0,
        "maxReplies": 1
      }
    ]
  }
}
```

Native gates pending; no full tournament, calibrated probability, block scoring, pips or regret. Candidate worlds dependent. Next: inspect any two-reply certificates and extract public signatures; otherwise vary discovery policy further. No live files or Actions changed. Reproduce by replacing seed bounds and chooseBy policy in RESULTS.md 15:50; add m=0 to visit, increment on non-null reply, record max at focal turn.

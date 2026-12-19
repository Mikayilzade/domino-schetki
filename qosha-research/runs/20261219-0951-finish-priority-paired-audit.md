# 2026-12-19 09:51 Asia/Baku — paired audit of finish-priority defense

Engine qosha-research-0.5.3 / qosa-1.0.0. Source [runner](../simulator/urgent-finish-priority-20261219-0849.js), blob 952bcae0a2c405c46f544285527913796fdbe56c. Reanalysis only: 100 deal seeds 61646000..61646099, 97 eligible independent deal clusters, 1164 sampled worlds, 5820 existing continuations; no new deals or rollouts. Five arms baseline/safe/both/mobile/minusSpecific. All prioritize own immediate finish. Prior reported subtotal 42756 unchanged, not overlap audited. Provisional global-ever-open, pass-consistent uniform snapshot, no choice likelihood, block allocation or native gates. Raw pips, not match scores.

For each contrast compute per-deal difference of 12-world means (second minus first), sample SE across 97 deals, approximate t(96) interval with multiplier 1.985, exact two-sided sign test excluding zero differences. Metrics order: first finish, own minus points, raw remainder, opponent minus frequency. Exploratory multiple contrasts, no multiplicity adjustment. Source rows retained in runner. No independent replication in this checkpoint.

```json
{
  "source": "952bcae0a2c405c46f544285527913796fdbe56c",
  "n": 97,
  "rollouts": 5820,
  "contrasts": {
    "0-2": [
      {
        "mean": 0.009450171821305843,
        "se": 0.004710419286825876,
        "ci": [
          0.00009998953695647926,
          0.018800354105655205
        ],
        "pos": 5,
        "neg": 0,
        "signP": 0.0625
      },
      {
        "mean": 0,
        "se": 0,
        "ci": [
          0,
          0
        ],
        "pos": 0,
        "neg": 0,
        "signP": 1
      },
      {
        "mean": -0.11597938144329899,
        "se": 0.11354251526784767,
        "ci": [
          -0.34136127424997664,
          0.10940251136337865
        ],
        "pos": 4,
        "neg": 8,
        "signP": 0.3876953125
      },
      {
        "mean": -0.019759450171821305,
        "se": 0.007798294729242797,
        "ci": [
          -0.03523906520936826,
          -0.004279835134274351
        ],
        "pos": 0,
        "neg": 8,
        "signP": 0.0078125
      }
    ],
    "0-3": [
      {
        "mean": 0.002577319587628866,
        "se": 0.008674778282023477,
        "ci": [
          -0.014642115302187736,
          0.01979675447744547
        ],
        "pos": 6,
        "neg": 4,
        "signP": 0.75390625
      },
      {
        "mean": 0,
        "se": 0,
        "ci": [
          0,
          0
        ],
        "pos": 0,
        "neg": 0,
        "signP": 1
      },
      {
        "mean": -0.042955326460481086,
        "se": 0.14375313032009004,
        "ci": [
          -0.32830529014585985,
          0.24239463722489765
        ],
        "pos": 10,
        "neg": 11,
        "signP": 1
      },
      {
        "mean": -0.01804123711340206,
        "se": 0.008568663519176572,
        "ci": [
          -0.03505003419896756,
          -0.001032440027836562
        ],
        "pos": 3,
        "neg": 10,
        "signP": 0.09228515625
      }
    ],
    "2-4": [
      {
        "mean": -0.006872852233676976,
        "se": 0.007191009038996227,
        "ci": [
          -0.021147005176084487,
          0.007401300708730536
        ],
        "pos": 1,
        "neg": 4,
        "signP": 0.375
      },
      {
        "mean": 0,
        "se": 0,
        "ci": [
          0,
          0
        ],
        "pos": 0,
        "neg": 0,
        "signP": 1
      },
      {
        "mean": 0.07302405498281786,
        "se": 0.12051208513426116,
        "ci": [
          -0.16619243400869055,
          0.31224054397432627
        ],
        "pos": 7,
        "neg": 3,
        "signP": 0.34375
      },
      {
        "mean": 0.001718213058419244,
        "se": 0.003449823540422894,
        "ci": [
          -0.0051296866693202004,
          0.008566112786158687
        ],
        "pos": 3,
        "neg": 2,
        "signP": 1
      }
    ]
  }
}
```

Reproduction: parse JSON from runner's Actual V8 output comment; for arm index a and b and metric k use (row[2+4*b+k]-row[2+4*a+k])/row[1]. Sign test 2*sum_{j=0}^{min(pos,neg)} C(pos+neg,j)/2^(pos+neg), capped at 1. Next: independent holdout of both-seat defense with equal immediate finish priority and report deal-clustered uncertainty; avoid promoting specialized defense absent incremental evidence. No live PWA or Actions changes.

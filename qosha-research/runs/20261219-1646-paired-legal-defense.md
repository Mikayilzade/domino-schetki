# 2026-12-19 16:46 Asia/Baku — paired audit of legal singleton defense

Engine 0.5.3 / qosa-1.0.0. Source: [1551 runner](../simulator/urgent-public-legal-20261219-1551.js), blob fd697312812cbb23f58348f52d134997c9b41733. Reanalysis only: 100 prior deals, 87 eligible, 1044 sampled worlds, 6264 prior continuations, seeds 61949000..61949099. No new deals or rollouts; prior reported subtotal 74672 unchanged, not independently reconciled. Native gates not executed. Provisional global-ever-open, pass-consistent snapshot prior, no choice likelihood, no block allocation. First finish not match win.

Per-deal paired differences (arm minus baseline), each row normalized by its world count. Approximate 95% t intervals (86 df), exact two-sided sign test ignoring ties; positive wins good, negative pips/risk/minus good. Exploratory multiple comparisons, no multiplicity adjustment. Sign test measures direction across deals, not magnitude. All arms identical opponent-minus counts per deal. Threatened-seat stratification impossible from saved rows (seat/hand sizes absent). Next: persist threatened-seat and candidate orbit count, compare only distinct legal orbits, and repeat on fresh seeds; prioritize native gate recovery.

```json
{
  "safe": {
    "wins": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "minus": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "pips": {
      "mean": -0.10919540229885058,
      "se": 0.10545952429307659,
      "ci": [
        -0.31884893659348684,
        0.10045813199578568
      ],
      "pos": 1,
      "neg": 2,
      "p": 1
    },
    "risk": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    }
  },
  "both": {
    "wins": {
      "mean": 0.025862068965517238,
      "se": 0.015789909174786974,
      "ci": [
        -0.0055282704739592695,
        0.057252408404993745
      ],
      "pos": 7,
      "neg": 2,
      "p": 0.1796875
    },
    "minus": {
      "mean": -0.11494252873563218,
      "se": 0.11494252873563222,
      "ci": [
        -0.34344827586206905,
        0.11356321839080469
      ],
      "pos": 0,
      "neg": 1,
      "p": 1
    },
    "pips": {
      "mean": -0.1273946360153257,
      "se": 0.24328975712761783,
      "ci": [
        -0.6110546731850299,
        0.35626540115437855
      ],
      "pos": 9,
      "neg": 7,
      "p": 0.803619384765625
    },
    "risk": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    }
  },
  "mobile": {
    "wins": {
      "mean": 0.027777777777777776,
      "se": 0.01586943544858261,
      "ci": [
        -0.0037706598940044495,
        0.05932621544956
      ],
      "pos": 8,
      "neg": 2,
      "p": 0.109375
    },
    "minus": {
      "mean": -0.11494252873563218,
      "se": 0.11494252873563222,
      "ci": [
        -0.34344827586206905,
        0.11356321839080469
      ],
      "pos": 0,
      "neg": 1,
      "p": 1
    },
    "pips": {
      "mean": -0.020114942528735618,
      "se": 0.2528387550666758,
      "ci": [
        -0.5227583876012871,
        0.4825285025438159
      ],
      "pos": 12,
      "neg": 7,
      "p": 0.359283447265625
    },
    "risk": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    }
  },
  "minusSpecific": {
    "wins": {
      "mean": 0.027777777777777776,
      "se": 0.01586943544858261,
      "ci": [
        -0.0037706598940044495,
        0.05932621544956
      ],
      "pos": 8,
      "neg": 2,
      "p": 0.109375
    },
    "minus": {
      "mean": -0.11494252873563218,
      "se": 0.11494252873563222,
      "ci": [
        -0.34344827586206905,
        0.11356321839080469
      ],
      "pos": 0,
      "neg": 1,
      "p": 1
    },
    "pips": {
      "mean": -0.020114942528735618,
      "se": 0.2528387550666758,
      "ci": [
        -0.5227583876012871,
        0.4825285025438159
      ],
      "pos": 12,
      "neg": 7,
      "p": 0.359283447265625
    },
    "risk": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    }
  },
  "simple": {
    "wins": {
      "mean": 0.01628352490421456,
      "se": 0.015404823221212493,
      "ci": [
        -0.014341263659555875,
        0.046908313467985
      ],
      "pos": 4,
      "neg": 2,
      "p": 0.6875
    },
    "minus": {
      "mean": -0.11494252873563218,
      "se": 0.11494252873563222,
      "ci": [
        -0.34344827586206905,
        0.11356321839080469
      ],
      "pos": 0,
      "neg": 1,
      "p": 1
    },
    "pips": {
      "mean": -0.26628352490421453,
      "se": 0.2276082527556214,
      "ci": [
        -0.7187687313823898,
        0.18620168157396083
      ],
      "pos": 10,
      "neg": 6,
      "p": 0.454498291015625
    },
    "risk": {
      "mean": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    }
  }
}
```

Reproduce: parse JSON in runner's Actual V8 output comment; for arm j=1..5 and metric k=0..3 compute (row[2+4*j+k]-row[2+k])/row[1]; sample mean and standard error across 87 rows; sign test binomial(n=positive+negative,p=.5). No live files or Actions changed.

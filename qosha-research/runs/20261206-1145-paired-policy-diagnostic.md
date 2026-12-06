# 2026-12-06 11:45 Asia/Baku — independent paired policy diagnostic

Engine qosha-research-0.5.3 / qosa-1.0.0. Six fetched GitHub modules executed in isolated V8, not native Node. 300 subsequent-round 3x9 deals, seeds 37600000..37600299, previousWinnerIndex=seed%3, default initializer and 200-turn cap. Each policy (legacy random, canonical random, weighted orbit random, in that order) occupies each seat once against two min-hand-pips opponents; rotation=seat, same seed across policies. 2700 rollouts. Per-deal average over three seats; paired differences use sample SD across 300 deals / sqrt(300), approximate 95% t intervals (1.968), unadjusted exploratory comparisons. Means columns: finish-first fraction, focal remaining pips, block fraction, turns. Contrasts canonical minus legacy, orbit minus legacy; each contains finish fraction and pips, entries [mean,SE,lower,upper]. Orbit vs canonical same format.

```json
{
  "means": [
    [
      0.3188888888888885,
      6.884444444444445,
      0.03222222222222222,
      24.13444444444447
    ],
    [
      0.324444444444444,
      6.549999999999995,
      0.04222222222222223,
      24.301111111111098
    ],
    [
      0.3388888888888887,
      6.556666666666667,
      0.04111111111111113,
      24.27666666666664
    ]
  ],
  "contrasts": [
    [
      [
        0.0055555555555555575,
        0.01943448808110696,
        -0.03269151698806294,
        0.043802628099174054
      ],
      [
        -0.3344444444444449,
        0.2460917015313089,
        -0.8187529130580609,
        0.14986402416917105
      ]
    ],
    [
      [
        0.019999999999999997,
        0.01838654822027398,
        -0.01618472689749919,
        0.05618472689749918
      ],
      [
        -0.32777777777777795,
        0.25754300454626605,
        -0.8346224107248296,
        0.17906685516927368
      ]
    ]
  ],
  "orbitVsCanonical": [
    [
      0.014444444444444435,
      0.01782266258742709,
      -0.02063055552761208,
      0.04951944441650095
    ],
    [
      0.0066666666666666905,
      0.23502302677415252,
      -0.4558586500248654,
      0.46919198335819884
    ]
  ]
}
```

No block winner assigned; finish-first means empty-hand finish only. Native gates not executed; branch unlock, block allocation, loneZero provisional. No median, minus, double or regret metrics in this diagnostic. Prior strategy subtotal 15216 unchanged; legacy 180000 separate. No strategic promotion based on this test. Next: native SHA-verified checkout and gate execution; if unavailable, persist per-deal paired runner and compare symmetry of nonrandom tie-breaks. No live PWA or Actions changes.

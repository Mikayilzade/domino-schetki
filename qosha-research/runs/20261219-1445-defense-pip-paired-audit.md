# 2026-12-19 14:45 Asia/Baku — paired defense/pip audit

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Reanalysis only of [13:49 cohort](20261219-1349-defense-pip-tradeoff.md), blob d5d545ec4a131bcc4ae92fcdffb805864bc1ffc4. Seeds 61948000..61948099, 100 deals, 79 eligible, 1264 sampled worlds, 6320 existing continuations, zero new. Arms 0 baseline, 1 max discard, 2/3 double exposure penalties 1/3, 4 lexicographic closure. Global-ever-open provisional, pass-filtered snapshot prior, no choice likelihood, no native gates or block allocation. First finish not match win.

Per-deal paired difference (arm minus baseline), each row normalized by n; sample SE across deals, approximate t interval multiplier 1.991, exact two-sided sign test excluding ties (p). Exploratory multiple endpoints, no multiplicity adjustment. Reproduction: parse JSON in source report; for each arm and endpoint compute d=(row.arms[j][k]-row.arms[0][k])/row.n; mean, sample SD/sqrt(n), interval, positive/negative counts and binomial sign tail.

```json
{
  "1": {
    "wins": {
      "m": -0.0023734177215189874,
      "se": 0.016565554540595922,
      "ci": [
        -0.03535543681184547,
        0.030608601368807498
      ],
      "pos": 3,
      "neg": 4,
      "p": 1
    },
    "pips": {
      "m": -0.007120253164556962,
      "se": 0.04606915569085932,
      "ci": [
        -0.09884394214505787,
        0.08460343581594396
      ],
      "pos": 5,
      "neg": 5,
      "p": 1
    },
    "opp": {
      "m": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "blocks": {
      "m": 0.05063291139240506,
      "se": 0.024824827232681517,
      "ci": [
        0.0012066803721361569,
        0.10005914241267397
      ],
      "pos": 4,
      "neg": 0,
      "p": 0.125
    },
    "turns": {
      "m": 0.07911392405063292,
      "se": 0.04509173360222543,
      "ci": [
        -0.010663717551397917,
        0.16889156565266375
      ],
      "pos": 10,
      "neg": 4,
      "p": 0.1795654296875
    }
  },
  "2": {
    "wins": {
      "m": -0.0023734177215189874,
      "se": 0.016565554540595922,
      "ci": [
        -0.03535543681184547,
        0.030608601368807498
      ],
      "pos": 3,
      "neg": 4,
      "p": 1
    },
    "pips": {
      "m": -0.007120253164556962,
      "se": 0.04606915569085932,
      "ci": [
        -0.09884394214505787,
        0.08460343581594396
      ],
      "pos": 5,
      "neg": 5,
      "p": 1
    },
    "opp": {
      "m": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "blocks": {
      "m": 0.05063291139240506,
      "se": 0.024824827232681517,
      "ci": [
        0.0012066803721361569,
        0.10005914241267397
      ],
      "pos": 4,
      "neg": 0,
      "p": 0.125
    },
    "turns": {
      "m": 0.07911392405063292,
      "se": 0.04509173360222543,
      "ci": [
        -0.010663717551397917,
        0.16889156565266375
      ],
      "pos": 10,
      "neg": 4,
      "p": 0.1795654296875
    }
  },
  "3": {
    "wins": {
      "m": -0.0023734177215189874,
      "se": 0.016565554540595922,
      "ci": [
        -0.03535543681184547,
        0.030608601368807498
      ],
      "pos": 3,
      "neg": 4,
      "p": 1
    },
    "pips": {
      "m": -0.007120253164556962,
      "se": 0.04606915569085932,
      "ci": [
        -0.09884394214505787,
        0.08460343581594396
      ],
      "pos": 5,
      "neg": 5,
      "p": 1
    },
    "opp": {
      "m": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "blocks": {
      "m": 0.05063291139240506,
      "se": 0.024824827232681517,
      "ci": [
        0.0012066803721361569,
        0.10005914241267397
      ],
      "pos": 4,
      "neg": 0,
      "p": 0.125
    },
    "turns": {
      "m": 0.07911392405063292,
      "se": 0.04509173360222543,
      "ci": [
        -0.010663717551397917,
        0.16889156565266375
      ],
      "pos": 10,
      "neg": 4,
      "p": 0.1795654296875
    }
  },
  "4": {
    "wins": {
      "m": -0.005537974683544304,
      "se": 0.014027034257034816,
      "ci": [
        -0.033465799889300624,
        0.02238985052221202
      ],
      "pos": 1,
      "neg": 3,
      "p": 0.625
    },
    "pips": {
      "m": -0.015031645569620253,
      "se": 0.03242408973903626,
      "ci": [
        -0.07958800824004145,
        0.04952471710080095
      ],
      "pos": 3,
      "neg": 1,
      "p": 0.625
    },
    "opp": {
      "m": 0,
      "se": 0,
      "ci": [
        0,
        0
      ],
      "pos": 0,
      "neg": 0,
      "p": 1
    },
    "blocks": {
      "m": 0.012658227848101266,
      "se": 0.012658227848101269,
      "ci": [
        -0.012544303797468364,
        0.0378607594936709
      ],
      "pos": 1,
      "neg": 0,
      "p": 1
    },
    "turns": {
      "m": 0.01977848101265823,
      "se": 0.02900475028923285,
      "ci": [
        -0.037969976813204374,
        0.07752693883852083
      ],
      "pos": 2,
      "neg": 3,
      "p": 1
    }
  }
}
```

No opponent-minus difference in any paired deal; this does not establish equivalence. Max discard and both finite penalty arms have identical recorded aggregates; no evidence of incremental value. Block incidence increases, but block winner/scoring unknown. Important protocol flaw: preceding runner uses same moderate policy for all seats and excludes immediate own finish, unlike earlier one-stone cohort; its low first-finish rate is not comparable. Also exposure count uses active end rather than dispatcher singleton legality; correct this before interpreting double closure. Opening pass omitted from history; add explicit opening constraint and true-world validation. Next: use 1249 runner's exact pass constraints and continuation policies, compare baseline vs legal-singleton exposure + mobility with pip guard, stratify threatened seat, report medians and minus magnitudes. No new strategy finding or native validation. Reported subtotal remains 68408, not independently reconciled; legacy separate. No live files or Actions changed.

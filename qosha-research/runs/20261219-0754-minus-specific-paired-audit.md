# 2026-12-19 07:54 Asia/Baku — paired audit of minus-specific defense

Engine 0.5.3 / qosa-1.0.0; source [runner](../simulator/urgent-minus-specific-20261219-0655.js), blob 7f0bfd147b02c63ebcd592c3ca9111697352522e. Reanalysis only: 100 existing independent deals, seeds 61645000–61645099, 1200 sampled pass-consistent worlds, 6000 continuations, five matched arms. New deals/rollouts zero. Previous reported recent subtotal 36936 unchanged, not overlap-audited. Uniform pass-conditioned snapshot prior, weighted random opponent continuations, provisional global branches, no block allocation, native gates not run.

Per-deal paired differences vs baseline (win and risk fractions, raw pips, own negative finish points with zero for nonwins); approximate t intervals with 99 df and exact two-sided sign test on nonzero deal differences. Exploratory, no multiplicity correction. Mobile and minusSpecific have identical aggregate paired rows, not proof of identical individual actions. No independent benefit demonstrated. Median and round length retained in source, regret not measured.

```json
{
  "both": {
    "win": {
      "mean": -0.0008333333333333334,
      "ci": [
        -0.012698813847576934,
        0.011032147180910267
      ],
      "positive": 4,
      "negative": 4,
      "signP": 1
    },
    "ownMinusPoints": {
      "mean": 0,
      "ci": [
        0,
        0
      ],
      "positive": 0,
      "negative": 0,
      "signP": 1
    },
    "pips": {
      "mean": 0.10916666666666666,
      "ci": [
        -0.05283810062958158,
        0.2711714339629149
      ],
      "positive": 10,
      "negative": 8,
      "signP": 0.8145294189453125
    },
    "risk": {
      "mean": -0.006666666666666669,
      "ci": [
        -0.018340954586224426,
        0.0050076212528910894
      ],
      "positive": 1,
      "negative": 6,
      "signP": 0.125
    }
  },
  "mobile": {
    "win": {
      "mean": -0.0016666666666666666,
      "ci": [
        -0.01495581203090228,
        0.011622478697568946
      ],
      "positive": 5,
      "negative": 4,
      "signP": 1
    },
    "ownMinusPoints": {
      "mean": -0.06666666666666667,
      "ci": [
        -0.1989333333333334,
        0.06560000000000006
      ],
      "positive": 0,
      "negative": 1,
      "signP": 1
    },
    "pips": {
      "mean": 0.085,
      "ci": [
        -0.06502852670605412,
        0.23502852670605412
      ],
      "positive": 9,
      "negative": 8,
      "signP": 1
    },
    "risk": {
      "mean": -0.006666666666666667,
      "ci": [
        -0.018575119257059913,
        0.0052417859237265775
      ],
      "positive": 1,
      "negative": 5,
      "signP": 0.21875
    }
  },
  "minusSpecific": {
    "win": {
      "mean": -0.0016666666666666666,
      "ci": [
        -0.01495581203090228,
        0.011622478697568946
      ],
      "positive": 5,
      "negative": 4,
      "signP": 1
    },
    "ownMinusPoints": {
      "mean": -0.06666666666666667,
      "ci": [
        -0.1989333333333334,
        0.06560000000000006
      ],
      "positive": 0,
      "negative": 1,
      "signP": 1
    },
    "pips": {
      "mean": 0.085,
      "ci": [
        -0.06502852670605412,
        0.23502852670605412
      ],
      "positive": 9,
      "negative": 8,
      "signP": 1
    },
    "risk": {
      "mean": -0.006666666666666667,
      "ci": [
        -0.018575119257059913,
        0.0052417859237265775
      ],
      "positive": 1,
      "negative": 5,
      "signP": 0.21875
    }
  }
}
```

Important audit: the previous runner protects immediate own finish only in mobile/minusSpecific, not both/safe. Future comparison should force all arms to choose an immediate finish if available (or explicitly compare finish choices), and report how many root decisions differ by orbit and whether risk ties are responsible. Next: independent seeds, log per-candidate minusWorst/worst and distinguish actual negative finish from ordinary finish; use same hidden worlds and policies. Do not promote a new pattern on this cohort. No live PWA or Actions changes.

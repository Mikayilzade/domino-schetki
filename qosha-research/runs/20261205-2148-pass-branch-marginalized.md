# 2026-12-05 21:48 Asia/Baku — exact pass-conditioned branch marginalization

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched CommonJS modules in isolated V8; native gates not run. Replay first-round seed 36800005 with first legal actions until turn 15. Enumerate labeled opponent partitions of sorted remaining tiles; reconstruct pass-time hands by adding later same-seat removed tiles; filter on dispatcher pass with empty stock. For each compatible allocation and all 24 permutations, remap branches and candidate keys, evaluate five policies using common seed 37200000 + accepted allocation index. Strict paired aggregation. Permutations are repeated measures, not independent worlds. One random seed per allocation, uniform conditional support ignores choice likelihood. Branch unlock, block allocation and loneZero provisional. No new tournament cohort; recent subtotal 15216, legacy 180000 separate. Next: repeat with multiple random seeds per allocation and mixed opponent policies; native gates remain priority. No live PWA or Actions changes.

```json
{
  "fixture": 36800005,
  "turn": 15,
  "f": 2,
  "hand": [
    [
      3,
      3
    ],
    [
      4,
      4
    ],
    [
      2,
      3
    ],
    [
      4,
      5
    ]
  ],
  "branches": {
    "up": {
      "active": true,
      "end": 3
    },
    "left": {
      "active": true,
      "end": 2
    },
    "right": {
      "active": true,
      "end": 4
    },
    "down": {
      "active": true,
      "end": 5
    }
  },
  "raw": 462,
  "conditioned": 84,
  "permutations": 24,
  "seed": "37200000..37200083",
  "total": 60480,
  "out": {
    "random-legal": {
      "worlds": 2016,
      "byAction": {
        "single|left|3||2-3": {
          "n": 2016,
          "firsts": 1920,
          "remainderSum": 864,
          "minusFinishes": 108,
          "minusSum": -1080,
          "finishFirstRate": 0.9523809523809523,
          "meanRemainder": 0.42857142857142855,
          "minusFinishRate": 0.05357142857142857,
          "meanMinusWhenMinus": -10
        },
        "single|down|4||4-5": {
          "n": 2016,
          "firsts": 1764,
          "remainderSum": 1260,
          "minusFinishes": 12,
          "minusSum": -120,
          "finishFirstRate": 0.875,
          "meanRemainder": 0.625,
          "minusFinishRate": 0.005952380952380952,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||3|3-3": {
          "n": 2016,
          "firsts": 1876,
          "remainderSum": 954,
          "minusFinishes": 204,
          "minusSum": -2040,
          "finishFirstRate": 0.9305555555555556,
          "meanRemainder": 0.4732142857142857,
          "minusFinishRate": 0.10119047619047619,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||3,4|3-3,4-4": {
          "n": 2016,
          "firsts": 1926,
          "remainderSum": 626,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9553571428571429,
          "meanRemainder": 0.310515873015873,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4|4-4": {
          "n": 2016,
          "firsts": 1846,
          "remainderSum": 1235,
          "minusFinishes": 144,
          "minusSum": -1440,
          "finishFirstRate": 0.9156746031746031,
          "meanRemainder": 0.6125992063492064,
          "minusFinishRate": 0.07142857142857142,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||4,3|4-4,3-3": {
          "n": 2016,
          "firsts": 1926,
          "remainderSum": 626,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9553571428571429,
          "meanRemainder": 0.310515873015873,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|left|3||2-3": {
          "finishRateRegret": 0.0029761904761905766,
          "remainderRegret": 0.11805555555555552,
          "minusFinishRegret": 0.04761904761904762
        },
        "single|down|4||4-5": {
          "finishRateRegret": 0.0803571428571429,
          "remainderRegret": 0.314484126984127,
          "minusFinishRegret": 0.09523809523809523
        },
        "double-sequence|||3|3-3": {
          "finishRateRegret": 0.024801587301587324,
          "remainderRegret": 0.16269841269841268,
          "minusFinishRegret": 0
        },
        "double-sequence|||3,4|3-3,4-4": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0.10119047619047619
        },
        "double-sequence|||4|4-4": {
          "finishRateRegret": 0.039682539682539764,
          "remainderRegret": 0.30208333333333337,
          "minusFinishRegret": 0.029761904761904767
        },
        "double-sequence|||4,3|4-4,3-3": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0.10119047619047619
        }
      }
    },
    "min-hand-pips": {
      "worlds": 2016,
      "byAction": {
        "single|left|3||2-3": {
          "n": 2016,
          "firsts": 1998,
          "remainderSum": 162,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9910714285714286,
          "meanRemainder": 0.08035714285714286,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|4||4-5": {
          "n": 2016,
          "firsts": 1842,
          "remainderSum": 870,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9136904761904762,
          "meanRemainder": 0.43154761904761907,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||3|3-3": {
          "n": 2016,
          "firsts": 1800,
          "remainderSum": 1729,
          "minusFinishes": 684,
          "minusSum": -6840,
          "finishFirstRate": 0.8928571428571429,
          "meanRemainder": 0.8576388888888888,
          "minusFinishRate": 0.3392857142857143,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||3,4|3-3,4-4": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4|4-4": {
          "n": 2016,
          "firsts": 1776,
          "remainderSum": 1754,
          "minusFinishes": 84,
          "minusSum": -840,
          "finishFirstRate": 0.8809523809523809,
          "meanRemainder": 0.8700396825396826,
          "minusFinishRate": 0.041666666666666664,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||4,3|4-4,3-3": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|left|3||2-3": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0.3392857142857143
        },
        "single|down|4||4-5": {
          "finishRateRegret": 0.07738095238095244,
          "remainderRegret": 0.3511904761904762,
          "minusFinishRegret": 0.3392857142857143
        },
        "double-sequence|||3|3-3": {
          "finishRateRegret": 0.0982142857142857,
          "remainderRegret": 0.7772817460317459,
          "minusFinishRegret": 0
        },
        "double-sequence|||3,4|3-3,4-4": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0.3392857142857143
        },
        "double-sequence|||4|4-4": {
          "finishRateRegret": 0.11011904761904767,
          "remainderRegret": 0.7896825396825397,
          "minusFinishRegret": 0.2976190476190476
        },
        "double-sequence|||4,3|4-4,3-3": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0.3392857142857143
        }
      }
    },
    "fast-doubles": {
      "worlds": 2016,
      "byAction": {
        "single|left|3||2-3": {
          "n": 2016,
          "firsts": 1998,
          "remainderSum": 162,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9910714285714286,
          "meanRemainder": 0.08035714285714286,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|4||4-5": {
          "n": 2016,
          "firsts": 1842,
          "remainderSum": 870,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9136904761904762,
          "meanRemainder": 0.43154761904761907,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||3|3-3": {
          "n": 2016,
          "firsts": 1612,
          "remainderSum": 2669,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.7996031746031746,
          "meanRemainder": 1.3239087301587302,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||3,4|3-3,4-4": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4|4-4": {
          "n": 2016,
          "firsts": 1638,
          "remainderSum": 2679,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8125,
          "meanRemainder": 1.3288690476190477,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4,3|4-4,3-3": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|left|3||2-3": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "single|down|4||4-5": {
          "finishRateRegret": 0.07738095238095244,
          "remainderRegret": 0.3511904761904762,
          "minusFinishRegret": 0
        },
        "double-sequence|||3|3-3": {
          "finishRateRegret": 0.19146825396825395,
          "remainderRegret": 1.2435515873015874,
          "minusFinishRegret": 0
        },
        "double-sequence|||3,4|3-3,4-4": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0
        },
        "double-sequence|||4|4-4": {
          "finishRateRegret": 0.1785714285714286,
          "remainderRegret": 1.2485119047619049,
          "minusFinishRegret": 0
        },
        "double-sequence|||4,3|4-4,3-3": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0
        }
      }
    },
    "moderate-double-hold": {
      "worlds": 2016,
      "byAction": {
        "single|left|3||2-3": {
          "n": 2016,
          "firsts": 1998,
          "remainderSum": 162,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9910714285714286,
          "meanRemainder": 0.08035714285714286,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|4||4-5": {
          "n": 2016,
          "firsts": 1842,
          "remainderSum": 870,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.9136904761904762,
          "meanRemainder": 0.43154761904761907,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||3|3-3": {
          "n": 2016,
          "firsts": 1800,
          "remainderSum": 1729,
          "minusFinishes": 684,
          "minusSum": -6840,
          "finishFirstRate": 0.8928571428571429,
          "meanRemainder": 0.8576388888888888,
          "minusFinishRate": 0.3392857142857143,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||3,4|3-3,4-4": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4|4-4": {
          "n": 2016,
          "firsts": 1776,
          "remainderSum": 1754,
          "minusFinishes": 84,
          "minusSum": -840,
          "finishFirstRate": 0.8809523809523809,
          "meanRemainder": 0.8700396825396826,
          "minusFinishRate": 0.041666666666666664,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||4,3|4-4,3-3": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|left|3||2-3": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0.3392857142857143
        },
        "single|down|4||4-5": {
          "finishRateRegret": 0.07738095238095244,
          "remainderRegret": 0.3511904761904762,
          "minusFinishRegret": 0.3392857142857143
        },
        "double-sequence|||3|3-3": {
          "finishRateRegret": 0.0982142857142857,
          "remainderRegret": 0.7772817460317459,
          "minusFinishRegret": 0
        },
        "double-sequence|||3,4|3-3,4-4": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0.3392857142857143
        },
        "double-sequence|||4|4-4": {
          "finishRateRegret": 0.11011904761904767,
          "remainderRegret": 0.7896825396825397,
          "minusFinishRegret": 0.2976190476190476
        },
        "double-sequence|||4,3|4-4,3-3": {
          "finishRateRegret": 0.12797619047619047,
          "remainderRegret": 0.7728174603174602,
          "minusFinishRegret": 0.3392857142857143
        }
      }
    },
    "closed-branch-control": {
      "worlds": 2016,
      "byAction": {
        "single|left|3||2-3": {
          "n": 2016,
          "firsts": 2008,
          "remainderSum": 72,
          "minusFinishes": 696,
          "minusSum": -6960,
          "finishFirstRate": 0.996031746031746,
          "meanRemainder": 0.03571428571428571,
          "minusFinishRate": 0.34523809523809523,
          "meanMinusWhenMinus": -10
        },
        "single|down|4||4-5": {
          "n": 2016,
          "firsts": 1812,
          "remainderSum": 1020,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8988095238095238,
          "meanRemainder": 0.5059523809523809,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||3|3-3": {
          "n": 2016,
          "firsts": 1956,
          "remainderSum": 300,
          "minusFinishes": 1044,
          "minusSum": -10440,
          "finishFirstRate": 0.9702380952380952,
          "meanRemainder": 0.1488095238095238,
          "minusFinishRate": 0.5178571428571429,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||3,4|3-3,4-4": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||4|4-4": {
          "n": 2016,
          "firsts": 1877,
          "remainderSum": 695,
          "minusFinishes": 108,
          "minusSum": -1080,
          "finishFirstRate": 0.9310515873015873,
          "meanRemainder": 0.3447420634920635,
          "minusFinishRate": 0.05357142857142857,
          "meanMinusWhenMinus": -10
        },
        "double-sequence|||4,3|4-4,3-3": {
          "n": 2016,
          "firsts": 1740,
          "remainderSum": 1720,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8630952380952381,
          "meanRemainder": 0.8531746031746031,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|left|3||2-3": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0.17261904761904767
        },
        "single|down|4||4-5": {
          "finishRateRegret": 0.09722222222222221,
          "remainderRegret": 0.47023809523809523,
          "minusFinishRegret": 0.5178571428571429
        },
        "double-sequence|||3|3-3": {
          "finishRateRegret": 0.025793650793650813,
          "remainderRegret": 0.1130952380952381,
          "minusFinishRegret": 0
        },
        "double-sequence|||3,4|3-3,4-4": {
          "finishRateRegret": 0.1329365079365079,
          "remainderRegret": 0.8174603174603174,
          "minusFinishRegret": 0.5178571428571429
        },
        "double-sequence|||4|4-4": {
          "finishRateRegret": 0.06498015873015872,
          "remainderRegret": 0.3090277777777778,
          "minusFinishRegret": 0.46428571428571436
        },
        "double-sequence|||4,3|4-4,3-3": {
          "finishRateRegret": 0.1329365079365079,
          "remainderRegret": 0.8174603174603174,
          "minusFinishRegret": 0.5178571428571429
        }
      }
    }
  },
  "sha": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "strategy-runner": "b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f",
    "decision-regret": "075d995f4029b9ed3e13e1cc529f3869aeea097a",
    "hidden-world": "3562d39f2f7803f0b7f990270b636e5cee42d049"
  }
}
```

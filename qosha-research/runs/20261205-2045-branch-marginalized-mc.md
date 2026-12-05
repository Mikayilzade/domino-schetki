# Branch-marginalized Monte Carlo — 2026-12-05 20:45 Asia/Baku

Actual fetched CommonJS modules executed in isolated V8, not native Node. Reconstruct fixture 2 from first-round seed 36400002 using first legal actions until first turn >=12 and <22 with 2–4 focal stones and >=2 actions. Sample 20 fresh hidden worlds with sampleWorld, preserving known tiles (deck complement of current hands and stock), focal hand and seat sizes. For each world and each of all 24 branch permutations, remap branch labels, evaluate every candidate with identical seed and each of five continuation policies; map candidate side back before strict paired aggregation. Permutations are repeated measures, not independent worlds. Uniform hidden allocation ignores pass/choice evidence. Block winner unassigned; branch unlock and loneZero provisional. No native gate pass or new tournament cohort; recent strategy subtotal 15216, legacy 180000 separate. No new general strategy claim; this is a selected-position robustness diagnostic. Next: repeat with exact pass-conditioned worlds on third fixture and complete native gates. No live PWA or Actions changes.

```json
{
  "timestamp": "2026-12-05 20:45 Asia/Baku",
  "engine": "qosha-research-0.5.3 / qosa-1.0.0",
  "fixture": {
    "deal": 36400002,
    "turn": 18,
    "hand": [
      [
        4,
        6
      ],
      [
        2,
        5
      ],
      [
        4,
        5
      ],
      [
        6,
        6
      ]
    ],
    "branches": {
      "up": {
        "active": true,
        "end": 6
      },
      "left": {
        "active": true,
        "end": 6
      },
      "right": {
        "active": true,
        "end": 6
      },
      "down": {
        "active": true,
        "end": 4
      }
    }
  },
  "seeds": "36800000..36800019",
  "worlds": 20,
  "permutations": 24,
  "total": 7200,
  "results": {
    "random-legal": {
      "worlds": 480,
      "byAction": {
        "single|down|6||4-6": {
          "n": 480,
          "firsts": 216,
          "remainderSum": 2856,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.45,
          "meanRemainder": 5.95,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|5||4-5": {
          "n": 480,
          "firsts": 336,
          "remainderSum": 1080,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.7,
          "meanRemainder": 2.25,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||6|6-6": {
          "n": 480,
          "firsts": 120,
          "remainderSum": 3138,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.25,
          "meanRemainder": 6.5375,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|down|6||4-6": {
          "finishRateRegret": 0.24999999999999994,
          "remainderRegret": 3.7,
          "minusFinishRegret": 0
        },
        "single|down|5||4-5": {
          "finishRateRegret": 0,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "double-sequence|||6|6-6": {
          "finishRateRegret": 0.44999999999999996,
          "remainderRegret": 4.2875,
          "minusFinishRegret": 0
        }
      }
    },
    "min-hand-pips": {
      "worlds": 480,
      "byAction": {
        "single|down|6||4-6": {
          "n": 480,
          "firsts": 384,
          "remainderSum": 1320,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8,
          "meanRemainder": 2.75,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|5||4-5": {
          "n": 480,
          "firsts": 330,
          "remainderSum": 1050,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.6875,
          "meanRemainder": 2.1875,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||6|6-6": {
          "n": 480,
          "firsts": 162,
          "remainderSum": 2772,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.3375,
          "meanRemainder": 5.775,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|down|6||4-6": {
          "finishRateRegret": 0,
          "remainderRegret": 0.5625,
          "minusFinishRegret": 0
        },
        "single|down|5||4-5": {
          "finishRateRegret": 0.11250000000000004,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "double-sequence|||6|6-6": {
          "finishRateRegret": 0.4625,
          "remainderRegret": 3.5875000000000004,
          "minusFinishRegret": 0
        }
      }
    },
    "fast-doubles": {
      "worlds": 480,
      "byAction": {
        "single|down|6||4-6": {
          "n": 480,
          "firsts": 384,
          "remainderSum": 1320,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8,
          "meanRemainder": 2.75,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|5||4-5": {
          "n": 480,
          "firsts": 330,
          "remainderSum": 1050,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.6875,
          "meanRemainder": 2.1875,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||6|6-6": {
          "n": 480,
          "firsts": 162,
          "remainderSum": 2772,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.3375,
          "meanRemainder": 5.775,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|down|6||4-6": {
          "finishRateRegret": 0,
          "remainderRegret": 0.5625,
          "minusFinishRegret": 0
        },
        "single|down|5||4-5": {
          "finishRateRegret": 0.11250000000000004,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "double-sequence|||6|6-6": {
          "finishRateRegret": 0.4625,
          "remainderRegret": 3.5875000000000004,
          "minusFinishRegret": 0
        }
      }
    },
    "moderate-double-hold": {
      "worlds": 480,
      "byAction": {
        "single|down|6||4-6": {
          "n": 480,
          "firsts": 384,
          "remainderSum": 1320,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8,
          "meanRemainder": 2.75,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|5||4-5": {
          "n": 480,
          "firsts": 330,
          "remainderSum": 1050,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.6875,
          "meanRemainder": 2.1875,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||6|6-6": {
          "n": 480,
          "firsts": 162,
          "remainderSum": 2772,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.3375,
          "meanRemainder": 5.775,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|down|6||4-6": {
          "finishRateRegret": 0,
          "remainderRegret": 0.5625,
          "minusFinishRegret": 0
        },
        "single|down|5||4-5": {
          "finishRateRegret": 0.11250000000000004,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "double-sequence|||6|6-6": {
          "finishRateRegret": 0.4625,
          "remainderRegret": 3.5875000000000004,
          "minusFinishRegret": 0
        }
      }
    },
    "closed-branch-control": {
      "worlds": 480,
      "byAction": {
        "single|down|6||4-6": {
          "n": 480,
          "firsts": 384,
          "remainderSum": 1320,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.8,
          "meanRemainder": 2.75,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "single|down|5||4-5": {
          "n": 480,
          "firsts": 336,
          "remainderSum": 1008,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.7,
          "meanRemainder": 2.1,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        },
        "double-sequence|||6|6-6": {
          "n": 480,
          "firsts": 162,
          "remainderSum": 2772,
          "minusFinishes": 0,
          "minusSum": 0,
          "finishFirstRate": 0.3375,
          "meanRemainder": 5.775,
          "minusFinishRate": 0,
          "meanMinusWhenMinus": null
        }
      },
      "regret": {
        "single|down|6||4-6": {
          "finishRateRegret": 0,
          "remainderRegret": 0.6499999999999999,
          "minusFinishRegret": 0
        },
        "single|down|5||4-5": {
          "finishRateRegret": 0.10000000000000009,
          "remainderRegret": 0,
          "minusFinishRegret": 0
        },
        "double-sequence|||6|6-6": {
          "finishRateRegret": 0.4625,
          "remainderRegret": 3.6750000000000003,
          "minusFinishRegret": 0
        }
      }
    }
  },
  "sourceBlobs": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "strategy-runner": "b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f",
    "hidden-world": "3562d39f2f7803f0b7f990270b636e5cee42d049",
    "decision-regret": "075d995f4029b9ed3e13e1cc529f3869aeea097a"
  }
}
```

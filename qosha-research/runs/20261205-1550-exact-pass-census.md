# 2026-12-05 15:50 Asia/Baku — exact pass-conditioned allocation census
Engine qosha-research-0.5.3 / qosa-1.0.0. Actual GitHub modules in isolated V8, not native gates. Three replayed deals from 14:50; first legal actions until specified turn. Enumerate every labeled opponent partition of sorted remaining tiles, empty stock; reconstruct each earlier opponent pass hand by adding subsequent same-seat removed tiles. Actual allocation passes filter in all three fixtures. Five built-in policies; seed 37000000 + allocation index, common across actions and policies. Exact allocation support, not exact random-policy expectation (one continuation seed per world). Raw and conditioned reuse same rollouts. No choice likelihood; branch/block/loneZero provisional; legacy side-sensitive policy tie-break. No new strategy tournament; subtotal 15216, legacy 180000 separate. Next: repeat random continuation seeds and symmetric policy tie-break, native gates. No PWA/Actions changes.

```json
{
  "sha": {
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "strategy-runner": "b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "decision-regret": "075d995f4029b9ed3e13e1cc529f3869aeea097a",
    "hidden-world": "3562d39f2f7803f0b7f990270b636e5cee42d049"
  },
  "out": [
    {
      "seed": 36800000,
      "turn": 19,
      "f": 1,
      "hand": [
        [
          2,
          5
        ],
        [
          5,
          6
        ],
        [
          4,
          6
        ]
      ],
      "pool": 6,
      "raw": 20,
      "good": 4,
      "metrics": {
        "random-legal": {
          "raw": {
            "worlds": 20,
            "byAction": {
              "single|right|5||2-5": {
                "n": 20,
                "firsts": 17,
                "remainderSum": 32,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.85,
                "meanRemainder": 1.6,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 20,
                "firsts": 16,
                "remainderSum": 44,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.8,
                "meanRemainder": 2.2,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0.04999999999999993,
                "remainderRegret": 0.6000000000000001,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 4,
            "byAction": {
              "single|right|5||2-5": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "min-hand-pips": {
          "raw": {
            "worlds": 20,
            "byAction": {
              "single|right|5||2-5": {
                "n": 20,
                "firsts": 17,
                "remainderSum": 33,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.85,
                "meanRemainder": 1.65,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 20,
                "firsts": 20,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0.15000000000000002,
                "remainderRegret": 1.65,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 4,
            "byAction": {
              "single|right|5||2-5": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "fast-doubles": {
          "raw": {
            "worlds": 20,
            "byAction": {
              "single|right|5||2-5": {
                "n": 20,
                "firsts": 17,
                "remainderSum": 33,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.85,
                "meanRemainder": 1.65,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 20,
                "firsts": 20,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0.15000000000000002,
                "remainderRegret": 1.65,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 4,
            "byAction": {
              "single|right|5||2-5": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "moderate-double-hold": {
          "raw": {
            "worlds": 20,
            "byAction": {
              "single|right|5||2-5": {
                "n": 20,
                "firsts": 17,
                "remainderSum": 33,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.85,
                "meanRemainder": 1.65,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 20,
                "firsts": 20,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0.15000000000000002,
                "remainderRegret": 1.65,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 4,
            "byAction": {
              "single|right|5||2-5": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "closed-branch-control": {
          "raw": {
            "worlds": 20,
            "byAction": {
              "single|right|5||2-5": {
                "n": 20,
                "firsts": 17,
                "remainderSum": 33,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.85,
                "meanRemainder": 1.65,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 20,
                "firsts": 20,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0.15000000000000002,
                "remainderRegret": 1.65,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 4,
            "byAction": {
              "single|right|5||2-5": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|up|6||4-6": {
                "n": 4,
                "firsts": 4,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|5||2-5": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "single|up|6||4-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        }
      }
    },
    {
      "seed": 36800002,
      "turn": 17,
      "f": 2,
      "hand": [
        [
          3,
          4
        ],
        [
          6,
          6
        ],
        [
          2,
          4
        ],
        [
          1,
          4
        ]
      ],
      "pool": 9,
      "raw": 126,
      "good": 56,
      "metrics": {
        "random-legal": {
          "raw": {
            "worlds": 126,
            "byAction": {
              "single|right|4||3-4": {
                "n": 126,
                "firsts": 80,
                "remainderSum": 249,
                "minusFinishes": 9,
                "minusSum": -90,
                "finishFirstRate": 0.6349206349206349,
                "meanRemainder": 1.9761904761904763,
                "minusFinishRate": 0.07142857142857142,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||3-4": {
                "n": 126,
                "firsts": 82,
                "remainderSum": 237,
                "minusFinishes": 10,
                "minusSum": -100,
                "finishFirstRate": 0.6507936507936508,
                "meanRemainder": 1.880952380952381,
                "minusFinishRate": 0.07936507936507936,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||6|6-6": {
                "n": 126,
                "firsts": 88,
                "remainderSum": 223,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.6984126984126984,
                "meanRemainder": 1.7698412698412698,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.06349206349206349,
                "remainderRegret": 0.2063492063492065,
                "minusFinishRegret": 0.007936507936507936
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.04761904761904756,
                "remainderRegret": 0.11111111111111116,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.07936507936507936
              }
            }
          },
          "conditioned": {
            "worlds": 56,
            "byAction": {
              "single|right|4||3-4": {
                "n": 56,
                "firsts": 34,
                "remainderSum": 116,
                "minusFinishes": 2,
                "minusSum": -20,
                "finishFirstRate": 0.6071428571428571,
                "meanRemainder": 2.0714285714285716,
                "minusFinishRate": 0.03571428571428571,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||3-4": {
                "n": 56,
                "firsts": 36,
                "remainderSum": 106,
                "minusFinishes": 3,
                "minusSum": -30,
                "finishFirstRate": 0.6428571428571429,
                "meanRemainder": 1.8928571428571428,
                "minusFinishRate": 0.05357142857142857,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||6|6-6": {
                "n": 56,
                "firsts": 39,
                "remainderSum": 105,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.6964285714285714,
                "meanRemainder": 1.875,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.0892857142857143,
                "remainderRegret": 0.19642857142857162,
                "minusFinishRegret": 0.017857142857142856
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.05357142857142849,
                "remainderRegret": 0.017857142857142794,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.05357142857142857
              }
            }
          }
        },
        "min-hand-pips": {
          "raw": {
            "worlds": 126,
            "byAction": {
              "single|right|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 455,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.611111111111111,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 490,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.888888888888889,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 126,
                "firsts": 71,
                "remainderSum": 305,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.5634920634920635,
                "meanRemainder": 2.4206349206349205,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.24603174603174605,
                "remainderRegret": 1.1904761904761907,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.24603174603174605,
                "remainderRegret": 1.4682539682539684,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 56,
            "byAction": {
              "single|right|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 233,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.160714285714286,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 256,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.571428571428571,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 56,
                "firsts": 23,
                "remainderSum": 177,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.4107142857142857,
                "meanRemainder": 3.1607142857142856,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.19642857142857142,
                "remainderRegret": 1,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.19642857142857142,
                "remainderRegret": 1.4107142857142856,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "fast-doubles": {
          "raw": {
            "worlds": 126,
            "byAction": {
              "single|right|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 455,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.611111111111111,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 490,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.888888888888889,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 126,
                "firsts": 69,
                "remainderSum": 291,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.5476190476190477,
                "meanRemainder": 2.3095238095238093,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.23015873015873023,
                "remainderRegret": 1.3015873015873018,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.23015873015873023,
                "remainderRegret": 1.5793650793650795,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 56,
            "byAction": {
              "single|right|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 233,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.160714285714286,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 256,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.571428571428571,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 56,
                "firsts": 24,
                "remainderSum": 160,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.42857142857142855,
                "meanRemainder": 2.857142857142857,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.21428571428571427,
                "remainderRegret": 1.3035714285714284,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.21428571428571427,
                "remainderRegret": 1.714285714285714,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "moderate-double-hold": {
          "raw": {
            "worlds": 126,
            "byAction": {
              "single|right|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 455,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.611111111111111,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 126,
                "firsts": 40,
                "remainderSum": 490,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.31746031746031744,
                "meanRemainder": 3.888888888888889,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 126,
                "firsts": 71,
                "remainderSum": 305,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.5634920634920635,
                "meanRemainder": 2.4206349206349205,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.24603174603174605,
                "remainderRegret": 1.1904761904761907,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.24603174603174605,
                "remainderRegret": 1.4682539682539684,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 56,
            "byAction": {
              "single|right|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 233,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.160714285714286,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||3-4": {
                "n": 56,
                "firsts": 12,
                "remainderSum": 256,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.21428571428571427,
                "meanRemainder": 4.571428571428571,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||6|6-6": {
                "n": 56,
                "firsts": 23,
                "remainderSum": 177,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.4107142857142857,
                "meanRemainder": 3.1607142857142856,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.19642857142857142,
                "remainderRegret": 1,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.19642857142857142,
                "remainderRegret": 1.4107142857142856,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "closed-branch-control": {
          "raw": {
            "worlds": 126,
            "byAction": {
              "single|right|4||3-4": {
                "n": 126,
                "firsts": 53,
                "remainderSum": 504,
                "minusFinishes": 12,
                "minusSum": -120,
                "finishFirstRate": 0.42063492063492064,
                "meanRemainder": 4,
                "minusFinishRate": 0.09523809523809523,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||3-4": {
                "n": 126,
                "firsts": 50,
                "remainderSum": 536,
                "minusFinishes": 12,
                "minusSum": -120,
                "finishFirstRate": 0.3968253968253968,
                "meanRemainder": 4.253968253968254,
                "minusFinishRate": 0.09523809523809523,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||6|6-6": {
                "n": 126,
                "firsts": 59,
                "remainderSum": 456,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.46825396825396826,
                "meanRemainder": 3.619047619047619,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.047619047619047616,
                "remainderRegret": 0.38095238095238093,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.07142857142857145,
                "remainderRegret": 0.6349206349206349,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.09523809523809523
              }
            }
          },
          "conditioned": {
            "worlds": 56,
            "byAction": {
              "single|right|4||3-4": {
                "n": 56,
                "firsts": 15,
                "remainderSum": 278,
                "minusFinishes": 2,
                "minusSum": -20,
                "finishFirstRate": 0.26785714285714285,
                "meanRemainder": 4.964285714285714,
                "minusFinishRate": 0.03571428571428571,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||3-4": {
                "n": 56,
                "firsts": 14,
                "remainderSum": 294,
                "minusFinishes": 2,
                "minusSum": -20,
                "finishFirstRate": 0.25,
                "meanRemainder": 5.25,
                "minusFinishRate": 0.03571428571428571,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||6|6-6": {
                "n": 56,
                "firsts": 20,
                "remainderSum": 240,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.35714285714285715,
                "meanRemainder": 4.285714285714286,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|right|4||3-4": {
                "finishRateRegret": 0.0892857142857143,
                "remainderRegret": 0.6785714285714288,
                "minusFinishRegret": 0
              },
              "single|down|4||3-4": {
                "finishRateRegret": 0.10714285714285715,
                "remainderRegret": 0.9642857142857144,
                "minusFinishRegret": 0
              },
              "double-sequence|||6|6-6": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.03571428571428571
              }
            }
          }
        }
      }
    },
    {
      "seed": 36800005,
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
      "pool": 11,
      "raw": 462,
      "good": 84,
      "metrics": {
        "random-legal": {
          "raw": {
            "worlds": 462,
            "byAction": {
              "single|left|3||2-3": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 99,
                "minusFinishes": 14,
                "minusSum": -140,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.21428571428571427,
                "minusFinishRate": 0.030303030303030304,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||4-5": {
                "n": 462,
                "firsts": 421,
                "remainderSum": 205,
                "minusFinishes": 16,
                "minusSum": -160,
                "finishFirstRate": 0.9112554112554112,
                "meanRemainder": 0.44372294372294374,
                "minusFinishRate": 0.03463203463203463,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3|3-3": {
                "n": 462,
                "firsts": 397,
                "remainderSum": 449,
                "minusFinishes": 41,
                "minusSum": -410,
                "finishFirstRate": 0.8593073593073594,
                "meanRemainder": 0.9718614718614719,
                "minusFinishRate": 0.08874458874458875,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 462,
                "firsts": 433,
                "remainderSum": 185,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9372294372294372,
                "meanRemainder": 0.4004329004329004,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 462,
                "firsts": 404,
                "remainderSum": 402,
                "minusFinishes": 22,
                "minusSum": -220,
                "finishFirstRate": 0.8744588744588745,
                "meanRemainder": 0.8701298701298701,
                "minusFinishRate": 0.047619047619047616,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 462,
                "firsts": 433,
                "remainderSum": 185,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9372294372294372,
                "meanRemainder": 0.4004329004329004,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|left|3||2-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.05844155844155845
              },
              "single|down|4||4-5": {
                "finishRateRegret": 0.06493506493506496,
                "remainderRegret": 0.22943722943722947,
                "minusFinishRegret": 0.05411255411255412
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.11688311688311681,
                "remainderRegret": 0.7575757575757576,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.038961038961038974,
                "remainderRegret": 0.18614718614718614,
                "minusFinishRegret": 0.08874458874458875
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.10173160173160167,
                "remainderRegret": 0.6558441558441558,
                "minusFinishRegret": 0.041125541125541135
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.038961038961038974,
                "remainderRegret": 0.18614718614718614,
                "minusFinishRegret": 0.08874458874458875
              }
            }
          },
          "conditioned": {
            "worlds": 84,
            "byAction": {
              "single|left|3||2-3": {
                "n": 84,
                "firsts": 83,
                "remainderSum": 9,
                "minusFinishes": 1,
                "minusSum": -10,
                "finishFirstRate": 0.9880952380952381,
                "meanRemainder": 0.10714285714285714,
                "minusFinishRate": 0.011904761904761904,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||4-5": {
                "n": 84,
                "firsts": 76,
                "remainderSum": 40,
                "minusFinishes": 5,
                "minusSum": -50,
                "finishFirstRate": 0.9047619047619048,
                "meanRemainder": 0.47619047619047616,
                "minusFinishRate": 0.05952380952380952,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3|3-3": {
                "n": 84,
                "firsts": 70,
                "remainderSum": 98,
                "minusFinishes": 7,
                "minusSum": -70,
                "finishFirstRate": 0.8333333333333334,
                "meanRemainder": 1.1666666666666667,
                "minusFinishRate": 0.08333333333333333,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 84,
                "firsts": 76,
                "remainderSum": 56,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9047619047619048,
                "meanRemainder": 0.6666666666666666,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 84,
                "firsts": 70,
                "remainderSum": 86,
                "minusFinishes": 5,
                "minusSum": -50,
                "finishFirstRate": 0.8333333333333334,
                "meanRemainder": 1.0238095238095237,
                "minusFinishRate": 0.05952380952380952,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 84,
                "firsts": 76,
                "remainderSum": 56,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9047619047619048,
                "meanRemainder": 0.6666666666666666,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|left|3||2-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.07142857142857142
              },
              "single|down|4||4-5": {
                "finishRateRegret": 0.08333333333333337,
                "remainderRegret": 0.369047619047619,
                "minusFinishRegret": 0.023809523809523808
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.15476190476190477,
                "remainderRegret": 1.0595238095238095,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.08333333333333337,
                "remainderRegret": 0.5595238095238095,
                "minusFinishRegret": 0.08333333333333333
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.15476190476190477,
                "remainderRegret": 0.9166666666666666,
                "minusFinishRegret": 0.023809523809523808
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.08333333333333337,
                "remainderRegret": 0.5595238095238095,
                "minusFinishRegret": 0.08333333333333333
              }
            }
          }
        },
        "min-hand-pips": {
          "raw": {
            "worlds": 462,
            "byAction": {
              "single|left|3||2-3": {
                "n": 462,
                "firsts": 462,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 462,
                "firsts": 454,
                "remainderSum": 40,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9826839826839827,
                "meanRemainder": 0.08658008658008658,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 462,
                "firsts": 422,
                "remainderSum": 224,
                "minusFinishes": 5,
                "minusSum": -50,
                "finishFirstRate": 0.9134199134199135,
                "meanRemainder": 0.48484848484848486,
                "minusFinishRate": 0.010822510822510822,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 462,
                "firsts": 454,
                "remainderSum": 44,
                "minusFinishes": 90,
                "minusSum": -900,
                "finishFirstRate": 0.9826839826839827,
                "meanRemainder": 0.09523809523809523,
                "minusFinishRate": 0.19480519480519481,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|left|3||2-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.19480519480519481
              },
              "single|down|4||4-5": {
                "finishRateRegret": 0.017316017316017285,
                "remainderRegret": 0.08658008658008658,
                "minusFinishRegret": 0.19480519480519481
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.08658008658008653,
                "remainderRegret": 0.48484848484848486,
                "minusFinishRegret": 0.183982683982684
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0.19480519480519481
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.017316017316017285,
                "remainderRegret": 0.09523809523809523,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0.19480519480519481
              }
            }
          },
          "conditioned": {
            "worlds": 84,
            "byAction": {
              "single|left|3||2-3": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 84,
                "firsts": 69,
                "remainderSum": 95,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.8214285714285714,
                "meanRemainder": 1.130952380952381,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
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
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.1785714285714286,
                "remainderRegret": 1.130952380952381,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "fast-doubles": {
          "raw": {
            "worlds": 462,
            "byAction": {
              "single|left|3||2-3": {
                "n": 462,
                "firsts": 462,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 462,
                "firsts": 454,
                "remainderSum": 40,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9826839826839827,
                "meanRemainder": 0.08658008658008658,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 462,
                "firsts": 421,
                "remainderSum": 229,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9112554112554112,
                "meanRemainder": 0.49567099567099565,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 462,
                "firsts": 437,
                "remainderSum": 133,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9458874458874459,
                "meanRemainder": 0.2878787878787879,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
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
                "finishRateRegret": 0.017316017316017285,
                "remainderRegret": 0.08658008658008658,
                "minusFinishRegret": 0
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.08874458874458879,
                "remainderRegret": 0.49567099567099565,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.05411255411255411,
                "remainderRegret": 0.2878787878787879,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0
              }
            }
          },
          "conditioned": {
            "worlds": 84,
            "byAction": {
              "single|left|3||2-3": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 84,
                "firsts": 69,
                "remainderSum": 95,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.8214285714285714,
                "meanRemainder": 1.130952380952381,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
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
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.1785714285714286,
                "remainderRegret": 1.130952380952381,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "moderate-double-hold": {
          "raw": {
            "worlds": 462,
            "byAction": {
              "single|left|3||2-3": {
                "n": 462,
                "firsts": 462,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 462,
                "firsts": 454,
                "remainderSum": 40,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9826839826839827,
                "meanRemainder": 0.08658008658008658,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 462,
                "firsts": 422,
                "remainderSum": 224,
                "minusFinishes": 5,
                "minusSum": -50,
                "finishFirstRate": 0.9134199134199135,
                "meanRemainder": 0.48484848484848486,
                "minusFinishRate": 0.010822510822510822,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 462,
                "firsts": 454,
                "remainderSum": 44,
                "minusFinishes": 90,
                "minusSum": -900,
                "finishFirstRate": 0.9826839826839827,
                "meanRemainder": 0.09523809523809523,
                "minusFinishRate": 0.19480519480519481,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|left|3||2-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.19480519480519481
              },
              "single|down|4||4-5": {
                "finishRateRegret": 0.017316017316017285,
                "remainderRegret": 0.08658008658008658,
                "minusFinishRegret": 0.19480519480519481
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.08658008658008653,
                "remainderRegret": 0.48484848484848486,
                "minusFinishRegret": 0.183982683982684
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0.19480519480519481
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.017316017316017285,
                "remainderRegret": 0.09523809523809523,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.023809523809523836,
                "remainderRegret": 0.170995670995671,
                "minusFinishRegret": 0.19480519480519481
              }
            }
          },
          "conditioned": {
            "worlds": 84,
            "byAction": {
              "single|left|3||2-3": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "single|down|4||4-5": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 84,
                "firsts": 69,
                "remainderSum": 95,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.8214285714285714,
                "meanRemainder": 1.130952380952381,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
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
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0.1785714285714286,
                "remainderRegret": 1.130952380952381,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0
              }
            }
          }
        },
        "closed-branch-control": {
          "raw": {
            "worlds": 462,
            "byAction": {
              "single|left|3||2-3": {
                "n": 462,
                "firsts": 456,
                "remainderSum": 54,
                "minusFinishes": 169,
                "minusSum": -1690,
                "finishFirstRate": 0.987012987012987,
                "meanRemainder": 0.11688311688311688,
                "minusFinishRate": 0.3658008658008658,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||4-5": {
                "n": 462,
                "firsts": 444,
                "remainderSum": 90,
                "minusFinishes": 15,
                "minusSum": -150,
                "finishFirstRate": 0.961038961038961,
                "meanRemainder": 0.19480519480519481,
                "minusFinishRate": 0.032467532467532464,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3|3-3": {
                "n": 462,
                "firsts": 457,
                "remainderSum": 45,
                "minusFinishes": 176,
                "minusSum": -1760,
                "finishFirstRate": 0.9891774891774892,
                "meanRemainder": 0.09740259740259741,
                "minusFinishRate": 0.38095238095238093,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 462,
                "firsts": 455,
                "remainderSum": 63,
                "minusFinishes": 100,
                "minusSum": -1000,
                "finishFirstRate": 0.9848484848484849,
                "meanRemainder": 0.13636363636363635,
                "minusFinishRate": 0.21645021645021645,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 462,
                "firsts": 451,
                "remainderSum": 79,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9761904761904762,
                "meanRemainder": 0.170995670995671,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              }
            },
            "regret": {
              "single|left|3||2-3": {
                "finishRateRegret": 0.0021645021645021467,
                "remainderRegret": 0.019480519480519473,
                "minusFinishRegret": 0.015151515151515138
              },
              "single|down|4||4-5": {
                "finishRateRegret": 0.02813852813852813,
                "remainderRegret": 0.09740259740259741,
                "minusFinishRegret": 0.34848484848484845
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.012987012987012991,
                "remainderRegret": 0.0735930735930736,
                "minusFinishRegret": 0.38095238095238093
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0.0043290043290042934,
                "remainderRegret": 0.038961038961038946,
                "minusFinishRegret": 0.16450216450216448
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.012987012987012991,
                "remainderRegret": 0.0735930735930736,
                "minusFinishRegret": 0.38095238095238093
              }
            }
          },
          "conditioned": {
            "worlds": 84,
            "byAction": {
              "single|left|3||2-3": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 57,
                "minusSum": -570,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0.6785714285714286,
                "meanMinusWhenMinus": -10
              },
              "single|down|4||4-5": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||3|3-3": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 35,
                "minusSum": -350,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0.4166666666666667,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||3,4|3-3,4-4": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
                "minusFinishRate": 0,
                "meanMinusWhenMinus": null
              },
              "double-sequence|||4|4-4": {
                "n": 84,
                "firsts": 84,
                "remainderSum": 0,
                "minusFinishes": 1,
                "minusSum": -10,
                "finishFirstRate": 1,
                "meanRemainder": 0,
                "minusFinishRate": 0.011904761904761904,
                "meanMinusWhenMinus": -10
              },
              "double-sequence|||4,3|4-4,3-3": {
                "n": 84,
                "firsts": 79,
                "remainderSum": 45,
                "minusFinishes": 0,
                "minusSum": 0,
                "finishFirstRate": 0.9404761904761905,
                "meanRemainder": 0.5357142857142857,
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
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.6785714285714286
              },
              "double-sequence|||3|3-3": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.2619047619047619
              },
              "double-sequence|||3,4|3-3,4-4": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0.6785714285714286
              },
              "double-sequence|||4|4-4": {
                "finishRateRegret": 0,
                "remainderRegret": 0,
                "minusFinishRegret": 0.6666666666666667
              },
              "double-sequence|||4,3|4-4,3-3": {
                "finishRateRegret": 0.059523809523809534,
                "remainderRegret": 0.5357142857142857,
                "minusFinishRegret": 0.6785714285714286
              }
            }
          }
        }
      }
    }
  ]
}
```

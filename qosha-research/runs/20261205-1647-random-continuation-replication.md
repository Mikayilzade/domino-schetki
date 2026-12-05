# 2026-12-05 16:47 Asia/Baku — random continuation replication
Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched CommonJS modules in isolated V8; no native gate pass. Replay first legal actions from first-round initializer to turns 19 and 17 for deals 36800000 and 36800002. Enumerate labeled opponent partitions of lexically sorted pool (bitmask ascending), retain no-stock pass-compatible worlds by adding subsequent removed stones to each pass-time hand. For each world index i repeat random-legal continuation 32 times, seed 37100000 + 1000*k + i, k=0..31, paired across candidates. Strict aggregate. Repeated worlds are not independent allocations. Only two fixtures, no choice likelihood or branch symmetry audit; branch unlock, block allocation and loneZero provisional. No new tournament deals; subtotal 15216, legacy 180000 separate. Next: repeat third fixture and branch permutation audit; native gates remain priority. No live PWA or Actions changes.

```json
{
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
      "worlds": 4,
      "aggregate": {
        "worlds": 128,
        "byAction": {
          "single|right|5||2-5": {
            "n": 128,
            "firsts": 101,
            "remainderSum": 288,
            "minusFinishes": 0,
            "minusSum": 0,
            "finishFirstRate": 0.7890625,
            "meanRemainder": 2.25,
            "minusFinishRate": 0,
            "meanMinusWhenMinus": null
          },
          "single|up|6||4-6": {
            "n": 128,
            "firsts": 115,
            "remainderSum": 143,
            "minusFinishes": 0,
            "minusSum": 0,
            "finishFirstRate": 0.8984375,
            "meanRemainder": 1.1171875,
            "minusFinishRate": 0,
            "meanMinusWhenMinus": null
          }
        },
        "regret": {
          "single|right|5||2-5": {
            "finishRateRegret": 0.109375,
            "remainderRegret": 1.1328125,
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
      "worlds": 56,
      "aggregate": {
        "worlds": 1792,
        "byAction": {
          "single|right|4||3-4": {
            "n": 1792,
            "firsts": 1104,
            "remainderSum": 3933,
            "minusFinishes": 89,
            "minusSum": -890,
            "finishFirstRate": 0.6160714285714286,
            "meanRemainder": 2.1947544642857144,
            "minusFinishRate": 0.04966517857142857,
            "meanMinusWhenMinus": -10
          },
          "single|down|4||3-4": {
            "n": 1792,
            "firsts": 1113,
            "remainderSum": 3901,
            "minusFinishes": 87,
            "minusSum": -870,
            "finishFirstRate": 0.62109375,
            "meanRemainder": 2.1768973214285716,
            "minusFinishRate": 0.048549107142857144,
            "meanMinusWhenMinus": -10
          },
          "double-sequence|||6|6-6": {
            "n": 1792,
            "firsts": 1245,
            "remainderSum": 3087,
            "minusFinishes": 0,
            "minusSum": 0,
            "finishFirstRate": 0.6947544642857143,
            "meanRemainder": 1.72265625,
            "minusFinishRate": 0,
            "meanMinusWhenMinus": null
          }
        },
        "regret": {
          "single|right|4||3-4": {
            "finishRateRegret": 0.0786830357142857,
            "remainderRegret": 0.4720982142857144,
            "minusFinishRegret": 0
          },
          "single|down|4||3-4": {
            "finishRateRegret": 0.0736607142857143,
            "remainderRegret": 0.4542410714285716,
            "minusFinishRegret": 0.0011160714285714246
          },
          "double-sequence|||6|6-6": {
            "finishRateRegret": 0,
            "remainderRegret": 0,
            "minusFinishRegret": 0.04966517857142857
          }
        }
      }
    }
  ],
  "total": 5632,
  "sha": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "strategy-runner": "b7078942bc8f5dac6a8b07494ae8aaeadbdb1f5f",
    "decision-regret": "075d995f4029b9ed3e13e1cc529f3869aeea097a"
  }
}
```

# 2026-12-15 03:52 Asia/Baku — constructed legal −40 witness

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; 3×9+1. One constructed deal, no random seed, scripted cooperative choices. Executed fetched CommonJS modules in isolated V8; native gates not run. Global-ever-open provisional model; no block allocation or loneZero assumption. The two forced passes are verified by empty legal action lists. Full deck conservation by construction. This is existence evidence under the engine, not a frequency estimate. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}.

Fixture and trace:
```json
{
  "hands": [
    [
      [
        1,
        1
      ],
      [
        0,
        0
      ],
      [
        2,
        2
      ],
      [
        3,
        3
      ],
      [
        4,
        4
      ],
      [
        5,
        5
      ],
      [
        6,
        6
      ],
      [
        0,
        1
      ],
      [
        1,
        3
      ]
    ],
    [
      [
        1,
        6
      ],
      [
        0,
        4
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        1,
        4
      ],
      [
        1,
        5
      ],
      [
        2,
        3
      ],
      [
        2,
        4
      ],
      [
        2,
        5
      ]
    ],
    [
      [
        1,
        2
      ],
      [
        0,
        6
      ],
      [
        2,
        6
      ],
      [
        3,
        4
      ],
      [
        3,
        5
      ],
      [
        3,
        6
      ],
      [
        4,
        5
      ],
      [
        4,
        6
      ],
      [
        5,
        6
      ]
    ]
  ],
  "stock": [
    [
      0,
      5
    ]
  ],
  "plan": [
    [
      "single",
      "left",
      "1-6"
    ],
    [
      "single",
      "right",
      "1-2"
    ],
    [
      "single",
      "down",
      "1-3"
    ],
    null,
    null,
    [
      "double-sequence",
      null,
      "0,6"
    ],
    [
      "single",
      "up",
      "0-4"
    ],
    [
      "single",
      "left",
      "0-6"
    ],
    [
      "mixed-finish",
      "left",
      "0-5"
    ]
  ],
  "trace": [
    {
      "seat": 1,
      "action": [
        "single",
        "left",
        "1-6"
      ],
      "ends": [
        0,
        1,
        1,
        1
      ]
    },
    {
      "seat": 2,
      "action": [
        "single",
        "right",
        "1-2"
      ],
      "ends": [
        0,
        6,
        1,
        1
      ]
    },
    {
      "seat": 0,
      "action": [
        "single",
        "down",
        "1-3"
      ],
      "ends": [
        0,
        6,
        2,
        1
      ]
    },
    {
      "seat": 1,
      "action": null,
      "ends": [
        0,
        6,
        2,
        3
      ]
    },
    {
      "seat": 2,
      "action": null,
      "ends": [
        0,
        6,
        2,
        3
      ]
    },
    {
      "seat": 0,
      "action": [
        "double-sequence",
        null,
        "0,6"
      ],
      "ends": [
        0,
        6,
        2,
        3
      ]
    },
    {
      "seat": 1,
      "action": [
        "single",
        "up",
        "0-4"
      ],
      "ends": [
        0,
        6,
        2,
        3
      ]
    },
    {
      "seat": 2,
      "action": [
        "single",
        "left",
        "0-6"
      ],
      "ends": [
        4,
        6,
        2,
        3
      ]
    },
    {
      "seat": 0,
      "action": [
        "mixed-finish",
        "left",
        "0-5"
      ],
      "ends": [
        4,
        0,
        2,
        3
      ]
    }
  ],
  "outcome": {
    "kind": "finish",
    "playerIndex": 0,
    "minus": -40,
    "remainders": [
      0,
      34,
      62
    ]
  }
}
```

Reproduce with initializer.initializeThreePlayerRoundFromDeal({hands,stock}); for each plan entry use turn-dispatcher.turnOptions and select by type, side and tile key (double-sequence by ordered numbers); null requires no actions. Apply round-driver.stepRound. Assert finish seat 0, minus -40, remainder 0. Opening followup defaults to 0-1 on up. Next: turn this into an automated regression and test alternate branch model; then return to matched strategy research. No live files changed.

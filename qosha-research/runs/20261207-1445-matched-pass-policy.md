# Matched continuation-policy pass-conditioned ranking

2026-12-07 14:45 Asia/Baku. Engine qosha-research-0.5.3 / qosa-1.0.0. Reuses 39000000..39000349 fixture seeds, not independent new deals; exact hidden allocations, same snapshot and candidate actions for both policies. Isolated V8 CommonJS adapter; crypto stub unused by enumeration. Native gates not executed; branch unlock, block allocation and loneZero provisional. Finish-only win, no match or block winner inference. Uniform hidden prior and pass-compatible uniform prior, no choice likelihood. Ranking and evaluation on same exact support: oracle sensitivity, not prospective gain. Strategy subtotal 15216 unchanged; legacy 180000 separate. Next: examine strict cross-policy disagreement and test minimax regret on disjoint positions, prioritize native gate recovery. No PWA or Actions changes.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749"}

```json
{
  "start": 39000000,
  "N": 350,
  "policies": [
    "fast-doubles-orbit-v1",
    "closed-branch-control-orbit-v1"
  ],
  "positions": 103,
  "worlds": 663,
  "accepted": 380,
  "rollouts": 4404,
  "changedSupport": 56,
  "policyChoiceDisagreement": 3,
  "strictCrossRegret": 3,
  "metrics": [
    {
      "choiceChanges": 5,
      "strictWinChanges": 0,
      "meanRegret": 0,
      "meanCrossRegret": 0.005825242718446602,
      "metrics": [
        {
          "win": 0.21860841423948218,
          "pips": 4.111003236245955,
          "minus": 0.09482200647249192,
          "block": 0.01699029126213592,
          "turns": 4.747896440129451
        },
        {
          "win": 0.21860841423948218,
          "pips": 4.052750809061489,
          "minus": 0.09482200647249192,
          "block": 0.01699029126213592,
          "turns": 4.802912621359224
        }
      ]
    },
    {
      "choiceChanges": 9,
      "strictWinChanges": 1,
      "meanRegret": 0.0024271844660194173,
      "meanCrossRegret": 0.0024271844660194173,
      "metrics": [
        {
          "win": 0.2074433656957929,
          "pips": 4.174595469255664,
          "minus": 0.09482200647249192,
          "block": 0.01699029126213592,
          "turns": 4.744983818770227
        },
        {
          "win": 0.2098705501618123,
          "pips": 4.038673139158576,
          "minus": 0.09482200647249192,
          "block": 0.01699029126213592,
          "turns": 4.785436893203884
        }
      ]
    }
  ],
  "rows": [
    {
      "seed": 39000002,
      "hand": [
        [
          0,
          0
        ],
        [
          1,
          2
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "left"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000008,
      "hand": [
        [
          1,
          2
        ],
        [
          0,
          4
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.2,
            "minus": 0,
            "block": 0,
            "turns": 5.4
          },
          "conditioned": {
            "win": 0,
            "pips": 4.2,
            "minus": 0,
            "block": 0,
            "turns": 5.4
          },
          "c": [
            {
              "win": 0,
              "pips": 5.5,
              "minus": 0,
              "block": 0,
              "turns": 5.1
            },
            {
              "win": 0,
              "pips": 4.2,
              "minus": 0,
              "block": 0,
              "turns": 5.4
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.2,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.2,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.3
            },
            {
              "win": 0.2,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000009,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          4
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 4.25,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 4.25,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 4.25,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 4.25,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 3.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 3.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 4.25,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.25,
              "pips": 3.5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0.25,
        0
      ]
    },
    {
      "seed": 39000012,
      "hand": [
        [
          0,
          3
        ],
        [
          1,
          2
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0.25,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0.25,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000016,
      "hand": [
        [
          0,
          5
        ],
        [
          0,
          2
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000018,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          3
        ],
        [
          1,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000020,
      "hand": [
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000022,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          5
        ],
        [
          2,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 1.3333333333333333,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 1.3333333333333333,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        },
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 1.3333333333333333,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 1.3333333333333333,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9.666666666666666,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000024,
      "hand": [
        [
          2,
          4
        ],
        [
          0,
          4
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 2,
          "regret": 0,
          "pipDifference": 4,
          "uniform": {
            "win": 0,
            "pips": 9,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 2,
          "regret": 0,
          "pipDifference": 4,
          "uniform": {
            "win": 0,
            "pips": 9,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000025,
      "hand": [
        [
          1,
          5
        ],
        [
          0,
          2
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            5
          ],
          "from": 1,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            5
          ],
          "from": 1,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.75,
            "minus": 0,
            "block": 0,
            "turns": 5.25
          },
          "conditioned": {
            "win": 0,
            "pips": 4.75,
            "minus": 0,
            "block": 0,
            "turns": 5.25
          },
          "c": [
            {
              "win": 0,
              "pips": 4.75,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            },
            {
              "win": 0,
              "pips": 4.75,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000026,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          0
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 1,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "left"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000028,
      "hand": [
        [
          2,
          5
        ],
        [
          0,
          1
        ],
        [
          2,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            5
          ],
          "from": 5,
          "to": 2
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                2,
                2
              ],
              "number": 2,
              "sides": [
                "up",
                "left",
                "right"
              ]
            }
          ],
          "tiles": [
            [
              2,
              2
            ]
          ],
          "numbers": [
            2
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000032,
      "hand": [
        [
          1,
          3
        ],
        [
          1,
          2
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "conditioned": {
            "win": 0.25,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0.25,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            }
          ]
        },
        {
          "ui": 2,
          "ci": 0,
          "regret": 0.25,
          "pipDifference": 1.75,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.25
          },
          "conditioned": {
            "win": 0.25,
            "pips": 2.25,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 6.25,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0.25,
        0.25
      ]
    },
    {
      "seed": 39000033,
      "hand": [
        [
          1,
          5
        ],
        [
          1,
          4
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            1,
            5
          ],
          "from": 5,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            1,
            5
          ],
          "from": 1,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000035,
      "hand": [
        [
          1,
          2
        ],
        [
          0,
          3
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "down"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000037,
      "hand": [
        [
          0,
          5
        ],
        [
          0,
          4
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 1,
          "ci": 0,
          "regret": 0,
          "pipDifference": 2,
          "uniform": {
            "win": 0,
            "pips": 9,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000042,
      "hand": [
        [
          2,
          5
        ],
        [
          0,
          3
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            5
          ],
          "from": 5,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            5
          ],
          "from": 5,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            5
          ],
          "from": 5,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000049,
      "hand": [
        [
          0,
          4
        ],
        [
          0,
          2
        ],
        [
          1,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 4.7,
            "minus": 0,
            "block": 0,
            "turns": 6.5
          },
          "conditioned": {
            "win": 0.3,
            "pips": 4.7,
            "minus": 0,
            "block": 0,
            "turns": 6.5
          },
          "c": [
            {
              "win": 0.3,
              "pips": 4.7,
              "minus": 0,
              "block": 0,
              "turns": 6.5
            },
            {
              "win": 0.3,
              "pips": 4.7,
              "minus": 0,
              "block": 0,
              "turns": 6.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 4.7,
            "minus": 0,
            "block": 0,
            "turns": 6.5
          },
          "conditioned": {
            "win": 0.3,
            "pips": 4.7,
            "minus": 0,
            "block": 0,
            "turns": 6.5
          },
          "c": [
            {
              "win": 0.3,
              "pips": 4.7,
              "minus": 0,
              "block": 0,
              "turns": 6.5
            },
            {
              "win": 0.3,
              "pips": 4.7,
              "minus": 0,
              "block": 0,
              "turns": 6.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000052,
      "hand": [
        [
          0,
          1
        ],
        [
          0,
          5
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000058,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          4
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 5.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000066,
      "hand": [
        [
          0,
          1
        ],
        [
          0,
          5
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000071,
      "hand": [
        [
          0,
          3
        ],
        [
          2,
          3
        ],
        [
          1,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000075,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          5
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000076,
      "hand": [
        [
          2,
          6
        ],
        [
          2,
          2
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 1,
              "tile": [
                2,
                2
              ],
              "number": 2,
              "sides": [
                "left",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              2,
              2
            ]
          ],
          "numbers": [
            2
          ]
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0.5,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 6.7
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0.5,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 6.7
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000090,
      "hand": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2.3333333333333335,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 2.3333333333333335,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 3.6666666666666665,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 2.3333333333333335,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2.3333333333333335,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 2.3333333333333335,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 3.6666666666666665,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 2.3333333333333335,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000092,
      "hand": [
        [
          0,
          1
        ],
        [
          2,
          3
        ],
        [
          1,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            3
          ],
          "from": 3,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000095,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          5
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000097,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          4
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 4,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 4,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000098,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          6
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "right",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.25,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 4
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.25,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 4
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000102,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          6
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000106,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          6
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "right"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000112,
      "hand": [
        [
          1,
          3
        ],
        [
          0,
          3
        ],
        [
          0,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0.5,
            "turns": 6.333333333333333
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0.5,
            "turns": 6.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.333333333333333
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.333333333333333
            }
          ]
        },
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0.5,
            "turns": 6.333333333333333
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0.5,
            "turns": 6.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.333333333333333
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.333333333333333
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000120,
      "hand": [
        [
          0,
          2
        ],
        [
          1,
          6
        ],
        [
          5,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            1,
            6
          ],
          "from": 6,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            5,
            6
          ],
          "from": 6,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.1,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.1,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.1,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6.9,
              "minus": 0,
              "block": 0,
              "turns": 5.4
            },
            {
              "win": 0,
              "pips": 5.9,
              "minus": 0,
              "block": 0,
              "turns": 5.4
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7.4,
            "minus": 0,
            "block": 0,
            "turns": 5.3
          },
          "conditioned": {
            "win": 0,
            "pips": 7.4,
            "minus": 0,
            "block": 0,
            "turns": 5.3
          },
          "c": [
            {
              "win": 0,
              "pips": 18,
              "minus": 0,
              "block": 0,
              "turns": 5.3
            },
            {
              "win": 0,
              "pips": 11.4,
              "minus": 0,
              "block": 0,
              "turns": 5.3
            },
            {
              "win": 0,
              "pips": 7.4,
              "minus": 0,
              "block": 0,
              "turns": 5.3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0.1,
        0
      ]
    },
    {
      "seed": 39000124,
      "hand": [
        [
          0,
          4
        ],
        [
          0,
          1
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000134,
      "hand": [
        [
          0,
          1
        ],
        [
          0,
          3
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000137,
      "hand": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          3,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            3,
            4
          ],
          "from": 4,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            3,
            4
          ],
          "from": 3,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000138,
      "hand": [
        [
          0,
          4
        ],
        [
          0,
          3
        ],
        [
          1,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            1,
            3
          ],
          "from": 3,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            1,
            3
          ],
          "from": 3,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.4,
            "pips": 2.4,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0.4,
            "pips": 2.4,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.1,
              "pips": 2.7,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0.1,
              "pips": 3.6,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0.4,
              "pips": 2.4,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0.1,
              "pips": 3.6,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0,
              "pips": 3.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 3.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.4,
            "pips": 2.4,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0.4,
            "pips": 2.4,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.1,
              "pips": 2.7,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0.1,
              "pips": 3.6,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0.4,
              "pips": 2.4,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0.1,
              "pips": 3.6,
              "minus": 0,
              "block": 0,
              "turns": 6.1
            },
            {
              "win": 0,
              "pips": 3.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 3.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000139,
      "hand": [
        [
          1,
          2
        ],
        [
          0,
          1
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 1.3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0.3,
            "pips": 1.3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0.1,
              "pips": 2.7,
              "minus": 0,
              "block": 0,
              "turns": 5.2
            },
            {
              "win": 0.3,
              "pips": 1.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 1.3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0.3,
            "pips": 1.3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0.1,
              "pips": 2.7,
              "minus": 0,
              "block": 0,
              "turns": 5.2
            },
            {
              "win": 0.3,
              "pips": 1.3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000140,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          3
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up",
                "left",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000142,
      "hand": [
        [
          0,
          5
        ],
        [
          2,
          3
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2.6666666666666665,
            "minus": 0,
            "block": 0,
            "turns": 4.333333333333333
          },
          "conditioned": {
            "win": 0,
            "pips": 2.6666666666666665,
            "minus": 0,
            "block": 0,
            "turns": 4.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 4.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 2.6666666666666665,
              "minus": 0,
              "block": 0,
              "turns": 4.333333333333333
            },
            {
              "win": 0,
              "pips": 8.333333333333334,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2.6666666666666665,
            "minus": 0,
            "block": 0,
            "turns": 4.333333333333333
          },
          "conditioned": {
            "win": 0,
            "pips": 2.6666666666666665,
            "minus": 0,
            "block": 0,
            "turns": 4.333333333333333
          },
          "c": [
            {
              "win": 0,
              "pips": 4.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 2.6666666666666665,
              "minus": 0,
              "block": 0,
              "turns": 4.333333333333333
            },
            {
              "win": 0,
              "pips": 8.333333333333334,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000145,
      "hand": [
        [
          3,
          5
        ],
        [
          1,
          2
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            3,
            5
          ],
          "from": 5,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 8
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 8
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 8
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 8
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 8
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 8
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000154,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          3
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 4.1,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "conditioned": {
            "win": 0.3,
            "pips": 4.1,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "c": [
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0.3,
              "pips": 4.1,
              "minus": 0,
              "block": 0,
              "turns": 6.3
            }
          ]
        },
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 4.1,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "conditioned": {
            "win": 0.3,
            "pips": 4.1,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "c": [
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            },
            {
              "win": 0.3,
              "pips": 4.1,
              "minus": 0,
              "block": 0,
              "turns": 6.3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000156,
      "hand": [
        [
          2,
          3
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 1,
              "tile": [
                3,
                3
              ],
              "number": 3,
              "sides": [
                "up",
                "right",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              3,
              3
            ]
          ],
          "numbers": [
            3
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000158,
      "hand": [
        [
          3,
          4
        ],
        [
          1,
          3
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 8.25,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 1,
          "regret": 0,
          "pipDifference": 1.25,
          "uniform": {
            "win": 0,
            "pips": 8.25,
            "minus": 0,
            "block": 0,
            "turns": 5.25
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 8.25,
              "minus": 0,
              "block": 0,
              "turns": 5.25
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000162,
      "hand": [
        [
          0,
          5
        ],
        [
          0,
          0
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 1,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "left",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0.16666666666666666,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0.16666666666666666,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0.16666666666666666,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0.16666666666666666,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0.16666666666666666,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0.16666666666666666,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000165,
      "hand": [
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
          6
        ],
        [
          3,
          5
        ],
        [
          2,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "left",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 23.333333333333332,
            "minus": 0,
            "block": 0,
            "turns": 3.6666666666666665
          },
          "conditioned": {
            "win": 0,
            "pips": 23.333333333333332,
            "minus": 0,
            "block": 0,
            "turns": 3.6666666666666665
          },
          "c": [
            {
              "win": 0,
              "pips": 26.333333333333332,
              "minus": 0,
              "block": 0,
              "turns": 3.6666666666666665
            },
            {
              "win": 0,
              "pips": 28,
              "minus": 0,
              "block": 0,
              "turns": 2.6666666666666665
            },
            {
              "win": 0,
              "pips": 26,
              "minus": 0,
              "block": 0,
              "turns": 2.6666666666666665
            },
            {
              "win": 0,
              "pips": 23.333333333333332,
              "minus": 0,
              "block": 0,
              "turns": 3.6666666666666665
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 23.333333333333332,
            "minus": 0,
            "block": 0,
            "turns": 3.6666666666666665
          },
          "conditioned": {
            "win": 0,
            "pips": 23.333333333333332,
            "minus": 0,
            "block": 0,
            "turns": 3.6666666666666665
          },
          "c": [
            {
              "win": 0,
              "pips": 26.333333333333332,
              "minus": 0,
              "block": 0,
              "turns": 3.6666666666666665
            },
            {
              "win": 0,
              "pips": 28,
              "minus": 0,
              "block": 0,
              "turns": 2.6666666666666665
            },
            {
              "win": 0,
              "pips": 26,
              "minus": 0,
              "block": 0,
              "turns": 2.6666666666666665
            },
            {
              "win": 0,
              "pips": 23.333333333333332,
              "minus": 0,
              "block": 0,
              "turns": 3.6666666666666665
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000168,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          5
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 5.75,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 5.75,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 5.75,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 4.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 5.75,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.25,
            "pips": 5.75,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.25,
              "pips": 5.75,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 4.5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000170,
      "hand": [
        [
          0,
          5
        ],
        [
          2,
          4
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "left",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.75,
              "pips": 1.25,
              "minus": 0.75,
              "block": 0,
              "turns": 3.5
            },
            {
              "win": 0.25,
              "pips": 8.25,
              "minus": 0,
              "block": 0,
              "turns": 3.25
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.75,
              "pips": 1.25,
              "minus": 0.75,
              "block": 0,
              "turns": 3.5
            },
            {
              "win": 0.25,
              "pips": 8.25,
              "minus": 0,
              "block": 0,
              "turns": 3.25
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000178,
      "hand": [
        [
          1,
          3
        ],
        [
          0,
          0
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            1,
            3
          ],
          "from": 3,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 1,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up",
                "right"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.6,
              "pips": 1.6,
              "minus": 0,
              "block": 0,
              "turns": 8.5
            },
            {
              "win": 0.7,
              "pips": 1.2,
              "minus": 0,
              "block": 0,
              "turns": 7.3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.6,
              "pips": 1.6,
              "minus": 0,
              "block": 0,
              "turns": 8.5
            },
            {
              "win": 0.7,
              "pips": 1.2,
              "minus": 0,
              "block": 0,
              "turns": 7.3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000180,
      "hand": [
        [
          2,
          3
        ],
        [
          0,
          4
        ],
        [
          1,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000182,
      "hand": [
        [
          2,
          5
        ],
        [
          1,
          2
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            }
          ]
        },
        {
          "ui": 1,
          "ci": 0,
          "regret": 0,
          "pipDifference": 3,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 8
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 8
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000184,
      "hand": [
        [
          2,
          4
        ],
        [
          2,
          6
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000188,
      "hand": [
        [
          0,
          6
        ],
        [
          0,
          3
        ],
        [
          2,
          3
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "left",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "right",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 14,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 14,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000190,
      "hand": [
        [
          1,
          2
        ],
        [
          2,
          4
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000192,
      "hand": [
        [
          0,
          4
        ],
        [
          1,
          2
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "conditioned": {
            "win": 0.3,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "c": [
            {
              "win": 0.3,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6.3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "conditioned": {
            "win": 0.3,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6.3
          },
          "c": [
            {
              "win": 0.3,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6.3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6.2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000195,
      "hand": [
        [
          0,
          6
        ],
        [
          0,
          3
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0.16666666666666666,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000196,
      "hand": [
        [
          0,
          3
        ],
        [
          2,
          3
        ],
        [
          1,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 0,
          "regret": 0,
          "pipDifference": 2,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 2,
          "ci": 0,
          "regret": 0,
          "pipDifference": 2,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000203,
      "hand": [
        [
          0,
          4
        ],
        [
          2,
          3
        ],
        [
          3,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000206,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          6
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000218,
      "hand": [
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
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2.5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2.5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2.5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2.5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000233,
      "hand": [
        [
          2,
          3
        ],
        [
          0,
          5
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0.3333333333333333,
              "pips": 1.3333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000236,
      "hand": [
        [
          3,
          6
        ],
        [
          0,
          2
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000238,
      "hand": [
        [
          4,
          5
        ],
        [
          3,
          5
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            4,
            5
          ],
          "from": 5,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            3,
            5
          ],
          "from": 5,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 10.333333333333334,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 10.333333333333334,
              "minus": 0,
              "block": 0,
              "turns": 5.333333333333333
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000239,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000241,
      "hand": [
        [
          0,
          4
        ],
        [
          2,
          3
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 2,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000243,
      "hand": [
        [
          1,
          6
        ],
        [
          2,
          3
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            1,
            6
          ],
          "from": 1,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            1,
            6
          ],
          "from": 1,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            6
          ],
          "from": 6,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            1,
            6
          ],
          "from": 1,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 0.75,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "conditioned": {
            "win": 0.25,
            "pips": 0.75,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "c": [
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 0.75,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "conditioned": {
            "win": 0.25,
            "pips": 0.75,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "c": [
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 0.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 3.75,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000244,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          5
        ],
        [
          3,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.5,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0.5,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0.5,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0.5,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.25
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.25
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.5,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0.5,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0.5,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0.5,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.25
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0.5,
              "turns": 6.25
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000249,
      "hand": [
        [
          3,
          4
        ],
        [
          0,
          6
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            3,
            4
          ],
          "from": 3,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            3,
            4
          ],
          "from": 3,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000250,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          5
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000256,
      "hand": [
        [
          1,
          2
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
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3.3,
            "minus": 0,
            "block": 0,
            "turns": 4.1
          },
          "conditioned": {
            "win": 0,
            "pips": 3.3,
            "minus": 0,
            "block": 0,
            "turns": 4.1
          },
          "c": [
            {
              "win": 0,
              "pips": 4.3,
              "minus": 0,
              "block": 0,
              "turns": 4.1
            },
            {
              "win": 0,
              "pips": 6.6,
              "minus": 0,
              "block": 0,
              "turns": 4.7
            },
            {
              "win": 0,
              "pips": 3.3,
              "minus": 0,
              "block": 0,
              "turns": 4.1
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3.9,
            "minus": 0,
            "block": 0,
            "turns": 4.4
          },
          "conditioned": {
            "win": 0,
            "pips": 3.9,
            "minus": 0,
            "block": 0,
            "turns": 4.4
          },
          "c": [
            {
              "win": 0,
              "pips": 4.9,
              "minus": 0,
              "block": 0,
              "turns": 4.4
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5.7
            },
            {
              "win": 0,
              "pips": 3.9,
              "minus": 0,
              "block": 0,
              "turns": 4.4
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000262,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          5
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000264,
      "hand": [
        [
          0,
          6
        ],
        [
          0,
          3
        ],
        [
          0,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0.3333333333333333,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 3.3333333333333335,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5.666666666666667
          },
          "c": [
            {
              "win": 0.3333333333333333,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 3.3333333333333335,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0.3333333333333333,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.666666666666667
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000270,
      "hand": [
        [
          0,
          6
        ],
        [
          1,
          4
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 4.75,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 4.75,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 1,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 0,
              "block": 0,
              "turns": 7
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000272,
      "hand": [
        [
          0,
          3
        ],
        [
          3,
          6
        ],
        [
          0,
          4
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            3,
            6
          ],
          "from": 6,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 11,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000276,
      "hand": [
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 5.166666666666667
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 5.166666666666667
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6.333333333333333,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000277,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          6
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.833333333333333
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.833333333333333
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 4.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 4.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.3333333333333333,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.833333333333333
            },
            {
              "win": 0.3333333333333333,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.833333333333333
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.3333333333333333,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.833333333333333
          },
          "conditioned": {
            "win": 0.3333333333333333,
            "pips": 2.5,
            "minus": 0,
            "block": 0,
            "turns": 5.833333333333333
          },
          "c": [
            {
              "win": 0.16666666666666666,
              "pips": 4.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.16666666666666666,
              "pips": 4.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0.3333333333333333,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.833333333333333
            },
            {
              "win": 0.3333333333333333,
              "pips": 2.5,
              "minus": 0,
              "block": 0,
              "turns": 5.833333333333333
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000278,
      "hand": [
        [
          2,
          4
        ],
        [
          0,
          5
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.1,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 5.2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 1,
            "pips": 0,
            "minus": 1,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 1,
              "pips": 0,
              "minus": 1,
              "block": 0,
              "turns": 4
            },
            {
              "win": 0.1,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 5.2
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000279,
      "hand": [
        [
          0,
          1
        ],
        [
          1,
          6
        ],
        [
          1,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            6
          ],
          "from": 1,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            3
          ],
          "from": 1,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000280,
      "hand": [
        [
          0,
          6
        ],
        [
          1,
          2
        ],
        [
          0,
          0
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "left",
                "right"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.9,
            "pips": 0.6,
            "minus": 0.6,
            "block": 0,
            "turns": 5.1
          },
          "conditioned": {
            "win": 0.9,
            "pips": 0.6,
            "minus": 0.6,
            "block": 0,
            "turns": 5.1
          },
          "c": [
            {
              "win": 0.9,
              "pips": 0.6,
              "minus": 0.6,
              "block": 0,
              "turns": 5.1
            },
            {
              "win": 0.9,
              "pips": 0.6,
              "minus": 0.6,
              "block": 0,
              "turns": 5.1
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.9,
            "pips": 0.6,
            "minus": 0.6,
            "block": 0,
            "turns": 5.1
          },
          "conditioned": {
            "win": 0.9,
            "pips": 0.6,
            "minus": 0.6,
            "block": 0,
            "turns": 5.1
          },
          "c": [
            {
              "win": 0.9,
              "pips": 0.6,
              "minus": 0.6,
              "block": 0,
              "turns": 5.1
            },
            {
              "win": 0.9,
              "pips": 0.6,
              "minus": 0.6,
              "block": 0,
              "turns": 5.1
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000288,
      "hand": [
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 1,
            "turns": 7
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 1,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 1,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 1,
            "turns": 7
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 1,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 1,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 2.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000292,
      "hand": [
        [
          2,
          3
        ],
        [
          0,
          4
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 9,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000294,
      "hand": [
        [
          1,
          3
        ],
        [
          0,
          1
        ],
        [
          3,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "conditioned": {
            "win": 0.25,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "c": [
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            },
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            },
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "conditioned": {
            "win": 0.25,
            "pips": 6.5,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "c": [
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            },
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            },
            {
              "win": 0.25,
              "pips": 6.5,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000295,
      "hand": [
        [
          3,
          4
        ],
        [
          0,
          4
        ],
        [
          1,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            3,
            4
          ],
          "from": 4,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 4,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            1,
            4
          ],
          "from": 4,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 12,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000304,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          5
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 4,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 4,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000308,
      "hand": [
        [
          3,
          5
        ],
        [
          2,
          4
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            3,
            5
          ],
          "from": 3,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000312,
      "hand": [
        [
          4,
          5
        ],
        [
          0,
          4
        ],
        [
          2,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 2,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 5.25,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "conditioned": {
            "win": 0.25,
            "pips": 5.25,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0.25,
              "pips": 9.75,
              "minus": 0,
              "block": 0,
              "turns": 3.25
            },
            {
              "win": 0.25,
              "pips": 5.25,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            }
          ]
        },
        {
          "ui": 3,
          "ci": 3,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 5.25,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "conditioned": {
            "win": 0.25,
            "pips": 5.25,
            "minus": 0,
            "block": 0,
            "turns": 4.75
          },
          "c": [
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 17,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0.25,
              "pips": 9.75,
              "minus": 0,
              "block": 0,
              "turns": 3.25
            },
            {
              "win": 0.25,
              "pips": 5.25,
              "minus": 0,
              "block": 0,
              "turns": 4.75
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000316,
      "hand": [
        [
          2,
          6
        ],
        [
          1,
          4
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000319,
      "hand": [
        [
          0,
          3
        ],
        [
          0,
          1
        ],
        [
          2,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.5,
            "pips": 1.25,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0.5,
            "pips": 1.25,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.5,
              "pips": 1.25,
              "minus": 0,
              "block": 0,
              "turns": 7
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.5,
            "pips": 1.25,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0.5,
            "pips": 1.25,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.5,
              "pips": 1.25,
              "minus": 0,
              "block": 0,
              "turns": 7
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000322,
      "hand": [
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          0,
          3
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "down",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 8,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 10,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000323,
      "hand": [
        [
          0,
          2
        ],
        [
          2,
          3
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            3
          ],
          "from": 0,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 0,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0.5,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 4
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 4
          },
          "conditioned": {
            "win": 0,
            "pips": 4.5,
            "minus": 0,
            "block": 0,
            "turns": 4
          },
          "c": [
            {
              "win": 0,
              "pips": 8,
              "minus": 0,
              "block": 0.5,
              "turns": 4
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0,
              "turns": 4
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000324,
      "hand": [
        [
          0,
          4
        ],
        [
          2,
          3
        ],
        [
          0,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "right",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            3
          ],
          "from": 3,
          "to": 2
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000326,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          2
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                0,
                0
              ],
              "number": 0,
              "sides": [
                "up"
              ]
            }
          ],
          "tiles": [
            [
              0,
              0
            ]
          ],
          "numbers": [
            0
          ]
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 1,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000330,
      "hand": [
        [
          2,
          6
        ],
        [
          0,
          5
        ],
        [
          3,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            3,
            6
          ],
          "from": 3,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 15,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 15,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000334,
      "hand": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          4
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            0,
            4
          ],
          "from": 0,
          "to": 4
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "conditioned": {
            "win": 0,
            "pips": 3,
            "minus": 0,
            "block": 0,
            "turns": 2
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 2
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 3,
              "minus": 0,
              "block": 0,
              "turns": 2
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000336,
      "hand": [
        [
          0,
          5
        ],
        [
          1,
          2
        ],
        [
          0,
          6
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "down",
          "tile": [
            0,
            5
          ],
          "from": 0,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            6
          ],
          "from": 6,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "down",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        }
      ],
      "arms": [
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.25,
            "minus": 0,
            "block": 0.25,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 4.25,
            "minus": 0,
            "block": 0.25,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0.25,
              "turns": 4.75
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0.25,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 9.5,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 5.5,
              "minus": 0,
              "block": 0.25,
              "turns": 4.75
            },
            {
              "win": 0,
              "pips": 4.25,
              "minus": 0,
              "block": 0.25,
              "turns": 5.5
            }
          ]
        },
        {
          "ui": 4,
          "ci": 4,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 4.25,
            "minus": 0,
            "block": 0.25,
            "turns": 5.5
          },
          "conditioned": {
            "win": 0,
            "pips": 4.25,
            "minus": 0,
            "block": 0.25,
            "turns": 5.5
          },
          "c": [
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0.25,
              "turns": 4.75
            },
            {
              "win": 0,
              "pips": 4.5,
              "minus": 0,
              "block": 0.25,
              "turns": 5.5
            },
            {
              "win": 0,
              "pips": 9.5,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 5.5,
              "minus": 0,
              "block": 0.25,
              "turns": 4.75
            },
            {
              "win": 0,
              "pips": 4.25,
              "minus": 0,
              "block": 0.25,
              "turns": 5.5
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000338,
      "hand": [
        [
          2,
          6
        ],
        [
          2,
          3
        ],
        [
          2,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            2,
            6
          ],
          "from": 6,
          "to": 2
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 2,
              "tile": [
                2,
                2
              ],
              "number": 2,
              "sides": [
                "up",
                "left",
                "down"
              ]
            }
          ],
          "tiles": [
            [
              2,
              2
            ]
          ],
          "numbers": [
            2
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.6666666666666666,
            "pips": 1.6666666666666667,
            "minus": 0,
            "block": 0,
            "turns": 6.333333333333333
          },
          "conditioned": {
            "win": 0.6666666666666666,
            "pips": 1.6666666666666667,
            "minus": 0,
            "block": 0,
            "turns": 6.333333333333333
          },
          "c": [
            {
              "win": 0.6666666666666666,
              "pips": 1.6666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 6.333333333333333
            },
            {
              "win": 0,
              "pips": 7.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 4.333333333333333
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.6666666666666666,
            "pips": 1.6666666666666667,
            "minus": 0,
            "block": 0,
            "turns": 6.333333333333333
          },
          "conditioned": {
            "win": 0.6666666666666666,
            "pips": 1.6666666666666667,
            "minus": 0,
            "block": 0,
            "turns": 6.333333333333333
          },
          "c": [
            {
              "win": 0.6666666666666666,
              "pips": 1.6666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 6.333333333333333
            },
            {
              "win": 0,
              "pips": 7.666666666666667,
              "minus": 0,
              "block": 0,
              "turns": 4.333333333333333
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000339,
      "hand": [
        [
          0,
          5
        ],
        [
          1,
          2
        ],
        [
          0,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            5
          ],
          "from": 5,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            3
          ],
          "from": 3,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 2.25,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "conditioned": {
            "win": 0.25,
            "pips": 2.25,
            "minus": 0,
            "block": 0,
            "turns": 6.25
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            },
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.25
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.25,
            "pips": 2.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "conditioned": {
            "win": 0.25,
            "pips": 2.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "c": [
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            },
            {
              "win": 0.25,
              "pips": 2.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000340,
      "hand": [
        [
          0,
          2
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "up",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            0,
            2
          ],
          "from": 2,
          "to": 0
        },
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            0,
            2
          ],
          "from": 0,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "down",
          "tile": [
            2,
            4
          ],
          "from": 4,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            5
          ],
          "from": 2,
          "to": 5
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 3,
          "side": "left",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 12.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 12.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 10.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 10.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 13.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            }
          ]
        },
        {
          "ui": 2,
          "ci": 2,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "conditioned": {
            "win": 0,
            "pips": 6,
            "minus": 0,
            "block": 0,
            "turns": 7
          },
          "c": [
            {
              "win": 0,
              "pips": 12.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 12.5,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 7
            },
            {
              "win": 0,
              "pips": 10.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 10.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 13.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            },
            {
              "win": 0,
              "pips": 13.25,
              "minus": 0,
              "block": 0,
              "turns": 3.75
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000342,
      "hand": [
        [
          2,
          5
        ],
        [
          4,
          6
        ],
        [
          4,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            4,
            6
          ],
          "from": 4,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            4,
            5
          ],
          "from": 4,
          "to": 5
        }
      ],
      "arms": [
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11.75,
            "minus": 0,
            "block": 0,
            "turns": 4.25
          },
          "conditioned": {
            "win": 0,
            "pips": 11.75,
            "minus": 0,
            "block": 0,
            "turns": 4.25
          },
          "c": [
            {
              "win": 0,
              "pips": 16,
              "minus": 0,
              "block": 0,
              "turns": 4.25
            },
            {
              "win": 0,
              "pips": 11.75,
              "minus": 0,
              "block": 0,
              "turns": 4.25
            }
          ]
        },
        {
          "ui": 1,
          "ci": 1,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 11.75,
            "minus": 0,
            "block": 0,
            "turns": 4.25
          },
          "conditioned": {
            "win": 0,
            "pips": 11.75,
            "minus": 0,
            "block": 0,
            "turns": 4.25
          },
          "c": [
            {
              "win": 0,
              "pips": 16,
              "minus": 0,
              "block": 0,
              "turns": 5.75
            },
            {
              "win": 0,
              "pips": 11.75,
              "minus": 0,
              "block": 0,
              "turns": 4.25
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000343,
      "hand": [
        [
          3,
          4
        ],
        [
          0,
          4
        ],
        [
          1,
          2
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "left",
          "tile": [
            3,
            4
          ],
          "from": 3,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            1,
            2
          ],
          "from": 1,
          "to": 2
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            1,
            2
          ],
          "from": 2,
          "to": 1
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "conditioned": {
            "win": 0,
            "pips": 7,
            "minus": 0,
            "block": 0,
            "turns": 3
          },
          "c": [
            {
              "win": 0,
              "pips": 7,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            },
            {
              "win": 0,
              "pips": 11,
              "minus": 0,
              "block": 0,
              "turns": 3
            }
          ]
        }
      ],
      "changed": false,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000344,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          2
        ],
        [
          2,
          5
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            5
          ],
          "from": 5,
          "to": 2
        },
        {
          "type": "double-sequence",
          "sequence": [
            {
              "handIndex": 0,
              "tile": [
                2,
                2
              ],
              "number": 2,
              "sides": [
                "up"
              ]
            }
          ],
          "tiles": [
            [
              2,
              2
            ]
          ],
          "numbers": [
            2
          ]
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "conditioned": {
            "win": 0,
            "pips": 2,
            "minus": 0,
            "block": 0,
            "turns": 5
          },
          "c": [
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            },
            {
              "win": 0,
              "pips": 2,
              "minus": 0,
              "block": 0,
              "turns": 5
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000345,
      "hand": [
        [
          1,
          4
        ],
        [
          0,
          6
        ],
        [
          0,
          1
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 0,
          "side": "right",
          "tile": [
            1,
            4
          ],
          "from": 1,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 1,
          "side": "up",
          "tile": [
            0,
            6
          ],
          "from": 0,
          "to": 6
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "up",
          "tile": [
            0,
            1
          ],
          "from": 0,
          "to": 1
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "right",
          "tile": [
            0,
            1
          ],
          "from": 1,
          "to": 0
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.75,
            "pips": 0.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "conditioned": {
            "win": 0.75,
            "pips": 0.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "c": [
            {
              "win": 0.75,
              "pips": 0.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0.75,
              "pips": 1.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0.75,
            "pips": 0.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "conditioned": {
            "win": 0.75,
            "pips": 0.25,
            "minus": 0,
            "block": 0,
            "turns": 6.75
          },
          "c": [
            {
              "win": 0.75,
              "pips": 0.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            },
            {
              "win": 0,
              "pips": 1,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0.75,
              "pips": 1.25,
              "minus": 0,
              "block": 0,
              "turns": 6.75
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    },
    {
      "seed": 39000348,
      "hand": [
        [
          3,
          4
        ],
        [
          2,
          4
        ],
        [
          2,
          3
        ]
      ],
      "actions": [
        {
          "type": "single",
          "handIndex": 1,
          "side": "left",
          "tile": [
            2,
            4
          ],
          "from": 2,
          "to": 4
        },
        {
          "type": "single",
          "handIndex": 2,
          "side": "left",
          "tile": [
            2,
            3
          ],
          "from": 2,
          "to": 3
        }
      ],
      "arms": [
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        },
        {
          "ui": 0,
          "ci": 0,
          "regret": 0,
          "pipDifference": 0,
          "uniform": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "conditioned": {
            "win": 0,
            "pips": 5,
            "minus": 0,
            "block": 0,
            "turns": 6
          },
          "c": [
            {
              "win": 0,
              "pips": 5,
              "minus": 0,
              "block": 0,
              "turns": 6
            },
            {
              "win": 0,
              "pips": 6,
              "minus": 0,
              "block": 0,
              "turns": 6
            }
          ]
        }
      ],
      "changed": true,
      "crossRegret": [
        0,
        0
      ]
    }
  ]
}
```

Reproduction (inject fetched modules in order e,p,a,d,rd,s):
```js
function experiment(e,p,a,d,rd,s){const start=39000000,N=350,policies=["fast-doubles-orbit-v1","closed-branch-control-orbit-v1"],rows=[];let worlds=0,accepted=0,rollouts=0;const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;for(let seed=start;seed<start+N;seed++){const round=p.simulateSeed(seed);for(const snap of round.eligible.slice().reverse()){const st=snap.state,f=st.currentPlayer,h=st.hands[f],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);if(h.length<3||h.length>6||o.actions.length<2)continue;const acts=o.actions,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...h].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),alloc=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(j=>st.hands[j].length),stockSize:0});const vals=[];for(const w of alloc){const world=rd.cloneRoundState(st);seats.forEach((j,k)=>world.hands[j]=w.hiddenHands[k]);const ok=snap.passHistory.every(pass=>!p.passTimeHand(world.hands[pass.player],pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))));const arms=policies.map(policy=>acts.map(act=>{const choose=(o,t)=>s.chooseBy(policy,o,{seed,state:t,turns:t.turns,player:t.currentPlayer});const end=rd.runRound(rd.stepRound(world,()=>act),choose);if(!["finish","block"].includes(end.outcome.kind))throw Error("unresolved");const win=+(end.outcome.kind==="finish"&&end.outcome.playerIndex===f);return {win,pips:e.pipSum(end.hands[f]),minus:win?end.outcome.minus||0:0,block:+(end.outcome.kind==="block"),turns:end.turns-st.turns}}));vals.push({ok,arms});worlds++;accepted+=+ok;rollouts+=acts.length*policies.length;}const actual=alloc.findIndex(w=>seats.every((j,k)=>w.hiddenHands[k].map(e.tileKey).sort().join()===st.hands[j].map(e.tileKey).sort().join()));if(actual<0||!vals[actual].ok)throw Error("actual excluded");const stats=(v,k)=>acts.map((_,j)=>{let z=v.map(x=>x.arms[k][j]);return {win:mean(z.map(x=>x.win)),pips:mean(z.map(x=>x.pips)),minus:mean(z.map(x=>+(x.minus<0))),block:mean(z.map(x=>x.block)),turns:mean(z.map(x=>x.turns))}});const best=z=>z.map((x,j)=>j).sort((i,j)=>z[j].win-z[i].win||z[i].pips-z[j].pips||i-j)[0];const arms=policies.map((_,k)=>{const u=stats(vals,k),c=stats(vals.filter(x=>x.ok),k),ui=best(u),ci=best(c);return {ui,ci,regret:c[ci].win-c[ui].win,pipDifference:c[ui].pips-c[ci].pips,uniform:c[ui],conditioned:c[ci],c}});rows.push({seed,hand:h,actions:acts,arms,changed:vals.some(x=>!x.ok),crossRegret:arms.map((x,k)=>x.c[x.ci].win-x.c[arms[1-k].ci].win)});break;}}return {start,N,policies,positions:rows.length,worlds,accepted,rollouts,changedSupport:rows.filter(x=>x.changed).length,policyChoiceDisagreement:rows.filter(x=>x.arms[0].ci!==x.arms[1].ci).length,strictCrossRegret:rows.filter(x=>x.crossRegret.some(v=>v>1e-12)).length,metrics:policies.map((_,k)=>({choiceChanges:rows.filter(x=>x.arms[k].ui!==x.arms[k].ci).length,strictWinChanges:rows.filter(x=>x.arms[k].regret>1e-12).length,meanRegret:mean(rows.map(x=>x.arms[k].regret)),meanCrossRegret:mean(rows.map(x=>x.crossRegret[k])),metrics:["uniform","conditioned"].map(t=>Object.fromEntries(["win","pips","minus","block","turns"].map(m=>[m,mean(rows.map(x=>x.arms[k][t][m]))])))})),rows}}
```

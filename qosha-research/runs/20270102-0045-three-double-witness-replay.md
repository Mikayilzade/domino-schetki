# 2027-01-02 00:45 Asia/Baku — replay three-double −30 witness

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Replayed previous 500 seeds 67900000..67900499 and 720 matched continuations, not new independent samples. Same baseline/hold and fast-doubles opponents as previous report. Actual six modules in isolated V8; native gates pending, block allocation and loneZero unresolved. Full-information witness only, no hidden-world probability or regret. Cumulative historical total unreconciled. Next: condition on focal public late position and enumerate pass-consistent hidden allocations; compare alternative preparation moves. No live files or Actions changed.

Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

```json
{
  "deals": 500,
  "eligible": 360,
  "rows": {
    "4+/baseline": {
      "n": 287,
      "wins": 188,
      "pips": 471,
      "turns": 6855,
      "blocks": 0,
      "minus": {
        "0": 152,
        "-10": 35,
        "-20": 1
      },
      "median": 0
    },
    "4+/hold": {
      "n": 287,
      "wins": 225,
      "pips": 349,
      "turns": 6674,
      "blocks": 5,
      "minus": {
        "0": 169,
        "-10": 53,
        "-20": 3
      },
      "gains": 51,
      "losses": 14,
      "median": 0
    },
    "0-3/baseline": {
      "n": 73,
      "wins": 57,
      "pips": 79,
      "turns": 1702,
      "blocks": 0,
      "minus": {
        "0": 46,
        "-10": 11
      },
      "median": 0
    },
    "0-3/hold": {
      "n": 73,
      "wins": 63,
      "pips": 52,
      "turns": 1650,
      "blocks": 0,
      "minus": {
        "0": 46,
        "-10": 16,
        "-30": 1
      },
      "gains": 8,
      "losses": 2,
      "median": 0
    }
  },
  "witnesses": [
    {
      "seed": 67900101,
      "p": 2,
      "mode": "hold",
      "initial": [
        [
          [
            2,
            3
          ],
          [
            0,
            4
          ],
          [
            3,
            4
          ],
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
            3
          ],
          [
            0,
            5
          ],
          [
            5,
            6
          ],
          [
            4,
            5
          ]
        ],
        [
          [
            1,
            2
          ],
          [
            3,
            6
          ],
          [
            5,
            5
          ],
          [
            3,
            3
          ],
          [
            0,
            2
          ],
          [
            1,
            3
          ],
          [
            4,
            4
          ],
          [
            4,
            6
          ],
          [
            2,
            5
          ]
        ],
        [
          [
            6,
            6
          ],
          [
            2,
            2
          ],
          [
            2,
            4
          ],
          [
            0,
            1
          ],
          [
            0,
            0
          ],
          [
            1,
            5
          ],
          [
            3,
            5
          ],
          [
            1,
            4
          ],
          [
            1,
            6
          ]
        ]
      ],
      "trace": [
        {
          "player": 1,
          "hand": [
            [
              1,
              2
            ],
            [
              3,
              6
            ],
            [
              5,
              5
            ],
            [
              3,
              3
            ],
            [
              0,
              2
            ],
            [
              1,
              3
            ],
            [
              4,
              4
            ],
            [
              4,
              6
            ],
            [
              2,
              5
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 5,
            "side": "up",
            "tile": [
              1,
              3
            ],
            "from": 1,
            "to": 3
          }
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              2,
              4
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ],
            [
              1,
              5
            ],
            [
              3,
              5
            ],
            [
              1,
              4
            ],
            [
              1,
              6
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 3
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 8,
            "side": "left",
            "tile": [
              1,
              6
            ],
            "from": 1,
            "to": 6
          }
        },
        {
          "player": 1,
          "hand": [
            [
              1,
              2
            ],
            [
              3,
              6
            ],
            [
              5,
              5
            ],
            [
              3,
              3
            ],
            [
              0,
              2
            ],
            [
              4,
              4
            ],
            [
              4,
              6
            ],
            [
              2,
              5
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 3
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "double-sequence",
            "sequence": [
              {
                "handIndex": 3,
                "tile": [
                  3,
                  3
                ],
                "number": 3,
                "sides": [
                  "up"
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
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              2,
              4
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ],
            [
              1,
              5
            ],
            [
              3,
              5
            ],
            [
              1,
              4
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 3
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 6,
            "side": "up",
            "tile": [
              3,
              5
            ],
            "from": 3,
            "to": 5
          }
        },
        {
          "player": 1,
          "hand": [
            [
              1,
              2
            ],
            [
              3,
              6
            ],
            [
              5,
              5
            ],
            [
              0,
              2
            ],
            [
              4,
              4
            ],
            [
              4,
              6
            ],
            [
              2,
              5
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 5
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "double-sequence",
            "sequence": [
              {
                "handIndex": 2,
                "tile": [
                  5,
                  5
                ],
                "number": 5,
                "sides": [
                  "up"
                ]
              }
            ],
            "tiles": [
              [
                5,
                5
              ]
            ],
            "numbers": [
              5
            ]
          }
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              2,
              4
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ],
            [
              1,
              5
            ],
            [
              1,
              4
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 5
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 5,
            "side": "up",
            "tile": [
              1,
              5
            ],
            "from": 5,
            "to": 1
          }
        },
        {
          "player": 1,
          "hand": [
            [
              1,
              2
            ],
            [
              3,
              6
            ],
            [
              0,
              2
            ],
            [
              4,
              4
            ],
            [
              4,
              6
            ],
            [
              2,
              5
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 0,
            "side": "up",
            "tile": [
              1,
              2
            ],
            "from": 1,
            "to": 2
          }
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              2,
              4
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ],
            [
              1,
              4
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 2
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 1
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "single",
            "handIndex": 5,
            "side": "right",
            "tile": [
              1,
              4
            ],
            "from": 1,
            "to": 4
          }
        },
        {
          "player": 1,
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
              4,
              4
            ],
            [
              4,
              6
            ],
            [
              2,
              5
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 2
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 4
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "double-sequence",
            "sequence": [
              {
                "handIndex": 2,
                "tile": [
                  4,
                  4
                ],
                "number": 4,
                "sides": [
                  "right"
                ]
              }
            ],
            "tiles": [
              [
                4,
                4
              ]
            ],
            "numbers": [
              4
            ]
          }
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              2,
              4
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 2
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 4
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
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
        },
        {
          "player": 2,
          "hand": [
            [
              6,
              6
            ],
            [
              2,
              2
            ],
            [
              0,
              1
            ],
            [
              0,
              0
            ]
          ],
          "ends": [
            {
              "active": true,
              "end": 2
            },
            {
              "active": true,
              "end": 6
            },
            {
              "active": true,
              "end": 2
            },
            {
              "active": true,
              "end": 1
            }
          ],
          "action": {
            "type": "mixed-finish",
            "handIndex": 2,
            "side": "down",
            "tile": [
              0,
              1
            ],
            "from": 1,
            "to": 0,
            "sequence": [
              {
                "handIndex": 0,
                "tile": [
                  6,
                  6
                ],
                "number": 6,
                "sides": [
                  "left"
                ]
              },
              {
                "handIndex": 0,
                "tile": [
                  2,
                  2
                ],
                "number": 2,
                "sides": [
                  "up",
                  "right"
                ]
              },
              {
                "handIndex": 0,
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
                1
              ],
              [
                6,
                6
              ],
              [
                2,
                2
              ],
              [
                0,
                0
              ]
            ],
            "numbers": [
              6,
              2,
              0
            ],
            "finishDoubles": [
              [
                6,
                6
              ],
              [
                2,
                2
              ],
              [
                0,
                0
              ]
            ]
          }
        }
      ]
    }
  ]
}
```

Reproduce from simulator directory:
```js
function experiment(require){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');const z={deals:500,eligible:0,rows:{},witnesses:[]};for(let seed=67900000;seed<67900500;seed++){const s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let p=0;p<3;p++){const ds=s.hands[p].filter(t=>t[0]===t[1]);if(ds.length!==3)continue;z.eligible++;const links=s.hands[p].filter(t=>t[0]!==t[1]&&t.some(n=>ds.some(d=>d[0]===n))).length;const group=links>=4?'4+':'0-3';const wins=[];for(const mode of ['baseline','hold']){const trace=[];const out=r.runRound(s,(o,t)=>{const base=st.chooseBy(t.currentPlayer===p?'moderate-double-hold-orbit-v1':'fast-doubles-orbit-v1',o,{seed,state:t});const log=a=>{trace.push({player:t.currentPlayer,hand:o.hand,ends:e.SIDES.map(k=>t.branchState.branches[k]),action:a});return a};if(t.currentPlayer!==p||mode==='baseline')return log(base);const fin=o.actions.find(a=>(a.type==='single'?[a.tile]:a.tiles).length===o.hand.length);if(fin)return log(fin);if(o.hand.filter(x=>x[0]===x[1]).length<2)return log(base);const singles=o.actions.filter(a=>a.type==='single');return log(singles.length?st.chooseBy('moderate-double-hold-orbit-v1',{...o,actions:singles},{seed,state:t}):base);});const k=group+'/'+mode,m=z.rows[k]??={n:0,wins:0,pips:0,remainders:[],turns:0,blocks:0,minus:{}};const win=out.outcome.kind==='finish'&&out.outcome.playerIndex===p;wins.push(+win);if(win&&out.outcome.minus===-30)z.witnesses.push({seed,p,mode,initial:s.hands,trace});m.n++;m.wins+=+win;const pip=e.pipSum(out.hands[p]);m.pips+=pip;m.remainders.push(pip);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(win)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}const m=z.rows[group+'/hold'];m.gains=(m.gains||0)+ +(wins[1]>wins[0]);m.losses=(m.losses||0)+ +(wins[1]<wins[0]);}}for(const m of Object.values(z.rows)){m.remainders.sort((a,b)=>a-b);m.median=(m.remainders[Math.floor((m.n-1)/2)]+m.remainders[Math.floor(m.n/2)])/2;delete m.remainders;}return z}
console.log(experiment(require));
```

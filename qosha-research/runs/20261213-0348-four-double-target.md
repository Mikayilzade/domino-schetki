# 2026-12-13 03:48 Asia/Baku — targeted four-double mixed finish search

Engine qosha-research-0.5.3 / qosa-1.0.0; global opening provisional. Executed actual connector-fetched engine, initializer, turn-kernel, dispatcher and round-driver in V8 CommonJS adapter, not native gates. Later-round convention previousWinnerIndex=seed%3. Screen seeds 61250000..61299999 inclusive, retain only initialized deals with a seat holding at least four doubles; target first such seat, prefer ordinary moves then shortest double sequence; other seats random legal. Stop at first witness. This is a biased reachability diagnostic, not a frequency or strategy estimate. Block allocation and loneZero unresolved. No new matched strategy rounds; previous reported subtotal 15,216 separate from diagnostics and historical baseline. Win, remainder, median, length, block, double value and regret not estimated.

Result:
```json
{
  "attempts": 16824,
  "deals": 3779,
  "positions": 94919,
  "checks": 24,
  "witness": {
    "seed": 61266823,
    "turn": 14,
    "p": 2,
    "hand": [
      [
        1,
        6
      ],
      [
        0,
        0
      ],
      [
        3,
        3
      ],
      [
        6,
        6
      ],
      [
        5,
        5
      ]
    ],
    "branches": {
      "center": [
        1,
        1
      ],
      "branches": {
        "up": {
          "active": true,
          "end": 1
        },
        "left": {
          "active": true,
          "end": 5
        },
        "right": {
          "active": true,
          "end": 3
        },
        "down": {
          "active": true,
          "end": 0
        }
      }
    },
    "opened": [
      1,
      4,
      2
    ],
    "action": {
      "type": "mixed-finish",
      "handIndex": 0,
      "side": "up",
      "tile": [
        1,
        6
      ],
      "from": 1,
      "to": 6,
      "sequence": [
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
        },
        {
          "handIndex": 0,
          "tile": [
            3,
            3
          ],
          "number": 3,
          "sides": [
            "right"
          ]
        },
        {
          "handIndex": 0,
          "tile": [
            6,
            6
          ],
          "number": 6,
          "sides": [
            "up"
          ]
        },
        {
          "handIndex": 0,
          "tile": [
            5,
            5
          ],
          "number": 5,
          "sides": [
            "left"
          ]
        }
      ],
      "tiles": [
        [
          1,
          6
        ],
        [
          0,
          0
        ],
        [
          3,
          3
        ],
        [
          6,
          6
        ],
        [
          5,
          5
        ]
      ],
      "numbers": [
        0,
        3,
        6,
        5
      ],
      "finishDoubles": [
        [
          0,
          0
        ],
        [
          3,
          3
        ],
        [
          6,
          6
        ],
        [
          5,
          5
        ]
      ]
    },
    "trace": [
      {
        "type": "single",
        "handIndex": 7,
        "side": "right",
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
        "side": "down",
        "tile": [
          0,
          1
        ],
        "from": 1,
        "to": 0
      },
      null,
      null,
      {
        "type": "single",
        "handIndex": 4,
        "side": "left",
        "tile": [
          1,
          5
        ],
        "from": 1,
        "to": 5
      },
      null,
      null,
      {
        "type": "double-sequence",
        "sequence": [
          {
            "handIndex": 0,
            "tile": [
              4,
              4
            ],
            "number": 4,
            "sides": [
              "up"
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
      },
      {
        "type": "single",
        "handIndex": 5,
        "side": "up",
        "tile": [
          2,
          4
        ],
        "from": 4,
        "to": 2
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
      null,
      null
    ]
  },
  "eligible": 3779
}
```

Next: replay witness and test all 24 branch permutations; compare alternative branch model. Native gates still outstanding. No live PWA or Actions changes.

Reproduction (save as JS under simulator and run with Node):
```js
function search(e,d,rd,init){
let out={attempts:0,deals:0,positions:0,checks:0,witness:null,eligible:0};
for(let seed=61250000;seed<61300000;seed++){
out.attempts++;let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});
let target=s.hands.findIndex(h=>h.filter(t=>t[0]===t[1]).length>=4);if(target<0)continue;out.eligible++;out.deals++;
let z=e.mixSeed32(seed^71921)||1,trace=[];
while(!s.outcome&&s.turns<200){
out.positions++;let p=s.currentPlayer,h=s.hands[p],opts=d.turnOptions(s.branchState,s.openingState,h,s.stock);
let rare=opts.actions.filter(a=>a.type==='mixed-finish'&&a.numbers.length===4);
if(rare.length){for(const a of rare){let n=rd.stepRound(s,()=>a);if(n.outcome?.minus!==-40||n.outcome.playerIndex!==p||n.hands[p].length)throw Error('bad finish');out.checks++}out.witness={seed,turn:s.turns,p,hand:h,branches:s.branchState,opened:[...s.openingState.openedNumbers],action:rare[0],trace};return out}
z^=z<<13;z^=z>>>17;z^=z<<5;let u=(z>>>0)/4294967296,choice=null;
if(opts.actions.length){let pool=opts.actions;if(p===target){let ordinary=pool.filter(a=>a.type==='single'||a.type==='mixed-finish');if(ordinary.length)pool=ordinary;else{let min=Math.min(...pool.map(a=>a.numbers?.length||0));pool=pool.filter(a=>(a.numbers?.length||0)===min)}}choice=pool[Math.floor(u*pool.length)]}
trace.push(choice);s=rd.stepRound(s,()=>choice);
}if(!s.outcome)throw Error('limit');
}return out}
console.log(JSON.stringify(search(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'))));
```

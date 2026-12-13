# 2026-12-13 05:53 Asia/Baku — fixed-trace alternative unlock audit

Engine qosha-research-0.5.3 / qosa-1.0.0; pinned source c4442fcc80359c55086e167af623b1925f1e3ac0. One previously discovered seed 61266823, previousWinnerIndex=seed%3; targeted hold policy and random legal opponents as prior witness. Zero new independent deals or strategy samples; recent strategy subtotal 15,216, legacy 180,000 separate. Actual isolated V8 execution of five fetched modules. Native gates not run; block allocation and loneZero unresolved. Alternative models are diagnostic assumptions: per-side persistent number unlock, all currently matching sides or first/last matching side. Fixed global trace only, not independent alternative-policy replay; alternative forced mixed-finish legality is not exhaustively checked. No new strategy metrics. Next: run alternative model independently on same seed and compare terminal outcomes, then native validation gates.

Result:
```json
{
  "seed": 61266823,
  "target": 2,
  "outcome": {
    "kind": "finish",
    "playerIndex": 2,
    "minus": -40,
    "remainders": [
      47,
      47,
      0
    ]
  },
  "trace": [
    {
      "turn": 1,
      "p": 1,
      "ends": {
        "up": 4,
        "left": 1,
        "right": 1,
        "down": 1
      },
      "choice": {
        "type": "single",
        "handIndex": 7,
        "side": "right",
        "tile": [
          1,
          3
        ],
        "from": 1,
        "to": 3
      }
    },
    {
      "turn": 2,
      "p": 2,
      "ends": {
        "up": 4,
        "left": 1,
        "right": 3,
        "down": 1
      },
      "choice": {
        "type": "single",
        "handIndex": 1,
        "side": "down",
        "tile": [
          0,
          1
        ],
        "from": 1,
        "to": 0
      }
    },
    {
      "turn": 3,
      "p": 0,
      "ends": {
        "up": 4,
        "left": 1,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 4,
      "p": 1,
      "ends": {
        "up": 4,
        "left": 1,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 5,
      "p": 2,
      "ends": {
        "up": 4,
        "left": 1,
        "right": 3,
        "down": 0
      },
      "choice": {
        "type": "single",
        "handIndex": 4,
        "side": "left",
        "tile": [
          1,
          5
        ],
        "from": 1,
        "to": 5
      }
    },
    {
      "turn": 6,
      "p": 0,
      "ends": {
        "up": 4,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 7,
      "p": 1,
      "ends": {
        "up": 4,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 8,
      "p": 2,
      "ends": {
        "up": 4,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": {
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
      }
    },
    {
      "turn": 9,
      "p": 0,
      "ends": {
        "up": 4,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": {
        "type": "single",
        "handIndex": 5,
        "side": "up",
        "tile": [
          2,
          4
        ],
        "from": 4,
        "to": 2
      }
    },
    {
      "turn": 10,
      "p": 1,
      "ends": {
        "up": 2,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": {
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
      }
    },
    {
      "turn": 11,
      "p": 2,
      "ends": {
        "up": 2,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": {
        "type": "single",
        "handIndex": 3,
        "side": "up",
        "tile": [
          1,
          2
        ],
        "from": 2,
        "to": 1
      }
    },
    {
      "turn": 12,
      "p": 0,
      "ends": {
        "up": 1,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 13,
      "p": 1,
      "ends": {
        "up": 1,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": null
    },
    {
      "turn": 14,
      "p": 2,
      "ends": {
        "up": 1,
        "left": 5,
        "right": 3,
        "down": 0
      },
      "choice": {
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
      }
    }
  ],
  "alternatives": {
    "currentAll": "trace accepted",
    "localFirst": "trace accepted",
    "localLast": "trace accepted"
  }
}
```

Reproduction from simulator directory:
```js
function audit(e,d,rd,init){
const seed=61266823;let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),target=s.hands.findIndex(h=>h.filter(t=>t[0]===t[1]).length>=4),z=e.mixSeed32(seed^71921)||1;
const sides=e.SIDES, modes=["currentAll","localFirst","localLast"], states=Object.fromEntries(modes.map(m=>[m,{opened:Object.fromEntries(sides.map(x=>[x,new Set([1])])),failure:null}]));
const trace=[];
while(s.turns<=14&&!s.outcome){const p=s.currentPlayer,opts=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);z^=z<<13;z^=z>>>17;z^=z<<5;let u=(z>>>0)/4294967296,choice=null;if(s.turns===14){choice=opts.actions.find(a=>a.type==="mixed-finish"&&a.numbers.length===4);if(!choice)throw Error("missing witness")}else if(opts.actions.length){let pool=opts.actions;if(p===target){let ordinary=pool.filter(a=>a.type==="single"||a.type==="mixed-finish");if(ordinary.length)pool=ordinary;else{let min=Math.min(...pool.map(a=>a.numbers?.length||0));pool=pool.filter(a=>(a.numbers?.length||0)===min)}}choice=pool[Math.floor(u*pool.length)]}
const ends=Object.fromEntries(sides.map(x=>[x,s.branchState.branches[x].end]));trace.push({turn:s.turns,p,ends,choice});
for(const mode of modes){const a=states[mode];if(a.failure)continue;const fail=reason=>a.failure={turn:s.turns,p,reason,ends,choice};if(!choice){const legal=s.hands[p].some(([x,y])=>sides.some(k=>x===y?ends[k]===x&&!s.openingState.openedNumbers.has(x):a.opened[k].has(ends[k])&&(ends[k]===x||ends[k]===y)));if(legal)fail("pass despite alternative legal move");continue}const next={...ends};if(choice.type!=="double-sequence"){if(!a.opened[choice.side].has(choice.from)){fail("ordinary placement on locked side");continue}next[choice.side]=choice.to}for(const n of choice.numbers||[]){let matching=sides.filter(k=>next[k]===n);if(!matching.length){fail("double without matching end");break}if(mode==="localFirst")matching=matching.slice(0,1);if(mode==="localLast")matching=matching.slice(-1);for(const k of matching)a.opened[k].add(n)}}
s=rd.stepRound(s,()=>choice)}
return {seed,target,outcome:s.outcome,trace,alternatives:Object.fromEntries(modes.map(m=>[m,states[m].failure||"trace accepted"]))}}
console.log(JSON.stringify(audit(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'))));
```

'use strict';
// 2026-12-21 17:51 Asia/Baku; engine 0.5.3 / qosa-1.0.0. Provisional global-ever-open.
// 2000 new baseline deals; first qualifying position per deal; full-information adversarial two-reply tree, not public guarantee.
// No native gates, block allocation or hidden-world posterior. Next: pass-conditioned allocations for qualifying positions.
function experiment(req,start=62117500,count=2000){const e=req("./engine"),d=req("./turn-dispatcher"),r=req("./round-driver"),i=req("./initializer"),st=req("./strategy-runner");let z={deals:count,positions:0,byD:{},examples:[],rounds:0,minus:{}};for(let seed=start;seed<start+count;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let seen=false;while(!s.outcome&&s.turns<200){let p=s.currentPlayer; s=r.stepRound(s,(o,t)=>{let base=st.chooseBy("moderate-double-hold-orbit-v1",o,{seed,turns:t.turns,player:p,state:t});let ds=o.hand.filter(x=>x[0]===x[1]).length;if(seen||ds<2||o.hand.length!==ds+2||o.actions.some(a=>a.tiles?.length===o.hand.length))return base;let candidates=o.actions.filter(a=>a.type==="single").filter(a=>{let v=d.applyTurn(t.branchState,t.openingState,o.hand,o.stock,a);return d.actionsForHand(v.branchState,v.openingState,v.hand).some(b=>b.type==="mixed-finish")});if(!candidates.length)return base;seen=true;z.positions++;let g=z.byD[ds]??={positions:0,actions:0,forced:0,possible:0,leaves:0};g.positions++;for(let a of candidates){g.actions++;let root=r.stepRound(t,()=>a),yes=0,no=0;function visit(v){if(v.outcome){no++;return}if(v.currentPlayer===p){let ok=d.actionsForHand(v.branchState,v.openingState,v.hands[p]).some(b=>b.type==="mixed-finish");if(ok)yes++;else no++;return}let opts=d.turnOptions(v.branchState,v.openingState,v.hands[v.currentPlayer],v.stock);for(let b of opts.actions.length?opts.actions:[null])visit(r.stepRound(v,()=>b))}visit(root);g.leaves+=yes+no;g.forced+=+(no===0);g.possible+=+(yes>0);if(z.examples.length<8)z.examples.push({seed,ds,hand:o.hand,ends:t.branchState.branches,action:a,yes,no});}return base});}if(s.outcome){z.rounds++;let k=s.outcome.kind==="finish"?s.outcome.minus:"block";z.minus[k]=(z.minus[k]||0)+1}}return z}
console.log(JSON.stringify(experiment(require),null,2));
/* Actual V8 output:
{
  "deals": 2000,
  "positions": 12,
  "byD": {
    "2": {
      "positions": 12,
      "actions": 25,
      "forced": 17,
      "possible": 18,
      "leaves": 40
    }
  },
  "examples": [
    {
      "seed": 62117523,
      "ds": 2,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          4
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
      "ends": {
        "up": {
          "active": true,
          "end": 3
        },
        "left": {
          "active": true,
          "end": 4
        },
        "right": {
          "active": true,
          "end": 0
        },
        "down": {
          "active": true,
          "end": 1
        }
      },
      "action": {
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
      "yes": 0,
      "no": 3
    },
    {
      "seed": 62117523,
      "ds": 2,
      "hand": [
        [
          0,
          0
        ],
        [
          0,
          4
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
      "ends": {
        "up": {
          "active": true,
          "end": 3
        },
        "left": {
          "active": true,
          "end": 4
        },
        "right": {
          "active": true,
          "end": 0
        },
        "down": {
          "active": true,
          "end": 1
        }
      },
      "action": {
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
      "yes": 2,
      "no": 3
    },
    {
      "seed": 62117584,
      "ds": 2,
      "hand": [
        [
          0,
          0
        ],
        [
          3,
          4
        ],
        [
          4,
          4
        ],
        [
          3,
          5
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 5
        },
        "left": {
          "active": true,
          "end": 4
        },
        "right": {
          "active": true,
          "end": 0
        },
        "down": {
          "active": true,
          "end": 4
        }
      },
      "action": {
        "type": "single",
        "handIndex": 3,
        "side": "up",
        "tile": [
          3,
          5
        ],
        "from": 5,
        "to": 3
      },
      "yes": 0,
      "no": 1
    },
    {
      "seed": 62117828,
      "ds": 2,
      "hand": [
        [
          0,
          6
        ],
        [
          5,
          6
        ],
        [
          0,
          0
        ],
        [
          3,
          3
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 5
        },
        "left": {
          "active": true,
          "end": 3
        },
        "right": {
          "active": true,
          "end": 2
        },
        "down": {
          "active": true,
          "end": 2
        }
      },
      "action": {
        "type": "single",
        "handIndex": 1,
        "side": "up",
        "tile": [
          5,
          6
        ],
        "from": 5,
        "to": 6
      },
      "yes": 2,
      "no": 0
    },
    {
      "seed": 62117888,
      "ds": 2,
      "hand": [
        [
          2,
          2
        ],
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
          0
        ]
      ],
      "ends": {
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
          "end": 2
        }
      },
      "action": {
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
      "yes": 0,
      "no": 1
    },
    {
      "seed": 62117888,
      "ds": 2,
      "hand": [
        [
          2,
          2
        ],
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
          0
        ]
      ],
      "ends": {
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
          "end": 2
        }
      },
      "action": {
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
      "yes": 0,
      "no": 3
    },
    {
      "seed": 62118287,
      "ds": 2,
      "hand": [
        [
          0,
          0
        ],
        [
          3,
          3
        ],
        [
          0,
          1
        ],
        [
          1,
          2
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 1
        },
        "left": {
          "active": true,
          "end": 0
        },
        "right": {
          "active": true,
          "end": 3
        },
        "down": {
          "active": true,
          "end": 1
        }
      },
      "action": {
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
      "yes": 1,
      "no": 0
    },
    {
      "seed": 62118287,
      "ds": 2,
      "hand": [
        [
          0,
          0
        ],
        [
          3,
          3
        ],
        [
          0,
          1
        ],
        [
          1,
          2
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 1
        },
        "left": {
          "active": true,
          "end": 0
        },
        "right": {
          "active": true,
          "end": 3
        },
        "down": {
          "active": true,
          "end": 1
        }
      },
      "action": {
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
      "yes": 1,
      "no": 0
    }
  ],
  "rounds": 2000,
  "minus": {
    "0": 1636,
    "-10": 346,
    "-20": 9,
    "block": 9
  }
}
*/

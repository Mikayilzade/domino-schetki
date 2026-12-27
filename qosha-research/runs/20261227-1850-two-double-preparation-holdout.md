# 2026-12-27 18:50 Asia/Baku — two-double preparation holdout

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Six GitHub modules executed in isolated V8 adapter. 1000 fresh seed prefixes 62650000..62650999, min-hand-pips, first four-tile/two-double position with ordinary legal move per deal. Filter preparation moves leaving a mixed finish on unchanged board; enumerate every labelled snapshot allocation and all legal opponent replies. No pass-history filtering; not calibrated probabilities. Native gates not executed; no full-round metrics or reconciled cumulative count. Next: remove unchanged-board filter and compare all candidate moves on matched allocations. No live files or Actions changed.

Module blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","initializer":"2fad29e516454580ec9a06115354e9866f3096e6"}

```json
{
  "deals": 1000,
  "positions": 34,
  "immediate": 13,
  "actions": 13,
  "worlds": 1666,
  "guaranteed": 7,
  "possible": 8,
  "rows": [
    {
      "seed": 62650197,
      "hand": [
        [
          2,
          2
        ],
        [
          3,
          4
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
      "ends": [
        2,
        4,
        3,
        0
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 1,
        "side": "right",
        "tile": [
          3,
          4
        ],
        "from": 3,
        "to": 4
      },
      "n": 70,
      "any": 70,
      "all": 70
    },
    {
      "seed": 62650197,
      "hand": [
        [
          2,
          2
        ],
        [
          3,
          4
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
      "ends": [
        2,
        4,
        3,
        0
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 3,
        "side": "left",
        "tile": [
          0,
          4
        ],
        "from": 4,
        "to": 0
      },
      "n": 70,
      "any": 0,
      "all": 0
    },
    {
      "seed": 62650469,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          0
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
      "ends": [
        2,
        5,
        3,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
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
      "n": 70,
      "any": 0,
      "all": 0
    },
    {
      "seed": 62650469,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          0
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
      "ends": [
        2,
        5,
        3,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 3,
        "side": "right",
        "tile": [
          2,
          3
        ],
        "from": 3,
        "to": 2
      },
      "n": 70,
      "any": 70,
      "all": 70
    },
    {
      "seed": 62650530,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          1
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
      "ends": [
        2,
        1,
        1,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 1,
        "side": "left",
        "tile": [
          0,
          1
        ],
        "from": 1,
        "to": 0
      },
      "n": 126,
      "any": 126,
      "all": 126
    },
    {
      "seed": 62650530,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          1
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
      "ends": [
        2,
        1,
        1,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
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
      "n": 126,
      "any": 126,
      "all": 126
    },
    {
      "seed": 62650530,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          1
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
      "ends": [
        2,
        1,
        1,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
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
      "n": 126,
      "any": 126,
      "all": 126
    },
    {
      "seed": 62650530,
      "hand": [
        [
          2,
          2
        ],
        [
          0,
          1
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
      "ends": [
        2,
        1,
        1,
        2
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 2,
        "side": "right",
        "tile": [
          1,
          2
        ],
        "from": 1,
        "to": 2
      },
      "n": 126,
      "any": 126,
      "all": 126
    },
    {
      "seed": 62650584,
      "hand": [
        [
          0,
          0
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
          3
        ]
      ],
      "ends": [
        2,
        0,
        4,
        3
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 1,
        "side": "up",
        "tile": [
          2,
          6
        ],
        "from": 2,
        "to": 6
      },
      "n": 126,
      "any": 96,
      "all": 0
    },
    {
      "seed": 62650584,
      "hand": [
        [
          0,
          0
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
          3
        ]
      ],
      "ends": [
        2,
        0,
        4,
        3
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 2,
        "side": "right",
        "tile": [
          3,
          4
        ],
        "from": 4,
        "to": 3
      },
      "n": 126,
      "any": 0,
      "all": 0
    },
    {
      "seed": 62650895,
      "hand": [
        [
          2,
          2
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ],
        [
          0,
          2
        ]
      ],
      "ends": [
        0,
        2,
        4,
        3
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 2,
        "side": "right",
        "tile": [
          3,
          4
        ],
        "from": 4,
        "to": 3
      },
      "n": 252,
      "any": 0,
      "all": 0
    },
    {
      "seed": 62650895,
      "hand": [
        [
          2,
          2
        ],
        [
          3,
          3
        ],
        [
          3,
          4
        ],
        [
          0,
          2
        ]
      ],
      "ends": [
        0,
        2,
        4,
        3
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
        "type": "single",
        "handIndex": 3,
        "side": "up",
        "tile": [
          0,
          2
        ],
        "from": 0,
        "to": 2
      },
      "n": 252,
      "any": 0,
      "all": 0
    },
    {
      "seed": 62650952,
      "hand": [
        [
          0,
          4
        ],
        [
          3,
          3
        ],
        [
          0,
          0
        ],
        [
          2,
          4
        ]
      ],
      "ends": [
        3,
        0,
        2,
        3
      ],
      "opening": {
        "openedNumbers": {}
      },
      "move": {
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
      "n": 126,
      "any": 126,
      "all": 126
    }
  ]
}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:1000,positions:0,immediate:0,actions:0,worlds:0,guaranteed:0,possible:0,rows:[]};for(let seed=62650000;seed<62651000;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState;if(h.length===4&&h.filter(d.isDouble).length===2){let a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');if(a.length){z.positions++;let sizes=[q.hands[(p+1)%3].length,q.hands[(p+2)%3].length],pool=[...q.hands[(p+1)%3],...q.hands[(p+2)%3]];for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(!d.mixedFinishActions(t.branchState,t.openingState,t.hand).length)continue;z.immediate++;let n=0,all=0,any=0;function visit(b,o,hands,i){if(i===2){let ok=d.mixedFinishActions(b,o,t.hand).length>0;return [ok,ok]}let actions=d.actionsForHand(b,o,hands[i]);if(!actions.length)return visit(b,o,hands,i+1);let va=false,vl=true;for(let a of actions){let v=d.applyTurn(b,o,hands[i],[],a),res=v.hand.length?visit(v.branchState,v.openingState,hands,i+1):[false,false];va||=res[0];vl&&=res[1]}return [va,vl]}function walk(j,idx){if(idx.length===sizes[0]){n++;let v=visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);any+=+v[0];all+=+v[1];return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);z.actions++;z.worlds+=n;z.guaranteed+=+(all===n);z.possible+=+(any>0);z.rows.push({seed,hand:h,ends:e.SIDES.map(s=>b.branches[s].end),opening:o,move:x,n,any,all});}break;}}q=r.stepRound(q,(opts,state)=>st.chooseBy('min-hand-pips',opts,{seed,state}));}}return z}
console.log(experiment(require));
```

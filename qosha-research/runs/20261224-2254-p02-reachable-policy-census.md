# 2026-12-24 22:54 Asia/Baku — P02 reachable policy census

Engine 0.5.3 / qosa-1.0.0, later-round 3×9, provisional global-ever-open. Matched seeds 62422000–62422999; 1000 unique deals, 2000 full rounds across two homogeneous policies. Actual six GitHub CommonJS modules executed in isolated V8; native validation gates pending. This is an incidence census, not causal focal-policy comparison. Exact predicate independently checks connector direction and active ends; every matching action replayed to verify −20. Blocks unscored. No match rank, regret, remainder or full minus distribution measured. Historical baseline separate; prior comparable uniform exploration 2000 deals/3 ready deals (two-lock-reachable-20261221-0148.js); do not pool different policies. Next: enrich discovery for pre-finish four-tile states and compare forced choices on common hidden worlds. No live files or Actions changed.

Results:
```json
{
  "fast-doubles": {
    "deals": 1000,
    "positions": 23512,
    "shapes": 1,
    "ready": 0,
    "readyDeals": 0,
    "checks": 1,
    "blocks": 64,
    "finishes": 936,
    "examples": []
  },
  "moderate-double-hold": {
    "deals": 1000,
    "positions": 23208,
    "shapes": 19,
    "ready": 7,
    "readyDeals": 7,
    "checks": 39,
    "blocks": 33,
    "finishes": 967,
    "examples": [
      {
        "seed": 62422242,
        "turn": 16,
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
            0
          ]
        ],
        "ends": [
          3,
          3,
          3,
          2
        ],
        "opened": [
          1,
          5,
          4,
          6,
          3
        ]
      },
      {
        "seed": 62422247,
        "turn": 15,
        "hand": [
          [
            0,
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
        "ends": [
          2,
          6,
          0,
          6
        ],
        "opened": [
          1,
          6,
          5,
          3,
          4
        ]
      },
      {
        "seed": 62422276,
        "turn": 20,
        "hand": [
          [
            0,
            0
          ],
          [
            2,
            2
          ],
          [
            0,
            5
          ]
        ],
        "ends": [
          5,
          0,
          2,
          2
        ],
        "opened": [
          1,
          6,
          3,
          4,
          5
        ]
      },
      {
        "seed": 62422524,
        "turn": 19,
        "hand": [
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
            2
          ]
        ],
        "ends": [
          5,
          2,
          2,
          0
        ],
        "opened": [
          1,
          6,
          5,
          4,
          3
        ]
      }
    ]
  }
}
```

Reproduce from simulator directory using Node:
```js
function experiment(require){const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');let result={};for(const policy of ['fast-doubles','moderate-double-hold']){let z=result[policy]={deals:1000,positions:0,shapes:0,ready:0,readyDeals:0,checks:0,blocks:0,finishes:0,examples:[]};for(let seed=62422000;seed<62423000;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),hit=false;while(!s.outcome&&s.turns<200){z.positions++;let p=s.currentPlayer,h=s.hands[p],ds=h.filter(t=>t[0]===t[1]).map(t=>t[0]);if(h.length===3&&ds.length===2){let t=h.find(t=>t[0]!==t[1]);if(t.filter(n=>ds.includes(n)).length===1){z.shapes++;let to=t.find(n=>ds.includes(n)),from=t.find(n=>n!==to),other=ds.find(n=>n!==to),ends=e.SIDES.filter(k=>s.branchState.branches[k].active).map(k=>s.branchState.branches[k].end),o=s.openingState.openedNumbers;let expected=ends.includes(from)&&o.has(from)&&ends.includes(other)&&ds.every(n=>!o.has(n));let a=d.mixedFinishActions(s.branchState,s.openingState,h);z.checks++;if(expected!==!!a.length)throw Error('predicate');if(expected){hit=true;z.ready++;if(z.examples.length<4)z.examples.push({seed,turn:s.turns,hand:h,ends,opened:[...o]});for(let x of a){let q=r.stepRound(s,()=>x);if(q.outcome?.minus!==-20)throw Error('minus');z.checks++}}}}s=r.stepRound(s,(opts,t)=>st.chooseBy(policy,opts,{seed,turns:t.turns,player:t.currentPlayer}));}if(!s.outcome)throw Error('limit');z.readyDeals+=+hit;z[s.outcome.kind==='block'?'blocks':'finishes']++}}return result}
console.log(experiment(require));
```

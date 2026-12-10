# Early/mid-position bounded-support pilot — 2026-12-10 06:55 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Isolated V8 CommonJS execution; native gates not run. Fresh seeds 45800000..45800039. First eligible position with both opponents >=4 stones, prior hidden-seat pass and >=2 action orbits. Exact enumeration, deterministic bounded 12-world samples per arm; ranking uses index hash, not shared world rank, so sampling noise may confound comparison. Actual allocation evaluated separately, not used to select moves; may occur in sample. Blocks no finish win, branch unlock/block allocation/loneZero provisional. No tournament; strategic subtotal 15,216, legacy 180,000 separate. Next: common fingerprint-ranked samples and larger fresh cohort, native gates priority. No live PWA or Actions changes.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","validation-gate":"a2c416a8e952c13c669bdea651dcd41bc47cb9fc","hidden-world-validation-gate":"0706d706ed4089e6e6b328fd94f9b521f701b0bb","validation-checkout-preflight":"23930d9d11330f57de2d4003ec0fd658a8c7c229"}

Results (means finish win, pips, opponent minus, remaining turns; greedy/raw/pass):
```json
{
  "deals": 40,
  "positions": 13,
  "raw": 131530,
  "compatible": 10272,
  "rollouts": 1028,
  "blocks": 4,
  "rows": [
    {
      "seed": 45800001,
      "turn": 1,
      "sizes": [
        9,
        9
      ],
      "raw": 48620,
      "compatible": 2002,
      "picks": [
        1,
        1,
        1
      ],
      "actual": [
        [
          0,
          9,
          0,
          29
        ],
        [
          0,
          9,
          0,
          29
        ],
        [
          0,
          9,
          0,
          29
        ]
      ]
    },
    {
      "seed": 45800007,
      "turn": 10,
      "sizes": [
        7,
        5
      ],
      "raw": 792,
      "compatible": 792,
      "picks": [
        5,
        4,
        4
      ],
      "actual": [
        [
          0,
          3,
          0,
          15
        ],
        [
          0,
          1,
          0,
          15
        ],
        [
          0,
          1,
          0,
          15
        ]
      ]
    },
    {
      "seed": 45800010,
      "turn": 10,
      "sizes": [
        6,
        6
      ],
      "raw": 924,
      "compatible": 84,
      "picks": [
        2,
        1,
        2
      ],
      "actual": [
        [
          0,
          7,
          0,
          18
        ],
        [
          0,
          7,
          0,
          20
        ],
        [
          0,
          7,
          0,
          18
        ]
      ]
    },
    {
      "seed": 45800012,
      "turn": 3,
      "sizes": [
        8,
        9
      ],
      "raw": 24310,
      "compatible": 715,
      "picks": [
        1,
        1,
        0
      ],
      "actual": [
        [
          0,
          5,
          0,
          23
        ],
        [
          0,
          5,
          0,
          23
        ],
        [
          1,
          0,
          0,
          19
        ]
      ]
    },
    {
      "seed": 45800014,
      "turn": 15,
      "sizes": [
        4,
        5
      ],
      "raw": 126,
      "compatible": 56,
      "picks": [
        3,
        0,
        0
      ],
      "actual": [
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ]
      ]
    },
    {
      "seed": 45800016,
      "turn": 12,
      "sizes": [
        4,
        6
      ],
      "raw": 210,
      "compatible": 84,
      "picks": [
        0,
        0,
        1
      ],
      "actual": [
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ]
      ]
    },
    {
      "seed": 45800020,
      "turn": 10,
      "sizes": [
        6,
        6
      ],
      "raw": 924,
      "compatible": 924,
      "picks": [
        0,
        0,
        0
      ],
      "actual": [
        [
          1,
          0,
          0,
          16
        ],
        [
          1,
          0,
          0,
          16
        ],
        [
          1,
          0,
          0,
          16
        ]
      ]
    },
    {
      "seed": 45800022,
      "turn": 8,
      "sizes": [
        6,
        7
      ],
      "raw": 1716,
      "compatible": 120,
      "picks": [
        0,
        1,
        1
      ],
      "actual": [
        [
          1,
          0,
          0,
          16
        ],
        [
          1,
          0,
          0,
          16
        ],
        [
          1,
          0,
          0,
          16
        ]
      ]
    },
    {
      "seed": 45800030,
      "turn": 8,
      "sizes": [
        6,
        7
      ],
      "raw": 1716,
      "compatible": 120,
      "picks": [
        0,
        3,
        1
      ],
      "actual": [
        [
          0,
          5,
          0,
          20
        ],
        [
          0,
          5,
          0,
          26
        ],
        [
          1,
          0,
          0,
          19
        ]
      ]
    },
    {
      "seed": 45800031,
      "turn": 1,
      "sizes": [
        9,
        9
      ],
      "raw": 48620,
      "compatible": 5005,
      "picks": [
        2,
        0,
        0
      ],
      "actual": [
        [
          1,
          0,
          0,
          25
        ],
        [
          1,
          0,
          0,
          25
        ],
        [
          1,
          0,
          0,
          25
        ]
      ]
    },
    {
      "seed": 45800035,
      "turn": 7,
      "sizes": [
        7,
        7
      ],
      "raw": 3432,
      "compatible": 330,
      "picks": [
        0,
        0,
        0
      ],
      "actual": [
        [
          1,
          0,
          0,
          19
        ],
        [
          1,
          0,
          0,
          19
        ],
        [
          1,
          0,
          0,
          19
        ]
      ]
    },
    {
      "seed": 45800036,
      "turn": 14,
      "sizes": [
        4,
        4
      ],
      "raw": 70,
      "compatible": 5,
      "picks": [
        3,
        1,
        1
      ],
      "actual": [
        [
          0,
          5,
          0,
          11
        ],
        [
          0,
          5,
          0,
          11
        ],
        [
          0,
          5,
          0,
          11
        ]
      ]
    },
    {
      "seed": 45800039,
      "turn": 16,
      "sizes": [
        4,
        4
      ],
      "raw": 70,
      "compatible": 35,
      "picks": [
        0,
        0,
        0
      ],
      "actual": [
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ],
        [
          1,
          0,
          0,
          10
        ]
      ]
    }
  ],
  "means": [
    [
      0.5384615384615384,
      2.6153846153846154,
      0,
      17.076923076923077
    ],
    [
      0.5384615384615384,
      2.4615384615384617,
      0,
      17.692307692307693
    ],
    [
      0.6923076923076923,
      1.6923076923076923,
      0,
      16.692307692307693
    ]
  ]
}
```

Reproduction: load listed modules, replace `opponents.every(n => n <= 3)` with `opponents.every(n => n >= 4)` in in-memory pass-history-conditioned-support module only; execute function below with e=engine, rd=round-driver, d=turn-dispatcher, a=hidden-world-enumeration, p=modified pass-history-conditioned-support, s=strategy-runner.
```js
()=>{
const rows=[],pol=["min-hand-pips-orbit-v1","fast-doubles-orbit-v1","moderate-double-hold-orbit-v1"];let rollouts=0,raw=0,compatible=0,blocks=0;
for(let seed=45800000;seed<45800040;seed++){
 const round=p.simulateSeed(seed), snap=round.eligible.find(x=>new Set(d.turnOptions(x.state.branchState,x.state.openingState,x.state.hands[x.state.currentPlayer],[]).actions.map(y=>s.orbitKey(y,x.state))).size>=2);if(!snap)continue;
 const st=snap.state,f=st.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...st.hands[f]].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),sizes=seats.map(i=>st.hands[i].length);
 const opts=d.turnOptions(st.branchState,st.openingState,st.hands[f],[]),groups=new Map();for(const x of opts.actions)groups.set(s.orbitKey(x,st),x);const candidates=[...groups].sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
 const passes=snap.passHistory.filter(x=>x.player!==f),ok=w=>passes.every(q=>!p.passTimeHand(w.hiddenHands[seats.indexOf(q.player)],q,snap.playedEvents).hand.some(t=>q.forbiddenGlobal.includes(e.tileKey(t))));
 const actual={hiddenHands:seats.map(i=>st.hands[i]),stock:[]};if(!ok(actual))throw Error("actual excluded");
 const all=a.enumerateAllocations({pool,hiddenHandSizes:sizes,stockSize:0},{maxWorlds:50000}),good=all.filter(ok);raw+=all.length;compatible+=good.length;
 const sample=(xs)=>xs.map((w,i)=>({w,h:e.mixSeed32((seed^i^0x76543210)>>>0)})).sort((a,b)=>a.h-b.h).slice(0,12).map(x=>x.w);
 const cache=new Map(),evalOne=(w,j)=>{const k=a.allocationFingerprint(w)+"|"+j;if(cache.has(k))return cache.get(k);const b=rd.cloneRoundState(st);seats.forEach((i,z)=>b.hands[i]=w.hiddenHands[z].map(t=>t.slice()).sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b))));let out=rd.stepRound(b,()=>candidates[j]);out=rd.runRound(out,(o,x)=>s.chooseBy(pol[(x.currentPlayer-f+3)%3],o,{state:x,seed,turns:x.turns,player:x.currentPlayer}),{maxTurns:100});if(out.outcome.kind==="unresolved")throw Error("unresolved");rollouts++;blocks+=+(out.outcome.kind==="block");const v=[+(out.outcome.kind==="finish"&&out.outcome.playerIndex===f),e.pipSum(out.hands[f]),+(out.outcome.kind==="finish"&&out.outcome.playerIndex!==f&&out.outcome.minus<0),out.turns-st.turns];cache.set(k,v);return v};
 const pick=ws=>candidates.map((_,j)=>{const v=ws.map(w=>evalOne(w,j));return {j,win:v.reduce((z,x)=>z+x[0],0),pip:v.reduce((z,x)=>z+x[1],0)}}).sort((a,b)=>b.win-a.win||a.pip-b.pip||a.j-b.j)[0].j;
 const greedy=s.chooseBy(pol[0],opts,{state:st,seed,turns:st.turns,player:f}),picks=[candidates.findIndex(x=>s.orbitKey(x,st)===s.orbitKey(greedy,st)),pick(sample(all)),pick(sample(good))];rows.push({seed,turn:st.turns,sizes,raw:all.length,compatible:good.length,picks,actual:picks.map(j=>evalOne(actual,j))});
}
return {deals:40,positions:rows.length,raw,compatible,rollouts,blocks,rows,means:[0,1,2].map(j=>[0,1,2,3].map(k=>rows.reduce((z,r)=>z+r.actual[j][k],0)/rows.length))};
}
```

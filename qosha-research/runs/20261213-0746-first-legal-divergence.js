'use strict';
// 2026-12-13 07:46 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0; provisional global vs current-all. 200 new subsequent-round seeds, 3 rotations, deterministic labeled tie-break. First legal-set difference, not necessarily first actual move divergence. No stock after initialization. No block allocation or loneZero inference; native gates not run. V8 adapter. Strategic subtotal 15216 unchanged; legacy 180000 separate. Next: classify first actual divergent choice and test branch permutation invariance. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412"}
function experiment(e,r,init,strat,c,d,start=46531000,count=200){
 const original=strat.chooseBy,policies=['min-hand-pips','fast-doubles','closed-branch-control'];
 const key=a=>JSON.stringify([a.type,a.tile||null,a.from??null,a.to??null,a.numbers||[],a.side||null]);
 const choose=(name,o,ctx)=>original(name,{...o,actions:[...o.actions].sort((a,b)=>key(a).localeCompare(key(b)))},ctx);
 const out={pairs:0,identical:0,firstLegalDifference:0,firstChoiceDifference:0,firstPassDifference:0,turnSum:0,byNumber:{},examples:[],globalBlocks:0,currentBlocks:0};
 try{for(let seed=start;seed<start+count;seed++){const b=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let rotation=0;rotation<3;rotation++){out.pairs++;const ps=policies.map((_,p)=>policies[(p+rotation)%3]),ctx={seed,rotation,salt:19};let g=r.cloneRoundState(b),l=c.currentInit(b),first=false;
 while(!g.outcome&&!l.outcome&&!first){const p=g.currentPlayer,go=d.turnOptions(g.branchState,g.openingState,g.hands[p],g.stock),ga=go.actions||[],la=c.actions(l,l.hands[p]);const gs=new Set(ga.map(key)),ls=new Set(la.map(key));const missing=ga.filter(a=>!ls.has(key(a))),extra=la.filter(a=>!gs.has(key(a)));if(extra.length)throw Error('local-only action');if(missing.length){first=true;out.firstLegalDifference++;out.turnSum+=g.turns;for(const n of new Set(missing.map(a=>a.from))){out.byNumber[n]=(out.byNumber[n]||0)+1;}if(!la.length)out.firstPassDifference++;else if(key(choose(ps[p],go,{...ctx,turns:g.turns,player:p}))!==key(choose(ps[p],{...go,actions:la},{...ctx,turns:g.turns,player:p})))out.firstChoiceDifference++;if(out.examples.length<3)out.examples.push({seed,rotation,turn:g.turns,player:p,hand:g.hands[p],ends:g.branchState.branches,missing:missing.map(key),masks:Object.fromEntries(e.SIDES.map(s=>[s,[...l.openBySide[s]]]))});break;}
 g=r.stepRound(g,(o,s)=>choose(ps[p],o,{...ctx,turns:s.turns,player:p}));strat.chooseBy=choose;c.currentStep(l,ps[p],ctx);if(JSON.stringify(g.hands)!==JSON.stringify(l.hands)||JSON.stringify(g.branchState)!==JSON.stringify(l.branchState)||g.outcome?.kind!==l.outcome?.kind)throw Error('diverged without legal difference');}
 if(!first)out.identical++;strat.chooseBy=choose;const gf=r.runRound(b,(o,s)=>choose(ps[s.currentPlayer],o,{...ctx,turns:s.turns,player:s.currentPlayer})),lf=c.currentRound(b,ps,ctx);out.globalBlocks+=+(gf.outcome.kind==='block');out.currentBlocks+=+(lf.outcome.kind==='block');}}}finally{strat.chooseBy=original;}return out;
}
if(require.main===module){const p='../simulator/';console.log(JSON.stringify(experiment(...['engine','round-driver','initializer','strategy-runner','branch-current-full-round','turn-dispatcher'].map(n=>require(p+n))),null,2));}
module.exports={experiment};
/* Observed result:
{
  "pairs": 600,
  "identical": 4,
  "firstLegalDifference": 596,
  "firstChoiceDifference": 332,
  "firstPassDifference": 110,
  "turnSum": 6320,
  "byNumber": {
    "0": 14,
    "2": 34,
    "3": 64,
    "4": 107,
    "5": 160,
    "6": 246
  },
  "examples": [
    {
      "seed": 46531000,
      "rotation": 0,
      "turn": 18,
      "player": 0,
      "hand": [
        [
          1,
          4
        ],
        [
          4,
          6
        ],
        [
          0,
          3
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 2
        },
        "left": {
          "active": true,
          "end": 4
        },
        "right": {
          "active": true,
          "end": 3
        },
        "down": {
          "active": true,
          "end": 4
        }
      },
      "missing": [
        "[\"single\",[0,3],3,0,[],\"right\"]"
      ],
      "masks": {
        "up": [
          1,
          0,
          6,
          2
        ],
        "left": [
          1,
          6,
          5,
          4
        ],
        "right": [
          1,
          5
        ],
        "down": [
          1,
          3,
          2,
          4
        ]
      }
    },
    {
      "seed": 46531000,
      "rotation": 1,
      "turn": 8,
      "player": 2,
      "hand": [
        [
          1,
          5
        ],
        [
          4,
          5
        ],
        [
          3,
          6
        ],
        [
          2,
          5
        ],
        [
          3,
          4
        ],
        [
          5,
          5
        ],
        [
          3,
          5
        ]
      ],
      "ends": {
        "up": {
          "active": true,
          "end": 0
        },
        "left": {
          "active": true,
          "end": 6
        },
        "right": {
          "active": true,
          "end": 1
        },
        "down": {
          "active": true,
          "end": 6
        }
      },
      "missing": [
        "[\"single\",[3,6],6,3,[],\"down\"]"
      ],
      "masks": {
        "up": [
          1,
          0
        ],
        "left": [
          1,
          6
        ],
        "right": [
          1
        ],
        "down": [
          1,
          3,
          2
        ]
      }
    },
    {
      "seed": 46531000,
      "rotation": 2,
      "turn": 12,
      "player": 0,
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
          4,
          6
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
      "ends": {
        "up": {
          "active": true,
          "end": 0
        },
        "left": {
          "active": true,
          "end": 4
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
      "missing": [
        "[\"single\",[4,6],4,6,[],\"left\"]"
      ],
      "masks": {
        "up": [
          1
        ],
        "left": [
          1,
          6,
          5
        ],
        "right": [
          1,
          4
        ],
        "down": [
          1,
          3
        ]
      }
    }
  ],
  "globalBlocks": 20,
  "currentBlocks": 555
}
*/

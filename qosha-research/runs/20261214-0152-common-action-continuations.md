# 2026-12-14 01:52 Asia/Baku — common-action continuation at first branch divergence

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Fresh seeds 1627000..1627099, three rotations. Global-ever-open vs current-all persistent side unlock. Deterministic min-hand-pips, fast-doubles, closed-branch-control; same full-information deal and continuation policies. At first legal-set divergence, force each common labeled action, then finish both models. Blocks not wins; no block allocation or loneZero assumption. Regret is binary finish-first loss relative to best common action in each model; robust selector minimizes worst-model regret with total remainder tie-break. This is a hindsight oracle, NOT an implementable hidden-information strategy. Isolated V8 CommonJS execution, native gates not run. Correlated rotations and candidate rollouts, not independent full strategy rounds. Historical 180000 legacy separate; no reconciled all-time count. No new aggregate strategy tournament. Next: repeat with exact hidden allocations and compare robust selection using expected finish probabilities, not hindsight.

```json
{
  "deals": 100,
  "prefixes": 300,
  "divergences": 300,
  "eligible": 178,
  "rollouts": 1320,
  "commonBest": 176,
  "conflict": 2,
  "globalRegret": 3,
  "currentRegret": 36,
  "robustRegret": 2,
  "blocks": [
    16,
    626
  ],
  "minus": [
    23,
    0
  ],
  "examples": [
    {
      "seed": 1627016,
      "rotation": 0,
      "turn": 9,
      "vals": [
        {
          "key": "single:left:6::1-6",
          "v": [
            {
              "win": 0,
              "pips": 3
            },
            {
              "win": 1,
              "pips": 0
            }
          ]
        },
        {
          "key": "single:right:6::1-6",
          "v": [
            {
              "win": 0,
              "pips": 3
            },
            {
              "win": 1,
              "pips": 0
            }
          ]
        },
        {
          "key": "single:left:2::1-2",
          "v": [
            {
              "win": 0,
              "pips": 7
            },
            {
              "win": 0,
              "pips": 12
            }
          ]
        },
        {
          "key": "single:right:2::1-2",
          "v": [
            {
              "win": 0,
              "pips": 7
            },
            {
              "win": 0,
              "pips": 12
            }
          ]
        },
        {
          "key": "double-sequence:::6:",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 7
            }
          ]
        }
      ],
      "g": "double-sequence:::6:",
      "h": "single:left:6::1-6",
      "robust": "single:left:6::1-6"
    },
    {
      "seed": 1627016,
      "rotation": 1,
      "turn": 9,
      "vals": [
        {
          "key": "single:right:2::1-2",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 17
            }
          ]
        },
        {
          "key": "double-sequence:::6:",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 20
            }
          ]
        },
        {
          "key": "double-sequence:::6,3:",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 20
            }
          ]
        },
        {
          "key": "double-sequence:::3:",
          "v": [
            {
              "win": 0,
              "pips": 3
            },
            {
              "win": 1,
              "pips": 0
            }
          ]
        },
        {
          "key": "double-sequence:::3,6:",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 20
            }
          ]
        }
      ],
      "g": "double-sequence:::3,6:",
      "h": "double-sequence:::3:",
      "robust": "double-sequence:::3:"
    },
    {
      "seed": 1627062,
      "rotation": 0,
      "turn": 16,
      "vals": [
        {
          "key": "single:down:0::0-4",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 1,
              "pips": 0
            }
          ]
        },
        {
          "key": "double-sequence:::0:",
          "v": [
            {
              "win": 1,
              "pips": 0
            },
            {
              "win": 0,
              "pips": 15
            }
          ]
        }
      ],
      "g": "double-sequence:::0:",
      "h": "single:down:0::0-4",
      "robust": "single:down:0::0-4"
    }
  ]
}
```

Reproduce from simulator directory:
```js
function experiment(require,start=1627000,count=100){
const e=require('./engine'),d=require('./turn-dispatcher'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');
const key=a=>a?[a.type,a.side||'',a.to??'',(a.numbers||[]).join(','),a.tile?e.tileKey(a.tile):''].join(':'):'pass';
const policies=['min-hand-pips','fast-doubles','closed-branch-control'];const choose=st.chooseBy;
const clone=s=>({...s,branchState:e.cloneBranchState(s.branchState),hands:s.hands.map(h=>h.map(t=>[...t])),stock:s.stock.map(t=>[...t]),usedNumbers:new Set(s.usedNumbers),openBySide:Object.fromEntries(e.SIDES.map(k=>[k,new Set(s.openBySide[k])])),counters:{...s.counters}});
let z={deals:count,prefixes:0,divergences:0,eligible:0,rollouts:0,commonBest:0,conflict:0,globalRegret:0,currentRegret:0,robustRegret:0,blocks:[0,0],minus:[0,0],examples:[]};
for(let seed=start;seed<start+count;seed++)for(let rotation=0;rotation<3;rotation++){
let s=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),l=c.currentInit(s);z.prefixes++;
const ctx={seed,rotation,salt:1};const pol=p=>policies[(p+rotation)%3];
while(!s.outcome&&s.turns<200){
const p=s.currentPlayer,opts=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock),a=c.actions(l,l.hands[p]);const gk=new Set(opts.actions.map(key)),ak=new Set(a.map(key));
if(JSON.stringify(l.hands)!==JSON.stringify(s.hands)||l.currentPlayer!==p)throw Error('prefix mismatch');
if([...gk].some(k=>!ak.has(k))||[...ak].some(k=>!gk.has(k))){
z.divergences++;const common=opts.actions.filter(x=>ak.has(key(x)));if(common.length<2)break;z.eligible++;
const vals=[];
for(const root of common){
let gs=rr.stepRound(s,()=>root);gs=rr.runRound(gs,(o,t)=>choose(pol(t.currentPlayer),o,{...ctx,turns:t.turns,player:t.currentPlayer}));
let ls=clone(l);try{st.chooseBy=(n,o)=>o.actions.find(x=>key(x)===key(root));c.currentStep(ls,pol(p),ctx);}finally{st.chooseBy=choose;}
while(!ls.outcome&&ls.turns<200)c.currentStep(ls,pol(ls.currentPlayer),ctx);
if(!ls.outcome||gs.outcome.kind==='unresolved')throw Error('unresolved');
const v=[gs,ls].map((t,i)=>{z.blocks[i]+=+(t.outcome.kind==='block');z.minus[i]+=+(t.outcome.kind==='finish'&&t.outcome.playerIndex===p&&t.outcome.minus<0);return {win:+(t.outcome.kind==='finish'&&t.outcome.playerIndex===p),pips:e.pipSum(t.hands[p])};});z.rollouts+=2;vals.push({key:key(root),v});
}
const rank=i=>(a,b)=>b.v[i].win-a.v[i].win||a.v[i].pips-b.v[i].pips||a.key.localeCompare(b.key);
const g=[...vals].sort(rank(0))[0],h=[...vals].sort(rank(1))[0];
const best=[g.v[0].win,h.v[1].win];const regret=x=>Math.max(...x.v.map((v,i)=>best[i]-v.win));
const robust=[...vals].sort((a,b)=>regret(a)-regret(b)||a.v.reduce((n,v)=>n+v.pips,0)-b.v.reduce((n,v)=>n+v.pips,0)||a.key.localeCompare(b.key))[0];
z.globalRegret+=regret(g);z.currentRegret+=regret(h);z.robustRegret+=regret(robust);z.commonBest+=+(regret(robust)===0);z.conflict+=+(regret(robust)>0);if(z.examples.length<5&&regret(g)>0)z.examples.push({seed,rotation,turn:s.turns,vals,g:g.key,h:h.key,robust:robust.key});break;
}
const ga=opts.actions.length?choose(pol(p),opts,{...ctx,turns:s.turns,player:p}):null;s=rr.stepRound(s,()=>ga);c.currentStep(l,pol(p),ctx);
}
}return z;}
console.log(JSON.stringify(experiment(require),null,2));
```

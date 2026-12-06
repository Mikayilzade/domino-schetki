# 2026-12-07 03:46 Asia/Baku — starter-relative matched holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Provisional diagnostic, not validated strategy cohort. Actual fetched CommonJS modules executed in isolated V8. Native checkout DNS unavailable; formal gates not executed. Global number opening, block winner unassigned, loneZero unresolved. Default initializer follow-up held fixed; subsequent-round stock opening uses seed%3 as previous winner. Opponents both min-hand-pips-orbit-v1. Focal seat rotates relative to starter; paired arms share deal and deterministic policy. Win means empty-hand finish, not block placement. CI normal paired per offset, no pooling across offsets. Regret not measured.

{
  "start": 39100000,
  "N": 400,
  "rounds": 2400,
  "policies": [
    "min-hand-pips-orbit-v1",
    "closed-branch-control-orbit-v1"
  ],
  "strata": [
    {
      "offset": 0,
      "n": 400,
      "startD": 1.9825,
      "delta": 0.0225,
      "ci": [
        -0.02820142563482328,
        0.07320142563482328
      ],
      "arms": [
        {
          "p": "min-hand-pips-orbit-v1",
          "win": 0.4925,
          "pips": 3.39,
          "median": 1,
          "turns": 23.72,
          "block": 0.0075,
          "endD": 0.005,
          "minus": {
            "-10": 42,
            "-20": 0,
            "-30": 0,
            "-40": 0
          }
        },
        {
          "p": "closed-branch-control-orbit-v1",
          "win": 0.515,
          "pips": 3.275,
          "median": 0,
          "turns": 24.77,
          "block": 0.0075,
          "endD": 0.0075,
          "minus": {
            "-10": 48,
            "-20": 4,
            "-30": 0,
            "-40": 0
          }
        }
      ]
    },
    {
      "offset": 1,
      "n": 400,
      "startD": 2.0325,
      "delta": 0.1075,
      "ci": [
        0.05278447893317635,
        0.16221552106682363
      ],
      "arms": [
        {
          "p": "min-hand-pips-orbit-v1",
          "win": 0.28,
          "pips": 4.88,
          "median": 3,
          "turns": 23.72,
          "block": 0.0075,
          "endD": 0.015,
          "minus": {
            "-10": 16,
            "-20": 1,
            "-30": 0,
            "-40": 0
          }
        },
        {
          "p": "closed-branch-control-orbit-v1",
          "win": 0.3875,
          "pips": 3.9975,
          "median": 2,
          "turns": 24.805,
          "block": 0.0025,
          "endD": 0.02,
          "minus": {
            "-10": 46,
            "-20": 1,
            "-30": 0,
            "-40": 0
          }
        }
      ]
    },
    {
      "offset": 2,
      "n": 400,
      "startD": 1.985,
      "delta": 0.11,
      "ci": [
        0.05827340430924922,
        0.1617265956907508
      ],
      "arms": [
        {
          "p": "min-hand-pips-orbit-v1",
          "win": 0.22,
          "pips": 5.3375,
          "median": 4,
          "turns": 23.72,
          "block": 0.0075,
          "endD": 0.0225,
          "minus": {
            "-10": 23,
            "-20": 0,
            "-30": 0,
            "-40": 0
          }
        },
        {
          "p": "closed-branch-control-orbit-v1",
          "win": 0.33,
          "pips": 4.4775,
          "median": 3,
          "turns": 25.3125,
          "block": 0.005,
          "endD": 0.0275,
          "minus": {
            "-10": 47,
            "-20": 2,
            "-30": 0,
            "-40": 0
          }
        }
      ]
    }
  ]
}

Recent diagnostic subtotal from prior report 17412 + 2400 = 19812; strategic subtotal 15216 separate, legacy 180000 separate. Next: validate native checkout and test starter-relative interaction with alternate opponents; do not treat offset differences as confirmed without interaction test.

Reproduction (load engine, initializer, round-driver, strategy-runner):
```js
function experiment(e,i,r,s){const start=39100000,N=400,policies=["min-hand-pips-orbit-v1","closed-branch-control-orbit-v1"],rows=[];for(let seed=start;seed<start+N;seed++){const init=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let offset=0;offset<3;offset++){const f=(init.starter+offset)%3;const arms=policies.map(policy=>{const out=r.runRound(init,(o,t)=>s.chooseBy(t.currentPlayer===f?policy:policies[0],o,{seed,state:t,turns:t.turns,player:t.currentPlayer}));if(!["finish","block"].includes(out.outcome.kind))throw Error("unresolved");return {win:+(out.outcome.playerIndex===f),pips:e.pipSum(out.hands[f]),turns:out.turns,block:+(out.outcome.kind==="block"),minus:out.outcome.playerIndex===f?out.outcome.minus:0,endD:out.hands[f].filter(t=>t[0]===t[1]).length}});rows.push({seed,offset,startD:init.hands[f].filter(t=>t[0]===t[1]).length,arms})}}const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;return {start,N,rounds:rows.length*2,policies,strata:[0,1,2].map(offset=>{const z=rows.filter(x=>x.offset===offset);const delta=z.map(x=>x.arms[1].win-x.arms[0].win),m=mean(delta),se=Math.sqrt(mean(delta.map(x=>(x-m)**2))/(z.length-1));return {offset,n:z.length,startD:mean(z.map(x=>x.startD)),delta:m,ci:[m-1.96*se,m+1.96*se],arms:policies.map((p,j)=>{const a=z.map(x=>x.arms[j]),v=a.map(x=>x.pips).sort((a,b)=>a-b);return {p,win:mean(a.map(x=>x.win)),pips:mean(v),median:(v[199]+v[200])/2,turns:mean(a.map(x=>x.turns)),block:mean(a.map(x=>x.block)),endD:mean(a.map(x=>x.endD)),minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length]))}})}})}}
```

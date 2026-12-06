# Matched holdout against max-pip opponents

```json
{
  "timestamp": "2026-12-07T02:53:16+04:00",
  "engine": "qosha-research-0.5.3",
  "rules": "qosa-1.0.0 provisional",
  "attempts": 1000,
  "seedStart": 2612070253,
  "seedEnd": 2612071252,
  "accepted": 972,
  "rollouts": 2916,
  "opponents": "both maxpips with immediate-finish bonus, seeded tie break",
  "summary": [
    {
      "policy": "random",
      "win": 0.3220164609053498,
      "pips": 6.72119341563786,
      "median": 5,
      "turns": 24.328189300411523,
      "block": 0.030864197530864196,
      "minus": {
        "-10": 15,
        "-20": 0,
        "-30": 0,
        "-40": 0
      },
      "endingDoubles": 0.0051440329218107,
      "paired": {
        "win": [
          0,
          0,
          0
        ],
        "pips": [
          0,
          0,
          0
        ]
      }
    },
    {
      "policy": "maxpips",
      "win": 0.3281893004115226,
      "pips": 3.9794238683127574,
      "median": 3,
      "turns": 24.013374485596707,
      "block": 0.027777777777777776,
      "minus": {
        "-10": 72,
        "-20": 1,
        "-30": 0,
        "-40": 0
      },
      "endingDoubles": 0.009259259259259259,
      "paired": {
        "win": [
          0.006172839506172839,
          -0.029575225041602975,
          0.04192090405394865
        ],
        "pips": [
          -2.7417695473251027,
          -3.1719189912286154,
          -2.31162010342159
        ]
      }
    },
    {
      "policy": "keep-double",
      "win": 0.3991769547325103,
      "pips": 3.5318930041152266,
      "median": 2,
      "turns": 24.182098765432098,
      "block": 0.02880658436213992,
      "minus": {
        "-10": 96,
        "-20": 6,
        "-30": 0,
        "-40": 0
      },
      "endingDoubles": 0.01440329218106996,
      "paired": {
        "win": [
          0.07716049382716049,
          0.03978429208858232,
          0.11453669556573866
        ],
        "pips": [
          -3.1893004115226335,
          -3.6199273751384475,
          -2.7586734479068196
        ]
      }
    }
  ],
  "keepVsMaxWin": [
    0.07098765432098765,
    0.044986025093963336,
    0.09698928354801196
  ],
  "limitations": "V8 partial dependency adapter, native gates not executed; global number opening provisional; block has no winner allocation; first-round redeal requests skipped as in original runner; seat 0 only; no match scoring. Existing 800-seed runner replayed separately, not new samples.",
  "next": "Validate native gates; compare keep-double against maxpips with rotated focal seats and late-hand conditional regret."
}
```

Reproduction: original keep-double-holdout-20261204.js with the following complete modified runner (V8 executed):
```js
'use strict';
// Provisional matched-seat holdout; global number opening, no block winner allocation.
function run(e,i,r){
const start=2612070253,N=1000, rows=[], policies=['random','maxpips','keep-double'];
function rng(seed){let x=e.mixSeed32(seed)||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}}
for(let seed=start;seed<start+N;seed++){
const init=i.initializeThreePlayerRound({seed,isFirstRound:true});if(init.kind!=='ready')continue;
const row={seed,arms:[]};
for(const policy of policies){const random=[0,1,2].map(p=>rng(seed^Math.imul(p+1,0x1234567)));const out=r.runRound(init,(o,s)=>{const p=s.currentPlayer;const a=o.actions;const u=random[p]();if(p===0&&policy==='random')return a[Math.floor(u*a.length)];const effective=p===0?policy:'maxpips';const score=x=>{const tiles=x.tiles||[x.tile];return e.pipSum(tiles)+(tiles.length===o.hand.length?100:0)-(effective==='keep-double'?4*tiles.filter(t=>t[0]===t[1]).length:0)};const best=Math.max(...a.map(score));const tied=a.filter(x=>score(x)===best);return tied[Math.floor(u*tied.length)]});if(out.outcome.kind==='unresolved')throw Error('unresolved');row.arms.push({win:+(out.outcome.playerIndex===0),pips:out.outcome.remainders[0],turns:out.turns,block:+(out.outcome.kind==='block'),minus:out.outcome.playerIndex===0?out.outcome.minus:0,endingDoubles:out.hands[0].filter(t=>t[0]===t[1]).length});}
rows.push(row)}
const n=rows.length,mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const summary=policies.map((policy,j)=>{const a=rows.map(x=>x.arms[j]);const p=a.map(x=>x.pips).sort((a,b)=>a-b);const paired={};for(const k of ['win','pips']){const d=rows.map(x=>x.arms[j][k]-x.arms[0][k]),m=mean(d),se=Math.sqrt(d.reduce((s,x)=>s+(x-m)**2,0)/(n-1)/n);paired[k]=[m,m-1.96*se,m+1.96*se]}return {policy,win:mean(a.map(x=>x.win)),pips:mean(p),median:(p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2,turns:mean(a.map(x=>x.turns)),block:mean(a.map(x=>x.block)),minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),endingDoubles:mean(a.map(x=>x.endingDoubles)),paired}});
return {start,N,n,summary,rows};}
module.exports=run;
if(require.main===module)console.log(JSON.stringify(run(require('./engine'),require('./initializer'),require('./round-driver'))));

```

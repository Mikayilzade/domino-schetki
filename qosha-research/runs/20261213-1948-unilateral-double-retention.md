# 2026-12-13 19:48 Asia/Baku — unilateral double retention

Engine qosha-research-0.5.3 / qosa-1.0.0; global-ever-open provisional. 3x9, later rounds, previousWinnerIndex=seed%3. Seeds 61300000..61300599, 600 deals, three focal seats, three matched arms. Opponents always min-hand-pips. Focal retention subtracts 6 or 12 per removed double from removed pips, except immediate finish; baseline min-hand-pips. Start doubles measured after initializer. Finish wins only; blocks not assigned first place, loneZero and match scoring unresolved. V8 connector-loaded CommonJS, native gates not run. Diagnostic policy cohort separate from prior 15,216 strategy subtotal and legacy 180,000. No opponent cooperation. No hidden worlds or decision regret measured. Next: condition retention on connector counts and available branch ends rather than flat penalty; compare on same seeds and independent holdout.

```json
{
  "deals": 600,
  "rounds": 5400,
  "arms": {
    "min-hand-pips": {
      "wins": 577,
      "blocks": 69,
      "turns": 42819,
      "minus": {
        "0": 477,
        "-10": 98,
        "-20": 2,
        "-30": 0,
        "-40": 0
      },
      "startDoubles": {
        "0": {
          "n": 118,
          "wins": 9,
          "minus": 0
        },
        "1": {
          "n": 458,
          "wins": 69,
          "minus": 14
        },
        "2": {
          "n": 669,
          "wins": 212,
          "minus": 32
        },
        "3": {
          "n": 428,
          "wins": 202,
          "minus": 39
        },
        "4": {
          "n": 115,
          "wins": 74,
          "minus": 13
        },
        "5": {
          "n": 12,
          "wins": 11,
          "minus": 2
        }
      },
      "endDoubles": 28,
      "meanPips": 4.1866666666666665,
      "medianPips": 3
    },
    "hold-6": {
      "wins": 724,
      "blocks": 77,
      "turns": 43812,
      "minus": {
        "0": 531,
        "-10": 187,
        "-20": 6,
        "-30": 0,
        "-40": 0
      },
      "startDoubles": {
        "0": {
          "n": 118,
          "wins": 9,
          "minus": 0
        },
        "1": {
          "n": 458,
          "wins": 94,
          "minus": 20
        },
        "2": {
          "n": 669,
          "wins": 279,
          "minus": 71
        },
        "3": {
          "n": 428,
          "wins": 253,
          "minus": 77
        },
        "4": {
          "n": 115,
          "wins": 78,
          "minus": 23
        },
        "5": {
          "n": 12,
          "wins": 11,
          "minus": 2
        }
      },
      "endDoubles": 33,
      "meanPips": 3.562222222222222,
      "medianPips": 2
    },
    "hold-12": {
      "wins": 744,
      "blocks": 83,
      "turns": 45271,
      "minus": {
        "0": 529,
        "-10": 204,
        "-20": 10,
        "-30": 1,
        "-40": 0
      },
      "startDoubles": {
        "0": {
          "n": 118,
          "wins": 9,
          "minus": 0
        },
        "1": {
          "n": 458,
          "wins": 110,
          "minus": 22
        },
        "2": {
          "n": 669,
          "wins": 289,
          "minus": 82
        },
        "3": {
          "n": 428,
          "wins": 251,
          "minus": 84
        },
        "4": {
          "n": 115,
          "wins": 76,
          "minus": 26
        },
        "5": {
          "n": 12,
          "wins": 9,
          "minus": 1
        }
      },
      "endDoubles": 30,
      "meanPips": 3.5927777777777776,
      "medianPips": 2
    }
  }
}
```

Reproduce in simulator directory:
```js
function experiment(require,start=61300000,count=600){const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');const arms=['min-hand-pips','hold-6','hold-12'];const out={deals:count,rounds:0,arms:{}};for(const arm of arms){let z={wins:0,blocks:0,turns:0,pips:[],minus:{0:0,'-10':0,'-20':0,'-30':0,'-40':0},startDoubles:{},endDoubles:0};out.arms[arm]=z;for(let seed=start;seed<start+count;seed++){const base=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let seat=0;seat<3;seat++){let nd=base.hands[seat].filter(t=>t[0]===t[1]).length;let bucket=z.startDoubles[nd]??={n:0,wins:0,minus:0};bucket.n++;const result=r.runRound(base,(opts,s)=>{const ctx={seed,rotation:seat,turns:s.turns,player:s.currentPlayer,salt:77,state:s};if(s.currentPlayer!==seat||arm===arms[0])return st.chooseBy('min-hand-pips',opts,ctx);const fin=opts.actions.filter(a=>(a.type==='single'?1:a.tiles.length)===opts.hand.length);if(fin.length)return st.chooseBy('min-hand-pips',{...opts,actions:fin},ctx);const penalty=arm==='hold-6'?6:12;const score=a=>{const ts=a.type==='single'?[a.tile]:a.tiles;return e.pipSum(ts)-penalty*ts.filter(t=>t[0]===t[1]).length;};const max=Math.max(...opts.actions.map(score));return st.chooseBy('min-hand-pips',{...opts,actions:opts.actions.filter(a=>score(a)===max)},ctx);});if(result.outcome.kind==='unresolved')throw Error('unresolved');out.rounds++;z.turns+=result.turns;z.blocks+=+(result.outcome.kind==='block');z.pips.push(e.pipSum(result.hands[seat]));z.endDoubles+=result.hands[seat].filter(t=>t[0]===t[1]).length;if(result.outcome.kind==='finish'&&result.outcome.playerIndex===seat){z.wins++;bucket.wins++;z.minus[result.outcome.minus||0]++;bucket.minus+=+(result.outcome.minus<0);}}}z.pips.sort((a,b)=>a-b);let n=z.pips.length;z.meanPips=z.pips.reduce((a,b)=>a+b,0)/n;z.medianPips=(z.pips[n/2-1]+z.pips[n/2])/2;delete z.pips;}return out;}
console.log(JSON.stringify(experiment(require),null,2));
```

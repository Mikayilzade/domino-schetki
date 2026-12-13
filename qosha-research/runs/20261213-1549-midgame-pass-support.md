# 2026-12-13 15:49 Asia/Baku — midgame pass support

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open, 3×9, subsequent rounds, seeds 1640000–1640299, all seats min-hand-pips. Exact enumeration of current hidden hands at focal hand sizes 4–6 with prior opponent passes and multiple labeled legal actions. No stock after opening. Current-hand exclusion masks are necessary constraints, not full replay of observed choices; later-played stones are not reconstructed here. Uniform allocations, no opponent likelihood. Positions within deals correlated; no win/first-place, minus, regret or strategy improvement measured. No native validation gate; isolated V8 fetched modules. No new strategy cohort; subtotal 15216, legacy 180000 separate. Next: compare candidate rollouts on filtered and unfiltered identical worlds, with full pass-time reconstruction.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Results:
```json
{
  "deals": 300,
  "positions": 483,
  "raw": 205867,
  "accepted": 77953,
  "bySize": {
    "4": {
      "positions": 202,
      "raw": 15707,
      "accepted": 7343,
      "unique": 14
    },
    "5": {
      "positions": 152,
      "raw": 46332,
      "accepted": 20532,
      "unique": 5
    },
    "6": {
      "positions": 129,
      "raw": 143828,
      "accepted": 50078,
      "unique": 1
    }
  },
  "actualExcluded": 0
}
```

Reproduction (simulator directory):
```js
function experiment(require){const e=require('./engine'),i=require('./initializer'),d=require('./turn-dispatcher'),r=require('./round-driver'),st=require('./strategy-runner');const z={deals:300,positions:0,raw:0,accepted:0,bySize:{},actualExcluded:0};for(let seed=1640000;seed<1640300;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});const passes=[[],[],[]];if(s.openingPassed)passes[s.starter].push(new Set(e.createDoubleSixDeck().filter(t=>t[0]===1||t[1]===1).map(e.tileKey)));while(!s.outcome&&s.turns<100){const p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(s.stock.length)throw Error('stock');if(!o.actions.length){passes[p].push(new Set(e.createDoubleSixDeck().filter(t=>d.actionsForHand(s.branchState,s.openingState,[t]).length).map(e.tileKey)))}else if(s.hands[p].length>=4&&s.hands[p].length<=6&&o.actions.length>1){const a=(p+1)%3,b=(p+2)%3;if(passes[a].length+passes[b].length){const pool=[...s.hands[a],...s.hands[b]].sort((x,y)=>e.tileKey(x).localeCompare(e.tileKey(y)));const fa=new Set(passes[a].flatMap(x=>[...x])),fb=new Set(passes[b].flatMap(x=>[...x]));if(s.hands[a].some(t=>fa.has(e.tileKey(t)))||s.hands[b].some(t=>fb.has(e.tileKey(t))))throw Error('actual excluded');let raw=0,accepted=0;function rec(j,k,ok){if(k<0||k>pool.length-j)return;if(j===pool.length){raw++;accepted+=+ok;return}const t=e.tileKey(pool[j]);rec(j+1,k-1,ok&&!fa.has(t));rec(j+1,k,ok&&!fb.has(t))}rec(0,s.hands[a].length,true);const q=z.bySize[s.hands[p].length]||={positions:0,raw:0,accepted:0,unique:0};q.positions++;q.raw+=raw;q.accepted+=accepted;q.unique+=+(accepted===1);z.positions++;z.raw+=raw;z.accepted+=accepted;}}s=r.stepRound(s,opts=>st.chooseBy('min-hand-pips',opts,{seed,turns:s.turns,player:p}));}}return z}
console.log(experiment(require));
```

# 2026-12-15 17:54 Asia/Baku — minus attribution audit

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9; global-ever-open vs current-all provisional branch models. 100 new seeds 1635000..1635099, three seat rotations, 600 model rounds. Correct attribution requires finish AND negative minus AND winner identity; each negative finish contributes exactly one own and two opponent events. Verified per round and exact deterministic repeat in isolated V8 CommonJS adapter; native gates not run. No block allocation or match score. This is a fresh attribution baseline, not a rerun of earlier hidden-world experiments or proof of strategy advantage. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412"}.

Results:
```json
{
  "deals": 100,
  "rounds": 600,
  "models": {
    "global": {
      "rounds": 300,
      "blocks": 12,
      "byPolicy": {
        "min-hand-pips": {
          "n": 300,
          "finish": 82,
          "pips": 1608,
          "ownMinus": 11,
          "opponentMinus": 50,
          "minusMagnitude": 110,
          "opponentMagnitude": 520
        },
        "fast-doubles": {
          "n": 300,
          "finish": 67,
          "pips": 1741,
          "ownMinus": 3,
          "opponentMinus": 58,
          "minusMagnitude": 30,
          "opponentMagnitude": 600
        },
        "closed-branch-control": {
          "n": 300,
          "finish": 139,
          "pips": 783,
          "ownMinus": 47,
          "opponentMinus": 14,
          "minusMagnitude": 490,
          "opponentMagnitude": 140
        }
      }
    },
    "current": {
      "rounds": 300,
      "blocks": 282,
      "byPolicy": {
        "min-hand-pips": {
          "n": 300,
          "finish": 5,
          "pips": 4692,
          "ownMinus": 2,
          "opponentMinus": 2,
          "minusMagnitude": 20,
          "opponentMagnitude": 20
        },
        "fast-doubles": {
          "n": 300,
          "finish": 2,
          "pips": 5215,
          "ownMinus": 0,
          "opponentMinus": 4,
          "minusMagnitude": 0,
          "opponentMagnitude": 40
        },
        "closed-branch-control": {
          "n": 300,
          "finish": 11,
          "pips": 4336,
          "ownMinus": 2,
          "opponentMinus": 2,
          "minusMagnitude": 20,
          "opponentMagnitude": 20
        }
      }
    }
  }
}
```

Next: apply the same identity predicate to hidden-world training and held-out evaluation, reporting own and opponent magnitude separately. Earlier risk results must not be pooled. No live files or Actions changed.

Reproduction from simulator directory:
```js
function experiment(require,start=1635000,count=100){const e=require('./engine'),rr=require('./round-driver'),init=require('./initializer'),st=require('./strategy-runner'),c=require('./branch-current-full-round');const policies=['min-hand-pips','fast-doubles','closed-branch-control'];const z={deals:count,rounds:0,models:{}};for(const model of ['global','current'])z.models[model]={rounds:0,blocks:0,byPolicy:{}};for(let seed=start;seed<start+count;seed++)for(let rotation=0;rotation<3;rotation++){const base=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),ps=[0,1,2].map(p=>policies[(p+rotation)%3]),ctx={seed,rotation,salt:1};const g=rr.runRound(base,(o,s)=>st.chooseBy(ps[s.currentPlayer],o,{...ctx,turns:s.turns,player:s.currentPlayer})),l=c.currentRound(base,ps,ctx);for(const [model,s] of [['global',g],['current',l]]){const m=z.models[model];if(!['finish','block'].includes(s.outcome.kind))throw Error('unresolved');m.rounds++;z.rounds++;m.blocks+=+(s.outcome.kind==='block');let own=0,opp=0;for(let p=0;p<3;p++){const a=m.byPolicy[ps[p]]??=( {n:0,finish:0,pips:0,ownMinus:0,opponentMinus:0,minusMagnitude:0,opponentMagnitude:0});const f=s.outcome.kind==='finish',mine=f&&s.outcome.playerIndex===p,minus=f&&s.outcome.minus<0; a.n++;a.finish+=+mine;a.pips+=e.pipSum(s.hands[p]);a.ownMinus+=+(minus&&mine);a.opponentMinus+=+(minus&&!mine);a.minusMagnitude+=minus&&mine?-s.outcome.minus:0;a.opponentMagnitude+=minus&&!mine?-s.outcome.minus:0;own+=+(minus&&mine);opp+=+(minus&&!mine);}if(own!==+(s.outcome.kind==='finish'&&s.outcome.minus<0)||opp!==2*own)throw Error('minus partition');}}return z}
console.log(experiment(require));
```

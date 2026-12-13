'use strict';
// 2026-12-13 06:49 Asia/Baku. qosha-research-0.5.3 / recovered qosa-1.0.0.
// Diagnostic only: 200 subsequent-round deals, seeds 46530000..46530199, 3 rotations, 2 models.
// No random policy: removes action-index confound. Existing deterministic labeled tie-break retained.
// Current-all unlocks only sides matching at double play time, persists per side; global unlocks future arrivals too.
// No block winner, loneZero or match scoring inference. Native gates not executed; V8 CommonJS adapter.
// Five-deal pilot replay identical. No new strategic cohort; subtotal 15216, legacy 180000 separate.
// Next: side-mask-aware orbit tie-break and first-divergence classification; do not pool models.
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","branch-side-full-round":"19d9a20c64db756353e1afeb62e3ca67ba6b34f8","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","branch-current-full-round":"729ccfb3a55328a960e5a3a9a10ea3bcbb45e412"}
function experiment(e,r,init,strat,c,start=46530000,count=200){
 const original=strat.chooseBy;
 const policies=['min-hand-pips','fast-doubles','closed-branch-control'];
 const key=a=>JSON.stringify([a.type,a.tile||null,a.from??null,a.to??null,a.numbers||[],a.side||null]);
 // Common labeled action priority, independent of enumeration order or option count.
 // Branch labels deliberately retained; test is not label-invariant.
 function choose(name,opts,ctx){
  const sorted=[...opts.actions].sort((a,b)=>key(a).localeCompare(key(b)));
  return original(name,{...opts,actions:sorted},ctx);
 }
 strat.chooseBy=choose;
 const make=()=>({rounds:0,blocks:0,finishes:0,turns:0,minus:{0:0,'-10':0,'-20':0,'-30':0,'-40':0},pips:[],byPolicy:Object.fromEntries(policies.map(p=>[p,{wins:0,pips:[],startDoubles:0,endDoubles:0}]))});
 const out={global:make(),current:make(),paired:{globalFinishCurrentBlock:0,currentFinishGlobalBlock:0,bothFinishDifferent:0},futureLocked:0,passesWithGlobalOption:0};
 function record(z,s,ps,b){if(!s.outcome||s.outcome.kind==='unresolved')throw Error('unresolved');z.rounds++;z.turns+=s.turns;const f=s.outcome.kind==='finish';z.finishes+=+f;z.blocks+=+!f;if(f)z.minus[s.outcome.minus]++;for(let p=0;p<3;p++){const m=z.byPolicy[ps[p]],v=e.pipSum(s.hands[p]);z.pips.push(v);m.pips.push(v);m.wins+=+(f&&s.outcome.playerIndex===p);m.startDoubles+=b.hands[p].filter(t=>t[0]===t[1]).length;m.endDoubles+=s.hands[p].filter(t=>t[0]===t[1]).length;}}
 try{for(let seed=start;seed<start+count;seed++){const b=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});for(let rotation=0;rotation<3;rotation++){const ps=policies.map((_,p)=>policies[(p+rotation)%3]),ctx={seed,rotation,salt:19};const g=r.runRound(b,(o,s)=>choose(ps[s.currentPlayer],o,{...ctx,turns:s.turns,player:s.currentPlayer}));const l=c.currentRound(b,ps,ctx);record(out.global,g,ps,b);record(out.current,l,ps,b);out.futureLocked+=l.counters.futureLockedTransitions;out.passesWithGlobalOption+=l.counters.passesWithGlobalOption;const gf=g.outcome.kind==='finish',lf=l.outcome.kind==='finish';out.paired.globalFinishCurrentBlock+=+(gf&&!lf);out.paired.currentFinishGlobalBlock+=+(!gf&&lf);out.paired.bothFinishDifferent+=+(gf&&lf&&g.outcome.playerIndex!==l.outcome.playerIndex);}}}finally{strat.chooseBy=original;}
 function summarize(m){const a=m.pips.sort((x,y)=>x-y),n=a.length;m.meanPips=a.reduce((x,y)=>x+y,0)/n;m.medianPips=(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2;delete m.pips;}
 for(const z of [out.global,out.current]){summarize(z);z.meanTurns=z.turns/z.rounds;for(const m of Object.values(z.byPolicy)){summarize(m);m.finishRate=m.wins/z.rounds;}}
 return out;
}
if(require.main===module){const p='../simulator/';console.log(JSON.stringify(experiment(require(p+'engine'),require(p+'round-driver'),require(p+'initializer'),require(p+'strategy-runner'),require(p+'branch-current-full-round')),null,2));}
module.exports={experiment};
/* Observed result:
{
  "global": {
    "rounds": 600,
    "blocks": 28,
    "finishes": 572,
    "turns": 15184,
    "minus": {
      "0": 465,
      "-10": 102,
      "-20": 5,
      "-30": 0,
      "-40": 0
    },
    "byPolicy": {
      "min-hand-pips": {
        "wins": 182,
        "startDoubles": 1200,
        "endDoubles": 3,
        "meanPips": 5.368333333333333,
        "medianPips": 4,
        "finishRate": 0.30333333333333334
      },
      "fast-doubles": {
        "wins": 120,
        "startDoubles": 1200,
        "endDoubles": 1,
        "meanPips": 6.048333333333333,
        "medianPips": 5,
        "finishRate": 0.2
      },
      "closed-branch-control": {
        "wins": 270,
        "startDoubles": 1200,
        "endDoubles": 6,
        "meanPips": 2.7583333333333333,
        "medianPips": 2,
        "finishRate": 0.45
      }
    },
    "meanPips": 4.725,
    "medianPips": 3,
    "meanTurns": 25.30666666666667
  },
  "current": {
    "rounds": 600,
    "blocks": 557,
    "finishes": 43,
    "turns": 13594,
    "minus": {
      "0": 37,
      "-10": 5,
      "-20": 1,
      "-30": 0,
      "-40": 0
    },
    "byPolicy": {
      "min-hand-pips": {
        "wins": 8,
        "startDoubles": 1200,
        "endDoubles": 88,
        "meanPips": 15.6,
        "medianPips": 15,
        "finishRate": 0.013333333333333334
      },
      "fast-doubles": {
        "wins": 9,
        "startDoubles": 1200,
        "endDoubles": 88,
        "meanPips": 17.875,
        "medianPips": 18,
        "finishRate": 0.015
      },
      "closed-branch-control": {
        "wins": 26,
        "startDoubles": 1200,
        "endDoubles": 81,
        "meanPips": 15.245,
        "medianPips": 15,
        "finishRate": 0.043333333333333335
      }
    },
    "meanPips": 16.24,
    "medianPips": 16,
    "meanTurns": 22.656666666666666
  },
  "paired": {
    "globalFinishCurrentBlock": 529,
    "currentFinishGlobalBlock": 0,
    "bothFinishDifferent": 11
  },
  "futureLocked": 2296,
  "passesWithGlobalOption": 2586
}
*/

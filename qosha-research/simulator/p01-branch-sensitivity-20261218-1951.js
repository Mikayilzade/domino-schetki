'use strict';
// 2026-12-18 19:51 Asia/Baku; engine 0.5.3 / qosa-1.0.0. P01 snapshot sensitivity.
// 100 matched snapshot draws, 1200 continuations. Uniform allocation with replacement; no opening-choice likelihood.
// Both branch models provisional; adaptive coverage heuristic counts ends regardless of side-local unlock.
// No native gates, block winner, match scoring, median or regret. Not a physical guarantee.
// Source blobs: engine:82e5bd544a57683d5b4f7812beb2d4abf80da894, turn-kernel:94657896e1f8e471ceb2e9a65d1842b6102dff18, turn-dispatcher:55b0bcf3f1653c64b4e06bc95d7e917a480562a0, round-driver:fbaad78865adbddde1ea6651e6a501dc0bde3203, initializer:2fad29e516454580ec9a06115354e9866f3096e6, strategy-runner:511e02ea7b3d33c34c04457a21e3c1b82706b07c, branch-side-full-round:19d9a20c64db756353e1afeb62e3ca67ba6b34f8, branch-current-full-round:729ccfb3a55328a960e5a3a9a10ea3bcbb45e412
const experiment=function(req){const e=req('./engine'),r=req('./round-driver'),st=req('./strategy-runner'),c=req('./branch-current-full-round');const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!['1-1','1-4','1-5'].includes(e.tileKey(t)));const rows={},policies=['min-hand-pips','fast-doubles','closed-branch-control'];const original=st.chooseBy;function adaptive(o,s){const finish=o.actions.find(a=>a.type==='mixed-finish'||a.tiles?.length===o.hand.length);if(finish)return finish;const singles=o.actions.filter(a=>a.type==='single');if(!singles.length)return original('moderate-double-hold',o);function score(a){const ends=Object.entries(s.branchState.branches).map(([k,b])=>k===a.side?a.to:b.end);const covered=new Set(ends.filter(n=>o.hand.some(t=>t[0]===n&&t[1]===n))).size;return 10*covered+25*(['0-1','0-6','1-6'].includes(e.tileKey(a.tile)))+ends.filter(n=>(s.openingState?.openedNumbers||s.usedNumbers).has(n)).length;}return singles.sort((a,b)=>score(b)-score(a))[0];}
for(let seed=61590000;seed<61590100;seed++){let h=pool.slice(),x=seed;for(let j=15;j>0;j--){x=(Math.imul(x,1664525)+1013904223)>>>0;let k=Math.floor(x/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]];}for(const p of policies)for(const arm of ['adaptive','baseline'])for(const model of ['global','current']){let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h.slice(0,8),h.slice(8)],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};let out;const choose=(o,t)=>t.currentPlayer===0&&arm==='adaptive'?adaptive(o,t):original(t.currentPlayer===0?'moderate-double-hold':p,o,{seed,turns:t.turns,player:t.currentPlayer});if(model==='global')out=r.runRound(s,choose);else{out=c.currentInit(s);while(!out.outcome&&out.turns<200){st.chooseBy=(_p,o)=>choose(o,out);try{c.currentStep(out,p,{seed});}finally{st.chooseBy=original;}}}if(!out.outcome||out.outcome.kind==='unresolved')throw Error('unresolved');let k=[model,p,arm].join('/'),m=rows[k]||(rows[k]={n:0,wins:0,minus:{},blocks:0,pips:0,turns:0});m.n++;m.pips+=e.pipSum(out.hands[0]);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===0){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}}}return rows;};
console.log(JSON.stringify(experiment(require),null,2));
/* Actual V8 output:
{
  "global/min-hand-pips/adaptive": {
    "n": 100,
    "wins": 97,
    "minus": {
      "0": 34,
      "-10": 44,
      "-40": 19
    },
    "blocks": 1,
    "pips": 18,
    "turns": 1850
  },
  "current/min-hand-pips/adaptive": {
    "n": 100,
    "wins": 31,
    "minus": {
      "0": 4,
      "-40": 19,
      "-10": 8
    },
    "blocks": 69,
    "pips": 865,
    "turns": 1788
  },
  "global/min-hand-pips/baseline": {
    "n": 100,
    "wins": 81,
    "minus": {
      "0": 80,
      "-10": 1
    },
    "blocks": 0,
    "pips": 48,
    "turns": 2053
  },
  "current/min-hand-pips/baseline": {
    "n": 100,
    "wins": 15,
    "minus": {
      "0": 15
    },
    "blocks": 85,
    "pips": 658,
    "turns": 1857
  },
  "global/fast-doubles/adaptive": {
    "n": 100,
    "wins": 97,
    "minus": {
      "0": 34,
      "-10": 44,
      "-40": 19
    },
    "blocks": 1,
    "pips": 18,
    "turns": 1850
  },
  "current/fast-doubles/adaptive": {
    "n": 100,
    "wins": 31,
    "minus": {
      "0": 4,
      "-40": 19,
      "-10": 8
    },
    "blocks": 69,
    "pips": 865,
    "turns": 1788
  },
  "global/fast-doubles/baseline": {
    "n": 100,
    "wins": 85,
    "minus": {
      "0": 84,
      "-10": 1
    },
    "blocks": 0,
    "pips": 27,
    "turns": 2064
  },
  "current/fast-doubles/baseline": {
    "n": 100,
    "wins": 15,
    "minus": {
      "0": 15
    },
    "blocks": 85,
    "pips": 670,
    "turns": 1861
  },
  "global/closed-branch-control/adaptive": {
    "n": 100,
    "wins": 97,
    "minus": {
      "0": 34,
      "-10": 44,
      "-40": 19
    },
    "blocks": 1,
    "pips": 18,
    "turns": 1850
  },
  "current/closed-branch-control/adaptive": {
    "n": 100,
    "wins": 31,
    "minus": {
      "0": 4,
      "-40": 19,
      "-10": 8
    },
    "blocks": 69,
    "pips": 865,
    "turns": 1788
  },
  "global/closed-branch-control/baseline": {
    "n": 100,
    "wins": 91,
    "minus": {
      "0": 89,
      "-10": 2
    },
    "blocks": 0,
    "pips": 27,
    "turns": 2032
  },
  "current/closed-branch-control/baseline": {
    "n": 100,
    "wins": 34,
    "minus": {
      "0": 34
    },
    "blocks": 66,
    "pips": 312,
    "turns": 1966
  }
}
Next: inspect current-all failures and compare side-aware adaptive policy on disjoint seeds.
*/

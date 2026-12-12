# 2026-12-12 14:52 Asia/Baku — same-side return versus late arrival

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Exact synthetic chronological board histories; no full rounds, deals, hidden samples or strategy rollouts. No seeds or policies. Executed fetched engine.js and branch-order-history-test.js in V8 CommonJS adapter, not native gates. Both branch interpretations remain provisional. Cumulative previously reported strategy simulations 15,216 (not revalidated here); legacy cohorts separate.

Result: {
  "cases": 360,
  "checks": 2160,
  "globalOnly": 360,
  "baseline": {
    "passed": true,
    "engine": "qosa-research-0.5.3 branch-state primitives",
    "rules": "recovered qosa-1.0.0 3x9; global-ever-open and all-current-only PROVISIONAL",
    "exactHistories": 2,
    "newDeals": 0,
    "newHiddenAllocations": 0,
    "newModelRounds": 0,
    "newForcedContinuations": 0,
    "seeds": "not applicable: exact chronological fixtures",
    "strategies": "none",
    "samePlayedTiles": [
      "1-1",
      "1-2",
      "1-3",
      "2-2",
      "2-3",
      "2-4",
      "3-3"
    ],
    "sameFinalEnds": {
      "up": 4,
      "left": 2,
      "right": 1,
      "down": 1
    },
    "globalLegalCount": 8,
    "earlyCurrentLegalCount": 8,
    "lateCurrentLegalCount": 5,
    "lateOnlyCurrentForbidden": [
      "0-2",
      "2-5",
      "2-6"
    ],
    "earlyLocalOpen2Sides": [
      "up",
      "left"
    ],
    "lateLocalOpen2Sides": [
      "up"
    ],
    "checks": [
      "same final played set and branch ends",
      "both histories legal under both models",
      "global model order-invariant",
      "all-current model order-sensitive",
      "duplicate and illegal-step guards",
      "deterministic replay"
    ],
    "interpretation": "A board snapshot and played-tile set do not determine a pass mask under the all-current-only interpretation; the chronological order of 2-2 and late arrival of 2 is necessary.",
    "limitation": "Synthetic fixtures only; neither branch interpretation is authenticated by a real-game trace; no winner/minus/block result."
  }
}

All 360 pip relabelings distinguish same-side return (allowed by both models) from arrival on another side after the double was spent (global only). This isolates the permanence issue without policy or random-choice confounds. Synthetic board histories do not establish physical rules or full seat-turn reachability. No win, remainder, block, minus or regret estimates. Native gates not executed. Next: replay a real trace with a late arrival and observed subsequent ordinary move; compare against both masks, then validate full checkout. No live files changed.

Reproduce from simulator directory using Node:

```js
function audit(e,h){
const vals=[0,2,3,4,5,6];let cases=0,checks=0,globalOnly=0;const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
for(const a of vals)for(const b of vals)for(const c of vals)for(const d of vals){
 if(new Set([a,b,c,d]).size!==4)continue;
 const s=(x,y,side)=>({type:'single',tile:e.canonicalTile(x,y),side});
 const q=(number,side)=>({type:'double',number,side});
 const prefix=[s(1,a,'up'),q(a,'up'),s(a,b,'up'),q(b,'up'),s(b,c,'up'),q(c,'up')];
 const returned=[...prefix,s(c,a,'up')];
 const late=[...returned,s(1,d,'left'),q(d,'left'),s(d,a,'left')];
 const r=h.replay(late), before=h.replay(prefix), ret=h.replay(returned);
 const x=vals.find(v=>![a,b,c,d].includes(v)), tile=e.canonicalTile(a,x);
 assert(!before.canPlace(tile,'global-ever-open','up'),'not at a before return');
 assert(ret.canPlace(tile,'all-current-only','up'),'same-side return should persist');
 assert(r.canPlace(tile,'global-ever-open','up')&&r.canPlace(tile,'global-ever-open','left'),'global both');
 assert(r.canPlace(tile,'all-current-only','up')&&!r.canPlace(tile,'all-current-only','left'),'local only returning side');
 assert(r.played.size===11,'unique played tiles');
 assert(r.global.has(a)&&r.local.up.has(a)&&!r.local.left.has(a),'opening memory');
 globalOnly++;cases++;
}
return {cases,checks,globalOnly,baseline:h.test()};
}
console.log(audit(require('./engine'),require('./branch-order-history-test')));
```

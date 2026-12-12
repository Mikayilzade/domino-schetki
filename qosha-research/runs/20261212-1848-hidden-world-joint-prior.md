# 2026-12-12 18:48 Asia/Baku — joint allocation smoke oracle

Reference engine qosha-research-0.5.3; recovered qosa-1.0.0. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and both gates. Actual isolated V8 execution of fetched engine.js (82e5bd544a57683d5b4f7812beb2d4abf80da894) and hidden-world.js (3562d39f2f7803f0b7f990270b636e5cee42d049). Mocked cloneRoundState with JSON deep copy; unused decision-regret imports stubbed. Not a native gate or gameplay state: raw pre-opening 3×9+1 allocation only.

12,000 seeds 31200000..31211999. Focal seat 0 fixed to first nine canonical deck tiles, knownTiles empty; opponent sizes 9,9, stock 1. Target first hidden tile 1-3; second 1-4. Count target in seat1, seat2, stock: 5717, 5646, 637 (expected 5684.21, 5684.21, 631.58). Both targets in seat1: 2511/12000 = 20.925%, exact prior 9/19 × 8/18 = 21.0526%. All 12000 allocations passed 28-distinct-tile conservation. This tests joint allocation without replacement, not independence of seeds or actual opponent choices. No pass history. No strategies or full gameplay deals, no win/remainder/length/block/minus/regret metrics. Prior strategy subtotal 15216 per prior checkpoint, historical 180000 separate; no new strategy rounds. Native gates not executed; branch/block/loneZero remain provisional.

Reproduction (from simulator directory, native equivalent with actual clone dependency):
```js
const e=require('./engine'), h=require('./hidden-world');
const focal=e.createDoubleSixDeck().slice(0,9);
const spec={focalPlayer:0,focalHand:focal,knownTiles:[],hiddenHandSizes:[9,9,9],stockSize:1,visibleState:{currentPlayer:0,hands:[focal,[],[]],stock:[]}};
const pool=h.hiddenPool(spec);
// For isolated adapter use JSON cloneRoundState, unused regret imports stubbed.
const counts=[0,0,0];let joint=0;
for(let i=0;i<12000;i++){
 const w=h.sampleWorld(spec,31200000+i);
 const loc=t=>w.hands[1].some(x=>e.tileKey(x)===e.tileKey(t))?0:w.hands[2].some(x=>e.tileKey(x)===e.tileKey(t))?1:2;
 counts[loc(pool[0])]++;if(loc(pool[0])===0&&loc(pool[1])===0)joint++;
 if(new Set([...w.hands.flat(),...w.stock].map(e.tileKey)).size!==28)throw Error('conservation');
}
console.log(counts,joint);
```
The minimal visible state above is for the isolated adapter, not a claim that native clone accepts it. Confidence high in observed isolated allocation counts; no strategic finding. Next: execute native allocator with complete visible state and exact source dependency closure, then strict paired continuation and full gates. No live PWA or Actions modifications.

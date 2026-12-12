# 2026-12-12 22:58 Asia/Baku — exhaustive global multi-double sequence oracle

Engine reference qosha-research-0.5.3 / recovered qosa-1.0.0; engine.js blob 82e5bd544a57683d5b4f7812beb2d4abf80da894. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and gate/preflight sources. Shell GitHub DNS still fails. Executed fetched engine source in isolated V8 CommonJS adapter, not native Node gate. Primary 3×9+1 reference; synthetic branch states, not necessarily reachable. Global number opening assumed, center 1-1 already open; no block allocation or loneZero assumption used.

Results: {"states":21609,"sequences":125751,"checks":420471,"failures":[]}. Exhaustive four end values 0..6, nine selected opening masks (not all 64), all four sides active, all six noncenter doubles in synthetic hand. Expected number of nonempty ordered subsets of k distinct unopened matching numbers is sum of k!/(k-j)! for j=1..k. Checks cover count, uniqueness, legal numbers, applied opening set, unchanged branches and source opening state. No new gameplay deals, strategy rollouts or hidden worlds; seeds none (enumeration), strategies none. No win, remainder, length, block, minus, double-value or regret estimates. Recent registered strategy subtotal 15,216; historical 180,000 matched-seat rounds separate, not all-time total. Native gates remain unexecuted; physical branch semantics provisional. Next: test mixed-finish dispatcher against independently enumerated legal double subsets, then native SHA-verified checkout and gates. No live PWA or Actions changes.

Reproduction (Node, from simulator directory):

```js
function audit(e){
 let states=0,sequences=0,checks=0,failures=[];
 const hand=e.createDoubleSixDeck().filter(t=>t[0]===t[1]&&t[0]!==1);
 for(let i=0;i<2401;i++){
  const ends=Array.from({length:4},(_,j)=>Math.floor(i/7**j)%7);
  for(const mask of [0,1,3,5,10,15,21,42,63]){
   const opened=[1,...hand.filter((t,j)=>mask&(1<<j)).map(t=>t[0])];
   const b=e.createBranchState([1,1]);e.SIDES.forEach((s,j)=>b.branches[s].end=ends[j]);
   const o=e.createOpeningState(opened);
   const expected=[...new Set(ends)].filter(n=>!opened.includes(n));
   const seq=e.enumerateDoubleOpeningSequences(b,o,hand);
   let count=0,p=1;for(let j=0;j<expected.length;j++){p*=expected.length-j;count+=p;}
   const keys=new Set(seq.map(s=>s.map(x=>x.number).join(",")));
   states++;sequences+=seq.length;
   const check=(v,label)=>{checks++;if(!v&&failures.length<10)failures.push({i,mask,label});};
   check(seq.length===count&&keys.size===count,"count/unique");
   for(const s of seq){
    check(s.every(x=>expected.includes(x.number))&&new Set(s.map(x=>x.number)).size===s.length,"legal");
    const a=e.applyDoubleOpeningSequence(b,o,s);
    check(a.openingState.openedNumbers.size===opened.length+s.length&&s.every(x=>a.openingState.openedNumbers.has(x.number)),"apply");
    check(JSON.stringify(a.branchState)===JSON.stringify(b),"unchanged branches");
   }
   check(o.openedNumbers.size===opened.length&&opened.every(n=>o.openedNumbers.has(n)),"source unchanged");
  }
 }
 return {states,sequences,checks,failures};
}
console.log(audit(require('./engine.js')));
```

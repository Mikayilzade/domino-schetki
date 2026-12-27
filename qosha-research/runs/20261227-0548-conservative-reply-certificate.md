# 2026-12-27 05:48 Asia/Baku — conservative two-reply certificate replay

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open. Read README, RULES, EXPERIMENTS, RESULTS, PATTERNS, STATUS, PATTERN_RESEARCH and relevant kernel modules. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}. Three previously recorded public snapshots (RESULTS 2026-12-26 23:55), not new deals. Empty stock, active four branches, opened numbers inferred from unique double ownership. Always allow pass; enumerate union ordinary singles and all double sequences without dispatcher priority suppression; check immediate opponent finish on every possible seat-size subset. Union overapproximates replies; a positive certificate is sufficient under these assumptions, negative is inconclusive. Mixed finish on a subset is terminal and explicitly checked. No block before focal return after focal played a single. Results [{"seed":62622888,"opened":[1,3,4,5,6],"leaves":1,"bad":0,"terminal":0,"certificate":true},{"seed":62622950,"opened":[1,3,4,5,6],"leaves":3,"bad":0,"terminal":0,"certificate":true},{"seed":62622896,"opened":[0,1,2,5,6],"leaves":10,"bad":0,"terminal":0,"certificate":true}]. No new deals, seeds, strategies or hidden-world probability estimates; replay seeds listed in code. No full-round metrics, native gates not run, cumulative historical total unreconciled. Next: compare certificate to exact allocations on fresh prefixes, and validate reachable snapshot assumptions. No live files or Actions changed.

Reproduce from repository root in Node:
```js
function audit(e,d){
const rows=[
[62622888,[2,0,5,2],[[0,5],[0,0],[2,2]],["04","14","12","03","23","26","02","06"],[3,5]],
[62622950,[2,1,5,0],[[2,5],[2,2],[0,0]],["04","02","06","01","23","26","24","03"],[4,4]],
[62622896,[2,3,4,5],[[4,4],[3,3],[3,5]],["04","02","46","23","24","14","06","13","03","34"],[5,5]]];
let out=[];
for(let [seed,ends,own,raw,sizes] of rows){
let pool=raw.map(s=>[+s[0],+s[1]]),b=e.createBranchState([1,1]);e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);
let o=e.createOpeningState(Array.from({length:7},(_,i)=>i).filter(i=>![...own,...pool].some(t=>t[0]===i&&t[1]===i)));
let leaves=0,bad=0,terminal=0;
function walk(b,o,p,i){if(i===2){leaves++;if(!d.mixedFinishActions(b,o,own).length)bad++;return}
walk(b,o,p,i+1);
let actions=[...d.openedSinglesForHand(b,o,p).filter(a=>a.tile[0]!==a.tile[1]).map(a=>({tiles:[a.tile],b:e.applySinglePlacement(b,a),o})),...e.enumerateDoubleOpeningSequences(b,o,p).map(s=>({tiles:s.map(a=>a.tile),b,o:e.applyDoubleOpeningSequence(b,o,s).openingState}))];
function subsets(j,h){if(h.length===sizes[i]){if(d.actionsForHand(b,o,h).some(a=>(a.tiles||[a.tile]).length===h.length))terminal++;return}for(let k=j;k<=p.length-sizes[i]+h.length;k++)subsets(k+1,[...h,p[k]])}
subsets(0,[]);
for(let a of actions){if(a.tiles.length>=sizes[i]){terminal++;continue}walk(a.b,a.o,p.filter(t=>!a.tiles.some(u=>e.tileKey(t)===e.tileKey(u))),i+1)}
}
walk(b,o,pool,0);out.push({seed,opened:[...o.openedNumbers],leaves,bad,terminal,certificate:bad===0&&terminal===0})
}return out}
console.log(audit(require('./qosha-research/simulator/engine'),require('./qosha-research/simulator/turn-dispatcher')));
```

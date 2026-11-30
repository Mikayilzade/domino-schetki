'use strict';
// Run report: 2026-11-30 16:46 Asia/Baku.
// qosha-research-0.5.3 / recovered qosa-1.0.0, provisional global-ever-open.
// 300 disjoint generation seeds 30114600..30114899; even min-hand-pips,
// odd fast-doubles, orbit tie-break from pass-history-conditioned-support.
// V8 isolated execution: 285 finishes, 15 blocks, 389 eligible positions,
// 2677 enumerated allocations, 1508 marginal comparisons, 552 forced.
// All support counts and marginals agreed. Native gates not executed.
// Forced counts are tile-position observations, not independent samples;
// no strategy comparison, no block winner, no new win/regret metrics.
// Historical 180000 matched-seat rounds separate; no all-time total asserted.
// Next: use exact counts to rank candidate moves by next-seat pass probability,
// compare against enumerated worlds and then matched continuation policies.
const h=require('../simulator/pass-history-conditioned-support');
const e=require('../simulator/engine');
const a=require('../simulator/hidden-world-enumeration');
const c=require('../simulator/pass-support-exact-marginals');
function run(){
let result={deals:300,positions:0,worlds:0,marginals:0,forced:0,finishes:0,blocks:0};
for(let seed=30114600;seed<30114900;seed++){
let round=h.simulateSeed(seed);
if(round.outcome.kind==="finish")result.finishes++;
else if(round.outcome.kind==="block")result.blocks++;else throw Error("unresolved");
for(const snap of round.eligible){
let s=snap.state,p=s.currentPlayer,sa=(p+1)%3,sb=(p+2)%3;
let known=new Set([...snap.playedTiles,...s.hands[p]].map(e.tileKey));
let pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)));
let masks=[sa,sb].map(seat=>snap.passHistory.filter(q=>q.player===seat).flatMap(q=>q.forbiddenGlobal));
let calc=c.count(pool.map(e.tileKey),s.hands[sa].length,...masks);
let worlds=a.enumerateAllocations({pool,hiddenHandSizes:[s.hands[sa].length,s.hands[sb].length],stockSize:0},{maxWorlds:20000});
let hits=Object.fromEntries(pool.map(t=>[e.tileKey(t),0n])),total=0n;
for(const w of worlds){
let hands=[];hands[p]=s.hands[p];hands[sa]=w.hiddenHands[0];hands[sb]=w.hiddenHands[1];
if(snap.passHistory.some(q=>h.passTimeHand(hands[q.player],q,snap.playedEvents).hand.some(t=>q.forbiddenGlobal.includes(e.tileKey(t)))))continue;
total++;for(const t of hands[sa])hits[e.tileKey(t)]++;
}
if(total!==calc.total||!total)throw Error("support mismatch");
for(const k of Object.keys(hits)){
if(hits[k]!==calc.seatA[k])throw Error("marginal mismatch");
result.marginals++;if(hits[k]===0n||hits[k]===total)result.forced++;
}
result.positions++;result.worlds+=worlds.length;
}}
return result;
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run()));

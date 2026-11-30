'use strict';
const e=require('./engine'), h=require('./pass-history-conditioned-support'), a=require('./hidden-world-enumeration'), m=require('./pass-support-exact-marginals');
function run(start=30113000,deals=300){
let positions=0,worlds=0,valid=0,marginals=0,forced=0,finish=0,blocks=0;
for(let seed=start;seed<start+deals;seed++){
 const r=h.simulateSeed(seed); if(r.outcome?.kind==='finish')finish++;else if(r.outcome?.kind==='block')blocks++;else throw Error('unresolved');
 for(const snap of r.eligible){
 const s=snap.state,p=s.currentPlayer,seats=[(p+1)%3,(p+2)%3],sizes=seats.map(i=>s.hands[i].length),pool=seats.flatMap(i=>s.hands[i]),keys=pool.map(e.tileKey), masks=[new Set(),new Set()];
 for(const pass of snap.passHistory){
 const later=snap.playedEvents.filter(v=>v.player===pass.player&&v.turn>pass.turn).flatMap(v=>v.tiles);
 if(later.length+s.hands[pass.player].length!==pass.handSizeAtPass)throw Error('size');
 if(later.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))))throw Error('later contradiction');
 const j=seats.indexOf(pass.player);
 if(j<0){if(s.hands[p].some(t=>pass.forbiddenGlobal.includes(e.tileKey(t))))throw Error('focal contradiction');}
 else for(const t of pass.forbiddenGlobal)masks[j].add(t);
 }
 const exact=m.count(keys,sizes[0],masks[0],masks[1]);
 const ws=a.enumerateAllocations({pool,hiddenHandSizes:sizes,stockSize:0},{maxWorlds:20000});
 let n=0n,hits=Object.fromEntries(keys.map(k=>[k,0n]));
 for(const w of ws){
 worlds++;
 let ok=snap.passHistory.every(pass=>{const j=seats.indexOf(pass.player),hand=j<0?s.hands[p]:w.hiddenHands[j];return !h.passTimeHand(hand,pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(e.tileKey(t)));});
 if(ok){n++;for(const t of w.hiddenHands[0])hits[e.tileKey(t)]++;}
 }
 if(!n||n!==exact.total)throw Error('support mismatch');
 for(const k of keys){if(hits[k]!==exact.seatA[k])throw Error('marginal mismatch');marginals++;if(hits[k]===0n||hits[k]===n)forced++;}
 valid+=Number(n);positions++;
 }
}
return {start,deals,positions,worlds,valid,marginals,forced,finish,blocks};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run()));

// 2026-11-30 14:54 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// V8 isolated adapter, no native gates. {"start":30113000,"deals":300,"positions":384,"worlds":2793,"valid":1697,"marginals":1517,"forced":412,"finish":282,"blocks":18}
// Global-ever-open provisional; min-hand-pips/fast-doubles alternate by seed.
// No strategy comparison or block winner. Next: compare candidate pass probabilities from exact support.

'use strict';
const p=require('./pass-history-conditioned-support');
const a=require('./pass-trace-structural-audit-20261210');
function guarded(q){
 const spec={starter:q.playedEvents[0].player,turns:q.state.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:q.state.hands.map(h=>h.length)};
 a.audit(spec);
 return p.analyzeSnapshot(q);
}
function run(){
 const stats={deals:0,positions:0,accepted:0,rejected:0,worlds:0,global:0};
 for(let seed=46210000;seed<46210200;seed++){
 const r=p.simulateSeed(seed);stats.deals++;
 for(const q of r.eligible){
 const z=guarded(q);stats.accepted++;stats.positions++;stats.worlds+=z.support.raw;stats.global+=z.support.global;
 for(const mutate of [x=>x.playedEvents.pop(),x=>x.passHistory[0].handSizeAtPass++,x=>x.state.hands[0].push([0,0])]){
 // Preserve Sets in state; mutate only copied public fields or copied hand arrays.
 const x={...q,playedEvents:JSON.parse(JSON.stringify(q.playedEvents)),passHistory:JSON.parse(JSON.stringify(q.passHistory)),state:{...q.state,hands:q.state.hands.map(h=>h.slice())}};
 mutate(x);let rejected=false;try{guarded(x)}catch{rejected=true}if(!rejected)throw Error('mutation accepted');stats.rejected++;
 }
 }
 }
 return stats;
}
module.exports={guarded,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));

// Run 2026-12-11 02:52 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0.
// V8 adapter execution: {"deals":200,"positions":253,"accepted":253,"rejected":759,"worlds":1825,"global":1102}. Seeds 46210000..46210199; even min-hand-pips, odd fast-doubles.
// Structural guard only, not independent legality replay. Native gates pending; branch unlock, block allocation, loneZero provisional.
// No new strategy rollouts; prior subtotal 15216, legacy 180000 separate. Next: verify pass masks and tile-list consistency before enumeration.

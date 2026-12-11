'use strict';
const p=require('./pass-history-conditioned-support');
const a=require('./pass-trace-structural-audit-20261210');
const e=require('./engine');
function guarded(q){
 const s=q.state;
 a.audit({starter:q.playedEvents[0].player,turns:s.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:s.hands.map(h=>h.length)});
 const keys=ts=>ts.map(e.tileKey).sort().join(',');
 if(keys(q.playedTiles)!==keys(q.playedEvents.flatMap(x=>x.tiles)))throw Error('played inventory mismatch');
 if(s.stock.length!==0)throw Error('stock not empty');
 if(s.outcome)throw Error('terminal snapshot');
 if(s.currentPlayer!==(q.playedEvents[0].player+s.turns)%3)throw Error('focal seat mismatch');
 return p.analyzeSnapshot(q);
}
function run(start=46900000,deals=200){
 let positions=0,raw=0,compatible=0,rejected=0,finishes=0,blocks=0;
 for(let seed=start;seed<start+deals;seed++){
 const r=p.simulateSeed(seed);finishes+=+(r.outcome?.kind==='finish');blocks+=+(r.outcome?.kind==='block');
 for(const q of r.eligible){
 const v=guarded(q);positions++;raw+=v.support.raw;compatible+=v.support.global;
 const mutations=[x=>x.playedTiles.pop(),x=>x.state.currentPlayer=(x.state.currentPlayer+1)%3,x=>x.passHistory[0].handSizeAtPass++,x=>x.playedEvents.pop()];
 for(const mutate of mutations){const x={...q,state:{...q.state},playedTiles:q.playedTiles.slice(),playedEvents:q.playedEvents.slice(),passHistory:q.passHistory.map(y=>({...y}))};mutate(x);let failed=false;try{guarded(x)}catch(err){failed=true}if(!failed)throw Error('mutation accepted '+seed);rejected++;}
 }}
 return {start,deals,positions,raw,compatible,rejected,finishes,blocks};
}
module.exports={guarded,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));

// 2026-12-11 07:46 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0; 3x9.
// Run data: {"start":46900000,"deals":200,"positions":236,"raw":1646,"compatible":848,"rejected":944,"finishes":191,"blocks":9}
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23"}
// Isolated V8 CommonJS execution; even seeds min-hand-pips, odd fast-doubles, orbit ties.
// Structural guard before exact pass-conditioned support; no branch legality authentication.
// No strategy rollouts; subtotal 15,216, legacy 180,000 separate. Native gates pending.
// Branch unlock, block allocation, loneZero provisional. Next: test plausible pass mask substitutions with independent replay.

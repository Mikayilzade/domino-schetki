'use strict';
const p=require('./pass-history-conditioned-support'), geometry=require('./pass-geometry-replay-20261211'), mask=require('./pass-mask-integrity-20261211');
function verify(q){
 geometry.audit(q);mask.verify(q);
 const key=t=>{if(!Array.isArray(t)||t.length!==2||t.some(n=>!Number.isInteger(n)||n<0||n>6))throw Error('invalid tile');return t.slice().sort((a,b)=>a-b).join('-');};
 const played=q.playedEvents.flatMap(e=>e.tiles).map(key).sort();
 if(JSON.stringify(played)!==JSON.stringify(q.playedTiles.map(key).sort()))throw Error('played ledger mismatch');
 const all=[...played,...q.state.hands.flat().map(key),...q.state.stock.map(key)];
 if(all.length!==28||new Set(all).size!==28)throw Error('deck partition mismatch');
 return p.analyzeSnapshot(q);
}
function run(start=46420000,deals=200){
 const s={start,deals,positions:0,worlds:0,global:0,rejected:0};
 for(let seed=start;seed<start+deals;seed++)for(const q of p.simulateSeed(seed).eligible){
 const z=verify(q);s.positions++;s.worlds+=z.support.raw;s.global+=z.support.global;
 const mutations=[
 x=>{x.playedTiles[0]=[0,0];},
 x=>{const h=x.state.hands[x.state.currentPlayer];h[0]=x.playedTiles[0];},
 x=>{const h=x.state.hands[x.state.currentPlayer];h[0]=[7,7];}
 ];
 for(const mutate of mutations){const x={...q,playedTiles:q.playedTiles.map(t=>t.slice()),state:{...q.state,hands:q.state.hands.map(h=>h.map(t=>t.slice()))}};mutate(x);let caught=false;try{verify(x)}catch(e){if(!/played ledger mismatch|deck partition mismatch|invalid tile/.test(e.message))throw e;caught=true;}if(!caught)throw Error('mutation accepted');s.rejected++;}
 }return s;
}
module.exports={verify,run};if(require.main===module)console.log(JSON.stringify(run()));

// 2026-12-11 12:53 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9.
// Isolated V8 adapter results: {"start":46420000,"deals":200,"positions":233,"worlds":1545,"global":827,"rejected":699}
// Source blobs: {"pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-geometry-replay-20261211":"ba03ffb491df7f481df3a87012f607b6b5ed0749","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23","pass-mask-integrity-20261211":"240f0c72c761cb328c03d86a97390c4abb09a0fa"}
// Alternating min-hand-pips / fast-doubles, orbit tie-break. Exact support, not rollouts.
// Prior strategy subtotal 15216; legacy 180000 separate. Native gates pending; global unlock, block allocation, loneZero provisional.
// Guard validates full synthetic deck partition, not authenticity of hidden ownership; next test public-only known-tile inputs and current-only mask replay.

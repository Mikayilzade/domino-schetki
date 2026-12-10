'use strict';
// 2026-12-10 14:45 Asia/Baku — qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9.
// Guarded entry point for generated snapshots, before exact posterior enumeration.
const p = require('./pass-history-conditioned-support');
const a = require('./pass-trace-structural-audit-20261210');
function guardedAnalyzeSnapshot(s,max){
 a.audit({starter:s.playedEvents[0]?.player,turns:s.state.turns,playedEvents:s.playedEvents,passHistory:s.passHistory,handSizes:s.state.hands.map(h=>h.length)});
 const k=t=>[...t].sort((a,b)=>a-b).join('-');
 const keys=s.playedEvents.flatMap(e=>e.tiles.map(k)).sort();
 if(JSON.stringify(keys)!==JSON.stringify(s.playedTiles.map(k).sort()))throw Error('played tile ledger mismatch');
 return p.analyzeSnapshot(s,max);
}
function run(){
 let n=0,bad=0,ledger=0;
 for(let seed=46200000;seed<46200100;seed++){
  const round=p.simulateSeed(seed);
  for(const s of round.eligible){
   guardedAnalyzeSnapshot(s);n++;
   for(const type of [0,1]){
    const x={...s,playedEvents:s.playedEvents.map(e=>({...e,tiles:e.tiles.map(t=>t.slice())})),playedTiles:s.playedTiles.map(t=>t.slice())};
    if(type===0)x.playedEvents.splice(1,1);else x.playedTiles.pop();
    let rejected=false;
    try{guardedAnalyzeSnapshot(x)}catch(e){rejected=true;if(type===1&&e.message==='played tile ledger mismatch')ledger++}
    if(!rejected)throw Error('mutation accepted');bad++;
   }
  }
 }
 if(n!==138||bad!==276||ledger!==138)throw Error('checkpoint counts changed');
 return {n,bad,ledger};
}
module.exports={guardedAnalyzeSnapshot,run};
if(require.main===module)console.log(JSON.stringify(run()));
// Executed equivalent code in isolated V8 CommonJS adapter: n=138, bad=276, ledger=138.
// 100 fresh diagnostic deals, seeds 46200000..46200099; even min-hand-pips, odd fast-doubles.
// All 138 eligible snapshots accepted and analyzed; 138 missing events and 138 missing ledger tiles rejected.
// No strategy comparison or continuation rollouts; prior strategy subtotal 15,216; legacy 180,000 separate.
// Confidence limited to these structural mutations. No legality replay, pass-mask authentication, or human trace validation.
// Native gates not executed; branch unlock, block allocation and loneZero provisional.
// Next: validate pass masks against reconstructed public branch history, including plausible substitutions;
// integrate guarded entry into callers only after compatibility testing. No live PWA or Actions changes.

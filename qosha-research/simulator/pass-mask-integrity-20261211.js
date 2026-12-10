'use strict';
const e=require('./engine'), d=require('./turn-dispatcher'), s=require('./pass-history-conditioned-support'), audit=require('./pass-trace-structural-audit-20261210').audit;
// Independently reconstruct global pass masks from recorded public ends and opened numbers.
// All four branches active in the recovered global model; no stock after opening.
function verify(q){
 audit({starter:q.playedEvents[0].player,turns:q.state.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:q.state.hands.map(h=>h.length)});
 for(const p of q.passHistory){
  const played=new Set(q.playedEvents.filter(ev=>ev.turn<p.turn).flatMap(ev=>ev.tiles.map(e.tileKey)));
  const ends=Object.values(p.branchEnds), opened=new Set(p.openedNumbers);
  const expected=e.createDoubleSixDeck().filter(([a,b])=>!played.has(e.tileKey([a,b]))&&(a===b?ends.includes(a)&&!opened.has(a):ends.some(n=>opened.has(n)&&(n===a||n===b)))).map(e.tileKey).sort();
  if(JSON.stringify(expected)!==JSON.stringify([...p.forbiddenGlobal].sort()))throw Error('global mask mismatch');
 }
 return true;
}
function run(start=46300000,deals=200){let positions=0,passes=0,rejected=0,emptyMasks=0;
 for(let seed=start;seed<start+deals;seed++){const r=s.simulateSeed(seed);for(const q of r.eligible){verify(q);positions++;passes+=q.passHistory.length;
 for(let i=0;i<q.passHistory.length;i++){const p=q.passHistory[i];if(!p.forbiddenGlobal.length){emptyMasks++;continue;}const bad={...q,passHistory:q.passHistory.map((v,j)=>j===i?{...v,forbiddenGlobal:v.forbiddenGlobal.slice(1)}:v)};let caught=false;try{verify(bad)}catch(err){if(err.message!=='global mask mismatch')throw err;caught=true;}if(!caught)throw Error('accepted corrupted mask');rejected++;}
 }}return {start,deals,positions,passes,rejected,emptyMasks};}
module.exports={verify,run};if(require.main===module)console.log(JSON.stringify(run()));

// 2026-12-11 03:51 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0, 3x9.
// V8 adapter results: {"start":46300000,"deals":200,"positions":278,"passes":468,"rejected":468,"emptyMasks":0}
// Source blobs: {"pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23"}
// Alternating min-hand-pips/fast-doubles; repeated pass records across snapshots counted.
// Checks mask arithmetic, not authenticity of recorded ends/opened numbers. Global unlock provisional.
// No new strategy cohort; 15,216 prior strategy simulations; legacy 180,000 separate. Native gates pending.
// Next: independently replay public branch possibilities before trusting recorded ends.

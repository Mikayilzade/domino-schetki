'use strict';
const p=require('./pass-history-conditioned-support'), a=require('./hidden-world-enumeration'), e=require('./engine'), g=require('./pass-geometry-replay-20261211'), structural=require('./pass-trace-structural-audit-20261210');
const key=e.tileKey;
function project(q){const s=q.state;return {focalSeat:s.currentPlayer,focalHand:s.hands[s.currentPlayer].map(t=>t.slice()),handSizes:s.hands.map(h=>h.length),turns:s.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,branchEnds:Object.fromEntries(e.SIDES.map(k=>[k,s.branchState.branches[k].end])),openedNumbers:[...s.openingState.openedNumbers]};}
function analyze(v){
 const {focalSeat:f,focalHand:h,handSizes:sizes,playedEvents:events,passHistory:passes}=v;
 if(!Number.isInteger(f)||f<0||f>2||h.length!==sizes[f])throw Error('focal size');
 structural.audit({starter:events[0].player,turns:v.turns,playedEvents:events,passHistory:passes,handSizes:sizes});
 g.audit({playedEvents:events,passHistory:passes,state:{turns:v.turns,branchState:{branches:Object.fromEntries(e.SIDES.map(k=>[k,{end:v.branchEnds[k]}]))},openingState:{openedNumbers:v.openedNumbers}}});
 const deck=e.createDoubleSixDeck(), valid=new Set(deck.map(key));
 const known=[...events.flatMap(x=>x.tiles),...h].map(key);
 if(known.some(k=>!valid.has(k))||new Set(known).size!==known.length)throw Error('known tiles');
 const clean=passes.map(pass=>{const used=new Set(events.filter(x=>x.turn<pass.turn).flatMap(x=>x.tiles).map(key)), ends=Object.values(pass.branchEnds), opened=new Set(pass.openedNumbers);
 const forbiddenGlobal=deck.filter(([x,y])=>!used.has(key([x,y]))&&(x===y?ends.includes(x)&&!opened.has(x):ends.some(n=>opened.has(n)&&(n===x||n===y)))).map(key).sort();
 return {...pass,forbiddenGlobal};});
 const pool=deck.filter(t=>!known.includes(key(t))), hiddenHandSizes=[sizes[(f+1)%3],sizes[(f+2)%3]];
 return p.supportFromSpec({pool,hiddenHandSizes,focalHand:h,focalSeat:f,playedEvents:events,passHistory:clean,currentOnlyTraceCompatible:false}).counts;
}
function run(start=46440000,deals=200){const s={start,deals,positions:0,worlds:0,global:0,maskIndependent:0};for(let seed=start;seed<start+deals;seed++)for(const q of p.simulateSeed(seed).eligible){const v=project(q), z=analyze(v), ref=p.analyzeSnapshot(q).support;if(z.raw!==ref.raw||z.global!==ref.global)throw Error('support mismatch');s.positions++;s.worlds+=z.raw;s.global+=z.global;const bad={...v,passHistory:v.passHistory.map(x=>({...x,forbiddenGlobal:[],forbiddenCurrent:[]}))};if(analyze(bad).global!==z.global)throw Error('mask dependence');s.maskIndependent++;}return s;}
module.exports={project,analyze,run};if(require.main===module)console.log(JSON.stringify(run()));

// 2026-12-11 13:45 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0; 3x9.
// Isolated V8 results: {"start":46440000,"deals":200,"positions":296,"worlds":2108,"global":1226,"maskIndependent":296}
// Source blobs: {"ownership-guard-20261211":"01879b284f0a5da3e1dae46b480e891f68f8bbd2","pass-history-conditioned-support":"49bb085604e25977156a1a2afcfdba5cb6b5d36b","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-geometry-replay-20261211":"ba03ffb491df7f481df3a87012f607b6b5ed0749","pass-mask-integrity-20261211":"240f0c72c761cb328c03d86a97390c4abb09a0fa","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23"}
// Alternating min-hand-pips/fast-doubles; exact support, no rollouts. Public-only input reproduces full-state support; supplied masks ignored and recomputed. Global unlock provisional; current-only not evaluated; no physical validation. Native gates pending. Prior strategy subtotal 15216, legacy 180000 separate. Next: validate public input tile shape and current-only replay, then compare candidate rollouts on matched public worlds.

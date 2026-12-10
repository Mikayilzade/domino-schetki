'use strict';
const e=require('./engine'), d=require('./turn-dispatcher'), audit=require('./pass-trace-structural-audit-20261210').audit;
// Reconstruct labeled branch possibilities from public tiles, not hidden hands.
// Pass metadata constrains branches; no claim to authenticate a plausible trace.
function replay(q){
 const starter=q.playedEvents[0].player;
 audit({starter,turns:q.state.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:q.state.hands.map(h=>h.length)});
 const events=new Map(q.playedEvents.filter(x=>x.turn!==-2).map(x=>[Math.max(0,x.turn),x]));
 const passes=new Map(q.passHistory.map(x=>[x.turn,x]));
 const sig=b=>e.SIDES.map(s=>b.branches[s].end).join(',');
 let states=[e.createBranchState([1,1])], opening=e.createOpeningState([1]), peak=1;
 for(let t=0;t<q.state.turns;t++){
  const ev=events.get(t), p=passes.get(t);
  if(p){
   states=states.filter(b=>e.SIDES.every(s=>b.branches[s].end===p.branchEnds[s]));
   if(JSON.stringify([...opening.openedNumbers].sort())!==JSON.stringify(p.openedNumbers))throw Error('pass opened numbers');
  }else{
   for(const tile of ev.tiles){
    if(tile[0]===tile[1]){
     states=states.filter(b=>e.candidateDoubleOpenings(b,opening,[tile]).length);
     opening=e.openNumber(opening,tile[0]);
    }else{
     states=states.flatMap(b=>d.openedSinglePlacements(b,opening,tile).map(a=>e.applySinglePlacement(b,a)));
    }
    states=[...new Map(states.map(b=>[sig(b),b])).values()];
    peak=Math.max(peak,states.length);
   }
  }
  if(!states.length)throw Error('no branch path at '+t);
 }
 return {possible:states.map(sig),peak,actual:sig(q.state.branchState),opened:[...opening.openedNumbers].sort()};
}
function run(start=46400000,count=500){
 const sim=require('./pass-history-conditioned-support');
 let traces=0,peak=0,ambiguous=0,mutations=0,rejected=0;
 for(let seed=start;seed<start+count;seed++){
  const r=sim.simulateSeed(seed);
  for(const q of [...r.eligible,r]){
   const x=replay(q);traces++;peak=Math.max(peak,x.peak);ambiguous+=+(x.possible.length>1);
   if(!x.possible.includes(x.actual)||JSON.stringify(x.opened)!==JSON.stringify([...q.state.openingState.openedNumbers].sort()))throw Error('actual excluded '+seed);
   if(q.passHistory.length){
    const p=q.passHistory[0], bad={...q,passHistory:[{...p,openedNumbers:[]},...q.passHistory.slice(1)]};
    mutations++;try{replay(bad)}catch(err){rejected++;continue;}throw Error('mutation accepted');
   }
  }
 }
 return {start,count,traces,peak,ambiguous,mutations,rejected};
}
module.exports={replay,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));

// 2026-12-10 16:49 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9.
// Isolated V8 CommonJS execution: {"start":46400000,"count":500,"traces":1200,"peak":68,"ambiguous":802,"mutations":1023,"rejected":1023}.
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","pass-trace-structural-audit-20261210":"f2fcc508d6a73505e3f70b7997f6b8d555391d23"}.
// Even seeds min-hand-pips, odd fast-doubles, existing orbit tie-break. All eligible snapshots plus terminal traces.
// No strategy comparison, rollouts or new win/pip/minus metrics; prior strategy subtotal 15,216, legacy 180,000 separate.
// Global-ever-open provisional; branch replay checks reachability, not exact side-local opening provenance or full hand legality.
// Native gates pending; next: retain side-local opening provenance in replay state and compare both pass masks, including ambiguous histories.

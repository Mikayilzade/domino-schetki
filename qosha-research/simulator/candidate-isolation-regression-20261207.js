'use strict';
const e=require('./engine'), init=require('./initializer'), d=require('./turn-dispatcher'), driver=require('./round-driver');
function run(){
 const start=39700000,N=250;let accepted=0,redeals=0,positions=0,arms=0,terminal=0,blocks=0,checks=0;
 const check=(x,msg)=>{checks++;if(!x)throw Error(msg)};
 const snap=s=>JSON.stringify({...s,openingState:{...s.openingState,openedNumbers:[...s.openingState.openedNumbers].sort()}});
 for(let seed=start;seed<start+N;seed++){
  let s=init.initializeThreePlayerRoundFromDeal({...e.dealThreeByNine(seed),isFirstRound:true});
  if(s.kind==='redeal'){redeals++;continue;}check(s.kind==='ready','ready');accepted++;
  while(!s.outcome){
   const p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);
   const before=snap(s);
   if(o.phase==='play'&&o.actions.length>1){
    positions++;
    const forward=o.actions.map(a=>snap(driver.stepRound(s,()=>a)));
    check(snap(s)===before,'parent mutated forward');
    for(let i=o.actions.length-1;i>=0;i--){
     const next=driver.stepRound(s,()=>o.actions[i]);arms++;
     check(snap(next)===forward[i],'candidate order changes result');
     check(snap(s)===before,'parent mutated reverse');
     check(next.turns===(s.turns||0)+1,'turn increment');
     if(next.outcome)terminal++;
    }
   }
   s=driver.stepRound(s,()=>o.actions[e.mixSeed32(seed^Math.imul((s.turns||0)+1,0x9e3779b9))%o.actions.length]);
   check((s.turns||0)<=200,'turn limit');
  }
  check(['finish','block'].includes(s.outcome.kind),'resolved');blocks+=+(s.outcome.kind==='block');
 }
 return {schema:'qosha-candidate-isolation/v1',passed:true,start,N,accepted,redeals,positions,arms,terminal,blocks,checks};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};

// 2026-12-07 08:54 Asia/Baku; isolated V8 execution, not native Node or full gate.
// Engine qosha-research-0.5.3 / recovered qosa-1.0.0; provisional branch/block/loneZero.
// {"result":{"schema":"qosha-candidate-isolation/v1","passed":true,"start":39700000,"N":250,"accepted":236,"redeals":14,"positions":4240,"arms":18449,"terminal":249,"blocks":9,"checks":65657},"blobs":{"initializer":"2fad29e516454580ec9a06115354e9866f3096e6","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}}
// Validation only: seeded legal continuation, no strategy comparison or hidden-world samples.
// Next: extend isolation to complete candidate rollouts on identical hidden allocations.

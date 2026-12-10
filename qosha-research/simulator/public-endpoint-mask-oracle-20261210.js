'use strict';
// Independent unlabeled global-ever-open replay. No hidden hands used.
const support = require('./pass-history-conditioned-support');
const sides=['up','left','right','down'];
const key=t=>t.join('-');
const deck=Array.from({length:7},(_,a)=>Array.from({length:7-a},(_,i)=>[a,a+i])).flat();
const canon=a=>a.slice().sort((x,y)=>x-y).join(',');
function audit(round){
 let states=new Map([['1,1,1,1',[1,1,1,1]]]), opened=new Set([1]), played=new Set(['1-1']);
 let passes=0, ambiguous=0, maskVariants=0, maxStates=1;
 const events=[...round.playedEvents.filter(e=>e.turn!==-2).map(e=>({...e,kind:'play'})),...round.passHistory.map(p=>({...p,kind:'pass'}))].sort((a,b)=>a.turn-b.turn);
 for(const ev of events){
  if(ev.kind==='play'){
   for(const tile of ev.tiles){
    const [a,b]=tile,next=new Map();
    for(const ends of states.values()){
     if(a===b){if(!opened.has(a)&&ends.includes(a))next.set(canon(ends),ends);}
     else for(let i=0;i<4;i++){const n=ends[i];if(opened.has(n)&&(n===a||n===b)){const v=ends.slice();v[i]=n===a?b:a;next.set(canon(v),v);}}
    }
    if(!next.size)throw Error('impossible play '+ev.turn);
    states=next;played.add(key(tile));if(a===b)opened.add(a);
   }
  }else{
   passes++;
   const actual=canon(sides.map(s=>ev.branchEnds[s]));
   if(!states.has(actual))throw Error('actual pass ends absent');
   const masks=new Set([...states.values()].map(ends=>deck.filter(([a,b])=>!played.has(key([a,b]))&&(a===b?!opened.has(a)&&ends.includes(a):ends.some(n=>opened.has(n)&&(n===a||n===b)))).map(key).sort().join(',')));
   if(!masks.has(ev.forbiddenGlobal.slice().sort().join(',')))throw Error('actual mask absent');
   if(states.size>1)ambiguous++;
   if(masks.size>1)maskVariants++;
  }
  maxStates=Math.max(maxStates,states.size);
 }
 const actual=canon(sides.map(s=>round.state.branchState.branches[s].end));
 if(!states.has(actual))throw Error('actual terminal ends absent');
 return {passes,ambiguous,maskVariants,maxStates,terminalAmbiguous:+(states.size>1)};
}
function run(start=46600000,count=500){
 const total={deals:count,passes:0,ambiguous:0,maskVariants:0,maxStates:0,terminalAmbiguous:0,finishes:0,blocks:0};
 for(let seed=start;seed<start+count;seed++){
  const round=support.simulateSeed(seed),a=audit(round);
  for(const k of ['passes','ambiguous','maskVariants','terminalAmbiguous'])total[k]+=a[k];
  total.maxStates=Math.max(total.maxStates,a.maxStates);
  if(round.outcome?.kind==='finish')total.finishes++;else if(round.outcome?.kind==='block')total.blocks++;else throw Error('unfinished');
 }
 return total;
}
module.exports={audit,run};
if(require.main===module)console.log(JSON.stringify(run()));

/* Checkpoint 2026-12-10 17:49 Asia/Baku. Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9.
Seeds 46600000..46600499. Even min-hand-pips, odd fast-doubles, existing orbit tie-break.
Executed fetched modules in isolated V8 CommonJS adapter; result {"deals":500,"passes":629,"ambiguous":304,"maskVariants":283,"maxStates":11,"terminalAmbiguous":344,"finishes":474,"blocks":26}.
Source blobs {"pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039"}.
Independent replay enumerates endpoint multisets from ordered public tiles under global-ever-open; no pass evidence used to prune states, no hidden hands, no branch labels or side-local unlock timing. Actual endpoint multiset and actual global mask must remain in support at every pass. Multiple endpoint multisets may imply different forbidden masks; do not assume a single reconstruction. This is a diagnostic, not independent physical-rule validation. Branch unlock, block allocation, loneZero provisional; native gates not executed. No new strategy comparison or rollouts; prior strategy subtotal 15,216, legacy 180,000 separate. Next: propagate candidate masks into hidden-world compatibility jointly across the full trace, not independently per pass; then native gates. No live PWA or Actions changes.
*/

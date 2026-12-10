'use strict';
// 2026-12-10 15:46 Asia/Baku. Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9.
// Audit global pass masks against recorded public branch metadata; not full trace replay.
const e=require('./engine');
function auditMasks(s){
 const key=e.tileKey, deck=e.createDoubleSixDeck();
 for(const p of s.passHistory){
  const played=new Set(s.playedEvents.filter(ev=>ev.turn<p.turn).flatMap(ev=>ev.tiles.map(key)));
  const opened=new Set(s.playedEvents.filter(ev=>ev.turn<p.turn).flatMap(ev=>ev.tiles).filter(t=>t[0]===t[1]).map(t=>t[0]));
  const same=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
  if(!same(opened,p.openedNumbers))throw Error('opened ledger mismatch');
  const ends=e.SIDES.map(side=>p.branchEnds[side]);
  if(ends.some(n=>!Number.isInteger(n)||n<0||n>6))throw Error('invalid branch end');
  const expected=deck.filter(t=>!played.has(key(t))&&(t[0]===t[1]? !opened.has(t[0])&&ends.includes(t[0]):t.some(n=>opened.has(n)&&ends.includes(n)))).map(key);
  if(!same(expected,p.forbiddenGlobal))throw Error('global mask mismatch');
  if(new Set(p.forbiddenCurrent).size!==p.forbiddenCurrent.length||p.forbiddenCurrent.some(k=>!expected.includes(k)))throw Error('current mask not subset');
 }
 return true;
}
function run(){
 const p=require('./pass-history-conditioned-support');
 let passes=0,rounds=0,mutations=0,undetected=0;
 for(let seed=46300000;seed<46300500;seed++){
  const s=p.simulateSeed(seed);auditMasks(s);rounds++;
  for(let i=0;i<s.passHistory.length;i++){
   passes++;
   for(const mode of ['global','opened']){
    const x={...s,passHistory:s.passHistory.map(q=>({...q,forbiddenGlobal:q.forbiddenGlobal.slice(),openedNumbers:q.openedNumbers.slice()}))};
    const q=x.passHistory[i];
    if(mode==='global'){if(q.forbiddenGlobal.length)q.forbiddenGlobal.pop();else q.forbiddenGlobal.push('1-1');}
    else {q.openedNumbers=q.openedNumbers.filter(n=>n!==1);}
    let rejected=false;try{auditMasks(x)}catch(err){rejected=true}
    if(!rejected)throw Error('accepted '+mode);mutations++;
   }
   if(s.passHistory[i].forbiddenCurrent.length){
    const x={...s,passHistory:s.passHistory.map(q=>({...q,forbiddenCurrent:q.forbiddenCurrent.slice()}))};
    x.passHistory[i].forbiddenCurrent.pop();auditMasks(x);undetected++;
   }
  }
 }
 return {rounds,passes,mutations,undetected};
}
module.exports={auditMasks,run};
if(require.main===module)console.log(JSON.stringify(run()));
// Actual isolated V8 execution: {"rounds":500,"passes":618,"mutations":1236,"undetected":535}
// Seeds 46300000..46300499; even min-hand-pips, odd fast-doubles; generated terminal traces.
// All 618 global masks agree with independent tile predicate given recorded ends and opened ledger.
// All 1236 global-mask/opened-ledger mutations rejected; 535 current-only mask deletions undetected.
// Assumes all four branches active, no stock after opening; branch ends are trusted, not authenticated.
// No strategy comparison, new strategy rollouts or win/pips/minus/regret metrics. Prior subtotal 15,216; legacy 180,000 separate.
// Native gates not executed; branch unlock, block allocation and loneZero provisional.
// Next: enumerate side assignments consistent with public plays and pass branch ends, then authenticate current-only masks.
// Source blobs engine 82e5bd544a57683d5b4f7812beb2d4abf80da894, support 3355d3294c6fca8c586efada4487b3ba748a8749.

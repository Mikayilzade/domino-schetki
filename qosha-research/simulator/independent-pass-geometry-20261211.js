'use strict';
const sim=require('./pass-history-conditioned-support'), audit=require('./pass-trace-structural-audit-20261210').audit;
// Independent integer-array replay of global-ever-open geometry, no engine move helpers.
function verify(q){
 audit({starter:q.playedEvents[0].player,turns:q.state.turns,playedEvents:q.playedEvents,passHistory:q.passHistory,handSizes:q.state.hands.map(h=>h.length)});
 const sides=['up','left','right','down'], events=new Map(q.playedEvents.filter(e=>e.turn!==-2).map(e=>[Math.max(0,e.turn),e])), passes=new Map(q.passHistory.map(p=>[p.turn,p]));
 let paths=[[1,1,1,1]], opened=new Set([1]), peak=1;
 for(let t=0;t<q.state.turns;t++){
  if(passes.has(t)){const p=passes.get(t);if(JSON.stringify([...opened].sort())!==JSON.stringify(p.openedNumbers))throw Error('opened mismatch');paths=paths.filter(a=>sides.every((s,i)=>a[i]===p.branchEnds[s]));}
  else for(const [a,b] of events.get(t).tiles){
   if(a===b){if(opened.has(a))throw Error('duplicate opening');paths=paths.filter(x=>x.includes(a));opened.add(a);}
   else {const next=new Map();for(const x of paths)for(let i=0;i<4;i++)if(opened.has(x[i])&&(x[i]===a||x[i]===b)){const y=x.slice();y[i]=x[i]===a?b:a;next.set(y.join(','),y);}paths=[...next.values()];}
   peak=Math.max(peak,paths.length);
  }
  if(!paths.length)throw Error('unreachable geometry');
 }
 const actual=sides.map(s=>q.state.branchState.branches[s].end);
 if(!paths.some(x=>x.join(',')===actual.join(',')))throw Error('final geometry mismatch');
 return {peak,paths:paths.length};
}
function run(start=46310000,deals=200){const z={start,deals,traces:0,passes:0,ambiguous:0,peak:0,mutations:0,rejected:0};for(let seed=start;seed<start+deals;seed++){const r=sim.simulateSeed(seed);for(const q of [...r.eligible,r]){const v=verify(q);z.traces++;z.passes+=q.passHistory.length;z.ambiguous+=+(v.paths>1);z.peak=Math.max(z.peak,v.peak);if(q.passHistory.length){const p=q.passHistory[0];const bad={...q,passHistory:[{...p,branchEnds:{...p.branchEnds,up:7}},...q.passHistory.slice(1)]};z.mutations++;try{verify(bad)}catch(e){if(e.message!=='unreachable geometry')throw e;z.rejected++;continue;}throw Error('mutation accepted');}}}return z;}
module.exports={verify,run};if(require.main===module)console.log(JSON.stringify(run()));

// 2026-12-11 04:45 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0, 3x9.
// V8 adapter: {"start":46310000,"deals":200,"traces":470,"passes":719,"ambiguous":311,"peak":64,"mutations":404,"rejected":404}
// Alternating min-hand-pips / fast-doubles; repeated passes across snapshots counted.
// Out-of-range endpoint mutation only; not authentication of plausible geometry or physical rules.
// No strategy rollouts; prior subtotal 15,216; legacy 180,000 separate. Native gates pending.
// Next: test plausible in-range endpoint mutations and side-local provenance.

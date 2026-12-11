'use strict';
// Independent global-ever-open geometry replay; requires side provenance for singles.
const sides=['up','left','right','down'];
function audit(q){
 const ends=Object.fromEntries(sides.map(s=>[s,1])), opened=new Set([1]);
 const fail=m=>{throw Error(m)};
 const compare=(actual,nums)=>{if(sides.some(s=>actual[s]!==ends[s])||JSON.stringify([...nums].sort())!==JSON.stringify([...opened].sort()))fail('geometry mismatch');};
 const events=new Map(q.playedEvents.filter(e=>e.turn!==-2).map(e=>[e.turn===-1?0:e.turn,e]));
 const passes=new Map(q.passHistory.map(p=>[p.turn,p]));
 for(let t=0;t<q.state.turns;t++){
  if(passes.has(t)){compare(passes.get(t).branchEnds,passes.get(t).openedNumbers);continue;}
  const ev=events.get(t);if(!ev)fail('missing event');
  for(let i=0;i<ev.tiles.length;i++){
   const [a,b]=ev.tiles[i];
   if(a===b){if(opened.has(a)||!sides.some(s=>ends[s]===a))fail('illegal double');opened.add(a);}
   else {const s=ev.side;if(i!==0||!sides.includes(s)||!opened.has(ends[s])||![a,b].includes(ends[s]))fail('illegal single');ends[s]=ends[s]===a?b:a;}
  }
 }
 compare(Object.fromEntries(sides.map(s=>[s,q.state.branchState.branches[s].end])),q.state.openingState.openedNumbers);
 return true;
}
module.exports={audit};

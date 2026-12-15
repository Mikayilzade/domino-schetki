'use strict';
// Constructed cooperative reachability search, 2026-12-15 21:46 Asia/Baku.
function experiment(require){
const e=require("./engine"),d=require("./turn-dispatcher"),i=require("./initializer"),r=require("./round-driver");
let visits=0,deals=0,witness=null;
const target=[2,3,4,5],reserved=target.map(x=>[x,x]),fixed=[[1,0],[0,6],[1,6]].map(x=>e.canonicalTile(...x));
for(let seed=61513000;seed<61513200&&!witness;seed++){
let pool=e.shuffledDeck(seed).filter(t=>!reserved.concat(fixed,[[1,1]]).some(x=>e.tileKey(x)===e.tileKey(t)));
let h=[...reserved,...fixed,...pool.slice(0,2)],rest=pool.slice(2),hands=[h,[[1,1],...rest.slice(0,8)],rest.slice(8,17)],stock=rest.slice(17);
let s=i.initializeThreePlayerRoundFromDeal({hands,stock,chooseFollowup:cs=>cs.find(x=>x.to===0||x.to===6)||cs[0]});deals++;
let beam=[{s,trace:[]}];
for(let depth=0;depth<35&&beam.length&&!witness;depth++){
let next=[],seen=new Set();
for(const q of beam){visits++;let p=q.s.currentPlayer,o=d.turnOptions(q.s.branchState,q.s.openingState,q.s.hands[p],q.s.stock);for(const a of o.actions.length?o.actions:[null]){
if(p===0&&a?.numbers?.length&&a.numbers.length!==4)continue;
let ns=r.stepRound(q.s,()=>a),trace=[...q.trace,a?{type:a.type,tile:a.tile,side:a.side,numbers:a.numbers}:null];
if(ns.outcome){if(ns.outcome.playerIndex===0&&ns.outcome.minus===-40){witness={seed,hands,stock,opening:s.openingFollowup,trace,outcome:ns.outcome};break}continue;}
let ends=e.SIDES.map(x=>ns.branchState.branches[x].end).sort(),k=JSON.stringify([ns.hands,ends,[...ns.openingState.openedNumbers].sort(),ns.currentPlayer,ns.consecutivePasses]);if(seen.has(k))continue;seen.add(k);
let ordinary=ns.hands[0].filter(t=>t[0]!==t[1]),matched=new Set(ends.filter(x=>target.includes(x))).size,open=ns.openingState.openedNumbers.size;
let score=-ordinary.length*20+matched*(ordinary.length>1?1:8)+open*5+ns.hands[1].length+ns.hands[2].length;
next.push({s:ns,trace,score});
}if(witness)break;}
next.sort((a,b)=>b.score-a.score);beam=next.slice(0,100);
}if(visits>35000)break;
}return{deals,visits,witness};
}
console.log(JSON.stringify(experiment(require)));
// Observed: {"deals":6,"visits":8023,"witness":{"seed":61513005,"hands":[[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],[[1,1],[0,2],[4,5],[2,6],[0,5],[5,6],[3,5],[1,4],[2,5]],[[4,6],[0,0],[6,6],[3,6],[3,4],[1,5],[0,4],[2,3],[0,3]]],"stock":[[2,4]],"opening":{"handIndex":6,"side":"up","tile":[1,4],"from":1,"to":4},"trace":[{"type":"single","tile":[1,5],"side":"left"},{"type":"single","tile":[1,2],"side":"right"},null,null,{"type":"single","tile":[0,1],"side":"down"},null,{"type":"double-sequence","numbers":[0]},{"type":"single","tile":[0,6],"side":"down"},null,{"type":"double-sequence","numbers":[6]},{"type":"single","tile":[1,6],"side":"down"},null,null,{"type":"mixed-finish","tile":[1,3],"side":"down","numbers":[2,3,4,5]}],"outcome":{"kind":"finish","playerIndex":0,"minus":-40,"remainders":[0,56,38]}}}
// qosha-research-0.5.3 / recovered qosa-1.0.0; global opening provisional. Constructed deals, not random strategy estimates. Native gates not run. Next: replay witness under side permutations and verify tile conservation.

'use strict';
// 2026-12-13 01:50 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// Biased ordinary-first exploration, later-round fixture; not strategy evidence.
function search(e,d,rd,init){
const out={deals:0,positions:0,rare:{},checks:0,blocks:0,finishes:0};
for(let seed=61214000;seed<61224000;seed++){
let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),z=e.mixSeed32(seed^54321)||1,trace=[];
out.deals++;
while(!s.outcome&&s.turns<200){
out.positions++;
const p=s.currentPlayer,h=s.hands[p],opts=d.turnOptions(s.branchState,s.openingState,h,s.stock);
for(const a of opts.actions.filter(a=>a.type==='mixed-finish'&&a.numbers.length>=3)){
const next=rd.stepRound(s,()=>a);out.checks++;
if(next.outcome?.minus!==-10*a.numbers.length||next.outcome.playerIndex!==p||next.hands[p].length)throw Error('bad finish');
const k=a.numbers.length;if(!out.rare[k])out.rare[k]={seed,turn:s.turns,player:p,hand:h,branches:s.branchState,opened:[...s.openingState.openedNumbers],action:a,trace:[...trace],count:0};out.rare[k].count++;
}
z^=z<<13;z^=z>>>17;z^=z<<5;const u=(z>>>0)/4294967296;
let choice=null;if(opts.actions.length){const ordinary=opts.actions.filter(a=>a.type==='single'||a.type==='mixed-finish');const pool=ordinary.length?ordinary:opts.actions;choice=pool[Math.floor(u*pool.length)];}
trace.push(choice);s=rd.stepRound(s,()=>choice);
}
if(!s.outcome)throw Error('limit');out[s.outcome.kind==='block'?'blocks':'finishes']++;
}return out;
}
console.log(JSON.stringify(search(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'))));
// V8 connector-loaded modules, native gates not executed. Global opening provisional; block scoring/loneZero unresolved.
// No historical samples pooled. Next: replay rare witnesses and test all branch permutations; if absent target constructive search.
// Observed: {"deals":10000,"positions":238776,"rare":{"3":{"seed":61216868,"turn":17,"player":0,"hand":[[3,3],[0,0],[3,5],[2,2]],"branches":{"center":[1,1],"branches":{"up":{"active":true,"end":2},"left":{"active":true,"end":5},"right":{"active":true,"end":3},"down":{"active":true,"end":0}}},"opened":[1,4,6,5],"action":{"type":"mixed-finish","handIndex":2,"side":"left","tile":[3,5],"from":5,"to":3,"sequence":[{"handIndex":0,"tile":[3,3],"number":3,"sides":["left","right"]},{"handIndex":0,"tile":[0,0],"number":0,"sides":["down"]},{"handIndex":0,"tile":[2,2],"number":2,"sides":["up"]}],"tiles":[[3,5],[3,3],[0,0],[2,2]],"numbers":[3,0,2],"finishDoubles":[[3,3],[0,0],[2,2]]},"trace":[{"type":"single","handIndex":3,"side":"down","tile":[0,1],"from":1,"to":0},{"type":"single","handIndex":4,"side":"right","tile":[1,3],"from":1,"to":3},null,null,{"type":"single","handIndex":0,"side":"left","tile":[1,4],"from":1,"to":4},null,{"type":"double-sequence","sequence":[{"handIndex":4,"tile":[4,4],"number":4,"sides":["left"]}],"tiles":[[4,4]],"numbers":[4]},{"type":"single","handIndex":3,"side":"left","tile":[4,6],"from":4,"to":6},{"type":"double-sequence","sequence":[{"handIndex":1,"tile":[6,6],"number":6,"sides":["left"]}],"tiles":[[6,6]],"numbers":[6]},null,{"type":"single","handIndex":5,"side":"left","tile":[1,6],"from":6,"to":1},null,null,{"type":"single","handIndex":0,"side":"left","tile":[1,5],"from":1,"to":5},null,{"type":"double-sequence","sequence":[{"handIndex":1,"tile":[5,5],"number":5,"sides":["left"]}],"tiles":[[5,5]],"numbers":[5]}],"count":24}},"checks":24,"blocks":318,"finishes":9682}

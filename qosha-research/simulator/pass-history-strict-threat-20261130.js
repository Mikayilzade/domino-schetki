'use strict';
const e=require('./engine'),h=require('./pass-history-conditioned-support'),d=require('./turn-dispatcher'),a=require('./hidden-world-enumeration'),rd=require('./round-driver');
function run(start=30118400,deals=400){
let positions=0,strict=0,changed=0,worlds=0,rollouts=0,blocks=0,finishes=0,rows=[];
for(let seed=start;seed<start+deals;seed++){
const r=h.simulateSeed(seed);if(r.outcome.kind==='finish')finishes++;else if(r.outcome.kind==='block')blocks++;else throw Error('unresolved');
for(const snap of r.eligible){
const s=snap.state,p=s.currentPlayer,seats=[(p+1)%3,(p+2)%3],known=new Set([...snap.playedTiles,...s.hands[p]].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)));
const raw=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0});
const ws=raw.filter(w=>snap.passHistory.every(q=>!h.passTimeHand(q.player===p?s.hands[p]:w.hiddenHands[seats.indexOf(q.player)],q,snap.playedEvents).hand.some(t=>q.forbiddenGlobal.includes(e.tileKey(t)))));
if(!ws.length)throw Error('empty support');
const scores=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock).actions.map(act=>{
const tr=d.applyTurn(s.branchState,s.openingState,s.hands[p],s.stock,act);
const pass=w=>!d.actionsForHand(tr.branchState,tr.openingState,w.hiddenHands[0]).length;
const threat=w=>{if(!pass(w))return false;return d.actionsForHand(tr.branchState,tr.openingState,w.hiddenHands[1]).some(z=>{const v=d.applyTurn(tr.branchState,tr.openingState,w.hiddenHands[1],[],z);return !v.hand.length;});};return {act,threat:ws.filter(threat).length,terminal:!tr.hand.length,prior:raw.filter(pass).length/raw.length,post:ws.filter(pass).length/ws.length};
});
if(scores.some(x=>x.terminal)||scores.length<2)continue;
positions++;
const x=scores.reduce((a,b)=>b.prior>a.prior?b:a),y=scores.reduce((a,b)=>b.post>a.post?b:a);
changed+=+(x!==y);if(y.post<=x.post+1e-12)continue;
strict++;worlds+=ws.length;
for(const policy of ['pips','doubles']){
let sums=[{win:0,pips:0,minus:0,block:0,turns:0,oppMinus:0},{win:0,pips:0,minus:0,block:0,turns:0,oppMinus:0}];
for(const w of ws)for(let i=0;i<2;i++){
const st=rd.cloneRoundState(s);seats.forEach((seat,j)=>st.hands[seat]=w.hiddenHands[j].map(t=>t.slice()));
const after=rd.stepRound(st,()=>[x,y][i].act);
const end=rd.runRound(after,(opts,state)=>{
const rank=act=>{const tiles=act.tiles||[act.tile];return (tiles.length===state.hands[state.currentPlayer].length?10000:0)+(policy==='doubles'?100*tiles.filter(t=>t[0]===t[1]).length:0)+e.pipSum(tiles)};
return opts.actions.reduce((a,b)=>rank(b)>rank(a)?b:a);
});
if(!['finish','block'].includes(end.outcome.kind))throw Error('unresolved rollout');
const o=end.outcome,z=sums[i];z.win+=+(o.playerIndex===p);z.pips+=o.remainders[p];z.minus+=o.playerIndex===p?o.minus:0;z.oppMinus+=o.playerIndex!==p?o.minus:0;z.block+=+(o.kind==='block');z.turns+=end.turns-s.turns;rollouts++;
}
rows.push({seed,turn:s.turns,policy,n:ws.length,priorPass:x.post,posteriorPass:y.post,priorThreat:x.threat,posteriorThreat:y.threat,sums});
}
}}
return {start,deals,positions,strict,changed,worlds,rollouts,finishes,blocks,rows};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));


// Run 2026-11-30 23:53 Asia/Baku; engine qosha-research-0.5.3 / qosa-1.0.0.
// 400 disjoint seeds 30118400..30118799; 384 finishes, 16 blocks, 404 eligible positions, 37 changed choices, 1 strict gain, 3 compatible worlds, 12 rollouts.
// Seed 30118743 turn 21, both pips and doubles continuation: pass probability 0 -> 1/3, joint pass + second opponent immediate finish threat 0 -> 0 worlds. Wins 1/3 -> 1/3, pip sums 2 -> 12, own and opponent minus 0 -> 0, blocks 1 -> 1, turn sums 15 -> 16. No reliable new general strategy finding.
// Cumulative strict series: 1400 seed rounds, 1515 eligible positions, 10 strict positions, 38 compatible worlds, 152 rollouts. Legacy 180000 separate.
// Isolated V8 CommonJS adapter, native gates not executed; uniform exact pass-compatible allocations, no choice likelihood; global-ever-open provisional, block winner and loneZero unresolved. Threat counts only joint immediate pass and second-seat finish, not threat after a played move. No match ranking or full median/double strata. Next: symmetric tie-break sensitivity and broader threat strata, including first opponent playing rather than passing.

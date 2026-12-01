'use strict';
const e=require('./engine'),h=require('./pass-history-conditioned-support'),d=require('./turn-dispatcher'),a=require('./hidden-world-enumeration'),rd=require('./round-driver');
function run(start=30115300,deals=600){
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
return {act,terminal:!tr.hand.length,prior:raw.filter(pass).length/raw.length,post:ws.filter(pass).length/ws.length};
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
const choose=(opts,state)=>{
const rank=act=>{const tiles=act.tiles||[act.tile];return (tiles.length===state.hands[state.currentPlayer].length?10000:0)+(policy==='doubles'?100*tiles.filter(t=>t[0]===t[1]).length:0)+e.pipSum(tiles)};
return opts.actions.reduce((a,b)=>rank(b)>rank(a)?b:a);
};
let probe=after;for(let j=0;j<2&&!probe.outcome;j++)probe=rd.stepRound(probe,choose);const z0=sums[i];z0.returnAlive=(z0.returnAlive||0)+ +(!probe.outcome);z0.returnMoves=(z0.returnMoves||0)+(!probe.outcome?d.turnOptions(probe.branchState,probe.openingState,probe.hands[p],probe.stock).actions.length:0);const end=rd.runRound(after,choose);
if(!['finish','block'].includes(end.outcome.kind))throw Error('unresolved rollout');
const o=end.outcome,z=sums[i];z.win+=+(o.playerIndex===p);z.pips+=o.remainders[p];z.minus+=o.playerIndex===p?o.minus:0;z.oppMinus+=o.playerIndex!==p?o.minus:0;z.block+=+(o.kind==='block');z.turns+=end.turns-s.turns;rollouts++;
}
rows.push({seed,turn:s.turns,policy,n:ws.length,priorPass:x.post,posteriorPass:y.post,sums});
}
}}
return {start,deals,positions,strict,changed,worlds,rollouts,finishes,blocks,rows};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));

// 2026-12-01 10:48 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0. Isolated V8 CommonJS execution; native gates not run. Uniform exact pass-compatible worlds, first-action ties, provisional global-ever-open, blocks unassigned, loneZero unresolved. Return moves count actions including equivalent sides, not distinct tiles. Historical 180000 separate. Next: deduplicate return moves by tile and branch-end multiset; compare second-cycle survival on independent seeds. No match first place or median measured.
// {"start":30125000,"deals":400,"positions":503,"strict":5,"changed":53,"worlds":18,"rollouts":72,"finishes":377,"blocks":23,"rows":[{"seed":30125061,"turn":20,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":2,"oppMinus":0,"returnAlive":0,"returnMoves":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":5,"oppMinus":0,"returnAlive":1,"returnMoves":3}]},{"seed":30125061,"turn":20,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":2,"oppMinus":0,"returnAlive":0,"returnMoves":0},{"win":0,"pips":4,"minus":0,"block":0,"turns":5,"oppMinus":0,"returnAlive":1,"returnMoves":3}]},{"seed":30125182,"turn":17,"policy":"pips","n":10,"priorPass":0.4,"posteriorPass":1,"sums":[{"win":1,"pips":44,"minus":0,"block":1,"turns":93,"oppMinus":0,"returnAlive":10,"returnMoves":10},{"win":3,"pips":48,"minus":0,"block":2,"turns":97,"oppMinus":0,"returnAlive":10,"returnMoves":10}]},{"seed":30125182,"turn":17,"policy":"doubles","n":10,"priorPass":0.4,"posteriorPass":1,"sums":[{"win":1,"pips":44,"minus":0,"block":1,"turns":93,"oppMinus":0,"returnAlive":10,"returnMoves":10},{"win":3,"pips":48,"minus":0,"block":2,"turns":97,"oppMinus":0,"returnAlive":10,"returnMoves":10}]},{"seed":30125182,"turn":23,"policy":"pips","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":4,"oppMinus":0,"returnAlive":0,"returnMoves":0},{"win":1,"pips":8,"minus":0,"block":0,"turns":6,"oppMinus":0,"returnAlive":1,"returnMoves":2}]},{"seed":30125182,"turn":23,"policy":"doubles","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":4,"oppMinus":0,"returnAlive":0,"returnMoves":0},{"win":1,"pips":8,"minus":0,"block":0,"turns":6,"oppMinus":0,"returnAlive":1,"returnMoves":2}]},{"seed":30125264,"turn":20,"policy":"pips","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":15,"oppMinus":0,"returnAlive":3,"returnMoves":3},{"win":0,"pips":3,"minus":0,"block":0,"turns":16,"oppMinus":0,"returnAlive":3,"returnMoves":3}]},{"seed":30125264,"turn":20,"policy":"doubles","n":3,"priorPass":0,"posteriorPass":0.3333333333333333,"sums":[{"win":0,"pips":9,"minus":0,"block":0,"turns":15,"oppMinus":0,"returnAlive":3,"returnMoves":3},{"win":0,"pips":3,"minus":0,"block":0,"turns":16,"oppMinus":0,"returnAlive":3,"returnMoves":3}]},{"seed":30125307,"turn":24,"policy":"pips","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":1,"pips":3,"minus":0,"block":0,"turns":13,"oppMinus":0,"returnAlive":2,"returnMoves":6},{"win":0,"pips":21,"minus":0,"block":0,"turns":12,"oppMinus":0,"returnAlive":2,"returnMoves":1}]},{"seed":30125307,"turn":24,"policy":"doubles","n":2,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":1,"pips":3,"minus":0,"block":0,"turns":13,"oppMinus":0,"returnAlive":2,"returnMoves":6},{"win":0,"pips":21,"minus":0,"block":0,"turns":12,"oppMinus":0,"returnAlive":2,"returnMoves":1}]}]}

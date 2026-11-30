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
const end=rd.runRound(after,(opts,state)=>{
const rank=act=>{const tiles=act.tiles||[act.tile];return (tiles.length===state.hands[state.currentPlayer].length?10000:0)+(policy==='doubles'?100*tiles.filter(t=>t[0]===t[1]).length:0)+e.pipSum(tiles)};
return opts.actions.reduce((a,b)=>rank(b)>rank(a)?b:a);
});
if(!['finish','block'].includes(end.outcome.kind))throw Error('unresolved rollout');
const o=end.outcome,z=sums[i];z.win+=+(o.playerIndex===p);z.pips+=o.remainders[p];z.minus+=o.playerIndex===p?o.minus:0;z.oppMinus+=o.playerIndex!==p?o.minus:0;z.block+=+(o.kind==='block');z.turns+=end.turns-s.turns;rollouts++;
}
rows.push({seed,turn:s.turns,policy,n:ws.length,priorPass:x.post,posteriorPass:y.post,sums});
}
}}
return {start,deals,positions,strict,changed,worlds,rollouts,finishes,blocks,rows};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));

// Run 2026-11-30 18:46 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// {"start":30115300,"deals":600,"positions":644,"strict":5,"changed":49,"worlds":22,"rollouts":88,"finishes":563,"blocks":37,"rows":[{"seed":30115320,"turn":16,"policy":"pips","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":0,"pips":60,"minus":0,"block":0,"turns":71,"oppMinus":-30},{"win":0,"pips":59,"minus":0,"block":0,"turns":74,"oppMinus":-30}]},{"seed":30115320,"turn":16,"policy":"doubles","n":10,"priorPass":0,"posteriorPass":0.1,"sums":[{"win":0,"pips":36,"minus":0,"block":0,"turns":80,"oppMinus":0},{"win":0,"pips":54,"minus":0,"block":1,"turns":84,"oppMinus":0}]},{"seed":30115374,"turn":22,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":10,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":2,"minus":0,"block":0,"turns":8,"oppMinus":0}]},{"seed":30115374,"turn":22,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":10,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":2,"minus":0,"block":0,"turns":8,"oppMinus":0}]},{"seed":30115492,"turn":23,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":3,"minus":0,"block":0,"turns":3,"oppMinus":0}]},{"seed":30115492,"turn":23,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":2,"minus":0,"block":0,"turns":2,"oppMinus":0},{"win":0,"pips":3,"minus":0,"block":0,"turns":3,"oppMinus":0}]},{"seed":30115559,"turn":19,"policy":"pips","n":6,"priorPass":0,"posteriorPass":0.16666666666666666,"sums":[{"win":1,"pips":27,"minus":0,"block":2,"turns":52,"oppMinus":0},{"win":0,"pips":21,"minus":0,"block":3,"turns":52,"oppMinus":0}]},{"seed":30115559,"turn":19,"policy":"doubles","n":6,"priorPass":0,"posteriorPass":0.16666666666666666,"sums":[{"win":2,"pips":24,"minus":0,"block":1,"turns":47,"oppMinus":0},{"win":0,"pips":21,"minus":0,"block":2,"turns":48,"oppMinus":0}]},{"seed":30115673,"turn":20,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":3,"minus":0,"block":0,"turns":22,"oppMinus":0},{"win":1,"pips":3,"minus":0,"block":0,"turns":25,"oppMinus":0}]},{"seed":30115673,"turn":20,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":1,"pips":3,"minus":0,"block":0,"turns":22,"oppMinus":0},{"win":1,"pips":3,"minus":0,"block":0,"turns":25,"oppMinus":0}]}]}
// Exact common pass-compatible worlds, global-ever-open provisional; deterministic first-action tie breaks; uniform support ignores choice likelihood. Blocks unassigned, win means empty-hand finish only. No native gate, no match scores. Historical 180000 separate. Next: repeat on disjoint seeds and test tie-break sensitivity; aggregate by deal, not world. This file is a standalone run-data checkpoint.

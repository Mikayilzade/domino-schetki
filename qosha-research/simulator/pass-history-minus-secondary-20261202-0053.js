'use strict';
const e=require('./engine'),h=require('./pass-history-conditioned-support'),d=require('./turn-dispatcher'),a=require('./hidden-world-enumeration'),rd=require('./round-driver');
function run(start=30136500,deals=400){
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
const threat=w=>{const [first,second]=w.hiddenHands;const opts=d.actionsForHand(tr.branchState,tr.openingState,first);const canFinish=(b,o,hand)=>d.actionsForHand(b,o,hand).some(z=>!d.applyTurn(b,o,hand,[],z).hand.length);if(!opts.length)return canFinish(tr.branchState,tr.openingState,second);return opts.some(z=>{const next=d.applyTurn(tr.branchState,tr.openingState,first,[],z);return !next.hand.length||canFinish(next.branchState,next.openingState,second);});};const weighted=(w,policy, mobility=false)=>{const st=rd.cloneRoundState(s);seats.forEach((seat,j)=>st.hands[seat]=w.hiddenHands[j].map(t=>t.slice()));let z=rd.stepRound(st,()=>act);for(let k=0;k<2&&!z.outcome;k++)z=rd.stepRound(z,(opts,state)=>opts.actions.reduce((a,b)=>{const rank=t=>{const ts=t.tiles||[t.tile];return (ts.length===state.hands[state.currentPlayer].length?10000:0)+(policy==='doubles'?100*ts.filter(t=>t[0]===t[1]).length:0)+(policy==='light'?-e.pipSum(ts):policy==='shed-count'?10*ts.length+e.pipSum(ts):e.pipSum(ts))};return rank(b)>rank(a)?b:a}));if(mobility){if(z.outcome)return 0;const acts=d.actionsForHand(z.branchState,z.openingState,z.hands[p]);return mobility==='minus'?Math.max(0,...acts.map(t=>{const q=d.applyTurn(z.branchState,z.openingState,z.hands[p],[],t);return q.hand.length?0:q.playedTiles.filter(t=>t[0]===t[1]).length;})):mobility==='count'?new Set(acts.flatMap(t=>d.applyTurn(z.branchState,z.openingState,z.hands[p],[],t).playedTiles.map(e.tileKey))).size:acts.some(t=>!d.applyTurn(z.branchState,z.openingState,z.hands[p],[],t).hand.length)?100:0;}return z.outcome?.kind==='finish'&&z.outcome.playerIndex!==p;};return {act,minusPotential:['pips','doubles','light'].reduce((n,policy)=>n+ws.reduce((v,w)=>v+weighted(w,policy,'minus'),0),0),count:['pips','doubles','light'].reduce((n,policy)=>n+ws.reduce((v,w)=>v+weighted(w,policy,'count'),0),0),mobility:['pips','doubles','light'].reduce((n,policy)=>n+ws.reduce((v,w)=>v+weighted(w,policy,true),0),0),weighted:['pips','doubles','light'].reduce((n,policy)=>n+ws.filter(w=>weighted(w,policy)).length,0),threat:ws.filter(threat).length,terminal:!tr.hand.length,prior:raw.filter(pass).length/raw.length,post:ws.filter(pass).length/ws.length};
});
if(scores.some(x=>x.terminal)||scores.length<2)continue;
positions++;
const x=scores.reduce((a,b)=>b.weighted<a.weighted||(b.weighted===a.weighted&&(b.threat<a.threat||(b.threat===a.threat&&b.count>a.count)))?b:a),y=scores.reduce((a,b)=>b.weighted<a.weighted||(b.weighted===a.weighted&&(b.threat<a.threat||(b.threat===a.threat&&(b.count>a.count||(b.count===a.count&&b.minusPotential>a.minusPotential)))))?b:a);
changed+=+(x!==y);if(y===x||y.weighted!==x.weighted||y.threat!==x.threat)continue;
strict++;worlds+=ws.length;
for(const policy of ['pips','doubles','light']){
let sums=[{win:0,pips:0,minus:0,block:0,turns:0,oppMinus:0,hist:[0,0,0,0,0]},{win:0,pips:0,minus:0,block:0,turns:0,oppMinus:0,hist:[0,0,0,0,0]}];
for(const w of ws)for(let i=0;i<2;i++){
const st=rd.cloneRoundState(s);seats.forEach((seat,j)=>st.hands[seat]=w.hiddenHands[j].map(t=>t.slice()));
const after=rd.stepRound(st,()=>[x,y][i].act);
const end=rd.runRound(after,(opts,state)=>{
const rank=act=>{const tiles=act.tiles||[act.tile];return (tiles.length===state.hands[state.currentPlayer].length?10000:0)+(policy==='doubles'?100*tiles.filter(t=>t[0]===t[1]).length:0)+(policy==='light'?-e.pipSum(tiles):policy==='shed-count'?10*tiles.length+e.pipSum(tiles):e.pipSum(tiles))};
return opts.actions.reduce((a,b)=>rank(b)>rank(a)?b:a);
});
if(!['finish','block'].includes(end.outcome.kind))throw Error('unresolved rollout');
const o=end.outcome,z=sums[i];z.win+=+(o.kind==='finish'&&o.playerIndex===p);if(o.kind==='finish'&&o.playerIndex===p)z.hist[-o.minus/10]++;z.pips+=o.remainders[p];z.minus+=o.playerIndex===p?o.minus:0;z.oppMinus+=o.playerIndex!==p?o.minus:0;z.block+=+(o.kind==='block');z.turns+=end.turns-s.turns;rollouts++;
}
rows.push({seed,turn:s.turns,policy,n:ws.length,priorPass:x.post,posteriorPass:y.post,priorThreat:x.threat,posteriorThreat:y.threat,priorMobility:x.mobility,posteriorMobility:y.mobility,priorMinusPotential:x.minusPotential,posteriorMinusPotential:y.minusPotential,priorWeighted:x.weighted,posteriorWeighted:y.weighted,sums});
}
}}
return {start,deals,positions,strict,changed,worlds,rollouts,finishes,blocks,rows};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));


// 2026-12-02 00:53 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0; 3x9. Mobility-first vs mobility-first with next-turn terminal double count secondary tie break. Exact uniform pass-compatible worlds, provisional global-ever-open, block allocation and loneZero unresolved; native gates not run. Double count is proxy for minus, not scoring validation. Historical 180000 separate. Reproduce run(30142100,400). Next: test minus potential as primary tie-break before mobility count, with matched threat and independent seeds.
// {"start":30142100,"deals":400,"positions":442,"strict":0,"changed":0,"worlds":0,"rollouts":0,"finishes":383,"blocks":17,"rows":[]}

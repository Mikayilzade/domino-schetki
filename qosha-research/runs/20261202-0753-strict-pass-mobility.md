# 2026-12-02 07:53 Asia/Baku — strict pass mobility holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9. Isolated V8 CommonJS adapter, native gates not executed. Disjoint candidate seed range 30122500..30122899. Prior versus pass-conditioned next-opponent pass maximization; exact compatible worlds and identical pips/doubles continuation policies. Added own next-turn mobility after two opponent turns (terminal probes contribute zero to mobility sum but not stuck count), and retained doubles immediately after candidate. Global-ever-open provisional, blocks unassigned, loneZero unresolved; win means empty-hand finish, not match first place. Uniform support ignores choice likelihood; first-action ties. Historical 180000 separate. No median or full double strata.

Results:
```json
{"start":30122500,"deals":400,"positions":439,"strict":6,"changed":43,"worlds":14,"rollouts":56,"finishes":377,"blocks":23,"rows":[{"seed":30122515,"turn":19,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":1,"pips":13,"minus":0,"block":0,"turns":22,"oppMinus":0,"mobility":5,"stuck":1,"retained":0},{"win":2,"pips":2,"minus":0,"block":0,"turns":24,"oppMinus":0,"mobility":8,"stuck":0,"retained":0}]},{"seed":30122515,"turn":19,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.5,"sums":[{"win":1,"pips":13,"minus":0,"block":0,"turns":22,"oppMinus":0,"mobility":5,"stuck":1,"retained":0},{"win":2,"pips":2,"minus":0,"block":0,"turns":24,"oppMinus":0,"mobility":8,"stuck":0,"retained":0}]},{"seed":30122595,"turn":21,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0}]},{"seed":30122595,"turn":21,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0}]},{"seed":30122632,"turn":22,"policy":"pips","n":3,"priorPass":0,"posteriorPass":0.6666666666666666,"sums":[{"win":0,"pips":17,"minus":0,"block":0,"turns":19,"oppMinus":0,"mobility":3,"stuck":0,"retained":3},{"win":0,"pips":16,"minus":0,"block":0,"turns":22,"oppMinus":0,"mobility":6,"stuck":0,"retained":3}]},{"seed":30122632,"turn":22,"policy":"doubles","n":3,"priorPass":0,"posteriorPass":0.6666666666666666,"sums":[{"win":0,"pips":17,"minus":0,"block":0,"turns":19,"oppMinus":0,"mobility":3,"stuck":0,"retained":3},{"win":0,"pips":36,"minus":0,"block":0,"turns":17,"oppMinus":0,"mobility":6,"stuck":0,"retained":3}]},{"seed":30122644,"turn":17,"policy":"pips","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":47,"minus":0,"block":0,"turns":27,"oppMinus":-20,"mobility":7,"stuck":3,"retained":0},{"win":0,"pips":20,"minus":0,"block":0,"turns":30,"oppMinus":-10,"mobility":18,"stuck":1,"retained":0}]},{"seed":30122644,"turn":17,"policy":"doubles","n":4,"priorPass":0,"posteriorPass":0.25,"sums":[{"win":0,"pips":8,"minus":0,"block":0,"turns":32,"oppMinus":0,"mobility":28,"stuck":0,"retained":0},{"win":0,"pips":8,"minus":0,"block":0,"turns":33,"oppMinus":0,"mobility":26,"stuck":0,"retained":0}]},{"seed":30122701,"turn":23,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":3,"minus":0,"block":0,"turns":2,"oppMinus":0,"mobility":0,"stuck":0,"retained":0},{"win":0,"pips":2,"minus":0,"block":0,"turns":3,"oppMinus":0,"mobility":0,"stuck":0,"retained":0}]},{"seed":30122701,"turn":23,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":3,"minus":0,"block":0,"turns":2,"oppMinus":0,"mobility":0,"stuck":0,"retained":0},{"win":0,"pips":2,"minus":0,"block":0,"turns":3,"oppMinus":0,"mobility":0,"stuck":0,"retained":0}]},{"seed":30122711,"turn":21,"policy":"pips","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":1,"minus":0,"block":0,"turns":2,"oppMinus":0,"mobility":0,"stuck":0,"retained":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0}]},{"seed":30122711,"turn":21,"policy":"doubles","n":1,"priorPass":0,"posteriorPass":1,"sums":[{"win":0,"pips":1,"minus":0,"block":0,"turns":2,"oppMinus":0,"mobility":0,"stuck":0,"retained":0},{"win":1,"pips":0,"minus":0,"block":0,"turns":4,"oppMinus":0,"mobility":1,"stuck":0,"retained":0}]}]}
```

Source blobs: {"pass-history-strict-continuation-20261130":"4e6a468201acc056e65a7adaa3c1437c4a00cadb","engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"06c3019e8581363c448244367d69bcb13c8432eb"}. Reproduce with existing strict continuation runner and following modifications:
```js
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
let probe=after;for(let k=0;k<2&&!probe.outcome;k++)probe=rd.stepRound(probe,choose);const mobility=probe.outcome?null:d.actionsForHand(probe.branchState,probe.openingState,probe.hands[p]).length;const end=rd.runRound(after,choose);
if(!['finish','block'].includes(end.outcome.kind))throw Error('unresolved rollout');
const o=end.outcome,z=sums[i];z.mobility=(z.mobility||0)+(mobility||0);z.stuck=(z.stuck||0)+ +(mobility===0);z.retained=(z.retained||0)+after.hands[p].filter(t=>t[0]===t[1]).length;z.win+=+(o.playerIndex===p);z.pips+=o.remainders[p];z.minus+=o.playerIndex===p?o.minus:0;z.oppMinus+=o.playerIndex!==p?o.minus:0;z.block+=+(o.kind==='block');z.turns+=end.turns-s.turns;rollouts++;
}
rows.push({seed,turn:s.turns,policy,n:ws.length,priorPass:x.post,posteriorPass:y.post,sums});
}
}}
return {start,deals,positions,strict,changed,worlds,rollouts,finishes,blocks,rows};
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));


```
Next: compare mobility and retention against win differences by position, then test symmetric tie breaks; complete native gates before treating findings as validated.

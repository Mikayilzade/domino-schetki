# 2027-01-01 19:54 Asia/Baku — three-tile defense

Engine 0.5.3 / qosa-1.0.0; provisional global-ever-open, block and loneZero unresolved. Actual six GitHub modules executed in isolated V8 adapter, not native gates. 300 subsequent-round seeds 65400000..65400299; all moderate-double-hold. Exact hidden allocation support conditioned on both opponents' passes, uniform weighting; no choice likelihood. Compare baseline action with minimum immediate mixed-finish threat over legal actions, not full continuation. Results: {"deals":300,"turns":6960,"positions":599,"worlds":9971,"baselineThreat":11,"defenseThreat":9,"positionsImproved":2,"actualMissing":0,"minus":{"0":235,"-10":57,"-20":2},"blocks":6}. Threat counts are eligible world-position pairs, not independent deals or realized finishes. No counterfactual win/pips/regret measured. Cumulative historical total unreconciled. Next: check pure three-double finish as well, then paired full continuation and independent seeds. No live files or Actions changed.

Reproduce from simulator directory (wrap in function):
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');
let z={deals:0,turns:0,positions:0,worlds:0,baselineThreat:0,defenseThreat:0,positionsImproved:0,actualMissing:0,minus:{},blocks:0};
const deck=e.createDoubleSixDeck(),key=e.tileKey;
for(let seed=65400000;seed<65400300;seed++){
let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),played=new Set(['1-1']),ex=[new Set(),new Set(),new Set()];
if(s.openingFollowup)played.add(key(s.openingFollowup.tile));
if(s.openingPassed)for(let v of deck)if(v.includes(1)&&v[0]!==v[1])ex[s.starter].add(key(v));
while(!s.outcome){let p=s.currentPlayer,q=(p+1)%3,h=(p+2)%3,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);
if(s.stock.length)throw Error('stock');
if(o.phase==='pass')for(let v of deck)if(d.actionsForHand(s.branchState,s.openingState,[v]).length)ex[p].add(key(v));
let a=o.phase==='play'?st.chooseBy('moderate-double-hold',o,{seed,state:s}):null;
if(s.hands[q].length===3&&o.actions.length>1){
let pool=deck.filter(v=>!played.has(key(v))&&!s.hands[p].some(x=>key(x)===key(v))),worlds=[];
for(let j=0;j<pool.length;j++)for(let k=j+1;k<pool.length;k++)for(let l=k+1;l<pool.length;l++){let ids=[j,k,l],hand=ids.map(x=>pool[x]);if(hand.some(v=>ex[q].has(key(v)))||pool.some((v,x)=>!ids.includes(x)&&ex[h].has(key(v))))continue;worlds.push(hand)}
if(!worlds.some(w=>w.map(key).sort().join()===s.hands[q].map(key).sort().join()))z.actualMissing++;
let risk=b=>{let t=r.stepRound(s,()=>b);if(t.outcome)return 0;return worlds.filter(w=>d.mixedFinishActions(t.branchState,t.openingState,w).some(m=>m.tiles?m.tiles.length>=2:true)).length};
let base=risk(a),best=Math.min(...o.actions.map(risk));z.positions++;z.worlds+=worlds.length;z.baselineThreat+=base;z.defenseThreat+=best;z.positionsImproved+=+(best<base);
}
if(a)for(let v of a.type==='single'?[a.tile]:a.tiles)played.add(key(v));s=r.stepRound(s,()=>a);z.turns++;if(s.turns>200)throw Error('limit')}
z.deals++;if(s.outcome.kind==='block')z.blocks++;else z.minus[s.outcome.minus]=(z.minus[s.outcome.minus]||0)+1}
return z;
```

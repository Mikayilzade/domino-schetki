'use strict';
// Research-only invariant regression: deterministic 3x9 hands, no live PWA changes.
// Run: node qosha-research/simulator/round-conservation-v2.js
const assert=require('node:assert/strict');
const e=require('./engine');
const init=require('./initializer');
const driver=require('./round-driver');
const dispatcher=require('./turn-dispatcher');
const sides=e.SIDES;
const key=e.tileKey;
function inventory(state){
 const tiles=[...state.hands.flat(),...state.stock,...state.played];
 assert.equal(tiles.length,28,'28 tiles conserved');
 assert.equal(new Set(tiles.map(key)).size,28,'no duplicated or lost tile');
}
function play(seed,allocate){
 let setup,redeals=0,acceptedSeed,allocation;
 do{
  acceptedSeed=allocate();
  const deal=e.dealThreeByNine(acceptedSeed);
  allocation=JSON.stringify([deal.hands.map(h=>h.map(key).sort()),deal.stock.map(key)]);
  setup=init.initializeThreePlayerRoundFromDeal({...deal,isFirstRound:true});
  if(setup.kind==='redeal')redeals++;
 }while(setup.kind==='redeal');
 assert.equal(setup.kind,'ready');
 // Opening 1-1 and optional follow-up have already left the hands.
 const all=e.createDoubleSixDeck();
 const inHands=new Set([...setup.hands.flat(),...setup.stock].map(key));
 let played=all.filter(t=>!inHands.has(key(t)));
 let state={...setup,played};
 inventory(state);
 let turns=0;
 while(!state.outcome && turns<200){
  const p=state.currentPlayer;
  const opts=dispatcher.turnOptions(state.branchState,state.openingState,state.hands[p],state.stock);
  if(opts.phase==='play')assert.ok(opts.actions.length>0,'play phase has legal choices');
  const action=opts.phase==='play'?opts.actions[e.mixSeed32(seed^Math.imul(turns+1,0x9e3779b9))%opts.actions.length]:null;
  const tr=dispatcher.applyTurn(state.branchState,state.openingState,state.hands[p],state.stock,action);
  // Assert the transition's complete tile movement, not a tautological length check.
  const beforeHand=state.hands[p].map(key);
  const afterHand=tr.hand.map(key);
  const removed=beforeHand.filter(k=>!afterHand.includes(k));
  const gained=afterHand.filter(k=>!beforeHand.includes(k));
  const drawnKey=tr.drawnTile?key(tr.drawnTile):null;
  // Independently audit stock identity, not merely its length or draw flag.
  assert.equal(state.stock.length-tr.stock.length,tr.drawn?1:0,'stock delta equals draw');
  assert.deepEqual(tr.stock,tr.drawn?state.stock.slice(1):state.stock,'draw consumes only stock head');
  if(tr.drawn)assert.equal(drawnKey,key(state.stock[0]),'drawn tile is stock head');
  for(const t of tr.playedTiles)assert.ok(beforeHand.includes(key(t))||key(t)===drawnKey,'played tile originated in hand or draw');
  const playedKeys=tr.playedTiles.map(key);
  assert.equal(new Set(playedKeys).size,playedKeys.length,'no tile played twice');
  assert.equal(tr.drawn,Boolean(drawnKey),'draw flag matches drawn tile');
  assert.deepEqual([...removed,...(drawnKey?[drawnKey]:[])].sort(),
                   [...playedKeys,...gained].sort(),'hand delta reconciles with draw and plays');
  if(tr.action?.type==='mixed-finish'){
   assert.equal(tr.playedTiles.length,1+tr.finishDoubles.length,'mixed finish includes ordinary tile');
  }else if(tr.action?.type==='double-sequence'){
   assert.equal(tr.playedTiles.length,tr.finishDoubles.length,'double sequence counts all played doubles');
  }else if(tr.action?.type==='single'){
   assert.equal(tr.playedTiles.length,1,'single action plays exactly one tile');
  }else assert.equal(tr.playedTiles.length,0,'pass plays no tiles');
  const next=driver.stepRound(state,()=>action);
  assert.deepEqual(next.hands[p],tr.hand,'step and dispatcher agree');
  assert.deepEqual(next.stock,tr.stock,'stock agrees');
  assert.deepEqual(next.branchState,tr.branchState,'branch transition agrees');
  assert.equal(next.consecutivePasses,tr.passed?state.consecutivePasses+1:0,'pass counter agrees');
  if(next.outcome?.kind==='block'){
   assert.equal(next.stock.length,0,'block requires empty stock');
   assert.ok(next.consecutivePasses>=3,'block requires full pass cycle');
   assert.deepEqual(next.outcome.remainders,next.hands.map(e.pipSum),'block pip sums agree');
  }
  assert.deepEqual([...next.openingState.openedNumbers].sort(),[...tr.openingState.openedNumbers].sort(),'opening transition agrees');
  assert.equal(next.turns,state.turns+1,'exactly one turn increment');
  assert.equal(next.currentPlayer,next.outcome?p:(p+1)%3,'clockwise turn advance');
  played.push(...tr.playedTiles);
  state={...next,played};
  inventory(state);
  for(const side of sides){
   const b=state.branchState.branches[side];
   assert.ok(Number.isInteger(b.end)&&b.end>=0&&b.end<=6);
  }
  turns++;
 }
 assert.ok(state.outcome && ['finish','block'].includes(state.outcome.kind),'round terminates');
 if(state.outcome.kind==='finish'){
  assert.equal(state.hands[state.outcome.playerIndex].length,0);
  assert.ok([0,-10,-20,-30,-40].includes(state.outcome.minus));
 }
 return {turns,kind:state.outcome.kind,redeals,acceptedSeed,allocation};
}
// Targeted stock fixtures: ordinary 3x9 initialization empties the stock,
// so full-round tests alone cannot exercise draw/pass stock transitions.
function stockTransitionFixtures(){
 const branchState=e.createBranchState([1,1]);
 const openingState=e.createOpeningState([1]);
 const dead=[[2,3],[4,6]];
 const cases=[
  {stock:[[1,6]],expectDraw:true,expectPass:false,expectPlayed:'1-6'},
  {stock:[[0,0]],expectDraw:true,expectPass:true,expectPlayed:null},
  {stock:[],expectDraw:false,expectPass:true,expectPlayed:null}
 ];
 for(const f of cases){
  const options=dispatcher.turnOptions(branchState,openingState,dead,f.stock);
  assert.equal(options.drawn,f.expectDraw);
  assert.equal(options.phase==='pass',f.expectPass);
  const choice=options.phase==='play'?options.actions.find(a=>a.type==='single'&&key(a.tile)===f.expectPlayed):null;
  if(!f.expectPass)assert.ok(choice,'drawn legal tile can be played');
  const result=dispatcher.applyTurn(branchState,openingState,dead,f.stock,choice);
  assert.equal(result.drawn,f.expectDraw);
  assert.equal(result.passed,f.expectPass);
  assert.equal(result.stock.length,f.stock.length-(f.expectDraw?1:0));
  assert.deepEqual(result.playedTiles.map(key),f.expectPlayed?[f.expectPlayed]:[]);
  assert.deepEqual(result.hand.map(key).sort(),
    (f.expectDraw&&!f.expectPlayed?[...dead,f.stock[0]]:dead).map(key).sort());
 }
 return cases.length;
}
function run(){
 const stockFixtures=stockTransitionFixtures();
 const seeds=Array.from({length:1000},(_,i)=>21000000+i);
 let cursor=seeds[0];
 const outcomes=seeds.map(seed=>play(seed,()=>cursor++));
 const uniqueAcceptedSeeds=new Set(outcomes.map(x=>x.acceptedSeed)).size;
 const uniqueAllocations=new Set(outcomes.map(x=>x.allocation)).size;
 assert.equal(uniqueAcceptedSeeds,seeds.length);
 assert.equal(uniqueAllocations,seeds.length);
 const redeals=outcomes.reduce((n,x)=>n+x.redeals,0);
 assert.equal(cursor-seeds[0],seeds.length+redeals);
 const blocks=outcomes.filter(x=>x.kind==='block').length;
 return {schema:'qosha-round-conservation/v2',uniqueAcceptedSeeds,uniqueAllocations,redeals,attemptSeeds:[seeds[0],cursor-1],passed:true,stockFixtures,engine:'qosha-research-0.5.3',seeds:[seeds[0],seeds.at(-1)],deals:outcomes.length,blocks,meanTurns:outcomes.reduce((n,x)=>n+x.turns,0)/outcomes.length};
}
if(require.main===module)console.log(JSON.stringify(run(),null,2));
module.exports={run};

// Checkpoint 2026-12-05 01:53 Asia/Baku: recovered qosa-1.0.0; isolated V8 replay (not native Node).
// {"result":{"schema":"qosha-round-conservation/v2","uniqueAcceptedSeeds":1000,"uniqueAllocations":1000,"redeals":39,"attemptSeeds":[21000000,21001038],"passed":true,"stockFixtures":3,"engine":"qosha-research-0.5.3","seeds":[21000000,21000999],"deals":1000,"blocks":43,"meanTurns":23.632},"checks":499883,"blobs":{"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-conservation-regression":"ece052c9bb756c168291c99439494c85b2e60bf5"}}
// Validation only; no strategy comparisons. Recent strategy subtotal 15216; legacy 180000 separate.
// Branch unlock, block allocation and loneZero provisional. Next: native replay and integrate v2 coverage into gate.

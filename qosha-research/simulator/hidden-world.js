'use strict';
// Fixed-visible hidden-world sampler for real-position Monte Carlo.
// Caller MUST provide every known/played tile explicitly; branch ends alone are not tile history.

const e=require('./engine');
const {cloneRoundState}=require('./round-driver');
const {actionKey,evaluateDecisionInWorld,aggregateWorlds,aggregatePairedWorldsStrict}=require('./decision-regret');

function mixSeed(seed){
  let x=Number(seed)>>>0;
  x=(x+0x9e3779b9)>>>0;
  x=Math.imul(x^(x>>>16),0x21f0aaad)>>>0;
  x=Math.imul(x^(x>>>15),0x735a2d97)>>>0;
  return (x^(x>>>15))>>>0;
}
function rng(seed){
  let x=mixSeed(seed)||0x9e3779b9;
  return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};
}
function shuffle(xs,seed){
  const a=xs.slice(),r=rng(seed);
  for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function allTiles(){const a=[];for(let i=0;i<=6;i++)for(let j=i;j<=6;j++)a.push([i,j]);return a;}
function keys(xs){return xs.map(e.tileKey);}
function assertUnique(xs,label){
  const k=keys(xs); if(new Set(k).size!==k.length)throw new Error('duplicate tile in '+label);
}
function assertValidTiles(xs,label){
  for(const tile of xs){
    if(!Array.isArray(tile)||tile.length!==2||
       !tile.every(n=>Number.isInteger(n)&&n>=0&&n<=6))
      throw new Error('invalid double-six tile in '+label);
  }
}
function hiddenPool({focalHand,knownTiles}){
  const known=[...focalHand,...knownTiles];
  assertValidTiles(known,'visible/known set');
  assertUnique(known,'visible/known set');
  const used=new Set(keys(known));
  return allTiles().filter(t=>!used.has(e.tileKey(t)));
}
function sampleWorld(spec,seed){
  // Prevent silent Number(seed) >>> 0 wraparound and seed collisions.
  if(!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)
    throw new Error('seed must be an integer in 0..4294967295');
  const focal=spec.focalPlayer??0;
  if(!spec.visibleState)throw new Error('visibleState required');
  if(spec.visibleState.currentPlayer!==focal)throw new Error('visibleState currentPlayer must equal focalPlayer');
  if(!Array.isArray(spec.focalHand)||!Array.isArray(spec.knownTiles))throw new Error('focalHand and knownTiles required');
  const visibleFocal=(spec.visibleState.hands&&spec.visibleState.hands[focal])||[];
  if(JSON.stringify(keys(visibleFocal).sort())!==JSON.stringify(keys(spec.focalHand).sort()))throw new Error('visibleState focal hand must equal focalHand');
  if(!Array.isArray(spec.hiddenHandSizes)||spec.hiddenHandSizes.length!==3)throw new Error('hiddenHandSizes[3] required');
  if(!Number.isInteger(focal)||focal<0||focal>=3)throw new Error('focalPlayer must be a seat index 0..2');
  if(!spec.hiddenHandSizes.every(n=>Number.isSafeInteger(n)&&n>=0))throw new Error('hiddenHandSizes must be nonnegative safe integers');
  if(!Number.isSafeInteger(spec.stockSize??0)||(spec.stockSize??0)<0)throw new Error('stockSize must be a nonnegative safe integer');
  if(spec.hiddenHandSizes[focal]!==spec.focalHand.length)throw new Error('focal size mismatch');
  const pool=shuffle(hiddenPool(spec),seed), need=spec.hiddenHandSizes.reduce((n,x,i)=>n+(i===focal?0:x),0)+(spec.stockSize??0);
  if(pool.length!==need)throw new Error('unknown pool size mismatch: pool='+pool.length+' need='+need);
  let at=0; const hands=[[],[],[]];
  for(let i=0;i<3;i++)hands[i]=i===focal?spec.focalHand.map(t=>t.slice()):pool.slice(at,at+=spec.hiddenHandSizes[i]);
  const stock=pool.slice(at,at+(spec.stockSize??0));
  const state=cloneRoundState(spec.visibleState);
  state.hands=hands; state.stock=stock;
  return state;
}
function candidateKeys(state){
  const d=require('./turn-dispatcher');
  const o=d.turnOptions(state.branchState,state.openingState,state.hands[state.currentPlayer],state.stock);
  return o.phase==='play'?o.actions.map(actionKey).sort():[];
}
function runHiddenWorlds(spec,{count=25,startSeed=0,continuationStrategy='closed-branch-control',maxTurns=200,strictPairing=false}={}){
  // A batch must not silently wrap seeds, truncate fractional counts, or report a partial cohort.
  if(!Number.isSafeInteger(count)||count<1)throw new Error('count must be a positive safe integer');
  if(!Number.isSafeInteger(startSeed)||startSeed<0||startSeed>0xffffffff||count-1>0xffffffff-startSeed)
    throw new Error('world seed range must fit within 0..4294967295');
  if(typeof strictPairing!=='boolean')throw new Error('strictPairing must be boolean');
  const results=[]; let expected=null;
  for(let i=0;i<count;i++){
    const seed=startSeed+i,world=sampleWorld(spec,seed),ks=candidateKeys(world);
    if(expected===null)expected=ks;
    else if(JSON.stringify(ks)!==JSON.stringify(expected))throw new Error('candidate set changed across hidden worlds');
    results.push(evaluateDecisionInWorld(world,{focalPlayer:spec.focalPlayer??0,continuationStrategy,seed,maxTurns}));
  }
  return {worldCount:count,startSeed,candidateKeys:expected,aggregate:strictPairing?aggregatePairedWorldsStrict(results):aggregateWorlds(results),results};
}
module.exports={mixSeed,allTiles,hiddenPool,sampleWorld,candidateKeys,runHiddenWorlds};

// 2026-12-05 09:48 Asia/Baku: opt-in strictPairing routes new cohorts to strict aggregation;
// legacy default unchanged. Isolated V8 routing checks with mocked evaluator/aggregators passed
// (default, strict, invalid type). No gameplay deals or actual rollouts; seeds 0..1 used only
// for mocked routing. Engine qosha-research-0.5.3 / qosa-1.0.0; strategy subtotal 15216,
// legacy 180000 separate. Native gates not run; branch/block/loneZero provisional.
// Next: real hidden-world strict integration fixture, then native checkout/gates.

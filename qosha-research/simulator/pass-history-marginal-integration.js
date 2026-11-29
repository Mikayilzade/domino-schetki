'use strict';
const e=require('./engine'), h=require('./pass-history-conditioned-support'), m=require('./pass-support-exact-marginals'), a=require('./hidden-world-enumeration');
function conditioned(spec,model){
 if(spec.stockSize!==0)throw Error('no-stock only');
 if(!['global-ever-open','current-only'].includes(model))throw Error('unknown model');
 const seats=[(spec.focalSeat+1)%3,(spec.focalSeat+2)%3], masks=[new Set(),new Set()];
 let contradiction=model==='current-only'&&!spec.currentOnlyTraceCompatible;
 for(const p of spec.passHistory){
  const later=spec.playedEvents.filter(v=>v.player===p.player&&v.turn>p.turn).flatMap(v=>v.tiles);
  const i=seats.indexOf(p.player), size=i<0?spec.focalHand.length:spec.hiddenHandSizes[i];
  if(size+later.length!==p.handSizeAtPass)throw Error('pass size mismatch');
  const f=new Set(model==='global-ever-open'?p.forbiddenGlobal:p.forbiddenCurrent);
  if(later.some(t=>f.has(e.tileKey(t))))contradiction=true;
  if(i<0){if(spec.focalHand.some(t=>f.has(e.tileKey(t))))contradiction=true;}
  else for(const t of f)masks[i].add(t);
 }
 const pool=spec.pool.map(e.tileKey);
 if(contradiction)return {total:0n,seatA:Object.fromEntries(pool.map(t=>[t,0n]))};
 return m.count(pool,spec.hiddenHandSizes[0],masks[0],masks[1]);
}
function run(start=30110200,deals=200){
 let positions=0,worlds=0,checks=0,finishes=0,blocks=0;
 for(let seed=start;seed<start+deals;seed++){
  const round=h.simulateSeed(seed);if(round.outcome?.kind==='finish')finishes++;else if(round.outcome?.kind==='block')blocks++;else throw Error('unresolved');
  for(const snap of round.eligible){
   const s=snap.state,p=s.currentPlayer,seats=[(p+1)%3,(p+2)%3],focalHand=s.hands[p],known=new Set([...snap.playedTiles,...focalHand].map(e.tileKey)),pool=e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t)));
   const spec={pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:s.stock.length,focalHand,focalSeat:p,playedEvents:snap.playedEvents,passHistory:snap.passHistory,currentOnlyTraceCompatible:!snap.divergences.length};
   const all=a.enumerateAllocations(spec,{maxWorlds:20000});worlds+=all.length;positions++;
   for(const model of ['global-ever-open','current-only']){
    const got=conditioned(spec,model), hits=Object.fromEntries(pool.map(t=>[e.tileKey(t),0n]));let total=0n;
    for(const w of all){
     const hands=[[],[],[]];hands[p]=focalHand;seats.forEach((seat,i)=>hands[seat]=w.hiddenHands[i]);
     if(model==='current-only'&&!spec.currentOnlyTraceCompatible)continue;
     if(spec.passHistory.some(pass=>h.passTimeHand(hands[pass.player],pass,spec.playedEvents).hand.some(t=>(model==='global-ever-open'?pass.forbiddenGlobal:pass.forbiddenCurrent).includes(e.tileKey(t)))))continue;
     total++;for(const t of w.hiddenHands[0])hits[e.tileKey(t)]++;
    }
    if(got.total!==total)throw Error('support mismatch');checks++;
    for(const k in hits){if(got.seatA[k]!==hits[k])throw Error('marginal mismatch');checks++;}
   }
  }
 }
 return {start,deals,positions,worlds,checks,finishes,blocks};
}
module.exports={conditioned,run};
if(require.main===module)console.log(JSON.stringify(run()));

// 2026-11-30 02:53 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// V8 adapter replay: {"start":30110200,"deals":200,"positions":254,"worlds":1754,"checks":2480,"finishes":191,"blocks":9}. Generation policies alternate min-hand-pips and fast-doubles.
// Exact enumeration oracle; no strategy rollouts or win/regret estimates. Selected late pass positions only.
// Global and side-local branch models provisional; no stock, uniform allocations, no choice likelihood.
// Native gates not executed. Legacy 180000 rounds separate. Next: use exact marginals to rank candidate moves on matched hidden worlds.

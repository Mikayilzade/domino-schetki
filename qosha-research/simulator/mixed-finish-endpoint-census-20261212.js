'use strict';
// 2026-12-12 23:47 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// Exact synthetic global-opening contract; fixed source 0, all endpoints and destination labels.
// Not reachable-deal validation; no seeds, strategies, gameplay rounds or hidden worlds.
// Run: node qosha-research/simulator/mixed-finish-endpoint-census-20261212.js
function audit(e,d){
let cases=0,positive=0,actions=0,checks=0;const byCount=[0,0,0,0,0];const sides=['up','left','right','down'];const ck=(v,m)=>{checks++;if(!v)throw Error(m)};
for(let code=0;code<2401;code++){
 let x=code;const ends=sides.map(()=>{let n=x%7;x=Math.floor(x/7);return n});
 for(let from=0;from<1;from++)for(let to=0;to<7;to++){if(from===to||!ends.includes(from))continue;
 const b={center:[from,from],branches:Object.fromEntries(sides.map((s,i)=>[s,{active:true,end:ends[i]}]))};
 const o=e.createOpeningState([from]);
 // Exhaust all subsets of the six other doubles, capped at four.
 for(let mask=1;mask<128;mask++){if(mask&(1<<from))continue;const ns=Array.from({length:7},(_,i)=>i).filter(i=>mask&(1<<i));if(ns.length>4)continue;
 const hand=[e.canonicalTile(from,to),...ns.map(n=>[n,n])];
 const expected=sides.filter((s,i)=>ends[i]===from&&ns.every(n=>ends.some((v,j)=>(i===j?to:v)===n)));
 const mixed=d.mixedFinishActions(b,o,hand);const factorial=[1,1,2,6,24][ns.length];
 cases++;ck(mixed.length===expected.length*factorial,'count '+JSON.stringify({ends,from,to,ns}));
 if(!expected.length)continue;positive++;byCount[ns.length]++;
 const keys=new Set();for(const a of mixed){const key=a.side+':'+a.numbers.join(',');ck(!keys.has(key)&&expected.includes(a.side),'identity');keys.add(key);actions++;
 const r=d.applyTurn(b,o,hand,[],a);ck(r.hand.length===0&&e.finishMinus(r.finishDoubles)===-10*ns.length,'finish');}
 }
 }
}
return {cases,positive,actions,checks,byCount};
}
const result=audit(require('./engine'),require('./turn-dispatcher'));
console.log(JSON.stringify(result));
// Observed V8 CommonJS adapter result: {"cases":371280,"positive":51390,"actions":166272,"checks":703824,"byCount":[0,19650,20940,9360,1440]}
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18"}
// Native gates still pending; branch semantics, block scoring and loneZero provisional.
// Next: compare against reachable mixed-finish states and run native gates; no strategy promotion.

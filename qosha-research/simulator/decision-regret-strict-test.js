'use strict';
const assert=require('node:assert/strict');
const {aggregatePairedWorldsStrict:strict}=require('./decision-regret');
const row=(actionKey,focalFinishedFirst,focalRemainder,outcome='finish',focalMinus=0)=>({actionKey,focalFinishedFirst,focalRemainder,outcome,focalMinus});
const world=(...candidates)=>({kind:'paired-world',candidates});
const a=row('A',true,0,'finish',-10), b=row('B',false,5), c=row('A',false,9), d=row('B',true,0);
const input=[world(a,b),world(d,c)];
const before=JSON.stringify(input);
const result=strict(input);
assert.equal(result.worlds,2);
assert.equal(result.byAction.A.n,2);
assert.equal(result.byAction.B.n,2);
assert.equal(result.byAction.A.finishFirstRate,0.5);
assert.equal(result.byAction.B.finishFirstRate,0.5);
assert.equal(result.regret.A.remainderRegret,2);
assert.equal(result.byAction.A.minusFinishRate,0.5);
assert.equal(JSON.stringify(input),before);
const bad=[
 [],[world(a,b),world(c)],[world(a,a,b)],[world(a,b),world(c,row('C',true,0))],
 [world(row('A',false,2,'unresolved'),b)],
 [world(row('A',false,2,'finish',-10),b)],
 [world(row('__proto__',true,0),b)],
 [world(row('A',true,2),b)],
 [{kind:'not-a-choice'}],
 [world(row('A',true,0,'block'),b)]
];
for(const cohort of bad)assert.throws(()=>strict(cohort));
console.log('strict paired aggregation: 18 assertions passed');

// 2026-12-05 08:47 Asia/Baku checkpoint; engine qosha-research-0.5.3 / qosa-1.0.0.
// Executed 18 assertions in isolated V8 with assertion shim and unused imports stubbed.
// Zero deals, seeds, strategies or hidden-world samples; no gameplay metrics.
// Recent strategy subtotal 15216; legacy 180000 separate. Native gates not run.
// Next: opt-in strict aggregation in runHiddenWorlds, preserving legacy default;
// then native checkout and gates. Branch unlock, block allocation and loneZero provisional.

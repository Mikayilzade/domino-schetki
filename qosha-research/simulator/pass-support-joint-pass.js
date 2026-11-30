'use strict';
const {count}=require('./pass-support-exact-marginals');
function joint(pool,k,a,b,legal){const total=count(pool,k,a,b).total;const noA=count(pool,k,[...a,...legal],b).total;const noB=count(pool,k,a,[...b,...legal]).total;const both=count(pool,k,[...a,...legal],[...b,...legal]).total;return {total,noA,noB,both,either:noA+noB-both};}
module.exports={joint};
// 2026-11-30 08:48 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// V8 exhaustive oracle: 219345 cases, 1096725 exact comparisons, all passed.
// Enumerate n=0..5, all 4^n pairs of forbidden masks, 2^n legal masks,
// all seat sizes and all 2^n labeled allocations; compare five counts.
// No seeds, deals, strategies or gameplay metrics; historical 180000 rounds separate.
// Uniform no-stock support, fixed board, no intervening move: noA/noB are
// hypothetical inability to play on the SAME board, not consecutive passes.
// For nonempty legal mask both=0, so either=noA+noB; no independence assumption.
// Native validation gates not executed; branch/block/loneZero provisional.
// Next: evaluate candidate successor boards, compare exact next-seat pass chance
// against enumerated reachable worlds and matched continuation outcomes.

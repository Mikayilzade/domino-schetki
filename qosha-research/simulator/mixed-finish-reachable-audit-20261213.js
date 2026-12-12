'use strict';
// 2026-12-13 00:45 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// 3x9 later-round fixture, seeds 61213000..61213999, uniform legal exploration, default opening followup.
// Global branch rule provisional; block allocation and loneZero unresolved. Not strategy comparisons.
function audit(e,d,rd,init){
 const result={deals:1000,positions:0,eligible:0,mixedPositions:0,actions:0,checks:0,byMinus:{},finishes:0,blocks:0};const ck=(v,m)=>{result.checks++;if(!v)throw Error(m)};
 for(let seed=61213000;seed<61214000;seed++){
 let s=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});let z=e.mixSeed32(seed^12345)||1;
 while(!s.outcome&&s.turns<200){
 const h=s.hands[s.currentPlayer],b=s.branchState,o=s.openingState;result.positions++;
 const ordinary=h.filter(t=>t[0]!==t[1]),ds=h.filter(t=>t[0]===t[1]).map(t=>t[0]);
 const expected=[];if(ordinary.length===1&&ds.length){result.eligible++;const [a,c]=ordinary[0];for(const side of e.SIDES){const br=b.branches[side];if(!br.active||!o.openedNumbers.has(br.end)||![a,c].includes(br.end))continue;const to=br.end===a?c:a;const ends=e.SIDES.filter(k=>b.branches[k].active).map(k=>k===side?to:b.branches[k].end);if(ds.every(n=>!o.openedNumbers.has(n)&&ends.includes(n)))expected.push(side)}}
 const actual=d.mixedFinishActions(b,o,h);const f=[1,1,2,6,24,120,720,5040][ds.length];ck(actual.length===expected.length*f,"count "+seed+"/"+s.turns);
 if(actual.length){result.mixedPositions++;const seen=new Set();for(const a of actual){const key=a.side+":"+a.numbers.join(",");ck(expected.includes(a.side)&&!seen.has(key),"identity");seen.add(key);const n=rd.stepRound(s,()=>a);ck(n.outcome?.kind==="finish"&&n.outcome.minus===-10*ds.length&&n.outcome.playerIndex===s.currentPlayer,"terminal");result.actions++;result.byMinus[n.outcome.minus]=(result.byMinus[n.outcome.minus]||0)+1;}}
 z^=z<<13;z^=z>>>17;z^=z<<5;const u=(z>>>0)/4294967296;s=rd.stepRound(s,opts=>opts.actions[Math.floor(u*opts.actions.length)]);
 }
 ck(!!s.outcome,"limit");if(s.outcome.kind==="finish")result.finishes++;else if(s.outcome.kind==="block")result.blocks++;else throw Error("outcome");
 }return result;
}
console.log(JSON.stringify(audit(require('./engine'),require('./turn-dispatcher'),require('./round-driver'),require('./initializer'))));
// Observed V8 adapter result: {"deals":1000,"positions":23656,"eligible":202,"mixedPositions":62,"actions":70,"checks":24796,"byMinus":{"-10":62,"-20":8},"finishes":942,"blocks":58}
// Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","initializer":"2fad29e516454580ec9a06115354e9866f3096e6"}
// Native gates not executed. Next: target reachable rare -30/-40 states with biased exploration, report separately.

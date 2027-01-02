# 2027-01-02 17:53 Asia/Baku — P02 active-branch oracle

Engine qosha-research-0.5.3 / qosa-1.0.0. Exhaustive synthetic snapshots: all 16 active-side masks × 7^4 end assignments, hand 2-2,6-6,2-4, opened numbers 1 and 4, empty stock. Independent predicate: a legal mixed finish on 4 requires active source 4 and active ends 2 and 6 after placement. Actual fetched dispatcher executed in V8 CommonJS adapter. Results {"cases":38416,"checks":153664,"fail":0}. No seeds (exhaustive), no strategy policies, no new deals or full rounds. Synthetic snapshots may be unreachable; this tests local legality only, not physical branch semantics or probabilities. Native gates and cumulative strategy totals remain unverified; block/loneZero not exercised. Next: test reachable histories and alternative branch activation semantics. No live files or Actions changed.

Reproduce from simulator directory:
```js
function audit(e,d){let cases=0,checks=0,fail=0;for(let mask=0;mask<16;mask++)for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let f=0;f<7;f++){let ends=[a,b,c,f],s=e.createBranchState([1,1],e.SIDES.filter((_,i)=>mask>>i&1));e.SIDES.forEach((side,i)=>s.branches[side].end=ends[i]);let opened=e.createOpeningState([1]);let h=[[2,2],[6,6],[2,4]];let opts=d.turnOptions(s,opened,h,[]);let expected=e.SIDES.filter((side,i)=>(mask>>i&1)&&ends[i]===4&&opened.openedNumbers.has(4)); // use alternate opened set below
opened=e.createOpeningState([1,4]);opts=d.turnOptions(s,opened,h,[]);expected=e.SIDES.filter((side,i)=>{if(!(mask>>i&1)||ends[i]!==4)return false;let next=ends.map((v,j)=>j===i?2:v);return [2,6].every(v=>next.some((x,j)=>x===v&&(mask>>j&1)));});let actual=[...new Set(opts.actions.filter(x=>x.type==='mixed-finish').map(x=>x.side))];cases++;checks+=4;if(expected.sort().join()!=actual.sort().join())fail++;}return {cases,checks,fail}}
console.log(audit(require('./engine'),require('./turn-dispatcher')));
```

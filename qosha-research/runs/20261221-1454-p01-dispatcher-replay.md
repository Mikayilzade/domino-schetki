# P01 — dispatcher replay, 2026-12-21 14:54 Asia/Baku

Engine 0.5.3 / qosa-1.0.0. Actual fetched engine, turn-kernel, dispatcher and round-driver executed in V8 CommonJS adapter. Replays the 2026-12-20 abstract certificate cohort (not independent). Fixed snapshot after 11,14,15, own nine stones, two opponents eight each, empty stock. Exhaustive 12870 allocations, no seeds. Forward and reverse fixed loops each certify 3243/12870 (25.198%), intersection 3243. Reject any opponent choice other than forced pass or sole 00/66 double action. No guarantee from public information; uniform snapshot prior not calibrated by opening choices. 25740 certificate evaluations, zero new deals or sampled worlds. Native gates and alternate branch adapters not executed; global-ever-open provisional. No match win, pips, median, block, round length or regret metrics. Next: evaluate rejected worlds with adaptive public policy and adversarial replies, then cross-check alternative branch adapters. No live files changed.

Reproduction (save in simulator directory or adjust require paths):
```js
const e=require('./engine'),d=require('./turn-dispatcher'),rd=require('./round-driver');
const own=["22","33","44","55","01","06","16","12","13"],played=["11","14","15"],pool=[];
for(let a=0;a<7;a++)for(let b=a;b<7;b++){let t=""+a+b;if(!own.includes(t)&&!played.includes(t))pool.push(t)}
const tile=t=>[+t[0],+t[1]];let z={n:0,forward:0,reverse:0,both:0};
function cert(h,plan){let b=e.createBranchState([1,1]);["up","left"].forEach((k,i)=>b.branches[k].end=4+i);let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own.map(tile),h.map(tile),pool.filter(t=>!h.includes(t)).map(tile)],stock:[],currentPlayer:0,turns:0,consecutivePasses:0,outcome:null};for(let k=0;k<5;k++){let [from,to]=plan[k],o=d.turnOptions(s.branchState,s.openingState,s.hands[0],[]);let a=o.actions.find(a=>a.from===from&&a.to===to&&a.type===(k===4?"mixed-finish":"single"));if(!a)return false;s=rd.stepRound(s,()=>a);if(k===4)return s.outcome?.minus===-40;for(let p=1;p<=2;p++){let o=d.turnOptions(s.branchState,s.openingState,s.hands[p],[]);if(o.actions.length&&(o.actions.length!==1||o.actions[0].type!=="double-sequence"||o.actions[0].numbers.length!==1||![0,6].includes(o.actions[0].numbers[0])))return false;s=rd.stepRound(s,()=>o.actions[0]);if(s.outcome)return false;}}return false}
function rec(i,h){if(h.length===8){z.n++;let f=cert(h,[[1,0],[0,6],[6,1],[1,2],[1,3]]),v=cert(h,[[1,6],[6,0],[0,1],[1,2],[1,3]]);z.forward+=+f;z.reverse+=+v;z.both+=+(f&&v);return}for(let j=i;j<=pool.length-8+h.length;j++)rec(j+1,[...h,pool[j]])}rec(0,[]);console.log(z);
```
Actual: {"n":12870,"forward":3243,"reverse":3243,"both":3243}

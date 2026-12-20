# 2026-12-20 12:48 Asia/Baku — two-double mixed-finish oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Actual fetched dispatcher in isolated V8 CommonJS adapter. Exhaustive synthetic local states: two distinct own doubles and one ordinary tile; all sorted four-end multisets. All numbers except own double digits declared previously opened. This is a maximal-open synthetic fixture, not a reachable-state frequency estimate. No hidden hands, no full deals or strategy rollouts, no seeds. Independent oracle: ordinary tile must attach to an open end, and the resulting ends must contain both own double digits. Compare existence of dispatcher mixed finish with two doubles. Branch semantics global-ever-open provisional; no block allocation or loneZero. Native gates not run. No match/pips/round length/regret statistics. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}.

Actual result: `{"n":92610,"expected":8610,"actual":8610,"mismatch":0,"examples":[]}`.

Практический шаблон «Два замка»: если остались два дубля и один обычный камень, ищи открытый конец, куда можно поставить обычный камень так, чтобы после него на столе остались оба числа дублей. При выполнении условий mixed finish это немедленный −20; не требуется ждать следующего круга. Не путать с вероятностью получить такую позицию. При иных правилах открытия проверять легальность отдельно.

Reproduction from simulator directory (Node):
```js
function experiment(req){
const e=req('./engine'),d=req('./turn-dispatcher');let n=0,expected=0,actual=0,mismatch=0,examples=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let x=0;x<7;x++)for(let y=x+1;y<7;y++){
const hand=[[a,a],[b,b],[x,y]];
for(let i=0;i<7;i++)for(let j=i;j<7;j++)for(let k=j;k<7;k++)for(let l=k;l<7;l++){
const ends=[i,j,k,l];let bs=e.createBranchState([1,1]);e.SIDES.forEach((s,q)=>bs.branches[s].end=ends[q]);
// Only numbers whose doubles are not in hand can already be opened.
const os=e.createOpeningState([0,1,2,3,4,5,6].filter(v=>v!==a&&v!==b));
let oracle=false;
for(let q=0;q<4;q++){let f=ends[q];if(f===a||f===b)continue;if(f!==x&&f!==y)continue;let z=ends.slice();z[q]=f===x?y:x;if(z.includes(a)&&z.includes(b))oracle=true;}
const actions=d.turnOptions(bs,os,hand,[]).actions;
const found=actions.some(t=>t.type==='mixed-finish'&&t.finishDoubles.length===2);
n++;expected+=+oracle;actual+=+found;if(oracle!==found){mismatch++;if(examples.length<5)examples.push({hand,ends,oracle,found});}
}}
return {n,expected,actual,mismatch,examples};
}
console.log(experiment(require));
```

Next: repeat oracle with all subsets of opened non-own digits and cross-check actual application and terminal minus; then collect reachable examples on matched seeds. Historical 180,000 separate; cumulative gameplay unchanged. No live files or Actions changed.

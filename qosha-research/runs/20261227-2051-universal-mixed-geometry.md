# 2026-12-27 20:51 Asia/Baku — universal mixed finish geometry

Engine qosha-research-0.5.3 / recovered qosa-1.0.0; 3×9 reference. Actual fetched engine, dispatcher and kernel executed in isolated V8 CommonJS adapter. Global-ever-open provisional; abstract geometries may be unreachable. No seeds (exhaustive), zero new deals/worlds/full rollouts; native gates not executed; historical 180,000 separate, all-time total unreconciled. No win/pips/length/block/regret metrics.

«Последний ключ»: if only one ordinary tile 1-2 and n distinct doubles 2-2 through (n+1)-(n+1) remain, play 1-2 on active open 1 if every other double already has an active matching end. All doubles finish immediately; opponent cannot intervene. Generalize by relabeling the geometry, not policy/scoring. If any required end is inactive or absent, this certificate fails. Other placements on 1 are equivalent. This is a public-state certificate under the current model, not a frequency estimate. Next: test reachable positions and preparation against adversarial responses, including alternative branch adapters. No live files or Actions changed.

Actual results: `{"cases":153664,"eligible":12209,"actions":17800,"byDoubles":{"1":{"cases":38416,"eligible":9855,"actions":10976},"2":{"cases":38416,"eligible":2030,"actions":4376},"3":{"cases":38416,"eligible":300,"actions":1872},"4":{"cases":38416,"eligible":24,"actions":576}}}`.

Reproduce from simulator directory:
```js
function experiment(req){const e=req("./engine"),d=req("./turn-dispatcher");let z={cases:0,eligible:0,actions:0,byDoubles:{}};for(let n=1;n<=4;n++){let q=z.byDoubles[n]={cases:0,eligible:0,actions:0};let h=[[1,2],...Array.from({length:n},(_,i)=>[i+2,i+2])];for(let k=0;k<2401;k++){let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);for(let mask=0;mask<16;mask++){let active=e.SIDES.filter((_,i)=>mask>>i&1),b=e.createBranchState([1,1],active);e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);let o=e.createOpeningState([1]);let expected=e.SIDES.filter((s,i)=>active.includes(s)&&ends[i]===1&&h.slice(2).every(([v])=>ends.some((x,j)=>x===v&&active.includes(e.SIDES[j]))));let a=d.actionsForHand(b,o,h).filter(x=>x.type==="mixed-finish");if(expected.sort().join()!=[...new Set(a.map(x=>x.side))].sort().join())throw Error("predicate");q.cases++;q.eligible+=+(a.length>0);for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-10*n)throw Error("finish");q.actions++}}}for(let k of ["cases","eligible","actions"])z[k]+=q[k]}return z}
console.log(experiment(require));
```

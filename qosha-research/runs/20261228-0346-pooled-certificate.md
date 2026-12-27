# 2026-12-28 03:46 Asia/Baku — pooled-reply conservative certificate

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules in isolated V8 CommonJS adapter. 300 subsequent-round seeds 62655000..62655299, moderate-double-hold, first four-tile/two-double position with ordinary single. Exact snapshot allocation and adversarial replies, no pass-history filter. Compare conservative pooled-reply certificate (allows voluntary passes and impossible ownership combinations; excludes opponent mixed finishes by size bound). Results:

```json
{"deals":300,"positions":18,"actions":25,"worlds":3583,"universal":1,"cert":1,"fp":0,"fn":0,"examples":[{"seed":62655001,"h":[[0,0],[0,5],[3,3],[2,3]],"ends":[2,3,5,3],"opened":[1,2,6,5,4],"x":{"type":"single","handIndex":3,"side":"up","tile":[2,3],"from":2,"to":3},"pool":[[0,1],[1,3],[0,6],[3,6],[0,4],[2,4],[0,3],[0,2]],"sizes":[5,3],"n":56}]}
```

No full-round metrics or native gates; historical cumulative total unreconciled. Next: refine certificate to handle smaller opponent hands and compare alternative branch models. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),init=req('./initializer');let z={deals:300,positions:0,actions:0,worlds:0,universal:0,cert:0,fp:0,fn:0,examples:[]};for(let seed=62655000;seed<62655300;seed++){let q=init.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});while(!q.outcome&&q.turns<100){let p=q.currentPlayer,h=q.hands[p],b=q.branchState,o=q.openingState,a=d.actionsForHand(b,o,h).filter(x=>x.type==='single');if(h.length===4&&h.filter(d.isDouble).length===2&&a.length){z.positions++;let hs=[q.hands[(p+1)%3],q.hands[(p+2)%3]],sizes=hs.map(x=>x.length),pool=hs.flat();for(let x of a){let t=d.applyTurn(b,o,h,[],x),n=0,fail=0;function visit(b,o,hh,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;let aa=d.actionsForHand(b,o,hh[i]);if(!aa.length)return visit(b,o,hh,i+1);return aa.every(a=>{let v=d.applyTurn(b,o,hh[i],[],a);return v.hand.length>0&&visit(v.branchState,v.openingState,hh,i+1)})}function walk(j,idx){if(idx.length===sizes[0]){n++;fail+=+!visit(t.branchState,t.openingState,[idx.map(k=>pool[k]),pool.filter((_,k)=>!idx.includes(k))],0);return}for(let k=j;k<=pool.length-sizes[0]+idx.length;k++)walk(k+1,[...idx,k])}walk(0,[]);
// Overapproximate both replies with pooled tiles, allowing pass and any subset of doubles, even if not owned together. Reject possible opponent finish by conservative tile-count bound.
function safe(b,o,pool,i){if(i===2)return d.mixedFinishActions(b,o,t.hand).length>0;if(!safe(b,o,pool,i+1))return false;let aa=d.actionsForHand(b,o,pool);for(let a of aa){let tiles=a.type==='single'?[a.tile]:a.tiles;if(tiles.length>=sizes[i])return false;let v=d.applyTurn(b,o,pool,[],a);if(!safe(v.branchState,v.openingState,v.hand,i+1))return false}return true}
// Mixed finishes on a subset are not necessarily emitted on pooled hand; explicitly exclude possible opponent mixed finish by requiring size > number of unseen doubles + 1.
let cert=sizes.every(s=>s>pool.filter(d.isDouble).length+1)&&safe(t.branchState,t.openingState,pool,0);z.actions++;z.worlds+=n;z.universal+=+(fail===0);z.cert+=+cert;z.fp+=+(cert&&fail>0);z.fn+=+(!cert&&fail===0);if(cert)z.examples.push({seed,h,ends:e.SIDES.map(s=>b.branches[s].end),opened:[...o.openedNumbers],x,pool,sizes,n});}break}q=r.stepRound(q,(opts,state)=>st.chooseBy('moderate-double-hold',opts,{seed,state}))}}return z}
console.log(experiment(require));
```

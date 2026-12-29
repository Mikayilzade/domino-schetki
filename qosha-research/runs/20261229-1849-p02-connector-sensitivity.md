# 2026-12-29 18:49 Asia/Baku — P02 unseen connector sensitivity

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched engine/dispatcher in isolated V8. Replay abstract P02 geometry, substitute one unseen nondouble at a time, all 126 seat-labelled allocations and adversarial legal replies per pool. No new full deals, seeds none (exhaustive), no calibrated probabilities; substituted pools/masks not necessarily reachable. Native gates not run; cumulative gameplay unchanged/unreconciled. Metrics: unsafe means at least one reply path prevents next-turn mixed finish. Next: derive public exhaustion condition and check reachable holdout; no live files or Actions changed.

Results:
```json
{
  "74/1-2": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "74/1-3": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "74/1-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "74/1-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "74/2-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "74/3-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "74/3-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "74/4-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "74/4-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "74/5-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "78/1-2": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "78/1-3": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "78/1-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "78/1-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "78/2-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "78/3-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "78/3-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "78/4-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "78/4-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "78/5-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "106/1-2": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "106/1-3": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "106/1-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "106/1-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "106/2-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "106/3-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "106/3-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "106/4-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "106/4-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "106/5-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "110/1-2": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "110/1-3": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "110/1-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "110/1-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "110/2-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "110/3-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "110/3-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "110/4-5": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 0
  },
  "110/4-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  },
  "110/5-6": {
    "pools": 9,
    "worlds": 1134,
    "unsafe": 1134
  }
}
```

Reproduce from simulator directory:
```js
function experiment(e,d){const h=[[0,6],[2,3],[0,0],[4,4]],pool=[[0,3],[2,4],[0,4],[2,5],[0,2],[3,4],[0,5],[1,4],[0,1]],extra=e.createDoubleSixDeck().filter(x=>x[0]!==x[1]&&![...h,...pool].some(y=>e.tileKey(x)===e.tileKey(y)));let z={};for(let mask of [74,78,106,110]){let b=e.createBranchState([1,1]);e.SIDES.forEach((s,i)=>b.branches[s].end=[4,6,4,3][i]);let o=e.createOpeningState(Array.from({length:7},(_,i)=>i).filter(i=>mask>>i&1));let t=d.applyTurn(b,o,h,[],d.actionsForHand(b,o,h).find(a=>a.type==="single"&&a.side==="down"&&e.tileKey(a.tile)==="2-3"));for(let x of extra){let row=z[mask+"/"+e.tileKey(x)]={pools:0,worlds:0,unsafe:0};for(let i=0;i<9;i++){let p=pool.slice();p[i]=x;row.pools++;function walk(j,a){if(a.length===5){row.worlds++;let q=p.filter(v=>!a.includes(v));function safe(s,hand,depth){let opts=d.actionsForHand(s.branchState,s.openingState,hand);return (opts.length?opts:[null]).every(m=>{let u=d.applyTurn(s.branchState,s.openingState,hand,[],m);return u.hand.length>0&&(depth===0?safe(u,q,1):d.actionsForHand(u.branchState,u.openingState,t.hand).some(m=>m.type==="mixed-finish"))})}row.unsafe+=+!safe(t,a,0);return}for(let k=j;k<=p.length-5+a.length;k++)walk(k+1,[...a,p[k]])}walk(0,[])}}}return z}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```

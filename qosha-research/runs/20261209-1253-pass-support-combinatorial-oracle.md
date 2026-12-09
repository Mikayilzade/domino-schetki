# 2026-12-09 12:53 Asia/Baku — pass-support combinatorial oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, primary 3×9. Read README, RULES, EXPERIMENTS, RESULTS, STATUS and both gate/preflight sources. Executed fetched GitHub modules in isolated V8 CommonJS adapter (engine, initializer, turn-dispatcher, turn-kernel, round-driver, hidden-world-enumeration, pass-history-conditioned-support). Native gates not executed.

## Actual result

1,125 synthetic parameter combinations, each evaluated twice, 122,100 enumerated allocation visits, 7,875 explicit oracle comparisons passed. No random seeds: exhaustive parameter grid. No new gameplay deals, strategies or rollouts. Recent strategy subtotal 15,216; historical 180,000 separate.

For hidden pool size n=2..10, first opponent size k=1..n−1, forbidden prefix f=0..n, all three focal seats, take the first n canonical deck tiles as pool, tile n as a later-played tile, tiles n+1,n+2 as focal hand. Target is clockwise next seat. A pass at turn 1 had k+1 tiles; target plays tile n at turn 2. Global forbidden mask is first f pool tiles, current-only mask first floor(f/2). Expected raw support C(n,k), global C(n−f,k), current-only C(n−floor(f/2),k), joint equal global, current-only exclusive equal difference. Then append the later-played tile to the global forbidden mask: global support must be zero while current-only remains unchanged. This explicitly checks retrospective pass-time reconstruction, including impossible evidence, across seat rotations.

Reproduce with:
```js
const e=require('../simulator/engine');
const p=require('../simulator/pass-history-conditioned-support');
const deck=e.createDoubleSixDeck();
function C(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)}
let cases=0,checks=0,worlds=0;
for(let n=2;n<=10;n++)for(let k=1;k<n;k++)for(let f=0;f<=n;f++)for(let seat=0;seat<3;seat++){
 const pool=deck.slice(0,n),later=deck[n],focal=deck.slice(n+1,n+3),target=(seat+1)%3;
 const forbidden=pool.slice(0,f).map(e.tileKey);
 const args={pool,hiddenHandSizes:[k,n-k],focalHand:focal,focalSeat:seat,playedEvents:[{player:target,turn:2,tiles:[later]}],passHistory:[{player:target,turn:1,handSizeAtPass:k+1,forbiddenGlobal:forbidden,forbiddenCurrent:forbidden.slice(0,Math.floor(f/2))}]};
 const r=p.supportFromSpec(args).counts, expected=C(n-f,k),cur=C(n-Math.floor(f/2),k);
 if(r.raw!==C(n,k)||r.global!==expected||r.currentOnly!==cur||r.joint!==expected||r.currentOnlyExclusive!==cur-expected)throw Error('oracle mismatch');
 checks+=5;worlds+=r.raw;cases++;
 args.passHistory[0].forbiddenGlobal=[...forbidden,e.tileKey(later)];
 const z=p.supportFromSpec(args).counts;
 if(z.global!==0||z.currentOnly!==cur)throw Error('later played contradiction');
 checks+=2;worlds+=z.raw;
}
console.log({cases,checks,worlds});
```

High confidence for this narrow synthetic support contract; masks supplied externally, not authenticated physical branch rules. Allocation visits overlap and are not independent samples. No win/first-place, remainder, length, block, minus, double, branch or regret metrics newly measured. Branch unlock, block allocation and loneZero remain provisional. No live PWA or Actions changes.

Next: extend oracle to simultaneous passes by both opponents with overlapping forbidden sets (independent inclusion/exclusion or direct assignment formula), then continue paired opponent-order holdout and native checkout recovery. This report is in the README-linked runs directory.

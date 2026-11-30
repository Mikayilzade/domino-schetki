# Matched-world opening pass-risk oracle — 2026-11-30 09:53 Asia/Baku

Rules qosa-1.0.0; reference engine qosha-research-0.5.3. Primary 3×9, stock exhausted after mandatory opening draw. Read README, RULES, EXPERIMENTS, RESULTS, STATUS, engine, dispatcher, validation gates and pass-history-conditioned-support. Native gates not executed; branch unlock, block allocation and loneZero remain provisional.

## Exact paired candidate oracle

Fix the starter's hand after 1-1 and mandatory draw, before choosing a connector. Both opponents have nine of the same 18 unknown tiles. For two candidate moves let A and B be the sets of unknown tiles legal for the next opponent after each move. This is conditional on the supplied legal masks, not a claim that every mask pair occurs in actual play. Uniform allocation prior, no choice or pass-history likelihood. No branch assumption is needed once masks are supplied.

For a=|A|, b=|B|, c=|A∩B|, D=C(18,9)=48620:
- P(pass A)=C(18-a,9)/D.
- P(pass both candidates)=C(18-a-b+c,9)/D.
- P(pass A only)=[C(18-a,9)-C(18-a-b+c,9)]/D.
- Analogous B only. Net difference depends on counts, but paired disagreement depends on overlap.

Executed exhaustive V8 enumeration, 6 mask pairs × 48620 allocations = 291720 paired evaluations. Counts:

| a | b | c | A only | B only | both |
|---|---|---|---|---|---|
|1|2|1|12870|0|11440|
|2|2|1|6435|6435|5005|
|2|3|1|9438|3003|2002|
|2|3|2|6435|0|5005|
|3|3|0|4785|4785|220|
|3|4|2|4290|1287|715|

Independent single-mask enumeration: 7 masks (sizes 0..6), 340340 allocation evaluations, all formula and complementary-hand assertions passed. Combined 632060 allocation evaluations, not unique deals. Zero new full gameplay rounds, strategy rollouts or sampled worlds; seeds none (exhaustive), strategies none. Win/first-place, remainder, length, block, minus, doubles and gameplay regret not measured. Historical 180000 matched-seat rounds remain separate.

Finding: reducing unknown legal tiles from 3 to 2 increases next-opponent forced-pass prior by 13.235 percentage points. If the smaller mask is a subset of the larger, the reduction never worsens immediate pass outcome in any matched world. If masks overlap in only one tile, the same net improvement hides 3003/48620 (6.18%) worlds where the larger mask instead forces the pass. This is not a win-rate claim. High confidence for exact conditional combinatorics; actual mask feasibility and continuation value untested.

Reproduction (Node or plain JS):
```js
for(const [a,b,c] of [[1,2,1],[2,2,1],[2,3,1],[2,3,2],[3,3,0],[3,4,2]]){
 const A=(1<<a)-1,B=((1<<c)-1)|(((1<<(b-c))-1)<<a);
 let n=0,onlyA=0,onlyB=0,both=0;
 for(let mask=0;mask<1<<18;mask++){
  let k=0;for(let x=mask;x;x&=x-1)k++;
  if(k!==9)continue;n++;
  const p=!(mask&A),q=!(mask&B);
  if(p&&q)both++;else if(p)onlyA++;else if(q)onlyB++;
 }
 console.log({a,b,c,n,onlyA,onlyB,both});
}
```

Next: derive actual paired masks from verified dispatcher opening positions, test frequency of subset dominance, then compare continuation wins on identical hidden worlds after native validation. No live PWA or Actions changes.

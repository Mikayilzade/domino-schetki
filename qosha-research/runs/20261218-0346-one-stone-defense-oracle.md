# 2026-12-18 03:46 Asia/Baku — one-stone defense oracle

Engine reference qosha-research-0.5.3 / qosa-1.0.0, 3×9, stock empty. Exact conditional support diagnostic, no gameplay rollouts. Given next opponent has exactly one tile, the other opponent holds all other unknown tiles. Let N be the number of unknown tiles, K the number that legally finish on the board AFTER our candidate move. Exclude A of those K and B of the N-K based on valid public pass-history constraints for the next opponent. Under uniform allocation conditional on these exclusions alone, immediate finish risk is (K-A)/(N-A-B), provided denominator positive. For minus risk count only legal finishing doubles in numerator (ordinary zero special scoring unresolved). This is invariant to branch semantics only when legal finishing tile sets and pass exclusions agree across models. No choice likelihood. Earlier passes must be evaluated against historical board and reconstructed hand, not current board; the other opponent's pass constraints can also exclude allocations and must be included in the final support. No guarantee unless exact feasible support has zero legal finish tiles.

Executed exhaustive abstract census in V8: 933 nonempty parameter combinations, all passed. Example N=5,K=2: no exclusions 2/5=40%; exclude one legal tile 1/4=25%; exclude two nonlegal tiles 2/3=66.67%. Practical pattern candidate “Последний камень — считай остаток”: when next opponent has one tile, list unplayed tiles outside your hand, eliminate impossible allocations from public history, prefer moves reducing the fraction of feasible last tiles that can finish, unless own immediate finish is available. Do not merely count open ends. This is a conditional immediate-threat oracle, not evidence of improved eventual win rate or protection against second opponent.

Reproduce:
```js
let checks=0;
for(let n=2;n<=10;n++)for(let k=0;k<=n;k++)
for(let a=0;a<=k;a++)for(let b=0;b<=n-k;b++){
 let legal=0,support=0;
 for(let i=0;i<n;i++){
  if(i<a||(i>=k&&i<k+b))continue;
  support++;legal+=+(i<k);
 }
 if(!support)continue;
 checks++;
 if(legal!==k-a||support!==n-a-b)throw Error("oracle");
}
if(checks!==933)throw Error("count");
```

Deals 0, seeds none (exhaustive), strategy continuations 0; win/median/mean pips/length/block/minus frequency/regret not measured. Native gates not executed. Previous reported series subtotal 51,638 continuations not independently reconciled this run; no increment. Read README, RULES, EXPERIMENTS, RESULTS, PATTERNS and STATUS (large documents returned partial excerpts). Next: integrate exact feasible-last-tile census into defense runner, compare legal finish sets under global-ever-open and current-all on matched public histories, then run matched continuation holdout. No live PWA or Actions changes.

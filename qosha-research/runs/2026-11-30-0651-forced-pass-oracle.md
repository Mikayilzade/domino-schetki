# 2026-11-30 06:51 Asia/Baku — exact forced-pass event oracle

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Source: pass-support-exact-marginals.js blob a368dbbefc01cc158a3f983cad351ff333fe64ba. Independent V8 combinatorial oracle, not native gameplay gate.

For empty stock and two hidden seats, let C(A,B) count uniform labeled allocations respecting forbidden masks. For a candidate move leaving legal-tile mask Q for the next seat A, exact forced-pass probability is C(A union Q,B)/C(A,B); for B use C(A,B union Q)/C(A,B). Zero denominator is undefined. This handles correlated tile ownership, unlike multiplying marginal probabilities.

Exhaustive test: pool sizes 0..6, every pair of forbidden masks, every seat size, every legal mask Q; explicit allocation enumeration compared to binomial formula. 36409 base cases and 4108706 event comparisons passed. No random seeds, deals, strategy policies or gameplay metrics. Historical 180,000 matched-seat rounds separate. No new strategic conclusion. Branch semantics and block allocation provisional; native gates not run.

Next: derive Q from actual post-action branch state, exclude terminal actions, compare pass probability with actual next-seat legal moves on reachable worlds; then test whether maximizing it improves matched-deal win rate. Do not equate pass probability with win probability.

Reproduction (JS):
```js
function C(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
function count(n,k,a,b){let fa=0,f=0;for(let i=0;i<n;i++){let t=1<<i;if((a&t)&&(b&t))return 0;if(b&t)fa++;else if(!(a&t))f++;}return C(f,k-fa)}
for(let n=0;n<=6;n++)for(let a=0;a<1<<n;a++)for(let b=0;b<1<<n;b++)for(let k=0;k<=n;k++){let worlds=[];for(let w=0;w<1<<n;w++)if(w.toString(2).replace(/0/g,"").length===k&&!(w&a)&&!((~w)&b))worlds.push(w);if(count(n,k,a,b)!==worlds.length)throw Error("base");for(let q=0;q<1<<n;q++){if(worlds.filter(w=>!(w&q)).length!==count(n,k,a|q,b)||worlds.filter(w=>!((~w)&q)).length!==count(n,k,a,b|q))throw Error("pass");}}
```

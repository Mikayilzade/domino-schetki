# 2026-11-30 00:50 Asia/Baku — exact two-seat pass support oracle

Engine reference qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9, stock consumed. Independent combinatorial validation, not a gameplay run. Read repository README, RULES, EXPERIMENTS, RESULTS, STATUS, both validation gates and pass-history-conditioned-support.js.

For a focal seat with N unknown stones and two opponents A and B holding a and N-a, reconstruct each earlier no-stock pass-time hand by adding that seat's later public plays. If any later public play contradicts its earlier pass mask, support is empty. Otherwise intersect each seat's union of forbidden masks with the current unknown pool. Let X be stones forbidden to A, Y forbidden to B. If X intersects Y, support is empty. Otherwise all X must go to B, all Y to A, and exact support is C(N-|X|-|Y|,a-|Y|). This is independent of the rule used to produce masks, conditional on those masks being correct. No choice likelihood or stock/draw inference.

Executed independent V8 dynamic programming cross-check: 16,626 parameter cases, N=2..18, a=1..N-1, x=0..N, y=0..N-x; all matched formula. DP assigns each stone to either allowed seat and counts allocations by A hand size. Example N=10, a=5, raw=252; x=2 and y=0,1,2,3,4 give 56,35,20,10,4 allocations (77.78%,86.11%,92.06%,96.03%,98.41% excluded). These are conditional examples, not observed frequencies or win gains. Useful for fast exact support size before enumeration.

Reproduction (JS):
```js
function C(n,k){if(k<0||k>n||n<0)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)}
let checks=0;
for(let n=2;n<=18;n++)for(let a=1;a<n;a++)for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++){
 let dp=Array(a+1).fill(0);dp[0]=1;
 for(let i=0;i<n;i++){let next=Array(a+1).fill(0);for(let j=0;j<=a;j++){if(i>=y)next[j]+=dp[j];if((i<y||i>=y+x)&&j<a)next[j+1]+=dp[j]}dp=next}
 if(dp[a]!==C(n-x-y,a-y))throw Error('mismatch');checks++;
}
console.log(checks);
```

New gameplay deals 0, sampled worlds 0, rollouts 0; seed set none (exhaustive parameters), strategies none. Win/first place, remainder, length, block/minus, double, branch and regret metrics not measured. Historical 180,000 matched-seat rounds remain separate; 16,626 new oracle checks are not rounds. Confidence high for conditional combinatorics, no new gameplay strategy finding. Native gates not executed this run. Branch unlock, block allocation and loneZero remain provisional.

Next: integrate this oracle as an independent assertion against supportFromSpec for both global and current-only masks, including overlap and later-play contradiction fixtures; then run matched prior/posterior decision comparisons by stage on disjoint seeds after native validation. No live PWA or Actions changes.

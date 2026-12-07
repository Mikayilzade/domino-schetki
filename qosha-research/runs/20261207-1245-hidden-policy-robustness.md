# 2026-12-07 12:45 Asia/Baku — hidden-world opponent-policy robustness
Reference engine qosha-research-0.5.3, recovered qosa-1.0.0, 3×9+1. Executed seven fetched CommonJS modules in isolated V8 adapter; native full gates not executed. Branch unlocking global-ever-open, block winner allocation and loneZero remain provisional. Finish only counts as win, block not assigned a winner. No new validated strategy cohort; historical 15,216 strategic simulations (previous report) and 180,000 legacy matched-seat rounds kept separate.

Seeds 39100000–39100399 inclusive; 400 generated deals, 117 eligible last snapshots with at least two pass-compatible hidden allocations, 468 exact allocations, 3,579 candidate-policy continuations. One position per deal. Fixed focal continuation highest pip discard; opponent policies highest pip discard, doubles first, random legal. All candidates use identical hidden allocations and deterministic turn/seat seed. Mixed finish prioritized by nonrandom policies. Ties use action array index and seeded modulo; branch permutation invariance not tested. Hidden hands uniform conditional on recorded no-stock passes, not opponent choice likelihood.

115/117 positions had a common win-maximizing action across all three opponent policies. Mean worst-policy win regret of pip-opponent optimized action 0.7977208 percentage points; minimax regret 0.2991453 pp. 13 selected action indices differed (includes ties). This is in-sample exact conditional comparison, not independent evidence of general strategy improvement. Two positions lacked common optimum. Late positions with <=3 stones per opponent and prior pass are selected, not representative. No full match scoring, median, or aggregate remainder/minus metrics retained this run; per-action win, pips, minus incidence, block, turns were computed but not aggregated. No new reliable general strategy conclusion.

Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; initializer 2fad29e516454580ec9a06115354e9866f3096e6; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; hidden-world-enumeration 9227b23653cf34e56d93f442a692f52c60b33039; pass-history-conditioned-support 3355d3294c6fca8c586efada4487b3ba748a8749.

Reproduction: for each seed use simulateSeed(seed).eligible.at(-1); enumerate allocations of deck minus played tiles and focal hand, opponent sizes clockwise, stock zero; filter each allocation using passTimeHand and forbiddenGlobal for every recorded pass. Skip fewer than two worlds. For each action from turnOptions, clone state and replace opponent hands, stepRound with forced action, runRound with policy below. Average finish-win indicator by action and policy. Base maximizes win under pips, then minimizes mean focal pips, then action index. Robust minimizes maximum across policies of (best policy win minus candidate win), first index on ties. Count common optimum with tolerance 1e-12.
```js
function choose(e,policy,seed,o,t){
 const tiles=x=>x.type==="single"?[x.tile]:x.tiles||[];
 const rank=x=>{let z=tiles(x);return (x.type==="mixed-finish"?10000:0)+(policy==="doubles"?100*z.filter(v=>v[0]===v[1]).length:0)+e.pipSum(z)};
 let z=policy==="random"?o.actions:o.actions.filter(x=>rank(x)===Math.max(...o.actions.map(rank)));
 return z[e.mixSeed32(seed^Math.imul(t.turns+1,1234567)^Math.imul(t.currentPlayer+1,7654321))%z.length];
}
```
Next: canonicalize action orbits and test minimax on held-out seeds and policies; prioritize complete pinned checkout and native 17+4 gates. No live PWA or Actions changes.

# 2026-12-19 21:48 Asia/Baku — urgent defense audit

Source: [runner and stored output](../simulator/urgent-strong-holdout-20261219-2054.js), commit 16efd612041c1643940654d9265e9313c033f882. Engine 0.5.3 / recovered qosa-1.0.0. This checkpoint reanalyzes existing data, no new gameplay deals or rollouts. Actual loop seeds 61952000..61952299 (300 deals), not the erroneous header range. 262 eligible positions, 12 pass-consistent sampled worlds each, 18,864 continuations, six arms (baseline, safe, both, mobile, minusSpecific, simple). Global-ever-open provisional, no native gate or block scoring. Prior reported subtotal 221552 unchanged, not independently reconciled all-time.

Paired deal-level audit of both vs baseline, using stored rows (win counts at indices 10 and 2). For each deal d=(both wins - baseline wins)/12; normal approximate 95% interval mean ±1.96 sample SD/sqrt(n).
| Threat | Deals | Worlds | Baseline wins | Both wins | Delta pp | 95% interval pp | Positive/negative deals |
|---|---:|---:|---:|---:|---:|---:|---:|
| next |44|528|233|241|1.52|−1.41 to 4.44|3/1|
| far |198|2376|399|533|5.64|2.98 to 8.30|24/2|
| both |20|240|24|24|0|0 to 0 (degenerate observed sample)|0/0|

Important implementation limitation: prefix calls policy(o,s,p) with p=s.currentPlayer, so every prefix seat uses moderate-double-hold-orbit-v1. Continuations instead fix focal p and assign next min-hand-pips and far fast-doubles. This is a deliberate-looking but undocumented policy shift; it does not invalidate matched comparisons within this cohort, but does not establish performance under consistent strong-opponent trajectories or objectively stronger opponents. No choice likelihood; sampled worlds may repeat. No new median, length, double value, regret or minus metrics beyond source output. Far-seat effect survives deal clustering in this cohort, not a physical-rule guarantee.

Next: correct header and explicitly separate prefix and continuation policy assignment; use disjoint seeds with fixed absolute seat policy through prefix and continuation, then repeat under alternative branch models using their own legal-action dispatcher. Preserve paired worlds and report first-finish rather than match win. Native validation remains pending. No live PWA or Actions changes.

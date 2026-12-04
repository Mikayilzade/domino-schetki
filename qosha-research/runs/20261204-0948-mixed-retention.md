# 2026-12-04 09:48 Asia/Baku — mixed opponents, seat-balanced exploratory holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Source files fetched from main: engine, initializer, turn-kernel, turn-dispatcher, round-driver (same source paths as preceding checkpoint; blob identities not independently rechecked this run). 200 accepted first-round deals, 207 attempts, 7 redeals, seeds 33700000..33700206; 2400 round evaluations. Three focal seats per deal, opponent clockwise weight 0, other weight 12. Policy maximizes played pips minus weight per played double, lexical action tie-break. Default opening followup. 

| Weight | Focal finishes /600 | Mean pips | Median | Mean turns | Blocks | -10 | -20 | -30 | -40 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|0|158|4.990|4|25.115|18|25|1|0|0|
|8|237|4.285|3|25.333|13|68|1|0|0|
|12|242|4.142|3|25.688|14|79|0|0|0|
|16|242|4.142|3|25.688|14|79|0|0|0|

Paired finish-rate differences versus 0: +13.17 pp (deal-cluster SE 2.03 pp), +14.00 pp (2.18 pp), +14.00 pp (2.18 pp). Weight 12 and 16 have identical aggregate results; no claim of identical individual trajectories. Exploratory evidence of saturation, not proof of optimality. Blocks count as no finish; minus counts focal only. No match first-place, specific double, branch or regret measurements. Native git DNS still fails; isolated V8 CommonJS execution only, no formal gates this run. Physical branch unlock, block allocation and loneZero unresolved. Historical 180000 separate. Recent six pilot cohorts total 15216 round evaluations, not independent deals. Next: native dependency closure/gates; compare conditional retention by hand size and available connectors on disjoint seeds rather than increase weight further.

Reproduction: use preceding RESULTS.md 08:46 experiment, change start=33700000,N=200,weights=[0,8,12,16], and replace opponent weight 8 with state.currentPlayer===(seat+1)%3?0:12. Same score and lexical tie-break, same default opening. No live PWA or Actions changes.

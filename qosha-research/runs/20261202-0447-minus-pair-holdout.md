# 2026-12-02 04:47 Asia/Baku — retained double connector holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3x9. Executed existing simulator/pass-history-minus-pattern-20261202-0351.js via fetched CommonJS modules in V8. Reproduce run(30146500,400), seeds 30146500..30146899. 400 seed rounds, 384 finishes, 16 blocks; 497 eligible positions, 7 changed/strict positions, 65 exact pass-compatible hidden allocations, 390 paired rollouts. Prior arm mobility-first, alternative minus-first after identical weighted/existential threat scores. Same continuation policy per pair. Group by whether alternative remaining hand contains a double and another tile touching its number (not necessarily played connector).

| policy | retained pair | positions | worlds | own finishes A/B | own minus A/B | remainder pip sums A/B | blocks A/B | continuation turns A/B | -10 A/B |
|---|---|---:|---:|---|---|---|---|---|---|
| pips | yes | 3 | 26 | 16/24 | 0/-90 | 33/8 | 3/0 | 185/155 | 0/9 |
| doubles | yes | 3 | 26 | 16/24 | 0/-90 | 33/8 | 3/0 | 185/155 | 0/9 |
| light | yes | 3 | 26 | 14/22 | 0/-30 | 57/14 | 3/0 | 190/171 | 0/3 |
| pips | no | 4 | 39 | 21/28 | 0/-130 | 78/50 | 3/4 | 270/245 | 0/13 |
| doubles | no | 4 | 39 | 21/28 | 0/-130 | 78/50 | 3/4 | 270/245 | 0/13 |
| light | no | 4 | 39 | 25/30 | 0/-60 | 83/43 | 0/1 | 266/261 | 0/6 |

All own -20/-30/-40 counts zero. Divide sums by worlds for means. Median, match first-place, full double strata and all-action regret not measured. Grouping code: x.remaining[1].some(t=>t[0]===t[1] && x.remaining[1].some(u=>u!==t && u.includes(t[0]))). The retained-pair subset improved by 8/26 under each policy, but only three positions; nonpair subset also improved, so pair is not necessary. No causal claim about pair itself; selected positions, shared worlds and policies not independent. Uniform pass-compatible allocations, first-action tie breaks, global-ever-open provisional; block allocation and loneZero unresolved. Native validation gates not executed. Historical 180000 separate. Two latest pattern cohorts total 800 seeds, 912 eligible positions, 15 strict positions, 126 worlds, 756 rollouts. Next: compare retained pair versus nonpair at matched end multiplicity and test symmetric action tie breaks; prioritize native gate recovery. No live PWA or Actions changes.

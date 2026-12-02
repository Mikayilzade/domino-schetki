# 2026-12-02 08:53 Asia/Baku — minus-pattern holdout

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3×9. Executed existing pass-history-minus-pattern-20261202-0351.js in isolated V8 CommonJS adapter with recursively fetched dependencies. Reproduce run(30149000,400), seeds 30149000..30149399. 400 discovery rounds: 376 finishes, 24 blocks; 437 eligible positions, 5 changed/strict positions, 48 exact compatible worlds, 288 paired continuation rollouts. Previous same runner checkpoint 30145400: 400 rounds, 415 positions, 8 strict, 61 worlds, 366 rollouts. Explicit two-cohort subtotal 800 rounds, 852 positions, 13 strict, 109 worlds, 654 rollouts; historical 180000 separate.

Mobility-first versus minus-first at matched weighted and existential threat, uniform pass-compatible worlds, identical continuation policy per pair. All five selected positions have three stones and retain one double instead of playing it. Four retain a linked connector; one retains an unlinked ordinary stone. Four doubles are 0-0, one 2-2.

| policy | own finishes /48 | own minus sum | remainder pip sum | blocks | continuation turns sum | own -10 count |
|---|---|---|---|---|---|---|
| pips | 40→45 | 0→-230 | 35→18 | 0→0 | 336→270 | 0→23 |
| doubles | 40→45 | 0→-230 | 35→18 | 0→0 | 336→270 | 0→23 |
| light | 30→42 | 0→-130 | 98→27 | 4→0 | 347→300 | 0→13 |

No -20/-30/-40 or opponent minus in selected continuations. Pips and doubles identical here, not independent evidence. Median, match first place, full-round strategy effect and regret not measured.

Per-position (seed, turn, hand, worlds, own finishes pips/doubles then light, minus-first remaining):
- 30149058,20, 0-4 0-0 0-2,4, 1→4 / 0→2, 0-4 0-0.
- 30149141,18, 2-4 0-3 2-2,10, 10→10 / 6→8, 2-4 2-2.
- 30149332,19, 3-5 0-0 0-3,10, 10→10 / 10→10, 0-0 0-3.
- 30149364,18, 0-1 2-4 0-0,20, 16→17 / 12→19, 2-4 0-0.
- 30149388,18, 0-0 2-3 0-1,4, 3→4 / 2→3, 0-0 0-1.

Finding: selected three-stone positions favor retaining a double even when the remaining ordinary tile is unlinked in one case. Small selected sample, worlds clustered within positions, no general causal or win-rate claim. Global-ever-open provisional, block allocation and loneZero unresolved, deterministic first-action ties, native gates not executed. Next: independently stratify 0-0 vs nonzero doubles and linked vs unlinked, with symmetric action tie handling and position-level uncertainty; do not promote until broader validation. No live PWA or Actions changes.

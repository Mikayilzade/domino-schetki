# 2026-12-19 18:53 Asia/Baku — urgent defense seat strata

Engine qosha-research-0.5.3 / qosa-1.0.0. [Runner and raw paired output](../simulator/urgent-seat-strata-20261219-1853.js), commit 70826a35f5df079e0ac6983e6705eebd24586c3a. V8 CommonJS adapter, no native gates. Actual loop 61949000..61951099 (2100 deals); a string replacement changed the header instead of the lower loop bound. Exclude overlapping 61949000..61949099 from independent evidence. 2000 fresh deals, six arms, 12 pass-consistent snapshot worlds per eligible deal; random legal opponents, provisional global-ever-open, no block allocation or choice likelihood. First finish is not match win. Full run 134280 continuations, fresh subset 128016. Fresh paired strata (counts, not percentages):

```json
{"next":{"deals":208,"n":2496,"base":795,"safe":845,"both":845,"mobile":853,"baseRisk":7,"mobileRisk":7,"positive":14,"negative":3},"far":{"deals":1371,"n":16452,"base":2705,"safe":2705,"both":3357,"mobile":3345,"baseRisk":277,"mobileRisk":264,"positive":137,"negative":28},"both":{"deals":199,"n":2388,"base":372,"safe":372,"both":372,"mobile":372,"baseRisk":0,"mobileRisk":0,"positive":0,"negative":0}}
```

Practical candidate: when the farther opponent has one stone, assess both opponents' responses rather than only the next seat. This is a model-dependent exploratory stratification; no calibrated real-world guarantee. Both singleton stratum is not evidence of equivalence. Next: deal-clustered uncertainty on fresh rows, verify selection and branch-model sensitivity. Prior reported subtotal 74672 + 128016 fresh continuations = 202688, not all-time total. No live files or Actions changed.

# 2026-12-03 13:54 Asia/Baku — fingerprint replay extension parity

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Source parent 876751b4753372219baa6444003566e731f08583.

Both independent fingerprint replay enumerators excluded .cjs although both gate producers and checkout preflight include it. Fixed both replay predicates to include .cjs. A future .cjs input would otherwise cause a false manifest mismatch. 12 extension predicate checks passed in V8 (js/cjs/json, nested cjs, excluded markdown and backup). This is a narrow static/regex check, not execution of the native replay or a gameplay validation. No rule changes.

Node v22.16.0 available; git ls-remote still fails DNS resolution for github.com. Full checkout and native gates remain blocked. New deals 0; strategy rollouts 0; hidden worlds 0; no seed set or strategies; win, pips, length, block, minus, doubles and regret not measured. Historical 180,000 matched-seat rounds remain separate; recent chat subtotal 39,600 not independently reconciled here. No strategic finding.

Next: obtain SHA-verified full checkout, run preflight and both native gates and fingerprint replays; add a filesystem fixture with nested .cjs to exercise producer/replay parity. No live PWA or Actions changes.

# 2026-11-30 15:47 Asia/Baku — reachable exact marginal cross-check

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Seeds 30113000..30113299; generation uses existing simulateSeed (even min-hand-pips, odd fast-doubles). All eligible snapshots, no-stock global-ever-open model. Reconstructed pass masks including checks for later-played and focal tiles. Compared exact formula to exhaustive labeled allocations.

Results: {"positions":384,"worlds":2793,"checks":1517,"forced":412,"fin":282,"blocks":18}. Forced counts are tile-position occurrences, not unique stones. No strategy comparison or win/remainder/minus/regret measurement. Native gates not executed; branch/block/loneZero provisional. Historical 180000 rounds separate. Next: use exact marginals to prioritize candidate moves on matched hidden worlds, then native gates.

Source blobs: {"pass-history-conditioned-support.js":"3355d3294c6fca8c586efada4487b3ba748a8749","engine.js":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer.js":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher.js":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel.js":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver.js":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration.js":"06c3019e8581363c448244367d69bcb13c8432eb","pass-support-exact-marginals.js":"a368dbbefc01cc158a3f983cad351ff333fe64ba"}.

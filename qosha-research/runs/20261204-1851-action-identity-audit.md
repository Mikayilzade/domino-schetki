# Action identity audit — 2026-12-04 18:51 Asia/Baku

{
  "timestamp": "2026-12-04T18:51:24+04:00",
  "engine": "qosha-research-0.5.3",
  "rules": "qosa-1.0.0",
  "seedRange": [
    34100000,
    34100314
  ],
  "deals": 300,
  "redeals": 15,
  "turns": 7090,
  "blocks": 17,
  "checks": 24778,
  "groups": 24778,
  "collisions": 0,
  "ambiguous": 0,
  "examples": [],
  "sha": {
    "engine": "82e5bd544a57683d5b4f7812beb2d4abf80da894",
    "initializer": "2fad29e516454580ec9a06115354e9866f3096e6",
    "round-driver": "fbaad78865adbddde1ea6651e6a501dc0bde3203",
    "turn-dispatcher": "55b0bcf3f1653c64b4e06bc95d7e917a480562a0",
    "turn-kernel": "94657896e1f8e471ceb2e9a65d1842b6102dff18"
  }
}

Executed in isolated V8 using fetched CommonJS sources; not native Node or complete gate. Policy: deterministic seeded legal action selection, index mixSeed32(acceptedSeed XOR imul(turn+1,0x9e3779b9)) modulo legal action count. First-round stock 1-1 redeal advances seed. Identity mirrors dispatcher sameSingle/sameDoubleAction/sameMixed. Duplicate identities with different sequence side signatures are potential action aliasing, not automatically distinct transitions. No strategy comparison, no win/pip/minus/regret inference; block count diagnostic only. Branch unlock, block allocation, loneZero provisional. Native checkout DNS remains unavailable. Previous 15,216 strategy simulations separate; this cohort is invariant audit only. Next: if aliases exist compare direct sequence transitions against dispatcher resolution; otherwise extend identity audit to targeted multi-double fixtures and recover native dependency closure. No PWA or Actions changes.

# Candidate full-rollout order isolation — 2026-12-08 03:50 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. Isolated V8 CommonJS execution of current GitHub sources; native gates not executed. Branch unlock, block allocation and loneZero remain provisional. Replayed prior candidate isolation fixture: 65,657 checks passed. New independent deterministic diagnostic, one late multi-action position per accepted deal, same fully specified hidden allocation and seeded legal continuation for every candidate, forward and reverse order. No posterior sampling or strategy comparison.

```json
{
  "start": 42400000,
  "N": 200,
  "accepted": 198,
  "redeals": 2,
  "positions": 198,
  "rollouts": 1614,
  "checks": 8918,
  "blocks": 7
}
```

All checks passed; candidate order did not alter terminal state or parent state in tested positions. No strategic conclusion; 15,216 prior strategy simulations unchanged, legacy 180,000 separate. No new win/pips/minus/regret comparison. Next: repeat with enumerated hidden allocations, then native complete checkout and both validation gates.

Reproduction (engine, initializer, turn-dispatcher, round-driver exports):
```js
function run(e,init,d,rd){const start=42400000,N=200;let accepted=0,redeals=0,positions=0,rollouts=0,checks=0,blocks=0;const check=(x,m)=>{checks++;if(!x)throw Error(m)};const snap=s=>JSON.stringify({...s,openingState:{...s.openingState,openedNumbers:[...s.openingState.openedNumbers].sort()}});for(let seed=start;seed<start+N;seed++){let s=init.initializeThreePlayerRoundFromDeal({...e.dealThreeByNine(seed),isFirstRound:true});if(s.kind==='redeal'){redeals++;continue}check(s.kind==='ready','ready');accepted++;const choose=(o,t)=>o.actions[e.mixSeed32(seed^Math.imul((t.turns||0)+1,0x9e3779b9))%o.actions.length];let tested=false;while(!s.outcome){const o=d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock);if(!tested&&s.hands[s.currentPlayer].length<=5&&o.actions.length>1){tested=true;positions++;const before=snap(s);const play=a=>{const end=rd.runRound(rd.stepRound(s,()=>a),choose);rollouts++;check(['finish','block'].includes(end.outcome.kind),'terminal');check(snap(s)===before,'parent mutation');return snap(end)};const forward=o.actions.map(play);for(let j=o.actions.length-1;j>=0;j--)check(play(o.actions[j])===forward[j],'rollout order');}s=rd.stepRound(s,choose);check(s.turns<=200,'turn limit')}blocks+=+(s.outcome.kind==='block')}return {start,N,accepted,redeals,positions,rollouts,checks,blocks}}
```

# Policy robustness diagnostic — 2026-12-07 11:48 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0. V8 adapter, not native full gate. First eligible late position per accepted deal; actual complete deal known (not a hidden-world advisor). All legal candidates evaluated under three deterministic continuation policies on identical states. Random uses seed/turn; heavy maximizes played pips; keep subtracts five per played double; ties use first enumerated action. Finish by focal seat is the binary endpoint; blocks count as no finish, not a loss or block winner. No match-score claims. Branch/block/loneZero remain provisional.

Results: `{"start":39900000,"N":100,"policies":["random","heavy","keep"],"positions":95,"accepted":95,"redeals":5,"rollouts":1074,"unresolved":0,"unanimous":89,"disjoint":6,"regret":6,"blocks":44}`.

Unanimous means at least one candidate maximizes binary finish under all three policies (including ties); disjoint means none does. Regret is summed minimum worst-policy binary regret. This is a targeted diagnostic, not independent strategy win rates; full-information worlds and tie-heavy binary outcomes limit inference. No new hidden-world samples. Historical and 15,216 prior strategic simulations remain separate. Next: repeat on multiple sampled hidden allocations per position and report policy-specific mean finish probability and paired regret; complete native gates before promotion.

Reproduction (load repository modules):
```js
function run(e,init,d,driver){
const start=39900000,N=100,policies=['random','heavy','keep'], stats={positions:0,accepted:0,redeals:0,rollouts:0,unresolved:0,unanimous:0,disjoint:0,regret:0,blocks:0};
const tiles=a=>a.tiles||[a.tile];const score=(a,p)=>e.pipSum(tiles(a))-(p==='keep'?5*tiles(a).filter(t=>t[0]===t[1]).length:0);
const pick=(o,s,p,seed)=>p==='random'?o.actions[e.mixSeed32(seed^Math.imul(s.turns+1,0x9e3779b9))%o.actions.length]:o.actions.reduce((a,b)=>score(b,p)>score(a,p)?b:a);
for(let seed=start;seed<start+N;seed++){let s=init.initializeThreePlayerRoundFromDeal({...e.dealThreeByNine(seed),isFirstRound:true});if(s.kind==='redeal'){stats.redeals++;continue;}stats.accepted++;
while(!s.outcome){const p=s.currentPlayer,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);
if(s.turns>=5&&s.hands[p].length<=4&&o.actions.length>1){stats.positions++;const rows=o.actions.map(a=>policies.map(policy=>{const end=driver.runRound(driver.stepRound(s,()=>a),(opts,state)=>pick(opts,state,policy,seed));stats.rollouts++;if(end.outcome.kind==='unresolved')throw Error('unresolved');stats.blocks+=+(end.outcome.kind==='block');return +(end.outcome.kind==='finish'&&end.outcome.playerIndex===p)}));const best=policies.map((_,i)=>Math.max(...rows.map(r=>r[i])));const robust=rows.some(r=>r.every((v,i)=>v===best[i]));stats.unanimous+=+robust;stats.disjoint+=+!robust;stats.regret+=Math.min(...rows.map(r=>Math.max(...r.map((v,i)=>best[i]-v))));break;}
s=driver.stepRound(s,(opts,state)=>pick(opts,state,'random',seed));}}
return {start,N,policies,...stats};}
console.log(run(require('../simulator/engine'),require('../simulator/initializer'),require('../simulator/turn-dispatcher'),require('../simulator/round-driver')));
```

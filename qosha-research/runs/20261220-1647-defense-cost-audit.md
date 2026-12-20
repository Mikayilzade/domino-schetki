# 2026-12-20 16:47 Asia/Baku — defensive cost sensitivity
Engine reference 0.5.3 / qosa-1.0.0. Secondary analysis of [existing runner and embedded output](../simulator/urgent-finish-priority-20261219-1050.js), blob 5cb41108aee05006159335b7a0723ef2e3946312. No new deals or rollouts; 99 existing deal clusters, 1188 matched worlds, 5940 existing rollouts, seed range 61647000..61647099. Do not add to cumulative counts. Native gates remain unexecuted; global-ever-open provisional, block allocation excluded, uniform pass-consistent worlds without choice likelihood. Read README, RULES, EXPERIMENTS, RESULTS, PATTERNS, STATUS and both gates.
 
Compare baseline, safe, both, mobile, minusSpecific using paired rows. Define illustrative loss L = own terminal pips + own signed finish minus + w * indicator(opponent negative finish). This is a sensitivity utility, NOT authenticated match scoring; ignores floor, opponent minus magnitude and block allocation. Lower better. Aggregate differences relative to baseline:
 
| arm | wins delta | own pips delta | own minus delta | opponent minus events delta | L delta w=0/10/20/40/100 |
|---|---:|---:|---:|---:|---|
| safe | 0 | -1 | 0 | -1 | -1/-11/-21/-41/-101 |
| both | 2 | 379 | 0 | -5 | 379/329/279/179/-121 |
| mobile | 14 | 279 | 0 | -8 | 279/199/119/-41/-521 |
| minusSpecific | 14 | 279 | 0 | -8 | 279/199/119/-41/-521 |
 
Mobile improves wins in 6 clusters and worsens in 2; at w=40 improves utility in 11 and worsens in 8, remaining 80 tied. Break-even w=34.875 per avoided opponent-minus event; both needs 75.8. Safe is near-neutral. No new median, length, block, regret or minus frequency measurements; existing runner retains these where available. Confidence descriptive only; paired clusters not independent worlds. Practical candidate: do not sacrifice mobility/pips merely to prevent a possible minus; compare cost of the threat, particularly near match elimination. Not a validated pattern or universal threshold.
 
Reproduce in Node from the simulator directory:
```js
const s=require('fs').readFileSync('urgent-finish-priority-20261219-1050.js','utf8');
const j=JSON.parse(s.split('/* Actual V8 output, remainder arrays summarized:')[1].trim().split('\n')[0]);
for(const [name,k] of [['safe',6],['both',10],['mobile',14],['minusSpecific',18]]){
 const a=j.paired.map(r=>[r[k]-r[2],r[k+1]-r[3],r[k+2]-r[4],r[k+3]-r[5]]);
 console.log(name,[0,1,2,3].map(i=>a.reduce((s,r)=>s+r[i],0)),[0,10,20,40,100].map(w=>a.reduce((s,r)=>s+r[1]+r[2]+w*r[3],0)));
}
```
Next: use actual opponent-minus magnitude and score floor in a separate matched holdout, stratify by public opponent hand sizes; native validation still prerequisite for definitive strategy. No live PWA or Actions changes.

# 2026-12-30 15:53 Asia/Baku — «Три/четыре ключа»
Engine 0.5.3 / qosa-1.0.0. Actual engine, kernel and dispatcher fetched from main and executed in V8. Provisional global-ever-open. Exhaustive abstract branch geometry, no seeds, deals or hidden worlds. Only 0,1,6 opened in tested fixtures. No native gate, no block/loneZero scoring. No win/pips/length/block/regret estimates. Cumulative full rounds unchanged, total not reconciled.
 
## Практический шаблон (кандидат P03/P04)
Рука: 1-2,2-2,3-3,4-4 (для −40 дополнительно 5-5). На столе активные концы 1,3,4 (для −40 также 5). Единица открыта. Ставим 1-2 на единицу, затем все оставшиеся дубли в том же ходу. Соперник не получает промежуточного хода. Если хотя бы один необходимый конец отсутствует или единица закрыта, гарантия не действует. Для −30 четвёртый конец произвольный; для −40 нужны все четыре. Это условная гарантия модели, не частота реальных позиций; достижимость не проверена. Альтернативные ходы не сравнивались. Проверены также соединители от 0 и 6 и каждый целевой дубль в указанных наборах.

Results: −30: 36,864 geometries, 1,404 eligible, 9,072 actions; −40: 49,152 geometries, 288 eligible, 6,912 actions. Zero discrepancies. Total 86,016 abstract cases, 15,984 finish actions. Next: test reachability and frequency of these patterns on matched full deals after validation; complete native gates. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(e,d){let rows={};for(const ds of [[2,3,4],[2,3,4,5]]){let z={cases:0,eligible:0,actions:0};for(let a of [0,1,6])for(let x of ds){let h=[e.canonicalTile(a,x),...ds.map(n=>[n,n])];for(let k=0;k<4096;k++){let ends=Array.from({length:4},(_,i)=>(k>>3*i)&7),active=e.SIDES.filter((s,i)=>ends[i]!==7),b=e.createBranchState([1,1],active);active.forEach(s=>b.branches[s].end=ends[e.SIDES.indexOf(s)]);let o=e.createOpeningState([0,1,6]);let expected=ends.includes(a)&&ds.filter(n=>n!==x).every(n=>ends.includes(n));let opts=d.mixedFinishActions(b,o,h);z.cases++;z.eligible+=+expected;if(!!opts.length!==expected)throw Error("geometry");for(let opt of opts){let t=d.applyTurn(b,o,h,[],opt);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-10*ds.length)throw Error("finish");z.actions++}}}rows[ds.length]=z}return rows}
console.log(experiment(require('./engine'),require('./turn-dispatcher')));
```

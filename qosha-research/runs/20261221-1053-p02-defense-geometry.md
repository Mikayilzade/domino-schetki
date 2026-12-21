# 2026-12-21 10:53 Asia/Baku — P02 defensive geometry oracle

Reference qosha-research-0.5.3 / recovered qosa-1.0.0. Independent abstract enumeration, not native engine execution. Fixed threatened hand 1-5,2-2,5-5, active ends include an opened 1 and a 2. Own doubles unplayed. Enumerate 7^4 labeled ends, 15 nonempty active masks, three opened sets [1], [0,1], [1,3,4,6]. Enumerate candidate opponent ordinary placements excluding threatened hand and center. Geometry may be unreachable; candidate tile availability and actual opponent hands/history not modeled. This is a local one-move interruption, not a guarantee over the next two opponents. No seeds (exhaustive), no new deals or full rollouts. No block allocation, match scoring, remainder or regret measured. Native gates remain pending. Global opening provisional.

Result: {"cases":108045,"threats":6090,"legalDefense":40308,"breaks":28140,"byMultiplicity":{"1":{"legal":35340,"breaks":28140},"2":{"legal":4788,"breaks":0},"3":{"legal":180,"breaks":0}}}.

Практический кандидат «Срезать единицу»: если соперник готовит 1-5 + 2-2 + 5-5, обычный ход с единственной активной единицы на другое число разрушает немедленный −20. Если активных единиц несколько, одним обычным ходом эту угрозу не убрать. Закрытая двойка не считается; двойка не открыта, поэтому обычным ходом её убрать нельзя. Это условный пример с известной рукой, не совет угадывать скрытые камни. Второй соперник может восстановить угрозу. Частота в реальных партиях неизвестна.

Reproduction (Node):
```js
function experiment(){
let z={cases:0,threats:0,legalDefense:0,breaks:0,byMultiplicity:{}};
const hand=['15','22','55'];
function threat(ends,mask,opened){return ends.some((v,i)=>(mask>>i&1)&&v===1&&opened.includes(1)&&ends.some((w,j)=>j!==i&&(mask>>j&1)&&w===2));}
for(let k=0;k<2401;k++){let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);
for(let mask=1;mask<16;mask++)for(let opened of [[1],[0,1],[1,3,4,6]]){
z.cases++;if(!threat(ends,mask,opened))continue;z.threats++;
let n=ends.filter((v,i)=>(mask>>i&1)&&v===1).length;
let q=z.byMultiplicity[n]??={legal:0,breaks:0};
for(let i=0;i<4;i++){let from=ends[i];if(!(mask>>i&1)||!opened.includes(from))continue;
for(let to=0;to<7;to++){if(to===from||hand.includes([from,to].sort().join(''))||[from,to].sort().join('')==='11')continue;
z.legalDefense++;q.legal++;let next=ends.slice();next[i]=to;let broken=!threat(next,mask,opened);
if(broken){z.breaks++;q.breaks++;}
if(broken!==(from===1&&n===1))throw Error('predicate mismatch');
}}}}return z;}
console.log(JSON.stringify(experiment()));
```

Next: cross-check candidate interruptions with dispatcher, then sample pass-consistent worlds and compare defensive choices against baseline across both opponents. Cumulative gameplay count unchanged; this oracle is separate from previous 115248 geometry cases and historical 180000 matched-seat rounds. No live PWA or Actions changes.

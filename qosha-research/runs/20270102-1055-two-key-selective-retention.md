# 2027-01-02 10:55 Asia/Baku — Two-key selective retention pilot

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in isolated V8 CommonJS adapter. 1000 subsequent-round seeds 66000000..66000999; seat 0 filter at least two doubles and one connector touching a held double after opening. Matched baseline min-hand-pips versus selective retention: when exactly two doubles remain and baseline would play a nonfinishing double sequence, prefer legal ordinary tile not touching either double, if available. Opponents fast-doubles or min-hand-pips. Results: {"accepted":659,"scanned":1000,"rows":{"fast-doubles":[{"wins":341,"turns":15944,"blocks":26,"minus":{"0":293,"-10":48},"overrides":0,"meanPips":2.1684370257966616,"medianPips":0},{"wins":400,"turns":15788,"blocks":23,"minus":{"0":339,"-10":61},"overrides":599,"meanPips":1.9908952959028832,"medianPips":0}],"min-hand-pips":[{"wins":265,"turns":15980,"blocks":20,"minus":{"0":216,"-10":49},"overrides":0,"meanPips":3.3080424886191198,"medianPips":2},{"wins":298,"turns":15890,"blocks":18,"minus":{"0":244,"-10":54},"overrides":492,"meanPips":3.125948406676783,"medianPips":2}]},"paired":{"fast-doubles":{"better":92,"worse":33},"min-hand-pips":{"better":70,"worse":37}}}. Counts are paired across arms and reused across opponent policies, not independent. Finish wins only, block winner unassigned; turns are totals. No hidden-world regret, specific double or branch causal effects measured. Native gates pending; cumulative historical total unreconciled. No live files or Actions changed. Next: inspect whether overrides preserve actual connector pairs and compare conditional -20 rate on independent seeds; do not promote pilot as guaranteed combination.

Reproduce from simulator directory:
```js
function experiment(require){
const e=require('./engine'),r=require('./round-driver'),i=require('./initializer'),st=require('./strategy-runner');
let z={accepted:0,scanned:0,rows:{},paired:{}};
for(let opp of ['fast-doubles','min-hand-pips']){let rows=z.rows[opp]=[0,1].map(()=>({wins:0,pips:[],turns:0,blocks:0,minus:{},overrides:0}));let pair=z.paired[opp]={better:0,worse:0};
for(let seed=66000000;seed<66001000;seed++){let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});let h=b.hands[0],ds=h.filter(t=>t[0]===t[1]).map(t=>t[0]);if(ds.length<2||!h.some(t=>t[0]!==t[1]&&t.some(v=>ds.includes(v))))continue;let wins=[];
for(let arm=0;arm<2;arm++){let m=rows[arm];let out=r.runRound(b,(o,s)=>{let p=s.currentPlayer,ctx={seed,state:s,turns:s.turns,player:p};let a=st.chooseBy(p===0?'min-hand-pips':opp,o,ctx);if(arm&&p===0&&o.hand.filter(t=>t[0]===t[1]).length===2&&a.type==='double-sequence'&&a.tiles.length<o.hand.length){let ds=o.hand.filter(t=>t[0]===t[1]).map(t=>t[0]);let singles=o.actions.filter(x=>x.type==='single'&&x.tile[0]!==x.tile[1]&&!x.tile.some(v=>ds.includes(v)));if(singles.length){a=st.chooseBy('min-hand-pips',{...o,actions:singles},ctx);m.overrides++}}return a});let w=out.outcome.kind==='finish'&&out.outcome.playerIndex===0;wins.push(+w);m.wins+=+w;m.pips.push(e.pipSum(out.hands[0]));m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(w)m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}
pair.better+=+(wins[1]>wins[0]);pair.worse+=+(wins[1]<wins[0]);}
for(let m of rows){let a=m.pips.sort((a,b)=>a-b),n=a.length;z.accepted=n;m.meanPips=a.reduce((x,y)=>x+y,0)/n;m.medianPips=(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2;delete m.pips}}
z.scanned=1000;return z}

console.log(experiment(require));
```

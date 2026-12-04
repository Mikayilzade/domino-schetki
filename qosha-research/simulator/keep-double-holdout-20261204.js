'use strict';
// Provisional matched-seat holdout; global number opening, no block winner allocation.
function run(e,i,r){
const start=2612040500,N=800, rows=[], policies=['random','maxpips','keep-double'];
function rng(seed){let x=e.mixSeed32(seed)||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}}
for(let seed=start;seed<start+N;seed++){
const init=i.initializeThreePlayerRound({seed,isFirstRound:true});if(init.kind!=='ready')continue;
const row={seed,arms:[]};
for(const policy of policies){const random=[0,1,2].map(p=>rng(seed^Math.imul(p+1,0x1234567)));const out=r.runRound(init,(o,s)=>{const p=s.currentPlayer;const a=o.actions;const u=random[p]();if(p!==0||policy==='random')return a[Math.floor(u*a.length)];const score=x=>{const tiles=x.tiles||[x.tile];return e.pipSum(tiles)+(tiles.length===o.hand.length?100:0)-(policy==='keep-double'?4*tiles.filter(t=>t[0]===t[1]).length:0)};const best=Math.max(...a.map(score));const tied=a.filter(x=>score(x)===best);return tied[Math.floor(u*tied.length)]});if(out.outcome.kind==='unresolved')throw Error('unresolved');row.arms.push({win:+(out.outcome.playerIndex===0),pips:out.outcome.remainders[0],turns:out.turns,block:+(out.outcome.kind==='block'),minus:out.outcome.playerIndex===0?out.outcome.minus:0,endingDoubles:out.hands[0].filter(t=>t[0]===t[1]).length});}
rows.push(row)}
const n=rows.length,mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const summary=policies.map((policy,j)=>{const a=rows.map(x=>x.arms[j]);const p=a.map(x=>x.pips).sort((a,b)=>a-b);const paired={};for(const k of ['win','pips']){const d=rows.map(x=>x.arms[j][k]-x.arms[0][k]),m=mean(d),se=Math.sqrt(d.reduce((s,x)=>s+(x-m)**2,0)/(n-1)/n);paired[k]=[m,m-1.96*se,m+1.96*se]}return {policy,win:mean(a.map(x=>x.win)),pips:mean(p),median:(p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2,turns:mean(a.map(x=>x.turns)),block:mean(a.map(x=>x.block)),minus:Object.fromEntries([-10,-20,-30,-40].map(k=>[k,a.filter(x=>x.minus===k).length])),endingDoubles:mean(a.map(x=>x.endingDoubles)),paired}});
return {start,N,n,summary,rows};}
module.exports=run;
if(require.main===module)console.log(JSON.stringify(run(require('./engine'),require('./initializer'),require('./round-driver'))));

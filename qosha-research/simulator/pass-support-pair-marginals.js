'use strict';
// Exact pair ownership counts for two hidden seats, no stock.
// Index bits: bit 0 = x belongs to A; bit 1 = y belongs to A.
// Inputs use unique tile keys, valid seat size and unions of no-draw pass masks.
// Caller checks later-played tiles and focal consistency separately.
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
function joint(pool,k,a,b,x,y){if(x===y||!pool.includes(x)||!pool.includes(y))throw Error("invalid pair");let out=[];for(let bits=0;bits<4;bits++){let aa=new Set(a),bb=new Set(b);for(const [i,t] of [x,y].entries())(bits&(1<<i)?bb:aa).add(t);let f=0,g=0,bad=false;for(const t of pool){if(aa.has(t)&&bb.has(t))bad=true;else if(bb.has(t))f++;else if(!aa.has(t))g++;}out.push(bad?0n:choose(g,k-f));}return out;}
function test(){let cases=0,checks=0;for(let n=2;n<=6;n++){let p=Array.from({length:n},(_,i)=>String(i));for(let m=0;m<4**n;m++){let a=p.filter((_,i)=>m&(1<<(2*i))),b=p.filter((_,i)=>m&(2<<(2*i)));let valid=[];for(let w=0;w<2**n;w++){if(a.some(t=>w&(1<<+t))||b.some(t=>!(w&(1<<+t))))continue;valid.push([w,p.filter((_,i)=>w&(1<<i)).length]);}for(let k=0;k<=n;k++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let expected=[0n,0n,0n,0n];for(let [w,s] of valid)if(s===k)expected[((w>>i)&1)+2*((w>>j)&1)]++;let got=joint(p,k,a,b,p[i],p[j]);if(got.some((v,l)=>v!==expected[l]))throw Error("mismatch");cases++;checks+=4;}}}return {cases,checks};}
module.exports={joint,test};
if(require.main===module)console.log(JSON.stringify(test()));

// 2026-12-10 03:50 Asia/Baku; engine qosha-research-0.5.3 / recovered qosa-1.0.0.
// Executed exhaustive V8 oracle: {"cases":500016,"checks":2000064}.
// No gameplay deals, seeds, strategies or rollouts; native gates not executed.
// Pair counts are exact under uniform compatible allocations, not opponent-choice likelihood.
// Example: six free tiles, three per seat: both specific tiles in A = 4/20 = 20%, not 25%.
// Next: compare pair ownership against reachable pass-conditioned snapshots, then use
// joint ownership of double + connector to rank candidate moves. Branch/block/loneZero provisional.
// Strategy subtotal 15,216 unchanged; legacy 180,000 separate.

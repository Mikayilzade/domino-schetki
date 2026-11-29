'use strict';
// Exact no-stock, two hidden seats support and tile marginals.
// Masks are unions of forbidden CURRENT tiles from valid no-draw passes.
// Caller must separately check later-played tiles and focal-hand consistency.
function choose(n,k) {
  if(k<0||k>n)return 0n;
  let v=1n; for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i); return v;
}
function count(pool,sizeA,forbiddenA=[],forbiddenB=[]) {
  if(!Array.isArray(pool)||new Set(pool).size!==pool.length||!Number.isInteger(sizeA)||sizeA<0||sizeA>pool.length)throw Error('invalid pool or size');
  const a=new Set(forbiddenA),b=new Set(forbiddenB);
  let forcedA=0,forcedB=0,free=0,impossible=0;
  for(const t of pool){if(a.has(t)&&b.has(t))impossible++;else if(a.has(t))forcedB++;else if(b.has(t))forcedA++;else free++;}
  const k=sizeA-forcedA;
  const total=impossible?0n:choose(free,k);
  const seatA=Object.fromEntries(pool.map(t=>[t,!total||a.has(t)?0n:b.has(t)?total:choose(free-1,k-1)]));
  return {total,seatA,forcedA,forcedB,free,impossible};
}
function test(){
  let cases=0,marginals=0;
  for(let n=0;n<=7;n++){
    const pool=Array.from({length:n},(_,i)=>String(i));
    for(let mask=0;mask<4**n;mask++){
      let a=[],b=[];for(let i=0;i<n;i++){let v=(mask>>(2*i))&3;if(v&1)a.push(pool[i]);if(v&2)b.push(pool[i]);}
      const totals=Array(n+1).fill(0n), hits=Array.from({length:n+1},()=>Array(n).fill(0n));
      for(let w=0;w<2**n;w++){
        let hand=pool.filter((_,i)=>w&(1<<i));
        if(hand.some(t=>a.includes(t))||pool.some((t,i)=>!(w&(1<<i))&&b.includes(t)))continue;
        totals[hand.length]++;for(const t of hand)hits[hand.length][+t]++;
      }
      for(let k=0;k<=n;k++){let r=count(pool,k,a,b);if(r.total!==totals[k])throw Error('count mismatch');cases++;
        for(let i=0;i<n;i++){if(r.seatA[pool[i]]!==hits[k][i])throw Error('marginal mismatch');marginals++;}
      }
    }
  }
  return {cases,marginals};
}
module.exports={count,test};
if(require.main===module)console.log(JSON.stringify(test()));

// Checkpoint 2026-11-30 01:51 Asia/Baku; qosha-research-0.5.3 / qosa-1.0.0.
// Exhaustive V8 test: {"cases":167481,"marginals":1126248}. No deals or seeds; native gates not run.
// Next: connect masks from pass-history-conditioned-support and compare against reachable worlds.

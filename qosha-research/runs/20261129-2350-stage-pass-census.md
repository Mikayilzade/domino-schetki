# Stage-stratified pass support census

2026-11-29 23:50 Asia/Baku. qosha-research-0.5.3 / qosa-1.0.0, 3×9+1. Isolated V8 CommonJS adapter, native gates not executed. 200 new deterministic deals, seeds 29112300..29112499; previous winner seed mod 3; max-pip removal, first action tie break. Opening followup default. Opening pass included as absence of any 1 connector. No stock after opening. Exact allocation support for current opponent hands; uniform allocation prior, no choice likelihood. All actual hands checked against pass masks. Bins by turn 0–5, 6–11, 12–17, 18+. Positions require at least two legal actions (not geometry deduplicated). Repeated positions within deals are correlated. Raw/valid counts only for positions with opponent pass evidence. No candidate continuations or first-place inference; block allocation, branch unlock and loneZero provisional. No strategy regret measured. Historical 180,000 rounds separate.

Results:
```json
{
  "bins": [
    {
      "positions": 921,
      "pass": 78,
      "informative": 72,
      "raw": 1505361,
      "valid": 335247
    },
    {
      "positions": 1057,
      "pass": 174,
      "informative": 154,
      "raw": 360622,
      "valid": 96367
    },
    {
      "positions": 907,
      "pass": 263,
      "informative": 188,
      "raw": 34163,
      "valid": 13082
    },
    {
      "positions": 707,
      "pass": 411,
      "informative": 211,
      "raw": 4392,
      "valid": 2471
    }
  ],
  "fin": 195,
  "block": 5,
  "turns": 4666
}
```

Next: compare candidate continuations on disjoint seeds stratified by these bins, deduplicate equivalent actions, and include opening pass evidence. Native validation remains priority.

Reproduction (with fetched engine e, initializer i, dispatcher d, round-driver rd):
```js
function census(){let bins=[0,0,0,0].map(()=>({positions:0,pass:0,informative:0,raw:0,valid:0})),fin=0,block=0,turns=0;let deck=e.createDoubleSixDeck(),key=e.tileKey;for(let seed=29112300;seed<29112500;seed++){let s=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3}),passes=[],events=[];if(s.openingPassed)passes.push({p:s.starter,t:0,mask:new Set(deck.filter(t=>t.includes(1)).map(key))});while(!s.outcome&&s.turns<100){let p=s.currentPlayer,a=(p+1)%3,b=(p+2)%3,o=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);if(o.phase==="play"&&o.actions.length>=2){let z=bins[Math.min(3,Math.floor(s.turns/6))];z.positions++;let ps=passes.filter(q=>q.p!==p);if(ps.length){z.pass++;let pool=[...s.hands[a],...s.hands[b]],n=s.hands[a].length,raw=0,valid=0;let forbidden=[a,b].map(seat=>new Set(ps.filter(q=>q.p===seat).flatMap(q=>[...q.mask])));for(let j=0;j<2;j++)for(let t of s.hands[j===0?a:b])if(forbidden[j].has(key(t)))throw Error("actual excluded");function rec(k,c,ok){if(c>n||c+pool.length-k<n)return;if(k===pool.length){raw++;valid+=+ok;return}rec(k+1,c+1,ok&&!forbidden[0].has(key(pool[k])));rec(k+1,c,ok&&!forbidden[1].has(key(pool[k])))}rec(0,0,true);if(!valid)throw Error("empty");z.raw+=raw;z.valid+=valid;z.informative+=+(valid<raw)}}let act=o.phase==="play"?o.actions.reduce((x,y)=>e.pipSum(y.tiles||[y.tile])>e.pipSum(x.tiles||[x.tile])?y:x):null;let tr=d.applyTurn(s.branchState,s.openingState,s.hands[p],s.stock,act);if(tr.passed)passes.push({p,t:s.turns,mask:new Set(deck.filter(t=>d.actionsForHand(s.branchState,s.openingState,[t]).length).map(key))});s=rd.stepRound(s,()=>act);turns++}if(s.outcome?.kind==="finish")fin++;else if(s.outcome?.kind==="block")block++;else throw Error("unresolved")}return {bins,fin,block,turns}}
```

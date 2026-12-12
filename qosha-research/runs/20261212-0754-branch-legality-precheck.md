# 2026-12-12 07:54 Asia/Baku — branch legality sensitivity precheck

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9. Seeds 46410000..46410299, subsequent rounds, previousWinnerIndex=seed%3, all seats min-hand-pips. Actual fetched modules executed in isolated V8 CommonJS adapter. Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}.

Compare current global-number lock against a deliberately permissive counterfactual ordinary-placement rule (all active ends permit ordinary non-double placements). This is a diagnostic upper bound, NOT a proposed physical rule. Double eligibility and mixed finish are not changed or simulated under the counterfactual. Stop at first qualifying 4–6 stone position with 0:0, exactly one 0:X, and both ordinary candidate types; otherwise run to terminal. Counts are labeled placements, not unique tiles. No hidden-world resampling or candidate continuations, no new tournament. Decision denominator excludes pass turns and is truncated by selector. No win, remainder, minus or regret comparison can be inferred.

Results: {"deals":300,"decisions":5980,"changed":3542,"locked":10076,"positions":54,"affected":33,"breakAffected":16,"preserveAffected":19,"rows":[{"seed":46410001,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410008,"hand":4,"extra":2,"breakExtra":2,"preserveExtra":0},{"seed":46410013,"hand":5,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410016,"hand":6,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410018,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410020,"hand":6,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410026,"hand":5,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410035,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410040,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410041,"hand":4,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410048,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410049,"hand":6,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410054,"hand":6,"extra":6,"breakExtra":0,"preserveExtra":6},{"seed":46410060,"hand":4,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410068,"hand":6,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410079,"hand":6,"extra":2,"breakExtra":2,"preserveExtra":0},{"seed":46410101,"hand":4,"extra":3,"breakExtra":3,"preserveExtra":0},{"seed":46410103,"hand":6,"extra":1,"breakExtra":0,"preserveExtra":1},{"seed":46410107,"hand":5,"extra":1,"breakExtra":0,"preserveExtra":1},{"seed":46410111,"hand":5,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410112,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410114,"hand":6,"extra":4,"breakExtra":1,"preserveExtra":3},{"seed":46410117,"hand":6,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410122,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410126,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410128,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410144,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410148,"hand":4,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410163,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410165,"hand":6,"extra":4,"breakExtra":0,"preserveExtra":4},{"seed":46410168,"hand":5,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410171,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410175,"hand":6,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410186,"hand":6,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410193,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410196,"hand":6,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410197,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410198,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410206,"hand":5,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410210,"hand":5,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410211,"hand":6,"extra":2,"breakExtra":0,"preserveExtra":2},{"seed":46410216,"hand":4,"extra":2,"breakExtra":2,"preserveExtra":0},{"seed":46410227,"hand":4,"extra":2,"breakExtra":1,"preserveExtra":1},{"seed":46410229,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410236,"hand":4,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410243,"hand":5,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410247,"hand":5,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410248,"hand":6,"extra":3,"breakExtra":0,"preserveExtra":3},{"seed":46410258,"hand":5,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410260,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410270,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410273,"hand":6,"extra":0,"breakExtra":0,"preserveExtra":0},{"seed":46410276,"hand":4,"extra":1,"breakExtra":1,"preserveExtra":0},{"seed":46410290,"hand":4,"extra":0,"breakExtra":0,"preserveExtra":0}]}.

Reproduction (load modules from above blobs):
```js
function experiment(e,d,r,i,s){
const rows=[];let decisions=0,changed=0,locked=0;
const choose=(o,st)=>s.chooseBy('min-hand-pips',o,{state:st});
for(let seed=46410000;seed<46410300;seed++){
 let st=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});
 while(!st.outcome&&st.turns<200){
 const h=st.hands[st.currentPlayer],o=d.turnOptions(st.branchState,st.openingState,h,st.stock);
 if(o.phase==='play'){
 decisions++;
 // Alternative sensitivity model: all active ends permit ordinary play,
 // while double eligibility and finish semantics remain unchanged.
 const alt=e.createOpeningState([0,1,2,3,4,5,6]);
 const ordinary=e.legalSinglesForHand(st.branchState,h).filter(a=>a.tile[0]!==a.tile[1]);
 const extra=ordinary.filter(a=>!st.openingState.openedNumbers.has(a.from));
 if(extra.length){changed++;locked+=extra.length;}
 if(h.length>=4&&h.length<=6&&h.some(t=>e.tileKey(t)==='0-0')&&h.filter(t=>t[0]===0&&t[1]!==0).length===1){
 const a=o.actions.filter(x=>x.type==='single'),br=a.filter(x=>x.tile[0]===0),pr=a.filter(x=>x.tile[0]!==0);
 if(br.length&&pr.length){rows.push({seed,hand:h.length,extra:extra.length,breakExtra:extra.filter(x=>x.tile[0]===0).length,preserveExtra:extra.filter(x=>x.tile[0]!==0).length});break;}
 }
 }
 st=r.stepRound(st,choose);
 }
}
return {deals:300,decisions,changed,locked,positions:rows.length,affected:rows.filter(x=>x.extra).length,breakAffected:rows.filter(x=>x.breakExtra).length,preserveAffected:rows.filter(x=>x.preserveExtra).length,rows};
}
```

Native full gates not executed; branch unlock, block allocation, loneZero provisional. Strategy subtotal 15,216; legacy 180,000 separate. Next: implement explicit alternative branch-local state with trace fixtures, then compare paired continuations only on positions whose public history is legal in both models; do not use permissive upper bound as actual rule. No live PWA or Actions changes.

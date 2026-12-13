# Pass-conditioned move choice — 2026-12-13 13:46 Asia/Baku

Engine qosha-research-0.5.3 / qosa-1.0.0; provisional global-ever-open, 3x9, later rounds. Exact hidden allocations, latest eligible position per deal, only positions where pass evidence shrinks support. Compare minimum expected remaining pips with and without pass evidence, identical deterministic max-played-pips continuation and first-listed tie resolution. Block uses raw remainder only, no block winner or loneZero assumption. Actual deal evaluation is paired, but synthetic generating policies and selection limit generalization; posterior improvement is in-sample by construction. No native gates executed; V8 connector-loaded modules. Strategy subtotal unchanged (15,216); diagnostic deals separate. Next: independent seed holdout and tie-order sensitivity; compare win/minus objectives separately.

```json
{
  "deals": 406,
  "positions": 100,
  "rawWorlds": 395,
  "conditionedWorlds": 134,
  "rollouts": 1023,
  "changed": 0,
  "actualPipGain": 0,
  "actualWinGain": 0,
  "posteriorPipGain": 0,
  "posteriorWinGain": 0,
  "examples": [],
  "selectedSeeds": [
    1630000,
    1630008,
    1630014,
    1630019,
    1630021,
    1630024,
    1630030,
    1630041,
    1630048,
    1630049,
    1630055,
    1630056,
    1630058,
    1630059,
    1630060,
    1630063,
    1630067,
    1630072,
    1630075,
    1630076,
    1630077,
    1630090,
    1630093,
    1630101,
    1630113,
    1630114,
    1630117,
    1630119,
    1630121,
    1630129,
    1630131,
    1630133,
    1630138,
    1630139,
    1630142,
    1630145,
    1630146,
    1630153,
    1630154,
    1630157,
    1630158,
    1630165,
    1630169,
    1630172,
    1630173,
    1630175,
    1630187,
    1630188,
    1630198,
    1630203,
    1630204,
    1630206,
    1630208,
    1630211,
    1630225,
    1630229,
    1630243,
    1630244,
    1630246,
    1630252,
    1630256,
    1630261,
    1630262,
    1630265,
    1630268,
    1630270,
    1630271,
    1630277,
    1630284,
    1630287,
    1630288,
    1630289,
    1630293,
    1630296,
    1630301,
    1630304,
    1630306,
    1630307,
    1630311,
    1630319,
    1630322,
    1630324,
    1630326,
    1630327,
    1630339,
    1630340,
    1630341,
    1630346,
    1630355,
    1630356,
    1630358,
    1630363,
    1630364,
    1630365,
    1630368,
    1630371,
    1630375,
    1630391,
    1630398,
    1630405
  ]
}
```

Reproduce from simulator directory:
```js
function experiment(require,start=1630000,count=500,target=100){
const e=require('./engine'),rd=require('./round-driver'),d=require('./turn-dispatcher'),a=require('./hidden-world-enumeration'),p=require('./pass-history-conditioned-support');
const key=e.tileKey,deck=e.createDoubleSixDeck();
const choose=opts=>opts.actions.slice().sort((x,y)=>e.pipSum(y.tiles||[y.tile])-e.pipSum(x.tiles||[x.tile])||JSON.stringify(x).localeCompare(JSON.stringify(y)))[0];
const z={deals:0,positions:0,rawWorlds:0,conditionedWorlds:0,rollouts:0,changed:0,actualPipGain:0,actualWinGain:0,posteriorPipGain:0,posteriorWinGain:0,examples:[],selectedSeeds:[]};
for(let seed=start;seed<start+count&&z.positions<target;seed++){
z.deals++;const r=p.simulateSeed(seed);const snap=r.eligible.at(-1);if(!snap)continue;
const s=snap.state,f=s.currentPlayer, seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...s.hands[f]].map(key)),pool=deck.filter(t=>!known.has(key(t)));
const worlds=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0});
const compatible=w=>snap.passHistory.every(pass=>{const h=pass.player===f?s.hands[f]:w.hiddenHands[seats.indexOf(pass.player)];return !p.passTimeHand(h,pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(key(t)));});
const good=worlds.map(compatible);const actual=a.allocationFingerprint({hiddenHands:seats.map(i=>s.hands[i]),stock:[]});const ai=worlds.findIndex(w=>a.allocationFingerprint(w)===actual);if(ai<0||!good[ai])throw Error('actual excluded');
const n=good.filter(Boolean).length;if(n===worlds.length)continue;
const opts=d.turnOptions(s.branchState,s.openingState,s.hands[f],s.stock);
const rows=opts.actions.map(action=>{let raw=0,post=0,pwin=0,actualPip=0,actualWin=0;for(let i=0;i<worlds.length;i++){const t=rd.cloneRoundState(s);seats.forEach((seat,j)=>t.hands[seat]=worlds[i].hiddenHands[j].map(x=>x.slice()));const end=rd.runRound(rd.stepRound(t,()=>action),choose);if(end.outcome.kind==='unresolved')throw Error('limit');const pip=end.outcome.remainders[f],win=+(end.outcome.playerIndex===f);raw+=pip;if(good[i]){post+=pip;pwin+=win;}if(i===ai){actualPip=pip;actualWin=win;}z.rollouts++;}return {raw:raw/worlds.length,post:post/n,pwin:pwin/n,actualPip,actualWin,action};});
const raw=rows.reduce((x,y)=>y.raw<x.raw?y:x),post=rows.reduce((x,y)=>y.post<x.post?y:x);
z.positions++;z.selectedSeeds.push(seed);z.rawWorlds+=worlds.length;z.conditionedWorlds+=n;z.changed+=+(raw!==post);z.actualPipGain+=raw.actualPip-post.actualPip;z.actualWinGain+=post.actualWin-raw.actualWin;z.posteriorPipGain+=raw.post-post.post;z.posteriorWinGain+=post.pwin-raw.pwin;
if(raw!==post&&z.examples.length<3)z.examples.push({seed,raw:raw.action,post:post.action,worlds:worlds.length,n,actualGain:raw.actualPip-post.actualPip});
}return z;
}
console.log(JSON.stringify(experiment(require)));
```

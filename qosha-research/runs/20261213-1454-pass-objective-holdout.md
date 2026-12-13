# Pass-conditioned objective holdout — 2026-12-13 14:54 Asia/Baku

Engine qosha-research-0.5.3 / recovered qosa-1.0.0, provisional global-ever-open, 3x9 later rounds. Disjoint seeds 1631000..1631499 (stop at 100 eligible). Latest eligible position per deal, exact allocations, only support-shrinking pass evidence. Generation alternates min-hand-pips and fast-doubles via existing simulateSeed. Continuation maximizes played pips with stable action-key tie break; compare finish-first, own negative finish frequency, and negative raw remainder separately. Blocks are not wins; no block scoring or loneZero assumed. Compare both lexical tie directions and disjoint optimal sets. Actual-world gains paired but selected synthetic cohort; posterior gains in-sample. Connector-loaded CommonJS V8, not native gates. Strategy subtotal unchanged 15,216; diagnostic cohort separate. Next: earlier positions with larger support and pass evidence, compare opponent-minus risk and policy sensitivity.

```json
{
  "deals": 410,
  "positions": 100,
  "rawWorlds": 457,
  "conditionedWorlds": 161,
  "rollouts": 1291,
  "objectives": {
    "win": {
      "changed": 3,
      "disjointTop": 0,
      "actualGain": 2,
      "posteriorGain": 1.5,
      "reverseChanged": 3
    },
    "minus": {
      "changed": 1,
      "disjointTop": 0,
      "actualGain": 0,
      "posteriorGain": 0,
      "reverseChanged": 0
    },
    "pip": {
      "changed": 5,
      "disjointTop": 0,
      "actualGain": -3,
      "posteriorGain": 0.3333333333333333,
      "reverseChanged": 0
    }
  },
  "selectedSeeds": [
    1631001,
    1631004,
    1631009,
    1631011,
    1631013,
    1631016,
    1631020,
    1631027,
    1631030,
    1631034,
    1631038,
    1631040,
    1631043,
    1631044,
    1631050,
    1631051,
    1631052,
    1631059,
    1631064,
    1631065,
    1631071,
    1631074,
    1631076,
    1631080,
    1631082,
    1631100,
    1631107,
    1631108,
    1631111,
    1631112,
    1631115,
    1631117,
    1631123,
    1631125,
    1631131,
    1631132,
    1631136,
    1631137,
    1631139,
    1631144,
    1631151,
    1631154,
    1631155,
    1631156,
    1631160,
    1631168,
    1631171,
    1631177,
    1631178,
    1631180,
    1631184,
    1631185,
    1631186,
    1631187,
    1631191,
    1631203,
    1631204,
    1631206,
    1631208,
    1631210,
    1631213,
    1631218,
    1631223,
    1631224,
    1631238,
    1631242,
    1631245,
    1631246,
    1631251,
    1631252,
    1631259,
    1631263,
    1631278,
    1631282,
    1631285,
    1631286,
    1631290,
    1631302,
    1631306,
    1631311,
    1631312,
    1631313,
    1631317,
    1631322,
    1631336,
    1631344,
    1631347,
    1631352,
    1631356,
    1631362,
    1631363,
    1631377,
    1631379,
    1631385,
    1631388,
    1631390,
    1631397,
    1631406,
    1631407,
    1631409
  ],
  "examples": [
    {
      "seed": 1631115,
      "obj": "pip",
      "raw": "[\"single\",\"0-4\",\"right\",4,[]]",
      "post": "[\"single\",\"0-4\",\"down\",0,[]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631285,
      "obj": "pip",
      "raw": "[\"single\",\"1-2\",\"right\",1,[]]",
      "post": "[\"single\",\"2-3\",\"right\",3,[]]",
      "actualGain": -3,
      "posteriorGain": 0.3333333333333333
    },
    {
      "seed": 1631290,
      "obj": "pip",
      "raw": "[\"single\",\"2-4\",\"down\",4,[]]",
      "post": "[\"single\",\"0-2\",\"down\",0,[]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631322,
      "obj": "win",
      "raw": "[\"single\",\"0-3\",\"right\",0,[]]",
      "post": "[\"double-sequence\",null,\"\",null,[0]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631322,
      "obj": "minus",
      "raw": "[\"single\",\"0-3\",\"right\",0,[]]",
      "post": "[\"double-sequence\",null,\"\",null,[0]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631322,
      "obj": "pip",
      "raw": "[\"single\",\"0-3\",\"right\",0,[]]",
      "post": "[\"double-sequence\",null,\"\",null,[0]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631356,
      "obj": "win",
      "raw": "[\"single\",\"2-4\",\"right\",2,[]]",
      "post": "[\"single\",\"2-5\",\"down\",5,[]]",
      "actualGain": 1,
      "posteriorGain": 1
    },
    {
      "seed": 1631407,
      "obj": "pip",
      "raw": "[\"single\",\"0-5\",\"right\",0,[]]",
      "post": "[\"single\",\"0-5\",\"down\",5,[]]",
      "actualGain": 0,
      "posteriorGain": 0
    },
    {
      "seed": 1631409,
      "obj": "win",
      "raw": "[\"single\",\"0-2\",\"left\",2,[]]",
      "post": "[\"single\",\"0-4\",\"down\",0,[]]",
      "actualGain": 1,
      "posteriorGain": 0.5
    }
  ]
}
```

Reproduce from simulator directory:
```js
function experiment(require,start=1631000,count=500,target=100){
const e=require('./engine'),rd=require('./round-driver'),d=require('./turn-dispatcher'),a=require('./hidden-world-enumeration'),p=require('./pass-history-conditioned-support');
const key=e.tileKey,deck=e.createDoubleSixDeck();
const ak=x=>JSON.stringify([x.type,x.tile?key(x.tile):null,x.side||'',x.to??null,x.numbers||[]]);
const choose=opts=>opts.actions.slice().sort((x,y)=>e.pipSum(y.tiles||[y.tile])-e.pipSum(x.tiles||[x.tile])||ak(x).localeCompare(ak(y)))[0];
const z={deals:0,positions:0,rawWorlds:0,conditionedWorlds:0,rollouts:0,objectives:{},selectedSeeds:[],examples:[]};
for(const obj of ['win','minus','pip'])z.objectives[obj]={changed:0,disjointTop:0,actualGain:0,posteriorGain:0,reverseChanged:0};
for(let seed=start;seed<start+count&&z.positions<target;seed++){
z.deals++;const snap=p.simulateSeed(seed).eligible.at(-1);if(!snap)continue;
const s=snap.state,f=s.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...snap.playedTiles,...s.hands[f]].map(key)),pool=deck.filter(t=>!known.has(key(t)));
const worlds=a.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0});
const good=worlds.map(w=>snap.passHistory.every(pass=>{const h=pass.player===f?s.hands[f]:w.hiddenHands[seats.indexOf(pass.player)];return !p.passTimeHand(h,pass,snap.playedEvents).hand.some(t=>pass.forbiddenGlobal.includes(key(t)));}));
const actual=a.allocationFingerprint({hiddenHands:seats.map(i=>s.hands[i]),stock:[]}),ai=worlds.findIndex(w=>a.allocationFingerprint(w)===actual);if(ai<0||!good[ai])throw Error('actual excluded');
const n=good.filter(Boolean).length;if(n===worlds.length)continue;
const opts=d.turnOptions(s.branchState,s.openingState,s.hands[f],s.stock);
const rows=opts.actions.map(action=>{let raw=[0,0,0],post=[0,0,0],act;for(let i=0;i<worlds.length;i++){const t=rd.cloneRoundState(s);seats.forEach((seat,j)=>t.hands[seat]=worlds[i].hiddenHands[j].map(x=>x.slice()));const end=rd.runRound(rd.stepRound(t,()=>action),choose);if(end.outcome.kind==='unresolved')throw Error('limit');const win=+(end.outcome.kind==='finish'&&end.outcome.playerIndex===f),v=[win,+(win&&end.outcome.minus<0),-end.outcome.remainders[f]];v.forEach((x,j)=>{raw[j]+=x;if(good[i])post[j]+=x;});if(i===ai)act=v;z.rollouts++;}return {raw,post,act,action};});
z.positions++;z.selectedSeeds.push(seed);z.rawWorlds+=worlds.length;z.conditionedWorlds+=n;
['win','minus','pip'].forEach((obj,j)=>{const b=z.objectives[obj],rmax=Math.max(...rows.map(x=>x.raw[j])),pmax=Math.max(...rows.map(x=>x.post[j])),rt=rows.filter(x=>x.raw[j]===rmax).sort((x,y)=>ak(x.action).localeCompare(ak(y.action))),pt=rows.filter(x=>x.post[j]===pmax).sort((x,y)=>ak(x.action).localeCompare(ak(y.action))),r=rt[0],q=pt[0];b.changed+=+(r!==q);b.reverseChanged+=+(rt.at(-1)!==pt.at(-1));b.disjointTop+=+(!rt.some(x=>pt.includes(x)));b.actualGain+=q.act[j]-r.act[j];b.posteriorGain+=(q.post[j]-r.post[j])/n;if(r!==q&&z.examples.length<10)z.examples.push({seed,obj,raw:ak(r.action),post:ak(q.action),actualGain:q.act[j]-r.act[j],posteriorGain:(q.post[j]-r.post[j])/n});});
}return z;
}
console.log(JSON.stringify(experiment(require)));
```

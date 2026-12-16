# Каталог комбинаций Qoşa açdı

## P01 — Петля 1–0–6–1 (−40)

Статус: предварительная, проверенная на специально составленной раздаче; теперь также точная нижняя граница для условного равномерного распределения неизвестных камней, НЕ гарантия в реальной игре.

Условия: трое, наша рука 2-2,3-3,4-4,5-5,0-1,0-6,1-6,1-2,1-3. Первый соперник открыл 1-1 и 1-4, второй сыграл 1-5. Базар уже пуст, у каждого соперника 8 камней. Концы 4,5,1,1. Открыта только единица.

Ходы: на одной единице 1-0 → после 0-0 поставить 0-6 → после 6-6 поставить 6-1 → 1-2 → 1-3 с четырьмя дублями. Сохранять 4 и 5 закрытыми. После каждого круга проверять концы. Если соперник меняет нужный конец, не продолжать автоматически; пересчитать альтернативы. Минимальность руки не доказана.

Исторический пример: [adversarial witness](https://github.com/Mikayilzade/domino-schetki/commit/da8cc6986f164b8b45caa3ce14172ccc37fe9cbd).

### 2026-12-16 01:51 Asia/Baku — exact hidden allocation certificate pilot

Reference engine qosha-research-0.5.3 / qosa-1.0.0. Independent small abstract checker executed in JS, NOT actual engine or native gates. Assumption: global-ever-open, four active branches, forced legal move/pass, no stock, mixed finish. Enumerate all C(16,8)=12870 seat-labeled remaining allocations; uniform snapshot prior, no weighting for opening choices. No random seeds. Fixed public policy above; canonical first matching branch. Reject immediately if either opponent has any ordinary legal move or multiple legal tiles, rather than explore deviations. On accepted worlds the only opponent actions are forced passes or 0-0/6-6; hence sufficient certificate under this model. Results: 3243 accepted (25.20%), 9627 not certified (74.80%); rejected worlds may still permit −40. This is a lower bound under the stated snapshot prior, not a calibrated probability. No comparison policy, full-round engine simulations, match win rate, pips/median, length, block scoring or regret measured. Prior six constructed deals / 8062 states separate. No new random deals. Native validation remains pending. Next: cross-check all accepted paths against actual dispatcher and evaluate rejected worlds with matched alternative policies, including alternative branch semantics. No live PWA or Actions changes.

Reproduce standalone with Node:
```js
const own=["22","33","44","55","01","06","16","12","13"],played=["11","14","15"],pool=[];
for(let a=0;a<=6;a++)for(let b=a;b<=6;b++){let t=""+a+b;if(!own.includes(t)&&!played.includes(t))pool.push(t)}
let n=0,ok=0,fail=0;
function test(h){n++;let hands=[h,pool.filter(t=>!h.includes(t))],ends=[4,5,1,1],opened=new Set([1]);
for(const [tile,from,to] of [["01",1,0],["06",0,6],["16",6,1],["12",1,2],["13",1,3]]){
if(!opened.has(from)||!ends.includes(from)){fail++;return}
ends[ends.indexOf(from)]=to;
if(tile==="13"){if(ends.slice().sort().join("")==="2345")ok++;else fail++;break}
for(let p=0;p<2;p++){let legal=hands[p].filter(t=>t[0]===t[1]?ends.includes(+t[0])&&!opened.has(+t[0]):ends.some(x=>opened.has(x)&&t.includes(""+x)));
if(legal.length>1||legal.some(t=>t!=="00"&&t!=="66")){fail++;return}
if(legal.length){opened.add(+legal[0][0]);hands[p]=hands[p].filter(t=>t!==legal[0])}}}}
function rec(i,h){if(h.length===8){test(h);return}for(let j=i;j<=pool.length-(8-h.length);j++)rec(j+1,[...h,pool[j]])}
rec(0,[]);console.log({n,ok,fail});
```

# 2026-12-16 02:50 Asia/Baku — P01 actual dispatcher cross-check

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Exhaustive same 12,870 snapshot allocations as PATTERNS.md, no random seeds, no new independent deals. Actual fetched CommonJS modules executed in V8 adapter. Fixed public loop, reject opponent deviations; no policy comparison. Results: {"n":12870,"accepted":3243,"verified":3243,"errors":0,"failReasons":{"opponent_2":3357,"opponent_1":6270}}. Counts are conditional snapshot certificates, not calibrated probabilities. Native gates not run; block scoring/loneZero not used. No match or regret metrics. Next: compare alternative public policies on rejected allocations and test alternative branch semantics. No live files or Actions changed.

Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203.

Reproduce from simulator directory:
```js
function experiment(e,d,r){
const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],played=["1-1","1-4","1-5"],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!played.includes(e.tileKey(t)));
let n=0,accepted=0,verified=0,errors=0,failReasons={};const plan=["0-1","0-6","1-6","1-2","1-3"],from=[1,0,6,1,1];
function test(h){n++;let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h,pool.filter(t=>!h.includes(t))],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};let k=0;
while(!s.outcome&&k<5){let o=d.turnOptions(s.branchState,s.openingState,s.hands[s.currentPlayer],s.stock),a=null;
if(s.currentPlayer===0){a=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]&&x.from===from[k]);if(!a){failReasons.own=(failReasons.own||0)+1;return}k++;}
else {let keys=[...new Set(o.actions.flatMap(x=>x.tiles?x.tiles.map(e.tileKey):[e.tileKey(x.tile)]))];if(keys.length>1||keys.some(x=>x!=="0-0"&&x!=="6-6")){let key="opponent_"+k;failReasons[key]=(failReasons[key]||0)+1;return}a=o.actions[0]||null;}
s=r.stepRound(s,()=>a);}
accepted++;if(s.outcome?.kind==="finish"&&s.outcome.playerIndex===0&&s.outcome.minus===-40)verified++;else errors++;}
function rec(i,h){if(h.length===8){test(h);return}for(let j=i;j<=pool.length-(8-h.length);j++)rec(j+1,[...h,pool[j]])}rec(0,[]);return {n,accepted,verified,errors,failReasons}}
console.log(experiment(require('./engine'),require('./turn-dispatcher'),require('./round-driver')));
```


## 2026-12-16 03:50 Asia/Baku — P01 matched public-policy pilot

Engine qosha-research-0.5.3 / qosa-1.0.0; global-ever-open provisional. 200 snapshot draws with replacement, seeds 61514000..61514199, 1800 continuations. Actual fetched modules in V8 adapter. Three opponent policies, forward and reverse loop versus moderate-double-hold baseline; on unavailable planned action abandon plan for baseline. Passes do not advance plan. First matching legal branch. No hidden-hand access by own policy. Uniform snapshot not choice-conditioned posterior; LCG shuffle not independently validated. Native gates not run; block allocation and loneZero unused. Raw pip sums, turns, finish and minus counts; no median or match ranking. Previous 12870 exhaustive certificates separate, not additive independent evidence. Next: exact enumeration in batches, adaptive deviations and alternative branch semantics. No live files or Actions changed.

Source blobs: engine 82e5bd544a57683d5b4f7812beb2d4abf80da894; turn-kernel 94657896e1f8e471ceb2e9a65d1842b6102dff18; turn-dispatcher 55b0bcf3f1653c64b4e06bc95d7e917a480562a0; round-driver fbaad78865adbddde1ea6651e6a501dc0bde3203; initializer 2fad29e516454580ec9a06115354e9866f3096e6; strategy-runner 511e02ea7b3d33c34c04457a21e3c1b82706b07c

```json
{
  "worlds": 200,
  "rows": {
    "min-hand-pips/forward": {
      "wins": 187,
      "minus": {
        "0": 104,
        "-10": 32,
        "-40": 51
      },
      "pips": 68,
      "blocks": 3,
      "turns": 3696
    },
    "min-hand-pips/reverse": {
      "wins": 175,
      "minus": {
        "0": 107,
        "-10": 17,
        "-40": 51
      },
      "pips": 68,
      "blocks": 3,
      "turns": 3755
    },
    "min-hand-pips/baseline": {
      "wins": 165,
      "minus": {
        "0": 159,
        "-10": 6
      },
      "pips": 114,
      "blocks": 2,
      "turns": 4095
    },
    "fast-doubles/forward": {
      "wins": 187,
      "minus": {
        "0": 104,
        "-10": 32,
        "-40": 51
      },
      "pips": 68,
      "blocks": 3,
      "turns": 3696
    },
    "fast-doubles/reverse": {
      "wins": 189,
      "minus": {
        "0": 121,
        "-10": 17,
        "-40": 51
      },
      "pips": 31,
      "blocks": 2,
      "turns": 3685
    },
    "fast-doubles/baseline": {
      "wins": 181,
      "minus": {
        "0": 178,
        "-10": 3
      },
      "pips": 43,
      "blocks": 3,
      "turns": 4111
    },
    "closed-branch-control/forward": {
      "wins": 168,
      "minus": {
        "0": 89,
        "-10": 28,
        "-40": 51
      },
      "pips": 167,
      "blocks": 4,
      "turns": 3834
    },
    "closed-branch-control/reverse": {
      "wins": 175,
      "minus": {
        "0": 107,
        "-10": 17,
        "-40": 51
      },
      "pips": 68,
      "blocks": 3,
      "turns": 3755
    },
    "closed-branch-control/baseline": {
      "wins": 178,
      "minus": {
        "0": 167,
        "-10": 11
      },
      "pips": 63,
      "blocks": 2,
      "turns": 4059
    }
  }
}
```

Reproduction:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),st=req('./strategy-runner');const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!["1-1","1-4","1-5"].includes(e.tileKey(t)));let z={worlds:0,rows:{}};const policies=['min-hand-pips','fast-doubles','closed-branch-control'],plans=['forward','reverse','baseline'];for(const p of policies)for(const a of plans)z.rows[p+'/'+a]={wins:0,minus:{},pips:0,blocks:0,turns:0};for(let seed=61514000;seed<61514200;seed++){z.worlds++;const h=pool.slice(),rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};let state=seed;for(let j=15;j>0;j--){let k=Math.floor(rand()*(j+1));[h[j],h[k]]=[h[k],h[j]]}let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;const s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h.slice(0,8),h.slice(8)],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};for(const p of policies)for(const a of plans){const plan=a==='forward'?['0-1','0-6','1-6','1-2','1-3']:a==='reverse'?['1-6','0-6','0-1','1-2','1-3']:[];let k=0;const out=r.runRound(s,(o,t)=>{if(t.currentPlayer===0&&k<plan.length){const x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);k++;if(x)return x;k=plan.length;}return st.chooseBy(t.currentPlayer===0?'moderate-double-hold':p,o,{seed,turns:t.turns,player:t.currentPlayer});});const m=z.rows[p+'/'+a];m.pips+=e.pipSum(out.hands[0]);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===0){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}}}return z}
console.log(experiment(require));
```


## 2026-12-16 04:54 Asia/Baku — P01 adaptive holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, same six source blobs as preceding run. Global-ever-open provisional. 400 new snapshot draws with replacement, seeds 61514200..61514599, 4800 matched continuations. Adaptive policy uses only own hand and public ends/open numbers: immediate four-double finish first; otherwise rank singles by 10×distinct covered own doubles +25 for cycle tile + open end count, stable ties; fallback moderate-double-hold. Comparison forward/reverse/baseline, three opponent policies. This is a heuristic selected without tuning on this holdout; uniform snapshot prior not choice-conditioned, no native gates, block allocation/loneZero unused. Raw remainder sums and median, first finishes, minus counts, turns and blocks below. No match ranking or regret. Prior 200 draws/1800 continuations separate; cumulative matched policy draws 600 and continuations 6600, not necessarily unique worlds. Exact 12870 certificates separate. Next: compare adaptive decisions on deviations with matched hidden-world rollout regret; test alternate branch model. No live files or Actions changed.

```json
{
  "worlds": 400,
  "rows": {
    "min-hand-pips/forward": {
      "wins": 366,
      "minus": {
        "0": 210,
        "-10": 55,
        "-40": 101
      },
      "pips": 152,
      "blocks": 7,
      "turns": 7461,
      "median": 0
    },
    "min-hand-pips/reverse": {
      "wins": 336,
      "minus": {
        "0": 188,
        "-40": 101,
        "-10": 47
      },
      "pips": 226,
      "blocks": 4,
      "turns": 7625,
      "median": 0
    },
    "min-hand-pips/adaptive": {
      "wins": 391,
      "minus": {
        "0": 154,
        "-10": 136,
        "-40": 101
      },
      "pips": 49,
      "blocks": 3,
      "turns": 7391,
      "median": 0
    },
    "min-hand-pips/baseline": {
      "wins": 341,
      "minus": {
        "0": 323,
        "-10": 18
      },
      "pips": 190,
      "blocks": 2,
      "turns": 8159,
      "median": 0
    },
    "fast-doubles/forward": {
      "wins": 366,
      "minus": {
        "0": 210,
        "-10": 55,
        "-40": 101
      },
      "pips": 152,
      "blocks": 7,
      "turns": 7461,
      "median": 0
    },
    "fast-doubles/reverse": {
      "wins": 375,
      "minus": {
        "0": 224,
        "-10": 50,
        "-40": 101
      },
      "pips": 85,
      "blocks": 5,
      "turns": 7510,
      "median": 0
    },
    "fast-doubles/adaptive": {
      "wins": 391,
      "minus": {
        "0": 154,
        "-10": 136,
        "-40": 101
      },
      "pips": 49,
      "blocks": 3,
      "turns": 7391,
      "median": 0
    },
    "fast-doubles/baseline": {
      "wins": 359,
      "minus": {
        "0": 354,
        "-10": 5
      },
      "pips": 118,
      "blocks": 4,
      "turns": 8241,
      "median": 0
    },
    "closed-branch-control/forward": {
      "wins": 342,
      "minus": {
        "0": 191,
        "-10": 50,
        "-40": 101
      },
      "pips": 308,
      "blocks": 9,
      "turns": 7665,
      "median": 0
    },
    "closed-branch-control/reverse": {
      "wins": 336,
      "minus": {
        "0": 188,
        "-40": 101,
        "-10": 47
      },
      "pips": 226,
      "blocks": 4,
      "turns": 7625,
      "median": 0
    },
    "closed-branch-control/adaptive": {
      "wins": 391,
      "minus": {
        "0": 154,
        "-10": 136,
        "-40": 101
      },
      "pips": 49,
      "blocks": 3,
      "turns": 7391,
      "median": 0
    },
    "closed-branch-control/baseline": {
      "wins": 346,
      "minus": {
        "0": 330,
        "-10": 16
      },
      "pips": 141,
      "blocks": 1,
      "turns": 8184,
      "median": 0
    }
  }
}
```

Reproduction:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),st=req('./strategy-runner');const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!["1-1","1-4","1-5"].includes(e.tileKey(t)));let z={worlds:0,rows:{}};const policies=['min-hand-pips','fast-doubles','closed-branch-control'],plans=['forward','reverse','adaptive','baseline'];for(const p of policies)for(const a of plans)z.rows[p+'/'+a]={wins:0,minus:{},pips:0,blocks:0,turns:0,remainders:[]};for(let seed=61514200;seed<61514600;seed++){z.worlds++;const h=pool.slice();let state=seed;for(let j=15;j>0;j--){state=(Math.imul(state,1664525)+1013904223)>>>0;let k=Math.floor(state/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]]}let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;const s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h.slice(0,8),h.slice(8)],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};for(const p of policies)for(const a of plans){const plan=a==='forward'?['0-1','0-6','1-6','1-2','1-3']:a==='reverse'?['1-6','0-6','0-1','1-2','1-3']:[];let k=0;const out=r.runRound(s,(o,t)=>{if(t.currentPlayer===0){if(a==='adaptive'){const f=o.actions.find(x=>x.type==='mixed-finish'&&x.numbers.length===4)||o.actions.find(x=>x.type==='double-sequence'&&x.numbers.length===4);if(f)return f;const singles=o.actions.filter(x=>x.type==='single');if(singles.length){const targets=new Set(t.hands[0].filter(x=>x[0]===x[1]).map(x=>x[0]));const score=x=>{const ends=e.SIDES.map(side=>side===x.side?x.to:t.branchState.branches[side].end);const covered=new Set(ends.filter(n=>targets.has(n))).size;const free=ends.filter(n=>t.openingState.openedNumbers.has(n)).length;const cycle=['0-1','0-6','1-6'].includes(e.tileKey(x.tile));return covered*10+(cycle?25:0)+free;};return singles.slice().sort((x,y)=>score(y)-score(x))[0];}}if(k<plan.length){const x=o.actions.find(x=>x.tile&&e.tileKey(x.tile)===plan[k]);k++;if(x)return x;k=plan.length;}}return st.chooseBy(t.currentPlayer===0?'moderate-double-hold':p,o,{seed,turns:t.turns,player:t.currentPlayer});});const m=z.rows[p+'/'+a],pip=e.pipSum(out.hands[0]);m.pips+=pip;m.remainders.push(pip);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===0){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1;}}}for(const m of Object.values(z.rows)){m.remainders.sort((a,b)=>a-b);m.median=(m.remainders[199]+m.remainders[200])/2;delete m.remainders}return z}
console.log(experiment(require));
```

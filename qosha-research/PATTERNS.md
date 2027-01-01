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


# 2026-12-16 05:54 Asia/Baku — generalization of double coverage
Engine qosha-research-0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual fetched modules in isolated V8 CommonJS adapter; native gates not executed. 400 new random subsequent-round deal seeds 61515000..61515399, all three focal seats, matched baseline and coverage policies, 2400 continuations if no duplicates. Unlike P01, no fixed hand or opening. Coverage drops the special cycle bonus, prioritizes distinct covered own doubles when holding at least two, otherwise baseline; immediate finishes first. Opponents fixed by relative seat (fast-doubles, closed-branch-control), orbit tie-break. Initial double count measured after mandatory opening. No hidden-hand access by focal policy. Block winner, loneZero and match ranking not inferred; no regret or alternative branch model in this pilot. Exploratory clustered sample, not proof of real-game benefit. Prior 6600 P01 continuations and 12870 snapshot allocations separate. Next: inspect paired per-deal differences and test coverage threshold on independent seeds; extract more common tactical patterns. No live files or Actions changed.

Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}

Results (pips and turns are sums):
```json
{
  "unique": 400,
  "duplicates": 0,
  "rows": {
    "baseline/3": {
      "n": 255,
      "wins": 128,
      "minus": {
        "0": 103,
        "-10": 23,
        "-20": 2
      },
      "pips": 817,
      "blocks": 3,
      "turns": 6358,
      "unresolved": 0,
      "median": 0
    },
    "coverage/3": {
      "n": 255,
      "wins": 170,
      "minus": {
        "0": 141,
        "-10": 28,
        "-20": 1
      },
      "pips": 624,
      "blocks": 3,
      "turns": 6198,
      "unresolved": 0,
      "median": 0
    },
    "baseline/1": {
      "n": 308,
      "wins": 58,
      "minus": {
        "0": 44,
        "-10": 14
      },
      "pips": 1985,
      "blocks": 3,
      "turns": 7875,
      "unresolved": 0,
      "median": 5
    },
    "coverage/1": {
      "n": 308,
      "wins": 58,
      "minus": {
        "0": 44,
        "-10": 14
      },
      "pips": 1985,
      "blocks": 3,
      "turns": 7875,
      "unresolved": 0,
      "median": 5
    },
    "baseline/2": {
      "n": 485,
      "wins": 158,
      "minus": {
        "0": 142,
        "-10": 16
      },
      "pips": 2179,
      "blocks": 3,
      "turns": 12296,
      "unresolved": 0,
      "median": 3
    },
    "coverage/2": {
      "n": 485,
      "wins": 214,
      "minus": {
        "0": 186,
        "-10": 28
      },
      "pips": 2039,
      "blocks": 6,
      "turns": 12174,
      "unresolved": 0,
      "median": 2
    },
    "baseline/4": {
      "n": 79,
      "wins": 54,
      "minus": {
        "0": 42,
        "-10": 12
      },
      "pips": 176,
      "blocks": 0,
      "turns": 1874,
      "unresolved": 0,
      "median": 0
    },
    "coverage/4": {
      "n": 79,
      "wins": 65,
      "minus": {
        "0": 50,
        "-10": 12,
        "-20": 3
      },
      "pips": 114,
      "blocks": 0,
      "turns": 1778,
      "unresolved": 0,
      "median": 0
    },
    "baseline/0": {
      "n": 65,
      "wins": 5,
      "minus": {
        "0": 5
      },
      "pips": 547,
      "blocks": 2,
      "turns": 1619,
      "unresolved": 0,
      "median": 7
    },
    "coverage/0": {
      "n": 65,
      "wins": 5,
      "minus": {
        "0": 5
      },
      "pips": 547,
      "blocks": 2,
      "turns": 1619,
      "unresolved": 0,
      "median": 7
    },
    "baseline/5": {
      "n": 7,
      "wins": 3,
      "minus": {
        "0": 2,
        "-10": 1
      },
      "pips": 14,
      "blocks": 1,
      "turns": 157,
      "unresolved": 0,
      "median": 1
    },
    "coverage/5": {
      "n": 7,
      "wins": 5,
      "minus": {
        "0": 5
      },
      "pips": 17,
      "blocks": 0,
      "turns": 162,
      "unresolved": 0,
      "median": 0
    },
    "baseline/6": {
      "n": 1,
      "wins": 1,
      "minus": {
        "0": 1
      },
      "pips": 0,
      "blocks": 0,
      "turns": 17,
      "unresolved": 0,
      "median": 0
    },
    "coverage/6": {
      "n": 1,
      "wins": 0,
      "minus": {},
      "pips": 7,
      "blocks": 0,
      "turns": 25,
      "unresolved": 0,
      "median": 7
    }
  }
}
```

Reproduction from simulator directory:
```js
function experiment(req){const e=req('./engine'),r=req('./round-driver'),i=req('./initializer'),st=req('./strategy-runner');const rows={},seen=new Set();let duplicates=0;const policies=['min-hand-pips','fast-doubles','closed-branch-control'];for(let seed=61515000;seed<61515400;seed++){const deal=e.dealThreeByNine(seed),key=JSON.stringify(deal.hands.map(h=>h.map(e.tileKey).sort()).concat([deal.stock.map(e.tileKey)]));if(seen.has(key)){duplicates++;continue}seen.add(key);const s=i.initializeThreePlayerRoundFromDeal({...deal,previousWinnerIndex:seed%3});for(let seat=0;seat<3;seat++){const doubles=s.hands[seat].filter(t=>t[0]===t[1]).length;for(const mode of ['baseline','coverage']){const out=r.runRound(s,(o,t)=>{const p=t.currentPlayer,ctx={seed,turns:t.turns,player:p,state:t};if(p!==seat)return st.chooseBy(policies[(p-seat+3)%3]+'-orbit-v1',o,ctx);if(mode==='coverage'){const f=o.actions.filter(a=>a.type==='mixed-finish'||a.type==='double-sequence'&&a.tiles.length===o.hand.length);if(f.length)return f.sort((a,b)=>b.tiles.length-a.tiles.length)[0];const singles=o.actions.filter(a=>a.type==='single');if(singles.length&&o.hand.filter(x=>x[0]===x[1]).length>=2){const targets=new Set(o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]));const score=a=>{const ends=e.SIDES.map(side=>side===a.side?a.to:t.branchState.branches[side].end);return 10*new Set(ends.filter(n=>targets.has(n))).size+ends.filter(n=>t.openingState.openedNumbers.has(n)).length};return singles.sort((a,b)=>score(b)-score(a)||st.orbitKey(a,t).localeCompare(st.orbitKey(b,t)))[0]}}return st.chooseBy('moderate-double-hold-orbit-v1',o,ctx)});const k=mode+'/'+doubles,m=rows[k]??={n:0,wins:0,minus:{},pips:0,blocks:0,turns:0,rem:[],unresolved:0};m.n++;let pip=e.pipSum(out.hands[seat]);m.pips+=pip;m.rem.push(pip);m.turns+=out.turns;m.blocks+=+(out.outcome.kind==='block');m.unresolved+=+(out.outcome.kind==='unresolved');if(out.outcome.kind==='finish'&&out.outcome.playerIndex===seat){m.wins++;m.minus[out.outcome.minus]=(m.minus[out.outcome.minus]||0)+1}}}}for(const m of Object.values(rows)){m.rem.sort((a,b)=>a-b);m.median=(m.rem[Math.floor((m.n-1)/2)]+m.rem[Math.floor(m.n/2)])/2;delete m.rem}return {unique:seen.size,duplicates,rows}}
console.log(experiment(require));
```


## 2026-12-16 06:47 Asia/Baku — independent coverage holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, global-ever-open provisional. Reused preceding generalization runner verbatim except seed interval 61516000..61516399 (400 new deals, three focal seats, matched policies). Actual fetched modules executed in isolated V8 adapter. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c"}. No native gates, block allocation, loneZero, match ranking or regret; seats correlated within deal. No claim of physical-rule validity. Results (pips/turns sums):
```json
{
  "unique": 400,
  "duplicates": 0,
  "rows": {
    "baseline/3": {
      "n": 282,
      "wins": 133,
      "minus": {
        "0": 106,
        "-10": 27
      },
      "pips": 958,
      "blocks": 5,
      "turns": 6986,
      "unresolved": 0,
      "median": 2
    },
    "coverage/3": {
      "n": 282,
      "wins": 185,
      "minus": {
        "0": 161,
        "-10": 24
      },
      "pips": 770,
      "blocks": 4,
      "turns": 6797,
      "unresolved": 0,
      "median": 0
    },
    "baseline/2": {
      "n": 426,
      "wins": 132,
      "minus": {
        "0": 108,
        "-10": 24
      },
      "pips": 1982,
      "blocks": 4,
      "turns": 10788,
      "unresolved": 0,
      "median": 3
    },
    "coverage/2": {
      "n": 426,
      "wins": 199,
      "minus": {
        "0": 184,
        "-10": 13,
        "-20": 2
      },
      "pips": 1976,
      "blocks": 3,
      "turns": 10702,
      "unresolved": 0,
      "median": 2
    },
    "baseline/1": {
      "n": 317,
      "wins": 48,
      "minus": {
        "0": 42,
        "-10": 6
      },
      "pips": 2109,
      "blocks": 3,
      "turns": 8111,
      "unresolved": 0,
      "median": 5
    },
    "coverage/1": {
      "n": 317,
      "wins": 48,
      "minus": {
        "0": 42,
        "-10": 6
      },
      "pips": 2109,
      "blocks": 3,
      "turns": 8111,
      "unresolved": 0,
      "median": 5
    },
    "baseline/4": {
      "n": 81,
      "wins": 56,
      "minus": {
        "0": 41,
        "-10": 15
      },
      "pips": 128,
      "blocks": 0,
      "turns": 1880,
      "unresolved": 0,
      "median": 0
    },
    "coverage/4": {
      "n": 81,
      "wins": 60,
      "minus": {
        "0": 48,
        "-10": 12
      },
      "pips": 112,
      "blocks": 0,
      "turns": 1848,
      "unresolved": 0,
      "median": 0
    },
    "baseline/0": {
      "n": 82,
      "wins": 9,
      "minus": {
        "0": 9
      },
      "pips": 699,
      "blocks": 0,
      "turns": 2078,
      "unresolved": 0,
      "median": 7
    },
    "coverage/0": {
      "n": 82,
      "wins": 9,
      "minus": {
        "0": 9
      },
      "pips": 699,
      "blocks": 0,
      "turns": 2078,
      "unresolved": 0,
      "median": 7
    },
    "baseline/5": {
      "n": 11,
      "wins": 10,
      "minus": {
        "0": 6,
        "-10": 4
      },
      "pips": 2,
      "blocks": 0,
      "turns": 225,
      "unresolved": 0,
      "median": 0
    },
    "coverage/5": {
      "n": 11,
      "wins": 10,
      "minus": {
        "0": 3,
        "-10": 7
      },
      "pips": 2,
      "blocks": 0,
      "turns": 201,
      "unresolved": 0,
      "median": 0
    },
    "baseline/6": {
      "n": 1,
      "wins": 1,
      "minus": {
        "-10": 1
      },
      "pips": 0,
      "blocks": 0,
      "turns": 19,
      "unresolved": 0,
      "median": 0
    },
    "coverage/6": {
      "n": 1,
      "wins": 1,
      "minus": {
        "-10": 1
      },
      "pips": 0,
      "blocks": 0,
      "turns": 19,
      "unresolved": 0,
      "median": 0
    }
  }
}
```
Next: compare thresholds and extract concrete two-double positions; use paired deal-level uncertainty. Prior random cohort 400 deals separate; combined random coverage cohorts 800 attempted deals, 4800 attempted continuations; P01 6600 continuations and 12870 exact allocations separate. No live files or Actions changed.


## 2026-12-16 07:50 Asia/Baku — P02 candidate: strict coverage gain with two doubles

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched six CommonJS modules (same as previous holdout) executed in isolated V8 adapter. Seeds 61517000..61517399, 400 attempted deals, all focal seats with exactly two doubles after opening (454 seats), three matched policies, 1362 continuations. No deduplication or native gates. Opponents relative seat +1 fast-doubles-orbit-v1, +2 closed-branch-control-orbit-v1. Baseline moderate-double-hold-orbit-v1. Coverage: immediate finish first; if >=2 own doubles and legal singles, rank singles by 10*distinct own double numbers among resulting ends + count of resulting ends already opened; ties orbitKey ascending. Strict: same but use baseline unless best single strictly increases distinct coverage versus current board. Otherwise baseline. Context {seed,turns,player,state}; initialization previousWinnerIndex=seed%3. Immediate finish uses first matching mixed-finish or full double-sequence. Results (n,wins,minus0,minus10,pips,blocks,turns): baseline [454,145,122,23,2253,5,11547]; coverage [454,171,163,8,2263,10,11498]; strict [454,160,146,14,2215,7,11501]. No other focal minus outcomes. No median, paired uncertainty, match ranking or regret computed. Coverage increases first finishes but reduces minus frequency; strict partially mitigates this tradeoff. No claim of universal advantage.

Практический кандидат «Второй замок»: если в руке два дубля a-a,b-b и один уже представлен на конце, ищи обычный ход с открытого конца x на b, не снимающий единственный конец a. Это увеличивает покрытие с одного до двух. Не открывай автоматически оба дубля: если есть немедленный финиш, бери его; иначе сравни риск паса и остаток. При изменении концов пересчитать. Это пример условия строгой политики, не отдельная измеренная комбинация: ее собственная вероятность еще не оценена. Следующий шаг — выделить именно переход 1→2, сравнить альтернативы на одинаковых скрытых мирах и измерить минусы и риск блокировки. Предыдущие 11400 продолжений + 1362 = 12762 в этой серии (точные 12870 распределений отдельно). No live PWA or Actions changes.


## 2026-12-16 10:53 Asia/Baku — P02 first 1→2 coverage position pilot

Engine qosha-research-0.5.3 / qosa-1.0.0; provisional global-ever-open. Actual six fetched CommonJS modules in isolated V8, no native gates. 200 attempted subsequent-round seeds 61518000..61518199; first eligible position per deal, exactly two doubles, >=3 tiles, one covered double, no immediate finish, legal single increasing distinct coverage to two. Prefix uses moderate-double-hold for every seat; continuation focal moderate, relative opponents fast-doubles and closed-branch-control, orbit-v1. Compare first orbit-key gain versus baseline on actual same hidden deal, not resampled or choice-conditioned worlds. Selection and tie-break fixed before execution; no hidden hand used to choose actions. Raw pips, first finish, minus, block, turns; no match ranking or median. Results:
```json
{"deals":200,"positions":108,"changed":71,"rollouts":216,"arms":{"gain":{"n":108,"wins":49,"pips":385,"blocks":2,"turns":2637,"unresolved":0,"minus":{"0":43,"-20":1,"-10":5}},"baseline":{"n":108,"wins":38,"pips":380,"blocks":1,"turns":2649,"unresolved":0,"minus":{"0":33,"-10":4,"-20":1}}},"paired":[[61518000,0,0,22,0,0,22],[61518001,0,0,2,0,0,3],[61518002,0,0,5,0,0,6],[61518003,0,0,3,0,0,3],[61518004,0,0,6,0,0,2],[61518006,1,0,0,0,0,2],[61518010,0,0,1,1,0,0],[61518011,0,0,1,0,0,8],[61518012,1,0,0,1,0,0],[61518013,0,0,5,0,0,4],[61518014,0,0,11,0,0,11],[61518015,0,0,9,0,0,8],[61518017,0,0,1,0,0,9],[61518022,1,0,0,0,0,3],[61518025,1,0,0,1,0,0],[61518026,1,0,0,0,0,8],[61518028,1,0,0,1,0,0],[61518029,0,0,4,0,0,4],[61518031,1,0,0,1,0,0],[61518032,0,0,6,0,0,6],[61518034,1,0,0,0,0,3],[61518036,0,0,4,0,0,3],[61518039,1,0,0,0,0,8],[61518040,1,0,0,1,0,0],[61518041,0,0,4,1,0,0],[61518042,1,0,0,0,0,3],[61518043,1,0,0,1,-10,0],[61518045,1,0,0,1,0,0],[61518046,0,0,1,0,0,1],[61518047,0,0,3,0,0,3],[61518050,1,0,0,0,0,6],[61518051,1,-20,0,1,-20,0],[61518052,1,0,0,1,0,0],[61518053,0,0,7,0,0,4],[61518056,1,0,0,1,0,0],[61518059,0,0,2,0,0,2],[61518061,1,0,0,1,0,0],[61518063,1,0,0,0,0,7],[61518065,0,0,11,0,0,11],[61518066,0,0,8,1,0,0],[61518072,0,0,7,0,0,7],[61518075,1,0,0,1,0,0],[61518078,0,0,10,0,0,9],[61518079,1,-10,0,0,0,2],[61518081,1,0,0,0,0,3],[61518083,0,0,5,0,0,5],[61518084,0,0,5,1,-10,0],[61518085,1,0,0,1,0,0],[61518089,1,-10,0,0,0,2],[61518090,0,0,11,0,0,2],[61518091,0,0,8,0,0,4],[61518093,0,0,6,0,0,2],[61518094,0,0,11,0,0,11],[61518096,1,0,0,0,0,5],[61518097,0,0,9,0,0,2],[61518100,0,0,1,0,0,3],[61518101,1,0,0,1,0,0],[61518102,0,0,11,0,0,11],[61518104,1,-10,0,0,0,1],[61518105,0,0,4,0,0,4],[61518106,0,0,9,0,0,9],[61518107,0,0,5,0,0,5],[61518108,1,0,0,1,0,0],[61518109,0,0,7,0,0,7],[61518111,1,0,0,1,0,0],[61518113,0,0,7,0,0,7],[61518114,0,0,8,0,0,18],[61518116,1,0,0,0,0,8],[61518117,1,0,0,1,0,0],[61518121,1,0,0,1,0,0],[61518124,1,0,0,1,0,0],[61518125,1,0,0,1,0,0],[61518128,1,-10,0,0,0,3],[61518129,0,0,7,1,0,0],[61518130,0,0,1,0,0,1],[61518135,0,0,8,0,0,8],[61518136,0,0,11,0,0,16],[61518140,1,0,0,1,0,0],[61518142,1,0,0,0,0,1],[61518145,1,0,0,0,0,3],[61518146,0,0,15,0,0,6],[61518148,0,0,1,0,0,6],[61518150,1,0,0,0,0,3],[61518155,0,0,1,0,0,3],[61518156,1,0,0,1,0,0],[61518158,0,0,9,0,0,5],[61518162,0,0,9,1,0,0],[61518163,0,0,22,0,0,5],[61518165,0,0,1,0,0,7],[61518166,0,0,4,0,0,4],[61518168,1,0,0,1,0,0],[61518171,0,0,1,0,0,1],[61518172,1,0,0,1,0,0],[61518176,1,0,0,1,0,0],[61518177,0,0,8,1,-10,0],[61518180,1,0,0,1,0,0],[61518181,1,0,0,1,0,0],[61518182,1,0,0,1,0,0],[61518186,0,0,1,0,0,1],[61518187,1,0,0,1,0,0],[61518188,0,0,4,0,0,9],[61518189,0,0,5,0,0,5],[61518190,0,0,6,0,0,6],[61518191,1,-10,0,1,-10,0],[61518193,0,0,19,1,0,0],[61518195,1,0,0,0,0,3],[61518198,0,0,3,0,0,3],[61518199,0,0,9,0,0,4]]}
```
Reproduce from simulator directory:
```js
function experiment(req){const e=req("./engine"),r=req("./round-driver"),st=req("./strategy-runner"),i=req("./initializer");let z={deals:0,positions:0,changed:0,rollouts:0,arms:{gain:{},baseline:{}},paired:[]};for(let seed=61518000;seed<61518200;seed++){z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});let found=false;while(!s.outcome&&s.turns<200){let p=s.currentPlayer;s=r.stepRound(s,(o,t)=>{let base=policy(o,t,p);if(found)return base;let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]);if(ds.length!==2||o.hand.length<3||o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length))return base;let ends=Object.values(t.branchState.branches).filter(x=>x.active).map(x=>x.end);let cov=xs=>ds.filter(x=>xs.includes(x)).length;if(cov(ends)!==1)return base;let gain=o.actions.filter(a=>a.type==="single"&&cov(Object.entries(t.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,t).localeCompare(st.orbitKey(b,t)))[0];if(!gain)return base;found=true;z.positions++;z.changed+=+(st.orbitKey(gain,t)!==st.orbitKey(base,t));let row=[seed];for(const [name,a] of [["gain",gain],["baseline",base]]){let out=r.stepRound(t,()=>a);out=r.runRound(out,(o2,t2)=>policy(o2,t2,p));let m=z.arms[name];let win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]);m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row.push(+win,minus,pips);z.rollouts++;}z.paired.push(row);return base;});if(found)break;}}return z}
console.log(experiment(require));
```
Next: disjoint holdout and conditional hidden-world resampling with pass constraints; compare minus20 and pip regret on changed choices only. No physical-rule guarantee, block allocation or loneZero interpretation. No live files or Actions changed.


## 2026-12-16 11:50 Asia/Baku — P02 snapshot hidden-world holdout

Engine qosha-research-0.5.3 / qosa-1.0.0; same six blobs as previous P02. Actual modules executed in V8 adapter, not native gates. Disjoint seeds 61518200..61518299; first eligible position per deal, same selection as previous pilot, empty stock required. Fix own hand, public board and opponent hand sizes; sample 16 allocations with replacement per position, matched between actions. Snapshot uniform shuffle approximation, NOT pass/choice-conditioned; some worlds may contradict history. No actual hidden allocation used for action choice. First finish, raw remainder, blocks, turns and minus; no match ranking, median or full action regret. Deal-clustered win-rate difference 0.1159090909090909, SE 0.03179938718600676 (exploratory). Prior series 12978 continuations plus 1760 = 14738; exact 12870 allocations separate. No live files or Actions changed.

Results (paired rows seed, gain wins/minus sum/pips, baseline same):
```json
{"deals":100,"positions":55,"changed":43,"worlds":880,"rollouts":1760,"arms":{"gain":{"n":880,"wins":475,"pips":2663,"blocks":6,"turns":21601,"unresolved":0,"minus":{"0":447,"-10":28}},"baseline":{"n":880,"wins":373,"pips":3055,"blocks":2,"turns":21891,"unresolved":0,"minus":{"0":323,"-10":49,"-20":1}}},"paired":[[61518202,12,0,16,12,-10,10],[61518203,9,-40,64,9,-40,64],[61518205,6,0,91,1,0,118],[61518206,6,-10,35,7,0,59],[61518207,6,0,65,6,0,65],[61518208,9,0,81,7,0,78],[61518210,7,0,69,7,0,69],[61518212,5,0,96,7,0,89],[61518214,9,0,48,9,0,48],[61518215,12,0,28,12,-10,40],[61518216,6,0,45,0,0,43],[61518217,8,0,49,0,0,86],[61518220,8,0,40,6,-20,33],[61518221,2,-10,105,9,-10,42],[61518225,8,0,71,7,-30,79],[61518226,12,0,16,12,0,16],[61518227,2,0,96,2,0,84],[61518228,10,0,63,10,0,51],[61518229,5,0,69,7,0,36],[61518230,4,0,30,4,0,30],[61518234,9,0,69,9,0,66],[61518238,9,0,35,1,0,111],[61518240,7,0,32,3,0,50],[61518242,11,0,29,1,0,71],[61518243,16,0,0,16,0,0],[61518244,12,-60,47,9,-60,78],[61518245,16,0,0,16,-40,0],[61518249,7,-10,28,7,-10,28],[61518250,10,0,37,5,-30,72],[61518253,8,0,74,6,-10,44],[61518254,3,0,70,7,0,25],[61518255,11,0,38,15,0,6],[61518256,12,-20,14,5,-20,28],[61518258,9,-30,112,7,0,64],[61518260,6,0,78,5,0,25],[61518264,9,0,47,7,0,35],[61518265,7,-10,53,11,0,25],[61518268,10,0,48,6,0,59],[61518269,4,-10,57,4,-10,57],[61518270,13,0,29,0,0,186],[61518272,11,0,20,7,0,40],[61518273,4,0,75,4,0,75],[61518278,3,0,71,3,0,71],[61518282,4,0,66,6,-20,50],[61518284,5,-10,56,2,-10,101],[61518285,9,0,52,9,0,52],[61518286,13,-50,16,5,-40,111],[61518289,9,0,65,2,0,97],[61518290,16,0,0,16,-100,0],[61518291,7,0,62,2,-10,113],[61518292,11,0,8,11,0,8],[61518294,9,-20,57,8,-30,37],[61518295,12,0,17,5,0,51],[61518297,14,0,6,12,0,25],[61518299,13,0,18,7,0,54]]}
```

Reproduce from simulator directory:
```js
function experiment(req){const e=req("./engine"),r=req("./round-driver"),st=req("./strategy-runner"),i=req("./initializer");let z={deals:0,positions:0,changed:0,worlds:0,rollouts:0,arms:{gain:{},baseline:{}},paired:[]};for(let seed=61518200;seed<61518300;seed++){z.deals++;let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3});const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});let found=false;while(!s.outcome&&s.turns<200){let p=s.currentPlayer;s=r.stepRound(s,(o,t)=>{let base=policy(o,t,p);let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]);if(ds.length!==2||o.hand.length<3||t.stock.length||o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length))return base;let ends=Object.values(t.branchState.branches).filter(x=>x.active).map(x=>x.end);let cov=xs=>ds.filter(x=>xs.includes(x)).length;if(cov(ends)!==1)return base;let gain=o.actions.filter(a=>a.type==="single"&&cov(Object.entries(t.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,t).localeCompare(st.orbitKey(b,t)))[0];if(!gain)return base;found=true;z.positions++;z.changed+=+(st.orbitKey(gain,t)!==st.orbitKey(base,t));let row=[seed,0,0,0,0,0,0];let q=(p+1)%3,v=(p+2)%3,pool=[...t.hands[q],...t.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));let rng=(seed^0xabc123)>>>0;for(let w=0;w<16;w++){let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]]}let world=r.cloneRoundState(t);world.hands[q]=h.slice(0,t.hands[q].length);world.hands[v]=h.slice(t.hands[q].length);z.worlds++;let idx=1;for(const [name,a] of [["gain",gain],["baseline",base]]){let out=r.stepRound(world,()=>a);out=r.runRound(out,(o2,t2)=>policy(o2,t2,p));let m=z.arms[name];let win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,minus=win?out.outcome.minus:0,pips=e.pipSum(out.hands[p]);m.n=(m.n||0)+1;m.wins=(m.wins||0)+ +win;m.pips=(m.pips||0)+pips;m.blocks=(m.blocks||0)+ +(out.outcome.kind==="block");m.turns=(m.turns||0)+out.turns;m.unresolved=(m.unresolved||0)+ +(out.outcome.kind==="unresolved");m.minus=m.minus||{};if(win)m.minus[minus]=(m.minus[minus]||0)+1;row[idx++]+=+win;row[idx++]+=minus;row[idx++]+=pips;z.rollouts++;}}z.paired.push(row);return base;});if(found)break;}}return z}
console.log(experiment(require));
```

Next: enforce pass-history consistency and compare only changed decisions, then assess opponent-minus risk. No physical guarantee or block score allocation.


## 2026-12-16 13:51 Asia/Baku — P02 public urgency split

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six CommonJS modules executed in isolated V8, native gates not run. Source blobs {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","strategy-runner":"511e02ea7b3d33c34c04457a21e3c1b82706b07c","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0"}. Disjoint seeds 61518400..61518499; first changed P02 choice per deal. Predeclared public split: either opponent has <=2 tiles versus both >=3. 24 accepted hidden allocations per position, rejection cap 2000; sampling with replacement, pass consistency only, no choice likelihood. Empty stock; reconstruct earlier pass-time hand from remaining stones and subsequent public plays; assert actual world consistent. Same continuation policies as prior P02. Raw pips not match score; block allocation and loneZero unresolved. Group comparisons exploratory, clustered by position, no causal claim about urgency. No live PWA or Actions changes.

```json
{"deals":100,"positions":38,"worlds":912,"rollouts":1824,"attempts":3888,"groups":{"opponents>=3":{"positions":38,"worlds":912,"gain":{"n":912,"wins":461,"pips":3085,"oppMinus":82,"ownMinus":55,"blocks":6,"turns":22318,"unresolved":0},"baseline":{"n":912,"wins":357,"pips":2902,"oppMinus":76,"ownMinus":51,"blocks":7,"turns":22547,"unresolved":0}}},"rows":[{"seed":61518402,"group":"opponents>=3","n":24,"gain":[19,55,3],"baseline":[14,49,1]},{"seed":61518404,"group":"opponents>=3","n":24,"gain":[20,12,0],"baseline":[6,33,0]},{"seed":61518408,"group":"opponents>=3","n":24,"gain":[16,32,0],"baseline":[12,41,0]},{"seed":61518410,"group":"opponents>=3","n":24,"gain":[14,36,1],"baseline":[9,75,5]},{"seed":61518414,"group":"opponents>=3","n":24,"gain":[15,48,5],"baseline":[15,33,3]},{"seed":61518415,"group":"opponents>=3","n":24,"gain":[10,42,0],"baseline":[1,100,2]},{"seed":61518416,"group":"opponents>=3","n":24,"gain":[12,116,2],"baseline":[9,60,1]},{"seed":61518418,"group":"opponents>=3","n":24,"gain":[2,132,2],"baseline":[5,104,2]},{"seed":61518421,"group":"opponents>=3","n":24,"gain":[17,56,3],"baseline":[4,70,3]},{"seed":61518423,"group":"opponents>=3","n":24,"gain":[15,35,0],"baseline":[12,42,0]},{"seed":61518425,"group":"opponents>=3","n":24,"gain":[9,95,5],"baseline":[4,124,5]},{"seed":61518426,"group":"opponents>=3","n":24,"gain":[7,245,1],"baseline":[6,229,2]},{"seed":61518434,"group":"opponents>=3","n":24,"gain":[18,33,1],"baseline":[10,105,3]},{"seed":61518440,"group":"opponents>=3","n":24,"gain":[16,50,3],"baseline":[5,59,5]},{"seed":61518443,"group":"opponents>=3","n":24,"gain":[0,237,0],"baseline":[0,78,0]},{"seed":61518446,"group":"opponents>=3","n":24,"gain":[24,0,0],"baseline":[22,10,0]},{"seed":61518447,"group":"opponents>=3","n":24,"gain":[15,36,1],"baseline":[13,47,3]},{"seed":61518449,"group":"opponents>=3","n":24,"gain":[11,120,4],"baseline":[5,81,2]},{"seed":61518450,"group":"opponents>=3","n":24,"gain":[18,54,1],"baseline":[19,36,0]},{"seed":61518455,"group":"opponents>=3","n":24,"gain":[10,76,2],"baseline":[2,149,4]},{"seed":61518458,"group":"opponents>=3","n":24,"gain":[7,181,2],"baseline":[5,121,4]},{"seed":61518461,"group":"opponents>=3","n":24,"gain":[10,106,5],"baseline":[10,73,0]},{"seed":61518462,"group":"opponents>=3","n":24,"gain":[9,117,3],"baseline":[11,90,4]},{"seed":61518466,"group":"opponents>=3","n":24,"gain":[9,105,4],"baseline":[7,110,2]},{"seed":61518467,"group":"opponents>=3","n":24,"gain":[21,25,0],"baseline":[22,16,0]},{"seed":61518469,"group":"opponents>=3","n":24,"gain":[13,78,4],"baseline":[8,26,1]},{"seed":61518470,"group":"opponents>=3","n":24,"gain":[12,86,5],"baseline":[11,46,3]},{"seed":61518471,"group":"opponents>=3","n":24,"gain":[5,44,3],"baseline":[4,61,1]},{"seed":61518475,"group":"opponents>=3","n":24,"gain":[18,24,0],"baseline":[22,10,0]},{"seed":61518478,"group":"opponents>=3","n":24,"gain":[10,62,5],"baseline":[1,120,6]},{"seed":61518481,"group":"opponents>=3","n":24,"gain":[11,113,0],"baseline":[21,3,0]},{"seed":61518484,"group":"opponents>=3","n":24,"gain":[10,105,3],"baseline":[5,152,1]},{"seed":61518486,"group":"opponents>=3","n":24,"gain":[19,28,0],"baseline":[21,12,0]},{"seed":61518488,"group":"opponents>=3","n":24,"gain":[1,110,4],"baseline":[4,122,1]},{"seed":61518490,"group":"opponents>=3","n":24,"gain":[24,0,0],"baseline":[21,16,1]},{"seed":61518493,"group":"opponents>=3","n":24,"gain":[1,108,3],"baseline":[5,129,4]},{"seed":61518497,"group":"opponents>=3","n":24,"gain":[7,136,5],"baseline":[5,174,4]},{"seed":61518498,"group":"opponents>=3","n":24,"gain":[6,147,2],"baseline":[1,96,3]}]}
```

Reproduction from simulator directory:
```js
function experiment(req,start=61518400,count=100){const e=req("./engine"),r=req("./round-driver"),st=req("./strategy-runner"),i=req("./initializer"),d=req("./turn-dispatcher");let z={deals:count,positions:0,worlds:0,rollouts:0,attempts:0,groups:{},rows:[]};for(let seed=start;seed<start+count;seed++){let s=i.initializeThreePlayerRound({seed,previousWinnerIndex:seed%3}),history=[];const policy=(o,t,p)=>st.chooseBy(["moderate-double-hold","fast-doubles","closed-branch-control"][(t.currentPlayer-p+3)%3]+"-orbit-v1",o,{seed,turns:t.turns,player:t.currentPlayer,state:t});let found=false;while(!s.outcome&&s.turns<200){let p=s.currentPlayer;let prev=s;let opts=d.turnOptions(s.branchState,s.openingState,s.hands[p],s.stock);s=r.stepRound(s,(o,t)=>{let base=policy(o,t,p);let ds=o.hand.filter(x=>x[0]===x[1]).map(x=>x[0]);if(ds.length!==2||o.hand.length<3||t.stock.length||o.actions.some(a=>a.type==="mixed-finish"||a.tiles?.length===o.hand.length))return base;let ends=Object.values(t.branchState.branches).filter(x=>x.active).map(x=>x.end),cov=xs=>ds.filter(x=>xs.includes(x)).length;if(cov(ends)!==1)return base;let gain=o.actions.filter(a=>a.type==="single"&&cov(Object.entries(t.branchState.branches).filter(([k,v])=>v.active).map(([k,v])=>k===a.side?a.to:v.end))===2).sort((a,b)=>st.orbitKey(a,t).localeCompare(st.orbitKey(b,t)))[0];if(!gain||st.orbitKey(gain,t)===st.orbitKey(base,t))return base;found=true;z.positions++;let q=(p+1)%3,v=(p+2)%3,pool=[...t.hands[q],...t.hands[v]].sort((a,b)=>e.tileKey(a).localeCompare(e.tileKey(b)));let group=Math.min(t.hands[q].length,t.hands[v].length)<=2?"opponent<=2":"opponents>=3";let g=z.groups[group]||(z.groups[group]={positions:0,worlds:0,gain:{},baseline:{}});g.positions++;let row={seed,group,n:0,gain:[0,0,0],baseline:[0,0,0]};let rng=(seed^0xabc123)>>>0;const passes=history.filter(h=>h.pass&&h.p!==p);function consistent(world){for(const h of passes){let restored=[...world.hands[h.p]];for(const later of history)if(later.turn>=h.turn&&later.p===h.p)restored.push(...later.played);if(d.turnOptions(h.branch,h.opening,restored,[]).actions.length)return false}return true}if(!consistent(t))throw Error("actual world inconsistent");for(let attempt=0;attempt<2000&&row.n<24;attempt++){z.attempts++;let h=pool.slice();for(let j=h.length-1;j>0;j--){rng=(Math.imul(rng,1664525)+1013904223)>>>0;let k=Math.floor(rng/4294967296*(j+1));[h[j],h[k]]=[h[k],h[j]]}let world=r.cloneRoundState(t);world.hands[q]=h.slice(0,t.hands[q].length);world.hands[v]=h.slice(t.hands[q].length);if(!consistent(world))continue;row.n++;g.worlds++;z.worlds++;for(const [name,a] of [["gain",gain],["baseline",base]]){let out=r.runRound(r.stepRound(world,()=>a),(o2,t2)=>policy(o2,t2,p));let m=g[name],win=out.outcome.kind==="finish"&&out.outcome.playerIndex===p,opp=out.outcome.kind==="finish"&&!win&&out.outcome.minus<0,pips=e.pipSum(out.hands[p]);for(const [k,val] of Object.entries({n:1,wins:+win,pips,oppMinus:+opp,ownMinus:+(win&&out.outcome.minus<0),blocks:+(out.outcome.kind==="block"),turns:out.turns,unresolved:+(out.outcome.kind==="unresolved")}))m[k]=(m[k]||0)+val;row[name][0]+=+win;row[name][1]+=pips;row[name][2]+=+opp;z.rollouts++}}z.rows.push(row);return base});if(found)break;let before=prev.hands[p];let after=new Set(s.hands[p].map(e.tileKey));history.push({p,turn:s.turns-1,pass:opts.phase!=="play"&&!prev.stock.length,branch:prev.branchState,opening:prev.openingState,played:before.filter(x=>!after.has(e.tileKey(x)))});}}
return z}
console.log(experiment(require));
```

Next: replicate urgency split on disjoint positions and compare a policy that abandons gain when an opponent has <=2 tiles, using paired position-level uncertainty and opponent-minus magnitude. Prior reported P-series 15506 continuations; this adds 1824 = 17330, exact allocations separate.


## 2026-12-17 02:46 Asia/Baku — P02 urgency holdout

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9, seeds 61518500–61518599. Exact previous P02 runner above, executed fetched CommonJS modules in V8 adapter; no native gates. 100 deals, 45 eligible positions, 1080 accepted pass-consistent world draws (1372 attempts), 2160 paired continuations. All eligible positions had both opponents >=3 tiles; no urgent stratum, so urgency interaction not replicated. Gain opens a second own double end while preserving the first; baseline moderate-double-hold orbit policy, same continuation policies and worlds. First qualifying position per deal. Worlds sampled with replacement; pass consistency not full choice likelihood. Branch semantics provisional, block scoring excluded.

First finish 48.33% vs 37.31%; own minus 6.11% vs 7.87%; opponent minus 11.76% vs 10.65%; raw remainder 3.57 vs 3.43. Paired deal-cluster approximate 95% intervals (gain minus baseline) for first finish, raw pips, opponent minus respectively: [[0.11018518518518519,0.033534838149573976,0.1868355322207964],[0.13703703703703707,-0.559390526182806,0.8334646002568802],[0.01111111111111111,-0.020166932282409133,0.04238915450463135]]. Do not interpret as match win or guaranteed minus. Median and minus magnitudes not measured. Reproduction: previous runner experiment(require,61518500,100). Previous documented P-series subtotal 17330 + 2160 = 19490 continuations (not all research, no pooling with historical baseline). Next: explicitly search late urgent positions rather than stopping at first eligible early position, and compare attack/defense on same worlds. No live files or Actions changes.

```json
{"deals":100,"positions":45,"worlds":1080,"rollouts":2160,"attempts":1372,"groups":{"opponents>=3":{"positions":45,"worlds":1080,"gain":{"n":1080,"wins":522,"pips":3857,"oppMinus":127,"ownMinus":66,"blocks":7,"turns":26029,"unresolved":0},"baseline":{"n":1080,"wins":403,"pips":3709,"oppMinus":115,"ownMinus":85,"blocks":6,"turns":26770,"unresolved":0}}},"rows":[{"seed":61518501,"group":"opponents>=3","n":24,"gain":[8,119,5],"baseline":[6,160,6]},{"seed":61518502,"group":"opponents>=3","n":24,"gain":[24,0,0],"baseline":[24,0,0]},{"seed":61518503,"group":"opponents>=3","n":24,"gain":[12,145,8],"baseline":[18,55,3]},{"seed":61518508,"group":"opponents>=3","n":24,"gain":[11,80,2],"baseline":[1,107,4]},{"seed":61518512,"group":"opponents>=3","n":24,"gain":[12,41,2],"baseline":[5,60,5]},{"seed":61518513,"group":"opponents>=3","n":24,"gain":[8,138,3],"baseline":[3,179,7]},{"seed":61518515,"group":"opponents>=3","n":24,"gain":[14,40,4],"baseline":[7,107,2]},{"seed":61518516,"group":"opponents>=3","n":24,"gain":[4,77,5],"baseline":[0,118,1]},{"seed":61518521,"group":"opponents>=3","n":24,"gain":[22,9,1],"baseline":[7,69,3]},{"seed":61518522,"group":"opponents>=3","n":24,"gain":[18,51,0],"baseline":[10,81,1]},{"seed":61518523,"group":"opponents>=3","n":24,"gain":[10,103,4],"baseline":[3,148,4]},{"seed":61518528,"group":"opponents>=3","n":24,"gain":[5,84,7],"baseline":[0,139,2]},{"seed":61518529,"group":"opponents>=3","n":24,"gain":[10,113,0],"baseline":[2,118,1]},{"seed":61518531,"group":"opponents>=3","n":24,"gain":[8,122,4],"baseline":[0,146,6]},{"seed":61518533,"group":"opponents>=3","n":24,"gain":[24,0,0],"baseline":[24,0,0]},{"seed":61518534,"group":"opponents>=3","n":24,"gain":[0,272,3],"baseline":[12,69,6]},{"seed":61518538,"group":"opponents>=3","n":24,"gain":[5,106,0],"baseline":[5,71,0]},{"seed":61518543,"group":"opponents>=3","n":24,"gain":[20,21,1],"baseline":[24,0,0]},{"seed":61518544,"group":"opponents>=3","n":24,"gain":[15,42,0],"baseline":[13,52,2]},{"seed":61518549,"group":"opponents>=3","n":24,"gain":[15,62,6],"baseline":[5,113,8]},{"seed":61518551,"group":"opponents>=3","n":24,"gain":[16,30,1],"baseline":[4,107,4]},{"seed":61518552,"group":"opponents>=3","n":24,"gain":[13,146,7],"baseline":[10,73,0]},{"seed":61518554,"group":"opponents>=3","n":24,"gain":[6,127,1],"baseline":[13,68,2]},{"seed":61518555,"group":"opponents>=3","n":24,"gain":[10,77,3],"baseline":[9,75,4]},{"seed":61518556,"group":"opponents>=3","n":24,"gain":[15,53,2],"baseline":[13,50,4]},{"seed":61518559,"group":"opponents>=3","n":24,"gain":[8,125,4],"baseline":[10,100,5]},{"seed":61518564,"group":"opponents>=3","n":24,"gain":[21,5,2],"baseline":[21,17,0]},{"seed":61518565,"group":"opponents>=3","n":24,"gain":[12,116,6],"baseline":[10,70,2]},{"seed":61518566,"group":"opponents>=3","n":24,"gain":[6,178,3],"baseline":[14,41,1]},{"seed":61518567,"group":"opponents>=3","n":24,"gain":[11,64,4],"baseline":[6,47,0]},{"seed":61518568,"group":"opponents>=3","n":24,"gain":[11,71,0],"baseline":[9,88,0]},{"seed":61518569,"group":"opponents>=3","n":24,"gain":[10,88,3],"baseline":[19,21,1]},{"seed":61518570,"group":"opponents>=3","n":24,"gain":[7,98,3],"baseline":[1,104,5]},{"seed":61518573,"group":"opponents>=3","n":24,"gain":[4,64,0],"baseline":[12,75,1]},{"seed":61518575,"group":"opponents>=3","n":24,"gain":[17,25,3],"baseline":[14,32,2]},{"seed":61518576,"group":"opponents>=3","n":24,"gain":[8,104,12],"baseline":[2,120,8]},{"seed":61518584,"group":"opponents>=3","n":24,"gain":[18,71,3],"baseline":[15,71,1]},{"seed":61518585,"group":"opponents>=3","n":24,"gain":[13,59,1],"baseline":[8,74,3]},{"seed":61518588,"group":"opponents>=3","n":24,"gain":[0,187,3],"baseline":[1,229,1]},{"seed":61518589,"group":"opponents>=3","n":24,"gain":[10,187,4],"baseline":[10,87,4]},{"seed":61518591,"group":"opponents>=3","n":24,"gain":[6,78,2],"baseline":[9,47,1]},{"seed":61518593,"group":"opponents>=3","n":24,"gain":[9,93,2],"baseline":[9,102,3]},{"seed":61518595,"group":"opponents>=3","n":24,"gain":[20,21,0],"baseline":[6,44,0]},{"seed":61518597,"group":"opponents>=3","n":24,"gain":[16,49,1],"baseline":[5,112,2]},{"seed":61518599,"group":"opponents>=3","n":24,"gain":[10,116,2],"baseline":[4,63,0]}]}
```


## 2026-12-17 04:52 Asia/Baku — P02 targeted urgent search

Engine qosha-research-0.5.3 / qosa-1.0.0; 3×9. Executed six fetched CommonJS modules in V8 adapter, no native gates. Previous P02 runner with one change: immediately after `let base=policy(o,t,p);` insert `if(Math.min(t.hands[(p+1)%3].length,t.hands[(p+2)%3].length)>2)return base;` and call experiment(require,61518600,300). This skips early nonurgent candidates rather than terminating search. Same pass-consistent hidden-world sampling and continuation policies, baseline vs gain; no separate defense arm yet.

300 new deals (61518600–61518899), only one eligible position (61518768), 24 accepted world draws in 24 attempts, 48 continuations. Gain vs baseline: first finish 16/24 vs 8/24, own minus 0/24 vs 8/24, opponent minus 0/24 both, raw pip sums 32 vs 46, total turns 544 vs 542, blocks/unresolved zero. No inference across deals from one position; sampled worlds may repeat. No median or minus magnitude measured. Branch semantics provisional, block allocation excluded. Practical takeaway: urgent P02 opportunities are rare under this trajectory/eligibility filter; do not generalize the apparent benefit. Prior P-series 19490 + 48 = 19538 continuations, separate from historical baseline. Next: broaden targeted search to all acting seats/late positions, collect at least 20 distinct deals before comparing gain, baseline and explicit defensive action on matched worlds. No live files or Actions changes.


## 2026-12-17 05:52 Asia/Baku — P02 urgent holdout

Engine qosha-research-0.5.3 / qosa-1.0.0. [Reproducible runner and actual output](simulator/p02-urgent-20261217-0552.js). 3000 new deals, seeds 61518900–61521899, all acting seats along baseline trajectory, first urgent eligible position per deal. 4 positions, 48 hidden-world draws (12 each, with replacement), 96 matched continuations. Gain vs baseline: first finish 10/48 vs 15/48, own minus 0 vs 5 (all −10), opponent minus 0 both, mean raw remainder 5.08 vs 5.79, total turns 1123 vs 1087, blocks/unresolved zero. Two choices changed. No reliable generalization from four deals; previous urgent pilot had opposite win direction. P-series 19538 + 96 = 19634 continuations, separate from legacy baseline. Snapshot uniform prior filtered by observed passes when present, no choice likelihood; no rejected worlds this run. Branch semantics provisional, native gates not run, no block allocation. Explicit defense arm not yet tested. Next: enrich trajectories using alternate prefix policies and collect 20 distinct urgent deals before three-arm comparison; do not pool early P02. No live files or Actions changes.


## 2026-12-17 06:55 Asia/Baku — P02 alternate trajectory holdout

Engine qosha-research-0.5.3 / qosa-1.0.0. Same runner [0552](simulator/p02-urgent-20261217-0552.js), replace seed bounds with 61521900..61524899 and rotate policy array to fast-doubles / closed-branch-control / moderate-double-hold (also continuation). Actual V8 execution, native gates not run. Pass-filtered uniform snapshot prior, provisional branch semantics; no block allocation. No explicit defense arm yet. Results: `{"deals":3000,"eligible":0,"positions":0,"changed":0,"worlds":0,"attempts":0,"rejected":0,"rollouts":0,"arms":{"gain":{},"baseline":{}},"paired":[]}`. P-series cumulative 19634 continuations, separate from historical baseline. Next: collect 20 distinct urgent deals, then compare explicit defense on matched worlds. No live files or Actions changes.


## 2026-12-17 14:50 Asia/Baku — P02 immediate finish defense

[Runner and actual output](simulator/p02-urgent-20261217-1450.js). Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. 1000 new deals seeds 61550000..61550999. Exact enumeration of pass-consistent allocations for next-seat immediate finish risk, ties baseline; compare on matched 12 sampled worlds per position. No choice likelihood, native gates or block allocation. Results: `{"deals":1000,"eligible":1,"positions":1,"changed":0,"worlds":12,"attempts":12,"rejected":0,"rollouts":36,"arms":{"gain":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}},"baseline":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}},"safe":{"n":12,"wins":1,"pips":49,"blocks":2,"turns":275,"unresolved":0,"risk":0,"minus":{"0":1}}},"paired":[[61550267,12,1,0,49,0,1,0,49,0,1,0,49,0]]}`. P-series subtotal 20642. Small exploratory cohort; no reliable generalization. Next: broaden urgent positions independent of P02 and consider both opponents.


## 2026-12-20 04:54 Asia/Baku — P01 certificate across branch models

Independent abstract exhaustive checker (not native engine validation), reference qosha-research-0.5.3 / qosa-1.0.0. Same 12,870 seat-labeled snapshot allocations as P01, no seeds, no new deals or full-round rollouts. Compare fixed forward and reverse loops under global-ever-open, current-all, one-side-first and one-side-last, with persistent per-side unlocks as in branch-current-full-round.js and branch-side-full-round.js. Reject any opponent ordinary legal move or multiple legal tiles; only forced pass or 0-0/6-6 allowed. Fixed first legal matching side. Final four distinct ends certify mixed −40; no block allocation or loneZero. Global forward reproduces prior 3243 certificate. Counts are lower bounds under uniform snapshot prior, not calibrated probabilities; either direction is an oracle union, not an observable policy. No match win, pips, median, round length or regret measured. 102960 certificate evaluations, repeated allocations, not additive independent simulations. Native gates remain pending. Next: cross-check reverse and alternative model certificates with actual dispatcher/branch adapters, then evaluate rejected worlds with fixed public adaptive policies. No live files or Actions changed.

```json
{"n":12870,"models":{"global":{"forward":3243,"reverse":3243,"both":3243,"either":3243},"current":{"forward":3243,"reverse":3243,"both":3243,"either":3243},"first":{"forward":3243,"reverse":3243,"both":3243,"either":3243},"last":{"forward":3243,"reverse":3243,"both":3243,"either":3243}},"robustForward":3243,"robustReverse":3243,"robustBoth":3243,"robustEither":3243}
```

Reproduction (Node):
```js
function experiment(){
const own=["22","33","44","55","01","06","16","12","13"],played=["11","14","15"],pool=[];
for(let a=0;a<=6;a++)for(let b=a;b<=6;b++){let t=""+a+b;if(!own.includes(t)&&!played.includes(t))pool.push(t)}
const models=["global","current","first","last"],plans=[[[1,0],[0,6],[6,1],[1,2],[1,3]],[[1,6],[6,0],[0,1],[1,2],[1,3]]];
function cert(h,model,plan){let hands=[h.slice(),pool.filter(t=>!h.includes(t))],ends=[4,5,1,1],used=new Set([1]),open=ends.map(()=>new Set([1]));
for(let k=0;k<plan.length;k++){let [from,to]=plan[k],i=ends.findIndex((x,j)=>x===from&&(model==="global"?used.has(x):open[j].has(x)));if(i<0)return false;ends[i]=to;if(k===4)return ends.slice().sort().join("")==="2345";
for(let p=0;p<2;p++){let legal=hands[p].filter(t=>t[0]===t[1]?ends.includes(+t[0])&&!used.has(+t[0]):ends.some((x,j)=>(model==="global"?used.has(x):open[j].has(x))&&t.includes(""+x)));
if(legal.length>1||legal.some(t=>t!=="00"&&t!=="66"))return false;
if(legal.length){let v=+legal[0][0],s=ends.map((x,j)=>x===v?j:-1).filter(j=>j>=0);used.add(v);if(model==="first")s=s.slice(0,1);if(model==="last")s=s.slice(-1);for(let j of s)open[j].add(v);hands[p]=hands[p].filter(t=>t!==legal[0]);}}}return false}
let z={n:0,models:Object.fromEntries(models.map(m=>[m,{forward:0,reverse:0,both:0,either:0}])),robustForward:0,robustReverse:0,robustBoth:0,robustEither:0};
function rec(i,h){if(h.length===8){z.n++;let a=[],b=[];for(let m of models){let x=cert(h,m,plans[0]),y=cert(h,m,plans[1]);a.push(x);b.push(y);let q=z.models[m];q.forward+=+x;q.reverse+=+y;q.both+=+(x&&y);q.either+=+(x||y)}let x=a.every(Boolean),y=b.every(Boolean);z.robustForward+=+x;z.robustReverse+=+y;z.robustBoth+=+(x&&y);z.robustEither+=+(x||y);return}for(let j=i;j<=pool.length-(8-h.length);j++)rec(j+1,[...h,pool[j]])}rec(0,[]);return z}
console.log(experiment());
```


## 2026-12-21 19:49 Asia/Baku — «Три замка»: проверка неактивных ветвей

Engine qosha-research-0.5.3 / qosa-1.0.0, 3×9, provisional global-ever-open. Рука 1-2,2-2,4-4,5-5; открытые числа 1,3. Если активные концы содержат 1,4,5, поставить 1-2 на единицу и сразу закрыть три дубля (−30). Четвёртая ветвь не обязательна. Неактивные концы не считаются. Если условие не выполнено, этот конкретный финиш недоступен; не следует считать подготовительный ход гарантией. Ответа соперника между камнями нет. При заданной геометрии вероятность 100% в текущей модели, независимо от скрытых рук; частота достижимых позиций неизвестна. Альтернативы: другие стороны с единицей эквивалентны для этого финиша; обычные нефинишные ходы не сравнивались.

Actual fetched engine/turn-kernel/turn-dispatcher executed in isolated V8 CommonJS adapter. Exhaustive 7^4 ends × 16 active masks: 38,416 cases, 300 eligible, zero predicate discrepancies, 1,872 emitted mixed actions executed with empty hand and −30. Abstract geometry includes unreachable states. No seeds, new deals, hidden-world draws or strategy rollouts; cumulative gameplay scale unchanged and not reconciled. Win/pips/length/block/regret not measured. Native gates not run; block allocation and loneZero unresolved. Next: search reachable three-double positions and compare preparation moves under matched pass-consistent worlds. No live files or Actions modified.

Reproduction from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');
let z={cases:0,finish:0,mismatch:0,checks:0};
for(let k=0;k<2401;k++){
 let ends=Array.from({length:4},(_,i)=>Math.floor(k/7**i)%7);
 for(let mask=0;mask<16;mask++){
 let active=e.SIDES.filter((_,i)=>mask>>i&1),b=e.createBranchState([1,1],active);
 e.SIDES.forEach((s,i)=>b.branches[s].end=ends[i]);
 let o=e.createOpeningState([1,3]),h=[[1,2],[2,2],[4,4],[5,5]];
 let expected=e.SIDES.filter((s,i)=>active.includes(s)&&ends[i]===1&&[4,5].every(v=>ends.some((x,j)=>x===v&&active.includes(e.SIDES[j]))));
 let a=d.actionsForHand(b,o,h).filter(x=>x.type==="mixed-finish");
 z.cases++;z.finish+=+(a.length>0);
 z.mismatch+=+(expected.sort().join()!=[...new Set(a.map(x=>x.side))].sort().join());
 for(let x of a){let t=d.applyTurn(b,o,h,[],x);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-30)throw Error("finish");z.checks++}
 }}
console.log(z);
```


## 2026-12-22 15:46 Asia/Baku — P01 actual adapter certificate replay

Engine 0.5.3 / qosa-1.0.0, 3×9, same P01 snapshot and exhaustive seat-labelled allocations, no seeds. Actual fetched dispatcher and current/side adapters in V8 CommonJS loader; policy injection only for fixed legal action. Strict certificate rejects opponent ordinary moves or multiple legal actions. Both loop directions, four provisional opening models. Results: `{"worlds":12870,"checks":102960,"counts":{"global":[3243,3243],"current":[3243,3243],"first":[3243,3243],"last":[3243,3243]},"disagree":0}`. No new deals or full strategy rollouts; certificate evaluations reuse the same allocations, not additive independent samples. Uniform snapshot prior, not choice-conditioned; no block scoring, native gates, win/pips/length/regret metrics. Next: compare rescue policies on rejected allocations across models. No live files or Actions changed.

Reproduce from simulator directory:
```js
function experiment(req){
const e=req('./engine'),d=req('./turn-dispatcher'),r=req('./round-driver'),st=req('./strategy-runner'),l=req('./branch-side-full-round'),c=req('./branch-current-full-round');
const own=[[2,2],[3,3],[4,4],[5,5],[0,1],[0,6],[1,6],[1,2],[1,3]],pool=e.createDoubleSixDeck().filter(t=>!own.some(x=>e.tileKey(x)===e.tileKey(t))&&!['1-1','1-4','1-5'].includes(e.tileKey(t)));
const models=['global','current','first','last'],plans=[['0-1','0-6','1-6','1-2','1-3'],['1-6','0-6','0-1','1-2','1-3']];
let z={worlds:0,checks:0,counts:Object.fromEntries(models.map(m=>[m,[0,0]])),disagree:0};
const original=st.chooseBy;let selected;
st.chooseBy=(name,opts,ctx)=>selected(opts);
function cert(h,model,plan){let b=e.createBranchState([1,1]);b.branches.up.end=4;b.branches.left.end=5;let s={branchState:b,openingState:e.createOpeningState([1]),hands:[own,h,pool.filter(t=>!h.includes(t))],stock:[],currentPlayer:0,consecutivePasses:0,turns:0};if(model!=='global')s=model==='current'?c.currentInit(s):l.localInit(s);
let k=0;
while(!s.outcome&&s.turns<16){let p=s.currentPlayer,hand=s.hands[p],a=model==='global'?d.actionsForHand(s.branchState,s.openingState,hand):model==='current'?c.actions(s,hand):l.localActions(s,hand,model);
let x;if(p===0){x=a.find(t=>t.tile&&e.tileKey(t.tile)===plan[k]);if(!x)return false;k++;}else{if(a.length>1||a.some(t=>t.type!=='double-sequence'||t.tiles.length!==1||![0,6].includes(t.tiles[0][0])))return false;x=a[0];}
selected=opts=>opts.actions.find(t=>t.type===x.type&&t.side===x.side&&JSON.stringify(t.numbers)===JSON.stringify(x.numbers)&&JSON.stringify(t.tile)===JSON.stringify(x.tile));
if(model==='global')s=r.stepRound(s,selected);else if(model==='current')c.currentStep(s,'fast-doubles',{});else l.localStep(s,'fast-doubles',model,{});
}return s.outcome?.kind==='finish'&&s.outcome.playerIndex===0&&s.outcome.minus===-40;}
function walk(i,h){if(h.length===8){z.worlds++;let a=[];for(let m of models)for(let j=0;j<2;j++){let v=cert(h,m,plans[j]);z.counts[m][j]+=+v;z.checks++;a.push(v)}z.disagree+=+a.some(v=>v!==a[0]);return;}for(let j=i;j<=pool.length-8+h.length;j++)walk(j+1,[...h,pool[j]])}
try{walk(0,[])}finally{st.chooseBy=original}return z;
}
console.log(experiment(require));
```


## 2026-12-23 09:50 Asia/Baku — P01 «Кто держит 6-6?»

Independent exact abstract oracle, reference engine 0.5.3 / qosa-1.0.0, global-ever-open provisional, empty stock, forced legal play/pass. All 12,870 lexicographic snapshot allocations, no seeds or new deals. After our 0-1, all ones are exhausted; only 0-0 can open zero. If first opponent plays 0-0 and second passes, all four hidden zero connectors must be in first hand. If first passes and second plays 0-0, no further connector restriction follows. Count ownership of 6-6 and strict forced-loop certificates, not full policy wins. Uniform snapshot prior, not choice-conditioned; native gates not run, no block scoring, pips, length or regret. Results: `{"double-pass":{"n":165,"sixFirst":45,"zeroConnectorsFirst":165,"cert":120},"double-single":{"n":6270,"sixFirst":2958,"zeroConnectorsFirst":0,"cert":0},"pass-double":{"n":6435,"sixFirst":3432,"zeroConnectorsFirst":330,"cert":3123}}`. Practical implication: first opponent's 0-0 followed by pass gives exact connector information, but does not alone guarantee minus. Next: use this posterior to compare candidate continuations in actual dispatcher on matched allocations. No new full simulations; cumulative historical count unreconciled. No live files or Actions changed.

Reproduce (Node):
```js
function experiment(){
const own=["22","33","44","55","01","06","16","12","13"],played=["11","14","15"],pool=[];
for(let a=0;a<=6;a++)for(let b=a;b<=6;b++){let t=""+a+b;if(!own.includes(t)&&!played.includes(t))pool.push(t)}
let rows={};function walk(i,h){if(h.length===8){let a=new Set(h),first=a.has("00"),secondPass=first&&["02","03","04","05"].every(t=>a.has(t));let key=!first?"pass-double":secondPass?"double-pass":"double-single";let q=rows[key]??={n:0,sixFirst:0,zeroConnectorsFirst:0,cert:0};q.n++;q.sixFirst+=+a.has("66");q.zeroConnectorsFirst+=+["02","03","04","05"].every(t=>a.has(t));let hands=[h.slice(),pool.filter(t=>!a.has(t))],ends=[4,5,1,1],opened=new Set([1]);for(let [from,to] of [[1,0],[0,6],[6,1],[1,2],[1,3]]){if(!opened.has(from)||!ends.includes(from))return;ends[ends.indexOf(from)]=to;if(to===3){q.cert+=+(ends.slice().sort().join("")==="2345");return}for(let p=0;p<2;p++){let legal=hands[p].filter(t=>t[0]===t[1]?ends.includes(+t[0])&&!opened.has(+t[0]):ends.some(v=>opened.has(v)&&t.includes(""+v)));if(legal.length>1||legal.some(t=>t!=="00"&&t!=="66"))return;if(legal.length){opened.add(+legal[0][0]);hands[p]=hands[p].filter(t=>t!==legal[0])}}}return}for(let j=i;j<=pool.length-8+h.length;j++)walk(j+1,[...h,pool[j]])}walk(0,[]);return rows}
console.log(experiment());
```


## 2026-12-23 22:46 Asia/Baku — P01 «Петля»: частота формы руки

Reference engine 0.5.3 / qosa-1.0.0. Exact combinatorial shape oracle, not gameplay. Fix hub 1, choose unordered loop pair x,y from {0,2,3,4,5,6}; retain four other doubles, 1-x, x-y, 1-y, and two of the four remaining 1-connectors. The other two connectors must be publicly placed by opponents for the P01 snapshot. Both directions share the same hand. Results {"shapes":90,"total":4686825,"probability":0.000019202765198188538,"fixed":2.1336405775765043e-7}. Conditional on a uniformly dealt nonstarter nine-tile hand excluding 1-1, there are 90 distinct candidate hands, not 180; the probability is an upper bound for this exact repertoire shape before requiring the public opening, not a minus probability. Pip relabeling preserves shape but not pip-based policy or scoring; do not transfer previous 72.7% to other labels without matched tests. No seeds (exhaustive), no new full deals, rollouts or win/pip/length/block/regret measurements; cumulative historical total unchanged/unreconciled. Native gates not run. Next: test alternate first moves on the 45 adverse worlds, then relax the four-double hand requirement to find common -10/-20 patterns. No live files or Actions changed.

Reproduce (Node):
```js
function experiment(){const vals=[0,2,3,4,5,6],hands=new Set();for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let x=vals[i],y=vals[j],d=vals.filter(v=>v!==x&&v!==y);for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let k=(u,v)=>[u,v].sort((a,b)=>a-b).join("");let h=[...d.map(v=>k(v,v)),k(1,x),k(1,y),k(x,y),k(1,d[a]),k(1,d[b])].sort().join(",");hands.add(h)}}let choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r)};return {shapes:hands.size,total:choose(27,9),probability:hands.size/choose(27,9),fixed:1/choose(27,9)}}
console.log(experiment());
```


## 2026-12-23 23:50 Asia/Baku — кандидат «Два ключа к единице» (не проверен в игре)

Reference engine 0.5.3 / qosa-1.0.0, 3×9. Exact initial-hand shape census, independent of branch model. Among uniformly dealt nine-tile hands excluding 1-1, count complete pairs {1-x,x-x}, x in {0,2,3,4,5,6}. Six disjoint pairs and 15 other tiles. Counts for 0..4 complete pairs: 2281045,1953390,426645,25460,285; total 4686825. At least one: 2405780 (51.33%); at least two: 452390 (9.65%). This is a much broader candidate filter than P01's 90 hands, not a probability of minus or a policy advantage. Candidate tactic: retain x-x and y-y with 1-x and 1-y; if two playable 1 ends survive, convert them to x and y, aiming to finish with both doubles. Opponents may consume the 1 ends, and branch opening or intervening plays can invalidate the plan; abandon if the required ends cannot be preserved. For a mixed finish, all other tiles must already be gone and both doubles must be legally playable after the last connector. No claim of forced finish from initial hand. Compare against early-double disposal on matched accepted deals, stratifying by starter and actual playable ends; report conditional minus and remainder, not just frequency of the shape.

Reproduce (Node, exhaustive combinatorial partition, no seed):
```js
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r)};
let counts=Array(7).fill(0);
for(let p=0;p<=6;p++)for(let s=0;s<=6-p;s++)
 counts[p]+=C(6,p)*C(6-p,s)*2**s*C(15,9-2*p-s);
if(counts.reduce((a,b)=>a+b)!==C(27,9))throw Error("partition");
console.log(counts);
```
New full deals/rollouts 0; 4,686,825 hands counted analytically, not simulated. No win/pips/length/block/regret measurements; cumulative gameplay unchanged, historical 180,000 separate and all-time count unreconciled. Native gates not executed. No live files or Actions changed. Next: matched seeded full-round test of two-key retention versus baseline, after validation; in the interim test exact late-position public finish feasibility.

## 2026-12-29 23:46 Asia/Baku — «Два ключа»: обобщение на любое открытое число

Engine 0.5.3 / recovered qosa-1.0.0, provisional global-ever-open. Actual fetched engine, turn-kernel and dispatcher executed in isolated V8. Рука: a-x, x-x, y-y, три разных числа, x и y не 1, оба дубля ещё не открыты. Если a открыто и имеются активные концы a и y, ставь a-x на a и сразу закрывай оба дубля: −20. Не требуется, чтобы a было единицей; неактивные концы не считаются. Если отсутствует один из двух нужных активных концов, этот конкретный финиш недоступен. Соперники не успевают ответить внутри хода. Альтернатива — обычный ход/дубль, если разрешён, но не этот немедленный −20. Exact abstract geometry test: 75 hand types × 4096 configurations (including inactive sides), 307200 cases, 44250 eligible, 101400 mixed actions applied, zero mismatches. Conditional success 100% in eligible model states, not frequency in real deals. Only x<y orientation tested; no claim about reachability of all abstract states. No seeds (exhaustive), new full deals 0, hidden worlds 0; cumulative gameplay unchanged/unreconciled; no native gates or win/pips/length/block/regret measurements. Next: reachable-position frequency on matched seeds after validation; test reverse connector orientation and extra opened numbers. No live files or Actions changed.

Reproduce from simulator directory (run-data and pattern evidence):
```js
const e=require('./engine'),d=require('./turn-dispatcher');let z={cases:0,eligible:0,actions:0,mismatch:0};
for(let a=0;a<7;a++)for(let x=0;x<7;x++)for(let y=x+1;y<7;y++){
if(a===x||a===y||x===1||y===1)continue;let h=[e.canonicalTile(a,x),[x,x],[y,y]];
for(let k=0;k<4096;k++){let ends=Array.from({length:4},(_,i)=>(k>>3*i)&7);let active=e.SIDES.filter((s,i)=>ends[i]!==7);let b=e.createBranchState([1,1],active);active.forEach(s=>b.branches[s].end=ends[e.SIDES.indexOf(s)]);let o=e.createOpeningState([...new Set([1,a])]);let opts=d.mixedFinishActions(b,o,h);let expected=ends.includes(a)&&ends.includes(y);z.cases++;z.eligible+=+expected;z.mismatch+=+((opts.length>0)!==expected);for(let opt of opts){let t=d.applyTurn(b,o,h,[],opt);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error('bad');z.actions++}}}
console.log(z);
```


## 2026-12-31 04:47 Asia/Baku — «Два ключа»: обе ориентации, дополнительные открытые числа

Engine qosha-research-0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual fetched engine/kernel/dispatcher executed in isolated V8. Рука a-x, x-x, y-y (три разных числа, x,y не 1); все числа кроме x,y открыты. Если на активных концах есть a и y, ставь a-x на a и сразу закрывай x-x и y-y: −20. Ответ соперника не требуется. Если одного конца нет, немедленный финиш этой комбинацией невозможен; не путать с подготовкой. Оба направления выбора дубля проверены, включая 0. 614400 abstract configurations, 88500 eligible, 202800 applied mixed actions, zero discrepancies. Conditional 100% in eligible model states, not real-deal frequency; alternative ordinary actions not compared. No seeds (exhaustive), no new deals or hidden-world rollouts, no win/pips/length/block/regret metrics. Native gates not executed; cumulative gameplay unchanged and unreconciled. Next: count reachable eligible positions on fresh matched 3x9 seeds, then compare retention against early disposal. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher');
let z={cases:0,eligible:0,actions:0,wrong:0};
for(let a=0;a<7;a++)for(let x=0;x<7;x++)for(let y=0;y<7;y++){
if(new Set([a,x,y]).size!==3||x===1||y===1)continue;
let h=[e.canonicalTile(a,x),[x,x],[y,y]];
for(let k=0;k<4096;k++){
let ends=Array.from({length:4},(_,i)=>(k>>3*i)&7);
let active=e.SIDES.filter((s,i)=>ends[i]!==7);
let b=e.createBranchState([1,1],active);
active.forEach(s=>b.branches[s].end=ends[e.SIDES.indexOf(s)]);
let o=e.createOpeningState([0,1,2,3,4,5,6].filter(v=>v!==x&&v!==y));
let opts=d.mixedFinishActions(b,o,h),expected=ends.includes(a)&&ends.includes(y);
z.cases++;z.eligible+=+expected;z.wrong+=+((opts.length>0)!==expected);
for(let opt of opts){let t=d.applyTurn(b,o,h,[],opt);if(t.hand.length||e.finishMinus(t.finishDoubles)!==-20)throw Error('bad');z.actions++}
}}
console.log(z);
```


## 2027-01-01 06:47 Asia/Baku — «Два ключа»: достижимые позиции

Engine 0.5.3 / qosa-1.0.0, provisional global-ever-open. Actual six fetched modules executed in isolated V8, not native gate. 300 subsequent-round deals, seeds 41000000..41000299, previousWinnerIndex=seed%3, all seats min-hand-pips. 7210 turns, 7 decision positions with three tiles (two doubles and connector touching at least one), 1 eligible mixed finish, 1 actual −20, 0 incorrect eligible transitions, 11 blocks. This broader shape filter includes connectors touching both doubles; 1/7 is descriptive, not a calibrated probability or retention benefit. When mixed finish is legal, execute immediately; otherwise no guarantee. No alternative policy, hidden worlds, regret or first-place/pip metrics measured; block allocation and loneZero unresolved. Historical totals not reconciled. Next: paired retention vs min-hand-pips on identical seeds, stratify by shape and opponent policy after validation. No live files or Actions changed.

Reproduce from simulator directory:
```js
const e=require('./engine'),d=require('./turn-dispatcher'),r=require('./round-driver'),i=require('./initializer'),s=require('./strategy-runner');
let z={deals:0,turns:0,shape:0,eligible:0,minus:0,wrong:0,blocks:0};
for(let seed=41000000;seed<41000300;seed++){
let b=i.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});if(b.kind!=='ready')continue;z.deals++;
let out=r.runRound(b,(o,state)=>{
let h=o.hand,ds=h.filter(t=>t[0]===t[1]),nd=h.filter(t=>t[0]!==t[1]);
if(h.length===3&&ds.length===2&&nd.length===1&&ds.some(t=>nd[0].includes(t[0]))){
z.shape++;let m=o.actions.filter(a=>a.type==='mixed-finish');
if(m.length){z.eligible++;for(let a of m){let t=d.applyTurn(state.branchState,state.openingState,h,state.stock,a);z.wrong+=+(t.hand.length!==0||e.finishMinus(t.finishDoubles)!==-20)}}}
return s.chooseBy('min-hand-pips',o,{seed,state,turns:state.turns,player:state.currentPlayer})});
z.turns+=out.turns;z.minus+=+(out.outcome.minus===-20);z.blocks+=+(out.outcome.kind==='block')}
console.log(z);
```

# 2026-12-20 07:49 Asia/Baku — P01 observable checkpoints

Reference engine 0.5.3 / qosa-1.0.0. Independent abstract global-ever-open certificate, same exhaustive 12,870 snapshot allocations, no seeds or new independent deals. Instrumented existing PATTERNS.md standalone checker. Counts conditional on forced-only prefixes (NOT full observed-history posterior: voluntary choices excluded). No native gates, no full-round simulations, no block scoring or regret. Compare unconditional certificate 3243/12870 with surviving prefix counts; not a new independent cohort. Exact output:

```json
{
  "n": 12870,
  "ok": 3243,
  "fail": 9627,
  "stages": [
    6600,
    3243,
    3243,
    3243
  ],
  "paths": {
    "00,pass": {
      "n": 165,
      "ok": 120
    },
    "00,pass,pass,66": {
      "n": 120,
      "ok": 120
    },
    "00,pass,pass,66,pass,pass": {
      "n": 120,
      "ok": 120
    },
    "00,pass,pass,66,pass,pass,pass,pass": {
      "n": 120,
      "ok": 120
    },
    "pass,00": {
      "n": 6435,
      "ok": 3123
    },
    "pass,00,pass,66": {
      "n": 3003,
      "ok": 3003
    },
    "pass,00,pass,66,pass,pass": {
      "n": 3003,
      "ok": 3003
    },
    "pass,00,pass,66,pass,pass,pass,pass": {
      "n": 3003,
      "ok": 3003
    },
    "pass,00,66,pass": {
      "n": 120,
      "ok": 120
    },
    "pass,00,66,pass,pass,pass": {
      "n": 120,
      "ok": 120
    },
    "pass,00,66,pass,pass,pass,pass,pass": {
      "n": 120,
      "ok": 120
    }
  }
}
```

Reproduce in Node (wrap in function):
```js
function experiment(){
const own=["22","33","44","55","01","06","16","12","13"],played=["11","14","15"],pool=[];
for(let a=0;a<=6;a++)for(let b=a;b<=6;b++){let t=""+a+b;if(!own.includes(t)&&!played.includes(t))pool.push(t)}
let n=0,ok=0,fail=0; const stages=[0,0,0,0], paths={};
function test(h){n++;let history=[];let hands=[h,pool.filter(t=>!h.includes(t))],ends=[4,5,1,1],opened=new Set([1]);
for(const [tile,from,to] of [["01",1,0],["06",0,6],["16",6,1],["12",1,2],["13",1,3]]){
if(!opened.has(from)||!ends.includes(from)){fail++;return}
ends[ends.indexOf(from)]=to;
if(tile==="13"){if(ends.slice().sort().join("")==="2345"){ok++;for(let j=0;j<4;j++){let k=history.slice(0,2*(j+1)).join(",");paths[k].ok++;}}else fail++;break}
for(let p=0;p<2;p++){let legal=hands[p].filter(t=>t[0]===t[1]?ends.includes(+t[0])&&!opened.has(+t[0]):ends.some(x=>opened.has(x)&&t.includes(""+x)));
if(legal.length>1||legal.some(t=>t!=="00"&&t!=="66")){fail++;return}
history.push(legal[0]||"pass");if(legal.length){opened.add(+legal[0][0]);hands[p]=hands[p].filter(t=>t!==legal[0])}}let j=history.length/2-1;stages[j]++;let k=history.join(",");(paths[k]??={n:0,ok:0}).n++;}}
function rec(i,h){if(h.length===8){test(h);return}for(let j=i;j<=pool.length-(8-h.length);j++)rec(j+1,[...h,pool[j]])}
rec(0,[]);return {n,ok,fail,stages,paths};
}
console.log(experiment());
```

Next: include worlds where observed actions were legal but not forced, then test actual dispatcher and adaptive public policies. No live files or Actions changed.

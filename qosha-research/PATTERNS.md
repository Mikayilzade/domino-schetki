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

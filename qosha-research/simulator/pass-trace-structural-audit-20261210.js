'use strict';
// No-stock 3x9 public trace structural audit; not a legality replay.
function audit({starter,turns,playedEvents,passHistory,handSizes}){
 const fail=m=>{throw Error(m)}, ok=(b,m)=>{if(!b)fail(m)};
 const seat=x=>Number.isInteger(x)&&x>=0&&x<3;
 ok(seat(starter)&&Number.isInteger(turns)&&turns>=1,'header');
 ok(Array.isArray(handSizes)&&handSizes.length===3&&handSizes.every(n=>Number.isInteger(n)&&n>=0&&n<=9),'sizes');
 const sizes=[9,9,9], seen=new Set(), byTurn=new Map();
 const tileKey=t=>{ok(Array.isArray(t)&&t.length===2&&t.every(n=>Number.isInteger(n)&&n>=0&&n<=6),'tile');return [...t].sort((a,b)=>a-b).join('-')};
 for(const ev of playedEvents){
  ok(seat(ev.player)&&Number.isInteger(ev.turn)&&ev.turn>=-2&&ev.turn<turns&&ev.turn!==0,'play metadata');
  const turn=ev.turn===-1?0:ev.turn;
  ok(ev.player===(turn<0?starter:(starter+turn)%3),'play seat');
  ok(!byTurn.has(turn)&&Array.isArray(ev.tiles)&&ev.tiles.length>=1&&ev.tiles.length<=5,'play event');
  for(const t of ev.tiles){const k=tileKey(t);ok(!seen.has(k),'duplicate tile');seen.add(k);}
  if(turn===-2)ok(ev.tiles.length===1&&tileKey(ev.tiles[0])==='1-1','opening double');
  if(turn===0)ok(ev.tiles.length===1&&ev.tiles[0].includes(1)&&ev.tiles[0][0]!==ev.tiles[0][1],'opening followup');
  byTurn.set(turn,{...ev,kind:'play'});
 }
 ok(byTurn.has(-2),'missing opening double');
 for(const p of passHistory){
  ok(seat(p.player)&&Number.isInteger(p.turn)&&p.turn>=0&&p.turn<turns,'pass metadata');
  ok(p.player===(starter+p.turn)%3&&!byTurn.has(p.turn),'pass seat or duplicate turn');
  byTurn.set(p.turn,{...p,kind:'pass'});
 }
 for(let t=0;t<turns;t++){
  const ev=byTurn.get(t);ok(ev,'missing turn');
  if(ev.kind==='pass')ok(ev.handSizeAtPass===sizes[ev.player],'pass hand size');
  else {sizes[ev.player]-=ev.tiles.length;ok(sizes[ev.player]>=0,'negative hand size');}
 }
 ok(sizes.every((n,i)=>n===handSizes[i]),'terminal hand sizes');
 return true;
}
function run(){
 const base={starter:0,turns:5,playedEvents:[{turn:-2,player:0,tiles:[[1,1]]},{turn:-1,player:0,tiles:[[1,2]]},{turn:1,player:1,tiles:[[2,2]]},{turn:3,player:0,tiles:[[2,3]]},{turn:4,player:1,tiles:[[3,3]]}],passHistory:[{turn:2,player:2,handSizeAtPass:9}],handSizes:[7,7,9]};
 const cases={missingPlay:x=>x.playedEvents.splice(2,1),duplicatePlay:x=>x.playedEvents.push(x.playedEvents[2]),wrongSeat:x=>x.playedEvents[2].player=2,wrongTime:x=>x.playedEvents[2].turn=2,duplicateTile:x=>x.playedEvents[3].tiles=[[2,2]],missingPass:x=>x.passHistory=[],wrongPassSeat:x=>x.passHistory[0].player=1,wrongPassSize:x=>x.passHistory[0].handSizeAtPass=8,wrongTerminalSize:x=>x.handSizes[0]++,missingOpening:x=>x.playedEvents.shift(),invalidTile:x=>x.playedEvents[3].tiles=[[2,7]]};
 audit(base);const rejected={};for(const [name,mutate] of Object.entries(cases)){const x=JSON.parse(JSON.stringify(base));mutate(x);try{audit(x);throw Error('accepted mutation '+name)}catch(e){if(e.message.startsWith('accepted mutation'))throw e;rejected[name]=e.message;}}
 // A valid-looking replacement of an unplayed tile is structurally indistinguishable.
 const replacement=JSON.parse(JSON.stringify(base));replacement.playedEvents[3].tiles=[[2,4]];audit(replacement);
 return {validAccepted:2,mutationsRejected:Object.keys(rejected).length,rejected,undetectableReplacement:true};
}
module.exports={audit,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));

// Checkpoint 2026-12-10 11:51 Asia/Baku. Reference qosha-research-0.5.3 / qosa-1.0.0.
// Executed in isolated V8: {"validAccepted":2,"mutationsRejected":11,"rejected":{"missingPlay":"missing turn","duplicatePlay":"play event","wrongSeat":"play seat","wrongTime":"play seat","duplicateTile":"duplicate tile","missingPass":"missing turn","wrongPassSeat":"pass seat or duplicate turn","wrongPassSize":"pass hand size","wrongTerminalSize":"terminal hand sizes","missingOpening":"missing opening double","invalidTile":"tile"},"undetectableReplacement":true}
// Synthetic fixtures only; zero new deals, seeds, strategies or rollouts. Prior strategy subtotal 15,216; legacy 180,000 separate.
// Structural check cannot authenticate a plausible replacement tile or branch legality; no stock after opening assumed.
// Next: run this audit against actual simulator traces and integrate before pass-conditioned support; native gates still pending.

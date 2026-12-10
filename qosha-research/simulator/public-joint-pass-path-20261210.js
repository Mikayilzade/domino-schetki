'use strict';
const support=require('./pass-history-conditioned-support'), e=require('./engine'), alloc=require('./hidden-world-enumeration');
const key=e.tileKey, deck=e.createDoubleSixDeck(), canon=a=>a.slice().sort((a,b)=>a-b).join(',');
function compatible(q,hands,mode){
 let states=new Map([['1,1,1,1',[1,1,1,1]]]), opened=new Set([1]), played=new Set(['1-1']);
 const events=[...q.playedEvents.filter(x=>x.turn!==-2).map(x=>({...x,kind:'play'})),...q.passHistory.map(x=>({...x,kind:'pass'}))].sort((a,b)=>a.turn-b.turn);
 for(const ev of events){
  if(ev.kind==='play')for(const [a,b] of ev.tiles){
   const next=new Map();
   for(const ends of states.values()){
    if(a===b){if(!opened.has(a)&&ends.includes(a))next.set(canon(ends),ends);}
    else for(let i=0;i<4;i++){const n=ends[i];if(opened.has(n)&&(n===a||n===b)){const v=ends.slice();v[i]=n===a?b:a;next.set(canon(v),v);}}
   }
   states=next;played.add(key([a,b]));if(a===b)opened.add(a);
  }else{
   const hand=support.passTimeHand(hands[ev.player],ev,q.playedEvents).hand;
   const valid=ends=>!hand.some(([a,b])=>a===b?!opened.has(a)&&ends.includes(a):ends.some(n=>opened.has(n)&&(n===a||n===b)));
   const filtered=new Map([...states].filter(([k,v])=>valid(v)));
   if(!filtered.size)return false;
   if(mode==='joint')states=filtered;
  }
  if(!states.size)return false;
 }
 return true;
}
function run(start=46700000,count=500){
 const out={deals:count,positions:0,worlds:0,independent:0,joint:0,exact:0,positionsReduced:0,actualExcluded:0,finishes:0,blocks:0};
 for(let seed=start;seed<start+count;seed++){
  const r=support.simulateSeed(seed);out.finishes+=+(r.outcome.kind==='finish');out.blocks+=+(r.outcome.kind==='block');
  const q=r.eligible.at(-1);if(!q)continue;out.positions++;
  const s=q.state,f=s.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...q.playedTiles,...s.hands[f]].map(key));
  const pool=deck.filter(t=>!known.has(key(t))), worlds=alloc.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0},{maxWorlds:20000});
  let reduced=false;
  for(const w of worlds){
   const h=s.hands.slice();seats.forEach((i,j)=>h[i]=w.hiddenHands[j]);
   const i=compatible(q,h,'independent'),j=compatible(q,h,'joint');
   const x=q.passHistory.every(p=>!support.passTimeHand(h[p.player],p,q.playedEvents).hand.some(t=>p.forbiddenGlobal.includes(key(t))));
   if((x&&!j)||(j&&!i))throw Error('support nesting');
   out.worlds++;out.independent+=+i;out.joint+=+j;out.exact+=+x;reduced||=i&&!j;
  }
  out.positionsReduced+=+reduced;
  if(!compatible(q,s.hands,'joint'))throw Error('actual excluded');
 }
 return out;
}
module.exports={compatible,run};if(require.main===module)console.log(JSON.stringify(run()));

/* 2026-12-10 18:46 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0, 3x9.
Seeds 46700000..46700499; even min-hand-pips, odd fast-doubles, orbit tie-break.
Executed fetched modules in isolated V8 CommonJS adapter: {"deals":500,"positions":248,"worlds":955,"independent":659,"joint":657,"exact":642,"positionsReduced":1,"actualExcluded":0,"finishes":473,"blocks":27}.
Latest eligible snapshot per deal; exact labeled allocations; independent per-pass existential masks versus one consistent endpoint path across all passes versus recorded exact masks. No opponent-choice likelihood or final geometry constraint; support counts not calibrated probabilities. Actual allocation retained. Global-ever-open provisional; block allocation and loneZero unresolved; native gates pending. No strategy rollouts or new strategic finding; prior subtotal 15,216, legacy 180,000 separate. Next: constrain final observed endpoints and measure incremental support reduction. No live PWA or Actions changes.
*/

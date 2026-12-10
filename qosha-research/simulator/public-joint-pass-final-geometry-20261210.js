'use strict';
const support=require('./pass-history-conditioned-support'), e=require('./engine'), alloc=require('./hidden-world-enumeration');
const key=e.tileKey, deck=e.createDoubleSixDeck(), canon=a=>a.slice().sort((a,b)=>a-b).join(',');
function compatible(q,hands,mode,finalEnds=null){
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
 return finalEnds===null || states.has(canon(finalEnds));
}

function run(start=46800000,count=500){
 const out={deals:count,positions:0,worlds:0,joint:0,geometry:0,exact:0,positionsReduced:0,actualExcluded:0,finishes:0,blocks:0};
 for(let seed=start;seed<start+count;seed++){
 const r=support.simulateSeed(seed);out.finishes+=+(r.outcome.kind==='finish');out.blocks+=+(r.outcome.kind==='block');
 const q=r.eligible.at(-1);if(!q)continue;out.positions++;
 const s=q.state,f=s.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...q.playedTiles,...s.hands[f]].map(key));
 const ends=Object.values(s.branchState.branches).map(b=>b.end);
 const pool=deck.filter(t=>!known.has(key(t))),worlds=alloc.enumerateAllocations({pool,hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0},{maxWorlds:20000});
 let reduced=false;
 for(const w of worlds){
 const h=s.hands.slice();seats.forEach((i,j)=>h[i]=w.hiddenHands[j]);
 const j=compatible(q,h,'joint'),g=compatible(q,h,'joint',ends);
 const x=q.passHistory.every(p=>!support.passTimeHand(h[p.player],p,q.playedEvents).hand.some(t=>p.forbiddenGlobal.includes(key(t))));
 if((x&&!g)||(g&&!j))throw Error('support nesting '+seed);
 out.worlds++;out.joint+=+j;out.geometry+=+g;out.exact+=+x;reduced||=j&&!g;
 }
 out.positionsReduced+=+reduced;
 if(!compatible(q,s.hands,'joint',ends))throw Error('actual excluded '+seed);
 }
 return out;
}
module.exports={compatible,run};if(require.main===module)console.log(JSON.stringify(run()));

/* 2026-12-10 19:50 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0; 3x9.
Seeds 46800000..46800499; even min-hand-pips, odd fast-doubles, orbit tie-break.
Executed in isolated V8 CommonJS adapter: {"deals":500,"positions":263,"worlds":982,"joint":687,"geometry":665,"exact":665,"positionsReduced":15,"actualExcluded":0,"finishes":470,"blocks":30}.
Source blobs: {"engine":"82e5bd544a57683d5b4f7812beb2d4abf80da894","initializer":"2fad29e516454580ec9a06115354e9866f3096e6","turn-dispatcher":"55b0bcf3f1653c64b4e06bc95d7e917a480562a0","turn-kernel":"94657896e1f8e471ceb2e9a65d1842b6102dff18","round-driver":"fbaad78865adbddde1ea6651e6a501dc0bde3203","hidden-world-enumeration":"9227b23653cf34e56d93f442a692f52c60b33039","pass-history-conditioned-support":"3355d3294c6fca8c586efada4487b3ba748a8749","public-joint-pass-path-20261210":"59532be372da409aaeca2a447bd8150e80cf780d"}.
Latest eligible snapshot, exact labeled allocations, global-ever-open; final observed endpoint multiset added to joint pass path. Exact recorded masks are lower bound; no choice likelihood. Actual world retained. No strategy rollouts; prior subtotal 15,216, legacy 180,000 separate. Native gates not executed; branch unlock, block allocation, loneZero provisional. Next: compare posterior candidate moves with/without endpoint constraint on matched actual worlds. No live PWA or Actions changes.
*/

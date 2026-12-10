'use strict';
const e=require('./engine'), support=require('./pass-history-conditioned-support'), alloc=require('./hidden-world-enumeration'), rd=require('./round-driver'), d=require('./turn-dispatcher'), strategy=require('./strategy-runner'), geometry=require('./public-joint-pass-final-geometry-20261210');
function run(start=46900000,count=500){
 const out={start,count,positions:0,reduced:0,changed:0,rollouts:0,finishes:0,blocks:0,worlds:0,joint:0,geometry:0,rows:[],sums:[[0,0,0,0,0],[0,0,0,0,0]],discordant:[0,0]};
 for(let seed=start;seed<start+count;seed++){
 const r=support.simulateSeed(seed);out.finishes+=+(r.outcome.kind==='finish');out.blocks+=+(r.outcome.kind==='block');
 const q=r.eligible.at(-1);if(!q)continue;
 const s=q.state,f=s.currentPlayer,seats=[(f+1)%3,(f+2)%3],known=new Set([...q.playedTiles,...s.hands[f]].map(e.tileKey)),ends=Object.values(s.branchState.branches).map(b=>b.end);
 const opts=d.turnOptions(s.branchState,s.openingState,s.hands[f],s.stock),groups=new Map();
 for(const a of opts.actions)groups.set(strategy.orbitKey(a,s),a);
 const actions=[...groups.keys()].sort().map(k=>groups.get(k));if(actions.length<2)continue;
 const worlds=alloc.enumerateAllocations({pool:e.createDoubleSixDeck().filter(t=>!known.has(e.tileKey(t))),hiddenHandSizes:seats.map(i=>s.hands[i].length),stockSize:0},{maxWorlds:20000});
 const actual=alloc.allocationFingerprint({hiddenHands:seats.map(i=>s.hands[i]),stock:[]});
 const j=[],g=[];let actualIndex=-1;
 const hands=worlds.map((w,i)=>{const h=s.hands.slice();seats.forEach((p,k)=>h[p]=w.hiddenHands[k]);if(alloc.allocationFingerprint(w)===actual)actualIndex=i;if(geometry.compatible(q,h,'joint'))j.push(i);if(geometry.compatible(q,h,'joint',ends))g.push(i);return h;});
 if(!g.includes(actualIndex)||g.some(i=>!j.includes(i)))throw Error('support '+seed);
 out.positions++;out.worlds+=worlds.length;out.joint+=j.length;out.geometry+=g.length;out.reduced+=+(j.length!==g.length);
 const cache=new Map();
 function evalOne(a,i){const k=a+':'+i;if(cache.has(k))return cache.get(k);const st=rd.cloneRoundState(s);st.hands=hands[i].map(h=>h.map(t=>t.slice()));let next=rd.stepRound(st,()=>actions[a]);next=rd.runRound(next,(o,z)=>strategy.chooseBy(z.currentPlayer===seats[0]?'fast-doubles-orbit-v1':'min-hand-pips-orbit-v1',o,{seed,state:z}));const win=next.outcome.kind==='finish'&&next.outcome.playerIndex===f;const v=[+win,e.pipSum(next.hands[f]),+(next.outcome.kind==='finish'&&!win&&next.outcome.minus<0),next.turns-s.turns,+(next.outcome.kind==='block')];cache.set(k,v);out.rollouts++;return v;}
 function pick(indices){let best=-1,bw=-1,bp=Infinity;for(let a=0;a<actions.length;a++){let w=0,p=0;for(const i of indices){const v=evalOne(a,i);w+=v[0];p+=v[1];}if(w>bw||(w===bw&&p<bp)){best=a;bw=w;bp=p;}}return best;}
 const picks=[pick(j),pick(g)],v=picks.map(a=>evalOne(a,actualIndex));out.changed+=+(picks[0]!==picks[1]);v.forEach((x,i)=>x.forEach((n,k)=>out.sums[i][k]+=n));out.discordant[0]+=+(v[0][0]>v[1][0]);out.discordant[1]+=+(v[1][0]>v[0][0]);if(j.length!==g.length)out.rows.push({seed,j:j.length,g:g.length,picks,v});
 }
 return out;
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));
/* 2026-12-10 20:52 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0; 3x9. Fresh seeds, even min-hand-pips odd fast-doubles generation. Exact joint pass support versus joint plus final endpoint multiset; identical continuation policies, actual world evaluation, no choice likelihood. Isolated V8 CommonJS adapter, not native gates. Results: {"start":46900000,"count":500,"positions":184,"reduced":1,"changed":0,"rollouts":1277,"finishes":482,"blocks":18,"worlds":729,"joint":542,"geometry":541,"rows":[{"seed":46900056,"j":2,"g":1,"picks":[0,0],"v":[[1,0,0,1,0],[1,0,0,1,0]]}],"sums":[[102,350,3,459,4],[102,350,3,459,4]],"discordant":[0,0]}. Sums columns finish win, remaining pips, opponent minus risk, remaining turns, block. Blocks not wins; actual world included in support; branch unlock, block allocation, loneZero provisional. No new tournament; subtotal 15216, legacy 180000 separate. Next: target earlier positions with more hidden stones and measure endpoint information gain on matched bounded samples. No PWA or Actions changes. */

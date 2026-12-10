'use strict';
const e=require('./engine'), support=require('./pass-history-conditioned-support-early-20261210'), alloc=require('./hidden-world-enumeration'), rd=require('./round-driver'), d=require('./turn-dispatcher'), strategy=require('./strategy-runner'), geometry=require('./public-joint-pass-final-geometry-20261210');
function run(start=47000000,count=150){
 const out={start,count,positions:0,reduced:0,changed:0,rollouts:0,finishes:0,blocks:0,worlds:0,joint:0,geometry:0,rows:[],sums:[[0,0,0,0,0],[0,0,0,0,0]],discordant:[0,0]};
 for(let seed=start;seed<start+count;seed++){
 const r=support.simulateSeed(seed);out.finishes+=+(r.outcome.kind==='finish');out.blocks+=+(r.outcome.kind==='block');
 const q=r.eligible.find(q=>q.state.hands[(q.state.currentPlayer+1)%3].length+q.state.hands[(q.state.currentPlayer+2)%3].length>=7);if(!q)continue;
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
 const sample=(indices)=>indices.map(i=>[e.mixSeed32((seed^Math.imul(i+1,0x9e3779b9))>>>0),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,32).map(x=>x[1]);
 const sampled=sample(j);const gs=sample(g);
 function evalOne(a,i){const k=a+':'+i;if(cache.has(k))return cache.get(k);const st=rd.cloneRoundState(s);st.hands=hands[i].map(h=>h.map(t=>t.slice()));let next=rd.stepRound(st,()=>actions[a]);next=rd.runRound(next,(o,z)=>strategy.chooseBy(z.currentPlayer===seats[0]?'fast-doubles-orbit-v1':'min-hand-pips-orbit-v1',o,{seed,state:z}));const win=next.outcome.kind==='finish'&&next.outcome.playerIndex===f;const v=[+win,e.pipSum(next.hands[f]),+(next.outcome.kind==='finish'&&!win&&next.outcome.minus<0),next.turns-s.turns,+(next.outcome.kind==='block')];cache.set(k,v);out.rollouts++;return v;}
 function pick(indices){let best=-1,bw=-1,bp=Infinity;for(let a=0;a<actions.length;a++){let w=0,p=0;for(const i of indices){const v=evalOne(a,i);w+=v[0];p+=v[1];}if(w>bw||(w===bw&&p<bp)){best=a;bw=w;bp=p;}}return best;}
 const picks=[pick(sampled),pick(gs)],v=picks.map(a=>evalOne(a,actualIndex));out.changed+=+(picks[0]!==picks[1]);v.forEach((x,i)=>x.forEach((n,k)=>out.sums[i][k]+=n));out.discordant[0]+=+(v[0][0]>v[1][0]);out.discordant[1]+=+(v[1][0]>v[0][0]);if(j.length!==g.length||picks[0]!==picks[1])out.rows.push({seed,j:j.length,g:g.length,picks,v});
 }
 return out;
}
module.exports={run};if(require.main===module)console.log(JSON.stringify(run()));

/* 2026-12-10 21:46 Asia/Baku; qosha-research-0.5.3 / recovered qosa-1.0.0; 3x9. Isolated V8 adapter. Earliest eligible position with >=7 hidden tiles and <=6 per opponent, prior opponent pass, >=2 action orbits. Exact support filtering, then common deterministic hash ranking capped at 32 worlds per arm; actual world evaluated separately, may be in sample. Same continuation as previous run. Results: {"start":47000000,"count":150,"positions":54,"reduced":1,"changed":0,"rollouts":5681,"finishes":140,"blocks":10,"worlds":23331,"joint":8887,"geometry":8881,"rows":[{"seed":47000119,"j":11,"g":5,"picks":[0,0],"v":[[0,6,0,8,0],[0,6,0,8,0]]}],"sums":[[35,97,6,646,0],[35,97,6,646,0]],"discordant":[0,0]}. Sums: finish wins, pips, opponent minus risk, turns, blocks. No native gate or physical validation; global-ever-open provisional, block scoring and loneZero unresolved. No new tournament; prior strategy subtotal 15216, legacy separate. Next: replicate on disjoint seeds with larger cap and quantify sampling sensitivity. */

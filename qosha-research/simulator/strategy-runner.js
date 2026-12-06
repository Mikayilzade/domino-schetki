'use strict';
const e=require('./engine');
const r=require('./round-driver');
const init=require('./initializer');

const BUILTIN_STRATEGIES=['random-legal','min-hand-pips','fast-doubles','moderate-double-hold','closed-branch-control'];

function tilesFor(action){return action.type==='single'?[action.tile]:(action.tiles||[]);}
function removedPips(action){return e.pipSum(tilesFor(action));}
function removedDoubles(action){return tilesFor(action).filter(t=>t[0]===t[1]).length;}
function stableKey(action){return `${action.type}:${(action.numbers||[]).join(',')}:${action.side||''}:${action.to??''}:${e.tileKey(action.tile||[0,0])}`;}

// Opt-in hand-order invariant random policy; legacy random-legal is unchanged.
function canonicalRandomKey(a){
  return JSON.stringify([a.type,a.side??null,a.to??null,a.tile??null,a.numbers??[],a.tiles??[]]);
}
function canonicalRandomActions(actions){
  const keyed=actions.map(a=>[canonicalRandomKey(a),a]);
  keyed.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
  for(let i=1;i<keyed.length;i++)if(keyed[i-1][0]===keyed[i][0])throw new Error('duplicate canonical random action key');
  return keyed.map(x=>x[1]);
}


/** Opt-in branch-orbit policy, weighted by labeled legal action multiplicity. */
function orbitKey(a,state){
  const b=a.side==null?null:state.branchState.branches[a.side];
  if(a.side!=null&&!b)throw new Error('unknown action side');
  return JSON.stringify([a.type,b?[b.active,b.end]:null,a.from??null,a.to??null,a.tile??null,a.numbers??[],a.tiles??[]]);
}
function orbitRandomAction(opts,state,ctx={}){
  const groups=new Map();
  for(const a of opts.actions){const k=orbitKey(a,state);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(a);}
  const n=opts.actions.length;if(!n)throw new Error('empty actions');
  const limit=Math.floor(0x100000000/n)*n;
  const base=(ctx.seed ^ Math.imul((ctx.rotation||0)+1,0x9e3779b9) ^ Math.imul((state.turns||0)+1,0x85ebca6b) ^ Math.imul((state.currentPlayer||0)+1,0xc2b2ae35) ^ (ctx.salt||0))>>>0;
  let h,i=0;do{h=e.mixSeed32((base+i++)>>>0);}while(h>=limit);
  let index=h%n;
  for(const k of [...groups.keys()].sort()){const g=groups.get(k);if(index<g.length)return g[index];index-=g.length;}
  throw new Error('orbit index out of bounds');
}

function chooseBy(name,opts,ctx={}){
  if(name.endsWith('-orbit-v1')){
    const base=name.slice(0,-9);
    if(!BUILTIN_STRATEGIES.includes(base)||base==='random-legal')throw new Error('unknown orbit strategy '+name);
    const originals=[...opts.actions].sort((a,b)=>orbitKey(a,ctx.state).localeCompare(orbitKey(b,ctx.state)));
    const proxies=originals.map(a=>({...a,side:undefined}));
    const selected=chooseBy(base,{...opts,actions:proxies},ctx);
    return originals[proxies.indexOf(selected)];
  }
  if(name==='random-legal-orbit-weighted-v1')return orbitRandomAction(opts,ctx.state,ctx);
  const actions=name==='random-legal-canonical-v1'?canonicalRandomActions(opts.actions):opts.actions;
  if(name==='random-legal'||name==='random-legal-canonical-v1'){
    const salt=ctx.salt||0;
    const h=e.mixSeed32((ctx.seed ^ Math.imul((ctx.rotation||0)+1,0x9e3779b9) ^ Math.imul((ctx.turns||0)+1,0x85ebca6b) ^ Math.imul((ctx.player||0)+1,0xc2b2ae35) ^ salt)>>>0);
    return actions[h%actions.length];
  }
  return [...actions].sort((a,b)=>{
    const finishA=a.type==='mixed-finish'?1:0,finishB=b.type==='mixed-finish'?1:0;
    if(finishA!==finishB)return finishB-finishA;
    if(name==='fast-doubles'){
      const d=removedDoubles(b)-removedDoubles(a);if(d)return d;
      const p=removedPips(b)-removedPips(a);if(p)return p;
    }else if(name==='min-hand-pips'){
      const p=removedPips(b)-removedPips(a);if(p)return p;
    }else if(name==='moderate-double-hold'){
      const n=opts.hand.length;
      const sa=removedPips(a)-(n>4?3*removedDoubles(a):0);
      const sb=removedPips(b)-(n>4?3*removedDoubles(b):0);
      if(sa!==sb)return sb-sa;
    }else if(name==='closed-branch-control'){
      const oa=a.type==='double-sequence'?(a.numbers||[]).length:0;
      const ob=b.type==='double-sequence'?(b.numbers||[]).length:0;
      if(oa!==ob)return oa-ob;
      const p=removedPips(b)-removedPips(a);if(p)return p;
    }else throw new Error('unknown strategy '+name);
    return stableKey(a).localeCompare(stableKey(b));
  })[0];
}
function median(xs){const a=[...xs].sort((x,y)=>x-y),n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2;}

function runTournament({strategies,startSeed=0,count=1000,maxTurns=200,salt=0}){
  if(!Array.isArray(strategies)||strategies.length!==3)throw new Error('exactly 3 strategies required');
  const summary={engine:'qosa-research-0.5.3',startSeed,count,maxTurns,seeds:`${startSeed}..${startSeed+count-1}`,strategies:[...strategies],rounds:0,finishes:0,blocks:0,unresolved:0,turnTotal:0,openingPolicy:'initializer default; same deal/opening across rotations',blockWinnerPolicy:'not assigned',byStrategy:{}};
  for(const s of strategies)summary.byStrategy[s]={appearances:0,finishWins:0,finalPips:[],choicePoints:0,actions:0,actionTypes:{single:0,'double-sequence':0,'mixed-finish':0},minusWins:{'0':0,'-10':0,'-20':0,'-30':0,'-40':0}};
  for(let seed=startSeed;seed<startSeed+count;seed++){
    const base=init.initializeThreePlayerRound({seed,isFirstRound:false,previousWinnerIndex:seed%3});
    if(base.kind!=='ready'){summary.unresolved++;continue;}
    for(let rotation=0;rotation<3;rotation++){
      const seatStrategy=[0,1,2].map(seat=>strategies[(seat+rotation)%3]);
      const chooser=(opts,state)=>{
        const name=seatStrategy[state.currentPlayer],m=summary.byStrategy[name];
        m.actions++;if(opts.actions.length>1)m.choicePoints++;
        const action=chooseBy(name,opts,{seed,rotation,turns:state.turns,player:state.currentPlayer,salt,state});
        m.actionTypes[action.type]=(m.actionTypes[action.type]||0)+1;
        return action;
      };
      const out=r.runRound(base,chooser,{maxTurns});
      summary.rounds++;summary.turnTotal+=out.turns;
      if(out.outcome.kind==='finish'){
        summary.finishes++;
        const name=seatStrategy[out.outcome.playerIndex],m=summary.byStrategy[name];
        m.finishWins++;
        const k=String(out.outcome.minus||0);m.minusWins[k]=(m.minusWins[k]||0)+1;
      }else if(out.outcome.kind==='block')summary.blocks++;
      else summary.unresolved++;
      for(let seat=0;seat<3;seat++){
        const m=summary.byStrategy[seatStrategy[seat]];
        m.appearances++;m.finalPips.push(e.pipSum(out.hands[seat]));
      }
    }
  }
  summary.meanTurns=summary.rounds?summary.turnTotal/summary.rounds:null;
  for(const name of strategies){
    const m=summary.byStrategy[name];
    m.finishWinRate=m.appearances?m.finishWins/m.appearances:null;
    m.meanFinalPips=m.finalPips.length?m.finalPips.reduce((a,b)=>a+b,0)/m.finalPips.length:null;
    m.medianFinalPips=m.finalPips.length?median(m.finalPips):null;
    m.choiceRate=m.actions?m.choicePoints/m.actions:null;
    delete m.finalPips;
  }
  return summary;
}
function runMatchedBaseline(opts={}){return runTournament({...opts,strategies:['random-legal','min-hand-pips','fast-doubles']});}
if(require.main===module){const count=Number(process.argv[2]||1000);console.log(JSON.stringify(runMatchedBaseline({count}),null,2));}
module.exports={orbitKey,orbitRandomAction,canonicalRandomKey,canonicalRandomActions,BUILTIN_STRATEGIES,chooseBy,runTournament,runMatchedBaseline};

// Validation 2026-12-06 04:51 Asia/Baku; engine 0.5.3 / qosa-1.0.0.
// 200 subsequent-round deals, seeds 36900000..36900199, previousWinnerIndex=seed%3.
// Original vs reversed hands, all seats same policy, 200-turn cap, 800 rollouts
// (400 canonical, 400 legacy). Terminal outcome/turns/sorted seat hands compared.
// Actual fetched CommonJS modules in isolated V8, not native Node: {"decisions":8810,"mismatch":0,"legacyMismatch":200,"blocks":9,"minus":{"0":187,"-10":13},"turns":4959,"duplicateRejected":true}.
// No new tournament cohort; subtotal 15216, legacy 180000 separate. Branch labels
// still enter the key; branch unlock, block allocation and loneZero provisional.
// Next: native regression and branch-orbit distribution test; no rule changes.

// 2026-12-06 08:48 Asia/Baku: orbit-weighted-v1 regression, engine 0.5.3 / qosa-1.0.0.
// Seeds 37300000..37300059, 60 subsequent-round 3x9 deals, previousWinnerIndex=seed%3.
// All 24 branch permutations crossed with original/reversed hands; all seats new policy.
// Isolated V8 execution of six fetched modules, not native gate: {"rollouts":2880,"comparisons":2820,"decisions":62976,"blocks":2,"minus":{"0":56,"-10":4},"meanPips":6.555555555555555,"medianPips":5,"meanTurns":24.466666666666665}.
// Full quotient trajectories matched; no labeled equivariance claim. Rejection removes
// direct modulo truncation for uniform input; deterministic hash stream is not proven independent.
// Legacy policies unchanged; opt-in only. No tournament or hidden-world additions; subtotal
// 15216, legacy 180000 separate. Branch unlock, block allocation, loneZero provisional.
// Next: native gate and matched-seat comparison against legacy and min-hand-pips.

// 2026-12-06 13:50 Asia/Baku: opt-in deterministic orbit tie-break integration.
// 20 subsequent-round seeds 37800000..37800019, previousWinnerIndex=seed%3.
// All 24 branch permutations x both hand orders, four all-seat policies, cap 200.
// Isolated V8 actual modules (not native gates): {"min-hand-pips":{"runs":960,"comparisons":940,"mismatch":0,"decisions":20736,"blocks":1,"minus":{"0":17,"-10":3},"pips":246,"turns":477},"fast-doubles":{"runs":960,"comparisons":940,"mismatch":0,"decisions":21504,"blocks":1,"minus":{"0":19,"-10":1},"pips":184,"turns":480},"moderate-double-hold":{"runs":960,"comparisons":940,"mismatch":0,"decisions":20736,"blocks":0,"minus":{"0":19,"-10":1},"pips":237,"turns":498},"closed-branch-control":{"runs":960,"comparisons":940,"mismatch":0,"decisions":21552,"blocks":0,"minus":{"0":16,"-10":4},"pips":281,"turns":522}}.
// Full quotient trajectory signature: current player, turns, passes, outcome, sorted seat hands,
// stock, openedNumbers, branch active/end multiset. No labeled equivariance claim.
// No new strategic cohort; subtotal 15216, legacy 180000 separate. Branch unlock,
// block allocation and loneZero provisional. Next: persist regression and paired comparisons
// after native validation. No live PWA or Actions changes.

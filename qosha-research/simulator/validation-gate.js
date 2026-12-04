'use strict';
// Research-only executable validation gate. Run from any working directory:
// node qosha-research/simulator/validation-gate.js
// Does not modify live scoreboard or launch GitHub Actions.
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const crypto=require('node:crypto');
const root=__dirname;
const fs=require('node:fs');
// Hash the entire research simulator source, not only individual test entrypoints.
// A test can pass against a changed engine while its own test-file hash stays identical.
// Recursively bind every executable JS and JSON simulator input. Fail closed
// on symlinks: following them could hash content outside the research tree.
function sourcePaths(dir, prefix='') {
  const out=[];
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    const rel=prefix ? prefix+'/'+entry.name : entry.name;
    if(entry.isSymbolicLink()) throw new Error('Symlink in simulator input tree: '+rel);
    if(entry.isDirectory()) out.push(...sourcePaths(path.join(dir,entry.name),rel));
    else if(entry.isFile() && /\.(?:js|cjs|json)$/.test(entry.name)) out.push(rel);
  }
  return out.sort();
}
const sourceFiles=sourcePaths(root);
// Fail closed if a future matcher regression silently hashes an empty or
// partial manifest. Replay equality alone cannot detect two empty manifests.
const mustHash=['validation-gate.js','validation-fingerprint-replay-test.js',
  'validation-checkout-preflight.js','round-driver.js','initializer.js'];
const absent=mustHash.filter(n=>!sourceFiles.includes(n));
if(absent.length) throw new Error('Incomplete simulator source manifest: '+absent.join(', '));
if(sourceFiles.length<17) throw new Error('Suspiciously small simulator source manifest: '+sourceFiles.length);
const sourceHashes=Object.fromEntries(sourceFiles.map(n=>[n,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,n))).digest('hex')]));
const sourceManifestSha256=crypto.createHash('sha256').update(JSON.stringify(sourceHashes)).digest('hex');
// Rules and experiment contracts affect the interpretation of a green gate.
// Include them separately so a documentation/rules revision cannot be silently
// associated with a validation report generated against earlier assumptions.
// RESULTS.md is an append-only output log, not an input rule contract. Hashing it
// makes otherwise identical reruns differ after every research checkpoint.
const contractNames=['README.md','RULES.md','EXPERIMENTS.md'];
const contractHashes=Object.fromEntries(contractNames.map(n=>[n,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'..',n))).digest('hex')]));
const contractManifestSha256=crypto.createHash('sha256').update(JSON.stringify(contractHashes)).digest('hex');
const suites=[
  'seed-deal-regression.js',
  'five-player-deal-regression.js',
  'four-branch-lock-kernel-test.js',
  'draw-enabled-action-contract-test.js',
  'mixed-finish-exhaustive-contract-test.js',
  'opening-stock-regression.js',
  'specific-double-starter-test.js',
  'score-minus-regression.js',
  'block-boundary-regression.js',
  'pure-scoring-exhaustive-test.js',
  'illegal-action-regression.js',
  'hand-order-regression.js',
  'terminal-minus-integration-test.js',
  'branch-permutation-regression.js',
  'round-conservation-v2.js',
  'initializer-redeal-conservation-audit-test.js',
  'redeal-full-round-audit-test.js'
];
// A green suite gate must also mean that the checkout passed static completeness,
// syntax and local dependency checks. This is a separate prerequisite, not an
// eighteenth gameplay suite; preserve its raw diagnostic report.
const preflightRun=spawnSync(process.execPath,[path.join(root,'validation-checkout-preflight.js')],
  {encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024});
let preflightPayload=null;
try { preflightPayload=JSON.parse(preflightRun.stdout||''); } catch {}
const preflight={passed:preflightRun.status===0&&preflightPayload?.passed===true,
  exitCode:preflightRun.status,signal:preflightRun.signal||null,
  spawnError:preflightRun.error?{code:preflightRun.error.code||null,message:preflightRun.error.message}:null,
  summary:preflightPayload,stderr:(preflightRun.stderr||'').slice(-4000),
  stdoutParseError:!preflightPayload?(preflightRun.stdout||'').slice(-1000):null};
const results=[];
for(const name of suites){
  // Fail closed like the Monte Carlo gate: do not execute suites when the
  // checkout preflight has rejected missing, malformed or unsafe dependencies.
  if(!preflight.passed){
    results.push({suite:name,suiteSha256:null,passed:false,skipped:true,
      exitCode:null,signal:null,spawnError:null,summary:null,stderr:'',
      stdoutParseError:null,validationError:'checkout preflight failed'});
    continue;
  }
  const p=path.join(root,name);
  // A missing suite is a failed validation, not a fatal exception that erases
  // all earlier suite results and prevents emitting a machine-readable report.
  if(!fs.existsSync(p)){
    results.push({suite:name,suiteSha256:null,passed:false,exitCode:null,signal:null,
      spawnError:{code:'ENOENT',message:'validation suite file is missing'},
      summary:null,stderr:'',stdoutParseError:null});
    continue;
  }
  const suiteSha256=crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
  const run=spawnSync(process.execPath,[p],{encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024});
  let payload=null;
  if(run.status===0){try{payload=JSON.parse(run.stdout)}catch{}}
  const ok=run.status===0&&payload?.passed===true;
  // Reject a successful exit that reports no meaningful coverage. Each suite
  // has its own contract; do not infer validation from a generic "passed" flag.
  const coverage={
    'four-branch-lock-kernel-test.js': p=>p.fullSequences===24&&p.minus===-40&&typeof p.scope==='string',
    'draw-enabled-action-contract-test.js': p=>p.assertions>=6&&p.deals===0&&Array.isArray(p.fixtures)&&p.fixtures.length===7,
    'mixed-finish-exhaustive-contract-test.js': p=>p.mixedFinishPermutations===33&&p.scoreFloorPairs===408&&p.negativeFixtures===3&&p.doubleCounts?.join(',')==='1,2,3,4'&&p.assertions>0,
    'five-player-deal-regression.js': p=>p.schema==='qosha-five-player-deal-regression/v1'&&p.deals===1024&&p.seeds?.[0]===23000000&&p.seeds?.[1]===23001023&&p.players===5&&p.handSize===5&&p.stockSize===3&&p.uniqueDeals>1000&&p.stockOpening>=0,
    'seed-deal-regression.js': p=>p.schema==='qosha-seed-deal-regression/v1'&&p.deals===1024&&p.seeds?.[0]===22000000&&p.seeds?.[1]===22001023&&p.uniqueDeals>1000&&p.stockOpening>=0,
    'specific-double-starter-test.js': p=>p.schema==='qosha-specific-double-starter-regression/v1'&&p.deals===0&&p.fixtures===1&&p.previousWinnerIndex===1&&p.actualStarter===1&&p.stockOpening===true&&p.rawHandOwnsOpening===false,
    'opening-stock-regression.js': p=>p.firstRoundRedeal===true&&p.missingWinnerUnresolved===true&&p.previousWinnerCases?.length===3,
    'pure-scoring-exhaustive-test.js': p=>p.schema==='qosha-pure-scoring-exhaustive/v1'&&p.deals===0&&p.minusCases===98&&p.nonDoubleCases===7609&&p.floorCases===11211,
    'block-boundary-regression.js': p=>p.schema==='qosha-block-boundary-regression/v1'&&p.deals===0&&p.checks===41&&p.playersChecked?.join(',')==='3,5'&&p.blockWinner==='unassigned',
    'score-minus-regression.js': p=>p.minusCases>=8&&p.floorCases>=4&&p.terminalCases>=3&&[-10,-20,-30,-40].every(n=>p.minusValues?.includes(n)),
    'illegal-action-regression.js': p=>p.negativeCases>=8&&p.positiveControls>=1,
    'hand-order-regression.js': p=>p.fixtures>=3&&p.comparisons>0&&p.transitions>0,
    'terminal-minus-integration-test.js': p=>p.terminalFixtures>=5&&p.verifiedTerminalActions>=5&&p.nonTerminalPrefixFixtures>=1&&[-10,-20,-30,-40].every(n=>p.minusValues?.includes(n)),
    'branch-permutation-regression.js': p=>p.fixtures>=4&&p.permutations===96&&p.actionTransitions>0&&p.coverageVerified===true,
    'round-conservation-v2.js': p=>p.schema==='qosha-round-conservation/v2'&&p.uniqueAcceptedSeeds===1000&&p.uniqueAllocations===1000&&Number.isInteger(p.redeals)&&p.redeals>=0&&p.attemptSeeds?.[0]===21000000&&p.attemptSeeds?.[1]===21000999+p.redeals&&p.deals===1000&&p.stockFixtures>=3&&Array.isArray(p.seeds)&&p.seeds[0]===21000000&&p.seeds[1]===21000999&&Number.isInteger(p.blocks)&&p.blocks>=0&&p.blocks<=p.deals&&Number.isFinite(p.meanTurns)&&p.meanTurns>0&&p.meanTurns<=200,
    'initializer-redeal-conservation-audit-test.js': p=>p.seedDraws===24&&p.uniqueAllocations===24&&p.previousWinnerInitializations===72&&p.assertions>0,
    'redeal-full-round-audit-test.js': p=>p.rounds===24&&p.transitions>0&&p.inventorySnapshots===p.transitions+p.rounds&&p.assertions>0
  };
  if(ok&&!coverage[name]?.(payload)){
    payload.passed=false;
    payload.validationError='suite coverage contract not satisfied';
  }
  results.push({suite:name,suiteSha256,passed:ok&&payload?.passed===true,exitCode:run.status,signal:run.signal||null,
    spawnError:run.error?{code:run.error.code||null,message:run.error.message}:null,
    summary:payload,stderr:(run.stderr||'').slice(-4000),
    stdoutParseError:run.status===0&&!payload?(run.stdout||'').slice(-1000):null});
}
const report={schema:'qosha-validation-gate/v1',executedAt:new Date().toISOString(),nodeVersion:process.version,engine:'qosha-research-0.5.3',
 rules:'recovered qosa-1.0.0 / 3x9 / provisional branch semantics',
 seedSet:'21000000..21000999 policy seeds for conservation v2; monotonic deal attempts reported by suite; opening stock seed selected by deterministic search',
 strategies:['deterministic seeded legal-action selection for invariant smoke only'],
 sourceManifestSha256,sourceHashes,contractManifestSha256,contractHashes,preflight,suites:results,passed:preflight.passed&&results.every(x=>x.passed),
 dealsExecuted:(results.find(x=>x.suite==='round-conservation-v2.js')?.passed===true ? results.find(x=>x.suite==='round-conservation-v2.js').summary.deals : 0),
 verifiedSuites:results.filter(x=>x.passed).length,
 failedSuites:results.filter(x=>!x.passed).map(x=>({suite:x.suite,exitCode:x.exitCode,signal:x.signal,spawnError:x.spawnError,validationError:x.summary?.validationError||null})),
 reportSha256:null};
// Bind the report fingerprint to both executable sources and rule contracts,
// not just suite outputs. Exclude the fingerprint itself to avoid recursion.
// Stable evidence identity: unlike reportSha256 this deliberately excludes wall-clock
// time and Node version, allowing byte-identical results to be compared across runs.
// It does not imply the physical rules are independently authenticated.
report.validationFingerprintSha256=crypto.createHash('sha256').update(JSON.stringify({
  schema:report.schema,engine:report.engine,rules:report.rules,seedSet:report.seedSet,
  strategies:report.strategies,sourceManifestSha256,contractManifestSha256,preflight:{passed:preflight.passed,exitCode:preflight.exitCode,signal:preflight.signal,spawnErrorCode:preflight.spawnError?.code||null,summary:preflight.summary},
  // Host-specific diagnostics (stderr, absolute spawn paths, Node version) stay
  // in the full report but not in cross-host evidence identity.
  suites:results.map(({suite,suiteSha256,passed,exitCode,signal,spawnError,summary})=>
    ({suite,suiteSha256,passed,exitCode,signal,spawnErrorCode:spawnError?.code||null,summary}))
})).digest('hex');
report.reportSha256=crypto.createHash('sha256').update(JSON.stringify(report)).digest('hex');
console.log(JSON.stringify(report,null,2));
if(!report.passed)process.exitCode=1;

// 2026-12-05 02:54 Asia/Baku checkpoint: qosha-research-0.5.3 / recovered qosa-1.0.0.
// Conservation v2 replaces v1 in the 17-suite gate; old source retained for replay.
// Coverage predicate checked in isolated V8: 6/6 positive/negative cases, including
// rejection of duplicate accepted seeds, duplicate allocations and inconsistent retry range.
// No new deals or strategy rollouts; previous v2 1000-deal replay remains separate.
// Recent strategy subtotal 15216; legacy 180000 separate. No new strategic finding.
// Native full gate not executed; branch unlock, block allocation and loneZero provisional.
// Next: native SHA-verified checkout, preflight and both gates/fingerprint replays.

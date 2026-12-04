'use strict';
// Opt-in ordered stock support. Existing unordered fingerprints remain unchanged.
const a=require('./hidden-world-enumeration');
const e=require('./engine');
function factorial(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;}
function countOrdered(spec){return a.countAllocations(spec)*factorial(spec.stockSize??0);}
function* permutations(xs){if(!xs.length){yield [];return;}for(let i=0;i<xs.length;i++)for(const tail of permutations(xs.filter((_,j)=>j!==i)))yield [xs[i],...tail];}
const clone=t=>Array.isArray(t)?t.slice():t;
function* iterateOrdered(spec){for(const w of a.iterateAllocations(spec))for(const stock of permutations(w.stock))yield {hiddenHands:w.hiddenHands.map(h=>h.map(clone)),stock:stock.map(clone)};}
function enumerateOrdered(spec,{maxWorlds=100000}={}){if(!Number.isSafeInteger(maxWorlds)||maxWorlds<0)throw Error('invalid maxWorlds');if(countOrdered(spec)>BigInt(maxWorlds))throw Error('ordered support exceeds maxWorlds');return [...iterateOrdered(spec)];}
function orderedFingerprint(w){const key=t=>Array.isArray(t)?e.tileKey(t):String(t);return JSON.stringify([w.hiddenHands.map(h=>h.map(key).sort()),w.stock.map(key)]);}
function selfTest(){let checks=0;const ok=(v)=>{checks++;if(!v)throw Error('ordered support contract '+checks);};const rows=[];for(const sizes of [[3,3,0],[2,3,1],[2,2,2],[1,2,3],[0,0,6]]){const spec={pool:e.createDoubleSixDeck().slice(0,6),hiddenHandSizes:sizes.slice(0,2),stockSize:sizes[2]};const ws=enumerateOrdered(spec);ok(BigInt(ws.length)===countOrdered(spec));ok(new Set(ws.map(orderedFingerprint)).size===ws.length);const counts=Array.from({length:sizes[2]},(_,i)=>ws.filter(w=>e.tileKey(w.stock[i])==='0-0').length);for(const c of counts)ok(c===ws.length/6);const before=orderedFingerprint(ws[1]||ws[0]);const tile=ws[0].stock[0]||ws[0].hiddenHands[0][0];tile[0]=99;ok(orderedFingerprint(ws[1])===before);let rejected=false;try{enumerateOrdered(spec,{maxWorlds:ws.length-1});}catch{rejected=true;}ok(rejected);rows.push({sizes,worlds:ws.length,counts});}return {checks,rows};}
module.exports={countOrdered,iterateOrdered,enumerateOrdered,orderedFingerprint,selfTest};
if(require.main===module)console.log(JSON.stringify(selfTest()));

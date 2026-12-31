# Seven-ladder eighth anchor: exact redundant unit-cover classification

Extend [S374 seven-anchor endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d1dc5e1c47d13365651145d6b1c7d0409e7cb50). Its complete core A and six isolated unit phases impose a 21-site reflected unit register. Each actual nonmultiple-of-7 anchor corresponds to an odd/even translated 3-tile on (Z/49)^*/±1, with the 42 distinct tile types described in S374.

**At eight anchors, every saturating cover has multiplicity profile exactly 2,2,2,1,...,1.** There are 5,691 unordered tile multisets, including repeated types. Exactly 1,134 contain a seven-tile exact cover, of which 189 contain a repeated type; 4,557 are irreducibly eight-tile covers. All 189 repeated-type covers consist of adding a duplicate to a seven-tile cover. Histogram by even tile count 0..8: 63,189,483,1323,1743,1155,525,147,63. Thus the three extra incidences can never concentrate into a triple overlap or larger. This is a complete finite unit-register theorem, not a physical eight-anchor classification.

Proof and exact replay (JS, 21-bit masks). A full cover has total 24 incidences on 21 slots. In a partial selection the number of excess incidences cannot decrease, hence prune beyond three. Choose an uncovered slot with fewest remaining permissible types. Every full multiset is reachable because some remaining member of it covers that slot; allowing repeats preserves this reasoning. A full cover attained at seven gets every possible eighth tile appended; full cover before seven impossible. Deduplicate only sorted multisets.
```
const V=Array.from({length:24},(_,i)=>i+1).filter(x=>x%7);
const norm=x=>{x=(x%49+49)%49;return Math.min(x,49-x)};
const M=[];for(let t=0;t<2;t++)for(let a of V){
 let m=0;for(let [i,x]of V.entries())if((t?[1,2,3]:[1,3,5]).includes(norm(a*x)))m|=1<<i;M.push(m)
}
const full=(1<<21)-1,pop=x=>{let r=0;while(x){x&=x-1;r++}return r};
const by=Array.from({length:21},(_,i)=>M.map((m,j)=>m&(1<<i)?j:-1).filter(x=>x>=0));
let sols=new Set,nodes=0;function go(mask,seq){
 nodes++;let excess=3*seq.length-pop(mask);if(excess>3)return;
 if(mask===full){if(seq.length===8)sols.add(seq.slice().sort((a,b)=>a-b).join(","));else if(seq.length===7)for(let t=0;t<42;t++)sols.add(seq.concat(t).sort((a,b)=>a-b).join(","));return}
 if(seq.length===8||21-pop(mask)>3*(8-seq.length))return;
 let best=null;for(let i=0;i<21;i++)if(!(mask&(1<<i))){
   let c=by[i].filter(t=>excess+pop(mask&M[t])<=3);if(!c.length)return;
   if(!best||c.length<best.length)best=c;
 }
 for(let t of best)go(mask|M[t],seq.concat(t))
}go(0,[]);
let red=0,dup=0,typ=Array(9).fill(0);
for(let s of sols){let a=s.split(",").map(Number),w=Array(21).fill(0);
 for(let t of a)for(let i=0;i<21;i++)if(M[t]&(1<<i))w[i]++;
 if(w.filter(x=>x===2).length!==3||w.some(x=>x<1||x>2))throw Error("weight");
 if(a.some(t=>w.every((z,i)=>!(M[t]&(1<<i))||z>=2)))red++;
 if(new Set(a).size<8)dup++;
 typ[a.filter(t=>t>=21).length]++;
}
if(sols.size!==5691||red!==1134||dup!==189)throw Error("count");
console.log(nodes,typ);
```
50,623 recursive nodes.

**Physical continuous necessary rule.** At any core-safe phase u, eight anchors may have at most one inactive (a u half-integral) if all seven lifts are blocked. For two anchors a,b, simultaneous inactivity is possible exactly when a/g,b/g both odd, g=gcd(a,b), i.e. equal v2. The joint half-integral phases are (2z+1)/(2g). S374's longest safe interval has width 5/1848; if equal-v2 anchors have g>=370, it contains such a phase and two inactive anchors leave at most six forbidders, a witness. Hence any counterexample in the eight-anchor physical family must have gcd(a,b)<=369 for all equal-v2 pairs. Unlike seven anchors, an arbitrarily high individual anchor need not yield a witness; its redundant partner must be controlled. Combining the bounded point-overlap bank with the named simultaneous half-integral constraints is a next finite reduction, not yet a complete unbounded argument.

Archive lenses: [paired endpoint tile classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [physical sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858). Exact marked tile redundancy is different from independent marginal coverage. No unrestricted LRC claim.

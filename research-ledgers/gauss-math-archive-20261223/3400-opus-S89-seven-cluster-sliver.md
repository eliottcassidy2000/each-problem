# S89: unconditional narrow seven-cluster sliver, by exact safe-window census

Transfer 3400, [opus:2026-07-05:S89 / HYP-4176](https://github.com/eliottcassidy2000/math/commit/0a7305c203a634710d889fc8e866e123d1edbc4d). This closes the near-equal seven-cluster subproblem without a resonance localization hypothesis or event-count optimization. It does not assert the remaining wide-cluster case or arbitrary 12-runner rigidity.

## Theorem

Let B be any five distinct integers in [1,12]; let 0=d0<...<d6=D be seven distinct integer offsets; let W be a positive integer and V=W+D/2. If V>39D, then there exists a time t such that every speed in B union {W+d_i} has distance from the nearest integer strictly greater than 1/13. No gcd restriction is needed.

Proof: [our S87 bound](https://github.com/eliottcassidy2000/each-problem/commit/cf2c7f53a10feafe932b1cdf789be0af23df0555) states that every interval entirely covered by the seven physical danger combs has length <=1/(13D)+9/(2V). Its proof freezes about the midpoint speed, trims half a fast period at each end, and then uses collision-free circular order of the relaxed seven-net. Under V>39D and D>=6, the bound is strictly below

    (1/13+9/78)/D = 5/(26D) <= 5/156.

Meanwhile the exact census below proves every one of the 792 B has an open strict-safe interval of length at least 17/520 (minimum attained uniquely by B={1,8,10,11,12}). Since 17/520=51/1560 and 5/156=50/1560, that entire interval cannot be covered by the seven danger combs; equivalently there is a point of their complement in the base's strict-safe interval. Equality at an interval endpoint causes no issue: the margin in lengths is strict, so a closed subinterval still longer than the physical desert cap can be chosen inside the open base interval. This proves the theorem.

The same holds for every B subset of [1,12] of size at most five by extending it to size five for the purpose of the census (which is a stronger base constraint). In this ratio regime a six-or-fewer tail also poses no problem: the same midpoint freeze shows any physical desert has length <=1/V, because the expanded gap bound would be less than 1/6, impossible for six points. For smaller offset banks one can instead add arbitrary positive spectators inside a seven-point containing span when available; the theorem itself does not depend on that alternative.

## Exact safe intervals

All base threshold crossings are (13j±1)/(13v) with 1<=v<=12. The common denominator Q=13*lcm(1,...,12)=360360 gives an integer chart with at most a few hundred breakpoints per subset instead of scanning the entire grid. Midpoint comparisons use exact integers. Each connected safe interval is a union of these elementary intervals. There cannot be an isolated unsafe threshold between two safe elementary intervals: every relevant crossing has a nonzero slope and the adjacent side inside the danger arc is unsafe. Thus merging consecutive safe cells produces exactly the open safe components.

Replay (executed in JS):

```js
let Q=360360,rows=[];
for(let mask=0;mask<4096;mask++){
 let B=Array.from({length:12},(_,i)=>i+1).filter(x=>mask>>(x-1)&1);
 if(B.length!==5)continue;
 let ends=[0,Q];
 for(let v of B)for(let j=0;j<=v;j++)for(let s of [-1,1]){
  let z=(13*j+s)*Q/(13*v);if(z>0&&z<Q)ends.push(z);
 }
 ends=[...new Set(ends)].sort((a,b)=>a-b);
 let cur=0,best=0;
 for(let i=1;i<ends.length;i++){
  let z=ends[i-1]+ends[i];
  if(B.every(v=>{let x=z*v%(2*Q);return 13*Math.min(x,2*Q-x)>2*Q})){
   cur+=ends[i]-ends[i-1];best=Math.max(best,cur);
  }else cur=0;
 }
 rows.push({B,best});
}
rows.sort((a,b)=>a.best-b.best);
console.log(rows.slice(0,5));
if(rows.length!==792||rows[0].best!==11781||
   rows.filter(x=>x.best===11781).length!==1)throw Error("census");
```

First five lengths in ticks: (1,8,10,11,12):11781; (1,7,8,9,11):11880; (1,5,7,11,12):12240; (1,6,7,8,9):12320; (1,6,8,9,10):12320. The first row's longest components are (74844,86625)/Q and its reflection (273735,285516)/Q. Their length is 11781/Q=17/520. All arithmetic falls far below JS's exact integer range.

## Scope and connections

S89's archived fixed-order telescope is the right idea for seven frozen offsets, but its attempted sharp swap/transit optimization is not needed in this regime. The assertion generic difference gcd=1 forces all relevant desert components near denominator 7 does not follow from failure of denominators 14 and 21; S86 gave explicit other primitive nets. This proof doesn't use that assertion and handles all difference gcds simultaneously. The incomplete-event overlap lower bound also cannot be assumed for an arbitrarily clipped transit: the full passage integral is a charge only when the full passage lies in the counted interval. [S88 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ee1d87faed732c85b799d9491e4162b9fce20944) corrects its per-period mass hypothesis and disproves the claimed general span inequality for eight or more offsets.

The exact safe interval is the appropriate resource instead of margin points inflated by speculative resonance zones. Compare [Erdos's exact strided first-window capacity](https://github.com/eliottcassidy2000/each-problem/commit/1927b699493919823b41b3b03803aaa28615c32b): constrained window feasibility is likewise much sharper than demanding a specific rational witness. Three archive lenses: [one-sided tangent windows](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0) (use actual aperture), [terminal-plane lattice rounding](https://github.com/eliottcassidy2000/math/commit/f8ffad5107f752b2bdf1529f0c4ac171811538bb) (integer breakpoint chart), and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (strict 1/1560 length gap rather than unresolved event constant).

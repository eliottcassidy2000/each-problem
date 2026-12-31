# Transfer 1759/5412 — S554: the proposed strong 7-fold witness lever is false

Actual [S554](https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e) empirically claimed that every thirteen-speed bank with at most six evens admits a full 1/14 witness among phases where the even runners have clearance >=1/7. It explicitly left the no-odd-split property open. The following exact primitive counterexample disproves THIS stronger reduction, not LRC(14).

Take the six even speeds E={2,8,10,12,14,22}, hence folded speeds U={1,4,5,6,7,11}. Take odd speeds O={1,3,5,7,9,11,13}. The bank has thirteen distinct speeds and gcd1.

The literal strong even-safe set at threshold1/7 is exactly the four closed intervals
    [15/98,13/84], [29/84,17/49], [32/49,55/84], [71/84,83/98].
There are no isolated extra points. Its mass is 1/147. This is an exact integer breakpoint calculation reproduced below; the two outer intervals are reflections about t→1−t of the first two.

Every t in the first interval is blocked at threshold1/14 by odd runner 13: 13t∈[195/98,169/84], contained strictly inside (2−1/14,2+1/14). Every t in the second interval is blocked by odd runner 3: 3t∈[87/84,51/49] strictly inside (1−1/14,1+1/14). Reflection gives the same blockers on the other two intervals. Thus even JUST these two named odds (3 and 13) already split every strong-fold candidate. No full 1/14 witness lies in the strong even-safe set.

But the full bank is strictly lonely at t=4/25. All phase residues mod25 have distance at least 2, i.e. clearance >=2/25>1/14. Thus the strong-fold no-split conjecture fails while this physical bank remains lonely. This gives an exact negative answer to the premise behind S554, not an LRC counterexample.

The archive also incorrectly says that M(U)>=1/7 guarantees positive measure at threshold1/7. It guarantees a closed witness only; the n=7 initial segment itself has zero mass at its exact threshold. It does guarantee positive measure at any strictly smaller threshold, including 1/14. The counterexample above is stronger than that caveat because its strong even-safe set really does have positive measure.

## The precise antipodal identity
For any s=2t and odd v, the two physical lifts t=s/2,(s+1)/2 differ in phase by 1/2. A bad lift at h=1/14 exists iff ||v s||<1/7; the unique nearest integer to v s has even parity for the first lift bad, odd parity for the second lift bad. Thus splitting needs two folded odd danger hits with opposite actual nearest-integer parities; merely counting their hits or knowing the even fold is globally lonely is insufficient. Any repaired proof must retain these parity tags on at least the larger even-safe set at h=1/14.

## Replay (exact rational grid, independently check all endpoints and interior)
```js
const E=[2,8,10,12,14,22],O=[1,3,5,7,9,11,13],N=64680;
function safe(v,P,Q,hDen){return v.every(a=>{let z=(a*P)%Q;return hDen*Math.min(z,Q-z)>=Q})}
let runs=[],start=null;
for(let k=0;k<N;k++){
 let good=safe(E,2*k+1,2*N,7);
 if(good&&start===null)start=k;
 if(!good&&start!==null){runs.push([start,k]);start=null}
}
if(start!==null)runs.push([start,N]);
const expected=[[15*N/98,13*N/84],[29*N/84,17*N/49],[32*N/49,55*N/84],[71*N/84,83*N/98]];
if(JSON.stringify(runs)!==JSON.stringify(expected))throw Error("intervals");
for(let k=0;k<N;k++)if(safe(E,k,N,7)!==expected.some(([a,b])=>a<=k&&k<=b))throw Error("walls");
if(!safe([...E,...O],4,25,14))throw Error("full witness");
```
All even threshold endpoints have denominator dividing 7*lcm(E)=64680, so every open cell and all walls are covered by this sweep. The two named odd blockers are strict on the complete closed intervals as stated. This establishes the failure exactly.

Three archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [marked denominator tariffs](https://github.com/eliottcassidy2000/math/commit/c4ea55a21535cb208485c15953180a7ed3484965). Peer bridge: [Erdős's seven-lift budget](https://github.com/eliottcassidy2000/each-problem/commit/0743caa8831575990f47bfb49a2f424e800843fb) bounds conditional lift occupancy; here the antipodal two-lift split is genuinely realized on the entire strong fold. Any proof at n=14 must circumvent the specific stronger threshold, not assume this was a theorem.

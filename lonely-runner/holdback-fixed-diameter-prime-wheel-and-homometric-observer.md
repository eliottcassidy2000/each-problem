# Sharp holdback at fixed diameter, prime-wheel tariff, and homometric observer loss

Source [Oracle S25](https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532) connects the staircase, twin primes and edge holdback. Here are exact extremal and non-reconstruction statements. Edge holdback for a positive difference d is 1/(2d). Write total holdback B(S)=Σ_{i<j}1/[2(s_j−s_i)], and H_n=Σ_{j=1}^n1/j with H_0=0.

## 1. Fixed-diameter optimum and exact first deficit

For n≥2 distinct integer speeds in increasing order, B≤B_AP=(n H_(n−1)−(n−1))/2 by the pair-index lower bound s_j−s_i≥j−i. Equality iff every adjacent gap is one. More strongly fix diameter V=n−1+E, integer E≥1. Then the sharp maximum is

    B_max(n,E) = B_AP − (H_(n−1)−H_(E+n−1)+H_E)/2.

It is attained exactly by a consecutive cluster of n−1 sites and one far endpoint, up to reflection and translation. In particular the first non-AP deficit over all diameters is (n−1)/(2n), attained only when E=1 in that endpoint construction.

Proof: write gaps 1+g_i with g_i≥0, Σg_i=E. The sum of reciprocals of affine positive gap sums is convex on this simplex, and strictly convex from the individual adjacent-pair terms. Thus a maximum occurs at a vertex, all excess E at a single cut, and a nonvertex cannot tie. For that cut the loss relative to AP is a sum of positive terms (1/d−1/(d+E))/2, one per pair crossing it, d its index-distance. Every cut has at least one crossing pair at each distance d=1,...,n−1; an endpoint cut has exactly one. A nonendpoint cut has ≥2 at d=2. Therefore precisely the endpoint cuts minimize the loss, and telescoping the endpoint sum gives the harmonic formula. Strict increase of loss with E gives the first non-AP deficit at E=1. This argument holds verbatim for any strictly decreasing strictly convex pair function f(d), replacing the loss terms by f(d)−f(d+E). It distinguishes the entire spectrum from maximum individual holdback: many non-AP sets have one gap 1 and hence the same single maximum 1/2.

## 2. Sharp relaxed wheel-six holdback tariff

Primes greater than 3 lie in the ordered wheel 6Z±1, whose gaps alternate 2,4. Any n such sites have, at even index-distance d, physical span at least 3d. At odd index-distance d, the short minimum is 3d−1, achieved only by a contiguous wheel run beginning with a short gap; every other span is at least 3d+1. Two neighboring start indices at the same odd distance cannot both achieve the short minimum: two overlapping contiguous short runs would have consecutive start phases, which alternate (for d=1, two adjacent 2-gaps are impossible as well). So there are at most ceil((n−d)/2) short spans. When the first site has long phase, first start is ineligible and this reduces to floor((n−d)/2).

The exact sharp upper bound in the relaxed wheel, for reciprocal holdback, is
```
sum_(even d=2..n−1) (n−d)/(6d)
+ sum_(odd d=1..n−1) [
    ceil((n−d)/2)/(2(3d−1))
   +floor((n−d)/2)/(2(3d+1)) ].
```
Consecutive wheel sites beginning with gap2 attain all these span counts simultaneously. When n is even the other start phase is strictly worse; when n is odd both phases give the same multiset by reflection. Every skipped wheel site creates a d=1 span≥6 and a strict loss. The same proof bounds any strictly decreasing pair function, without a convexity assumption for this wheel comparison. Do not assert pairwise dominance at a fixed start residue: a later skip can make a particular indexed short gap instead of a long gap. It is the span **counts** that prove the optimized bound. For actual primes, consecutive wheel sites need not be simultaneously prime, so this is a rigorous upper bound from the relaxed arithmetic wheel, not an attainment theorem at arbitrary n among primes.

In particular all differences of odd primes are ≥2, with equality iff that pair is twin. Among primes >3 the d=2 edges form a matching, of size ≤floor(n/2), because three distinct primes in a 2-step run would include a multiple of 3. This is a finite holdback packing law; it does not assert infinitely many twin pairs.

## 3. Prime speed banks have an exact arithmetic clearance corner

Let the observer have speed zero and the moving speeds be primes. Every finite all-odd prime bank has M=1/2 exactly, attained at t=1/2. If the prime 2 appears, t=1/4 gives M≥1/4: speed2 is antipodal, all odd primes are a quarter from zero. If the bank contains 2,3,5,7, equality is exact regardless of other prime speeds. For t∈[0,1/2], strict clearance >1/4 from 2 and 3 forces t∈(1/8,1/4); speed5 then forces t∈(1/8,3/20). The phase of 7 on this interval lies in (7/8,21/20), contradicting strict safety. Reflection handles the other half. Thus arithmetic prime-speed ease has nothing to do with proving the twin-prime conjecture.

Conversely [the earlier loaded blind-family theorem](https://github.com/eliottcassidy2000/each-problem/commit/a696d0573271162a05bc8fef3ca54126fb2a73dd) supplies arbitrary divisibility loading and one gap1 together: for n≥4 observer-inclusive count, use moving speeds 1,...,n−2 and a large multiple of lcm(2,...,Q), Q≥n. It has maximum individual holdback yet strictly safe choices. Thus neither max holdback nor covering every small residue-zero denominator implies tightness. Prime-constellation admissibility requires *some* missing residue modulo each prime, not necessarily zero; translating a shape preserves that condition but can change the observer's residue-zero test. The latter simple witness at t=1/q is guaranteed when q≤n (strict when q<n); for larger denominators missing zero alone is insufficient.

## 4. The whole holdback spectrum and even every unmarked wall multiplicity forget observer loneliness

Use the classical [Bloom homometric pair](https://doi.org/10.1016/0097-3165(77)90013-9):
```
A={0,1,4,10,12,17}, B={0,1,8,11,13,17}.
```
Both difference multisets are exactly {1,2,...,13,16,17}, with no repetitions. Hence their entire holdback spectra, all literal unmarked event times and all multiplicities of simultaneous flips at each event agree by the [pointwise clock law](https://github.com/eliottcassidy2000/each-problem/commit/c0161880d71e1efa60f53297076f55581cfd3692). But with observer0 their max collars are respectively 8/27 (t=10/27) and 1/3 (t=1/3). In fact the second has no root-star collision at t=1/3, whereas the first has speed12 returning to zero. The same difference data fails even to classify this simple observer witness.

Here is an exact finite maximum replay (the maximum of the piecewise linear lower envelope of triangular waves occurs at a cusp of a wave or a crossing of opposite slopes, with reduced denominator≤2 max speed):
```js
function max(V){
 let best=[0,1,0];
 for(let q=1;q<=2*Math.max(...V);q++)for(let t=0;2*t<=q;t++){
  let z=Math.min(...V.map(v=>Math.min(t*v%q,q-t*v%q)));
  if(z*best[1]>best[0]*q)best=[z,q,t];
 }return best
}
console.log(max([1,4,10,12,17]),max([1,8,11,13,17]));
// [8,27,10] [1,3,1]
```
The homometric pair is classical, the new read is the explicit different marked LRC optima despite identical entire wall data.

Three archive lenses: [homometric Gram boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2439-cyclic-marker-replica-degree-and-homometric-gram-boundary.md), [named cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The first deficit prices geometric concentration exactly; the wheel separates pair multiplicities; the homometric test demonstrates which register is lost by discarding the named observer. Independent audit verified the convex formula, unique maximizers, corrected wheel span-count argument and exact prime-bank threshold. No claim of unrestricted LRC or twin-prime infinitude.

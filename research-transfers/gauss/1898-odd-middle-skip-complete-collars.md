# Transfer 1898 — the complete odd middle-skip gate corridor

Source: [Codex S559](https://github.com/eliottcassidy2000/math/commit/cea065e5e8e1cd8c63d8d5b001ff9a500dbfab53), which found the n=17 skip-8 gate but left its exact width and debt packet as a target.

**Theorem.** Let n=2s+1≥5 and B={1,...,2s}\{s}. At threshold 1/n, the entire positive-length safe set consists of two collar intervals about each j/s for j a unit mod s. Write a∈{1,...,s−1} for j^(-1) mod s. Put
```
u0=1/(2n), h(a)=(s+1)/(n(s+a)).
```
The two closed intervals are
```
[(j−h(a))/s,(j−u0)/s],
[(j+u0)/s,(j+h(s−a))/s].
```
Each is nondegenerate. The remaining safe points are exactly the n-grid units not belonging to those intervals. There are 2φ(s) positive components and φ(n)−2 isolated points. The largest component length is g=1/[n(n−1)] and the count of distinct boundary points, counting an isolated point once, is B0=4φ(s)+φ(n)−2.

Proof: for any strict-safe point all differences among the n sites 0,t,...,(n−1)t, other than the missing index gap s, have circular distance >1/n. The full AP cannot have strict clearance by the n circular gaps summing to 1. Thus ||s t||<1/n at any strict-safe point (if all n points were ≥1/n they would be an equally spaced grid and other speeds would attain equality as well). More generally every safe point with ||st||≥1/n is a full-AP safe point, necessarily t=k/n with gcd(k,n)=1 by the same gap sum, including distinctness. Write t=(j±u)/s, 0≤u<1/n. The speed 2s is present, forcing u≥1/(2n). If gcd(j,s)>1 then v=s/gcd(j,s)<s yields ||vt||=u/gcd(j,s)<1/n, impossible. Hence j is a unit.

Consider the left collar. For a speed v not divisible by s write h≡vj mod s, 1≤h≤s−1. Its phase is (h−v u)/s, with 0≤v u<1 since v≤2s and u<1/n. Thus it never wraps. Only h=1 can approach the lower safety boundary: h≥2 leaves phase>1/s>1/n; the upper endpoint is always safe as (s−1)/s<1−1/n. Among speeds with h=1 the largest is s+a, so safety is equivalent to u≤(1−s/n)/(s+a)=(s+1)/(n(s+a)). Reflection gives the right collar's h=s−1 restriction, whose largest speed is s+(s−a). These upper bounds exceed 1/(2n) and are ≤1/n. The maximum occurs at a=1, giving exactly width (1/n−1/(2n))/s=1/[n(n−1)]. Its reflected copy comes from a=s−1. The full-AP grid units that meet the collars' outer endpoints satisfy sk≡±1 mod n. As gcd(s,n)=1, exactly two such units exist (k=±2), and all other units are isolated. There are no further safe points. Distinct intervals stay disjoint since u<1/n, and u0>0 separates opposite sides. This proves the boundary count.

Total base safe measure is also explicit:
```
μ=(2/s) Σ_(1≤a<s,gcd(a,s)=1) [ (s+1)/(n(s+a))−1/(2n)].
```
At n=17: g=1/272, B0=30, eight positive intervals and fourteen isolated points. For the primitive breaker 1 and scale17, the safe lifted pattern consists of 15 full base copies in the anchor interval [1/17,16/17]; longest time gap g/17, normalized gap/th=g=1/272 and boundary count 450. This explains the archived exact value .003676... and denominator 9248, without a finite search over speeds. Transfer 1900 gives general scale conservation.

Replay: all 538 predicted positive components for odd n=5,7,...,59 match literal endpoint clipping numerically to 1e−8. The proof is exact for all odd n, prime or composite. The gate corridor is only a restricted family and does not settle LRC(n).

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ecc0eafdeda41a1b80b88408231117933688d9a1 — opus-2026-07-06-S101: HYP-4336 -- THE (A) LEG REDUCES TO THE (C) LEG (projection floor + pigeonhole rigidity; coupled-torus census not separate) + unshifted CircleClearFloor l<=11 formal (citation corollary); LRCCircleUnshifted + LRCTorusReduction GREEN, corpus 8695; draft + logs
- https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292 — codex-2026-06-01-S520: add n18 observer-source gate audit
- https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee — oracle-2026-05-09-S1: Zeckendorf tournaments, H=1+2^{r-1}, pair->ternary bridge, phi^2 eigenvalue

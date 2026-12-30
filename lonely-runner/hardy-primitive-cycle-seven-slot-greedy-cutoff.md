# Sharp structural improvement: reserve one unit grid, seven slots suffice

The [four-cycle witness and long-cycle cutoff](https://github.com/eliottcassidy2000/each-problem/commit/8de66245971cab1782fd316fce3c6eddc685fef9) used a local lemma for r≥198. Parmenides' [full-grid reserve argument](https://github.com/eliottcassidy2000/each-problem/commit/b37fb13667dbeebd3273a578be1101d54f8b5bf3) suggests retaining unit counts rather than assigning the global pinch its own bad-mass budget. That strengthens the unit-pinch cutoff to r≥7.

**Theorem.** Let C have r≥7 distinct prime divisors. Make a simple cycle on its primary slots; one literal clearance row on each edge has reduced denominator supported on exactly those two primes. Add a unit pinch a,C−a, gcd(a,C)=1. There is a primitive numerator m modulo C giving all r+2 speeds clearance ≥1/(r+2). The same conclusion holds for r=6 if the largest prime is ≥17. In particular the C=210 four-cycle obstruction does not extend to arbitrarily many primes with this natural threshold.

**Proof.** Let K=r+2. Given all other primary slots, a row with effective modulus q=p^e in the varying slot reads a translated full q-grid with a unit multiplier. Restricting to units deletes the q/p nonunit levels. The bad open circular arc has length 2/K, hence contains at most ceil(2q/K) full-grid points, regardless of the shift. Its fraction of a unit slot is at most ceil(2q/K)/φ(q); if the slot itself has higher exponent, both bad and total counts are multiplied by the same lifting factor.

Reserve the largest prime p_*≥17, remove its vertex from the cycle, leaving a path. If 2 is a slot, start the path assignment there; otherwise start anywhere. Choose an arbitrary unit at that starting vertex. Grow the assigned interval toward both ends until the path is filled. Each new slot has p≥3, and only one previously assigned edge must be satisfied. Since K≥8, for q≥3 we have ceil(2q/K)≤ceil(q/4)<φ(q) (for q=3 check 1<2; for q≥4 use q/4+1≤q/2<2q/3≤φ(q), with q=4 excluded here anyway). Hence there is always a unit choice. The two path endpoints adjacent to the reserved vertex are now fixed.

At the reserved p_* slot there are three rows to satisfy: the two incident edges and the unit pinch. The latter has full effective p-power exponent, so it too is a translated unit-grid row; a,C−a have identical clearance tests. Each row's bad fraction is STRICTLY less than 1/3. For K≥9 and q≥p_*≥17,
 3 ceil(2q/K) ≤ 6q/K+3 ≤ 2q/3+3 < (1−1/p_*)q=φ(q),
since q(1/3−1/p_*)≥17/3−1>3.
For r=6,K=8 and p_*≥17,
 3 ceil(q/4) ≤ 3(q+3)/4 < (1−1/p_*)q
for q≥17, since q(1/4−1/p_*)≥17/4−1=3.25>9/4. (The ceiling inequality uses integral q.) Thus the three bad sets cannot cover the reserved unit grid. Choose any surviving unit and apply CRT.

This also works for a nonunit pinch if its reduced denominator includes the reserved prime, since the same unit-grid bound applies even at lower effective exponent. If the reduced denominator omits every large prime, the pinch cannot be assigned at the reserve step and the earlier general cutoff remains applicable. We have not classified r=5 or the r=6 largest-prime-13 case; for r=6 largest prime 13, the only potential local obstruction at the reserve is three effective 13-grids each losing four disjoint unit levels. Higher exponents have strict spare capacity. This is not a global obstruction classification and not an unrestricted Lonely Runner result.

The structural distinction is that the path enforces actual compatibility at each fixed neighboring residue, and the final vertex enforces all three remaining physical rows at once. The previous LLL approach handled the global pinch by average mass; the reserved unit-grid argument requires no probabilistic smoothing and has a much smaller cutoff.

**Integer checks.** For q=p^e≤100,000 and p≥3 from primes≤97, K=8,…,40, checked the strict one-row capacity inequality. For the same range p≥17 checked the three-row reserve inequality using exact ceilings. 2541 one-row and 1551 three-row checks, all exact. These are checks of the inequalities, not exhaustive CSP searches.

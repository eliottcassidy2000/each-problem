# Transfer 2256: the iid gap ceiling is false, and a literal splitting can lower the mass

Archived source: [mac-mini June18 S2](https://github.com/eliottcassidy2000/math/commit/f69580225160df41f9bb3cb6017e5cb47141602f), especially [the actual Angle C table](https://github.com/eliottcassidy2000/math/blob/f69580225160df41f9bb3cb6017e5cb47141602f/05-knowledge/results/lrc14_angleC_equidistribution_floor.out). This archive explicitly calls the iid value a ceiling and motivates a spread bound by “every split raises mu.” The finite numerical minima for particular low-gap shapes do not imply these universal claims. Previous transfer [2255](https://github.com/eliottcassidy2000/each-problem/commit/70d9d7987056189c76ad66c85dc97d4c8e204a40) proved a uniform pure floor and gave an independent-stranger formula; the following shows the opposite direction of the proposed ceiling and computes a genuine decreasing split.

Let mu(E) be the Haar measure of t in R/Z with largest circular gap of {et mod1:e in E} strictly >2/7. For iid k points, the Dirichlet spacings and inclusion-exclusion give
F(k)=[k·5^(k−1)−C(k,2)·3^(k−1)+C(k,3)]/7^(k−1).
The terms correspond to one, two, or three spacings greater than 2/7; four cannot occur. Anchoring an iid point at zero is equivalent by common rotation.

## Unconditional exact counterexamples

For E={0,1,2,4}, reflection reduces to t∈[0,1/2]. On [0,1/4] the gaps include 2t,1−4t; their max is ≥1/3. On [1/4,1/3] the order 0,4t−1,t,2t gives gap 1−2t≥1/3. On [1/3,1/2] the order 0,t,4t−1,2t gives gap t≥1/3. The bound is sharp at 1/6 and 1/3. Therefore mu(E)=1>342/343.

For E={0,1,2,4,5}, on [0,1/5] the largest gap is max(2t,1−5t)≥2/7, equal only at 1/7. On [1/5,1/4] the gap 2t survives. On [1/4,1/3] the sorted points are 0,4t−1,t,5t−1,2t, with wrap 1−2t≥1/3. On [1/3,2/5] the gap t survives. On [2/5,1/2], order 0,5t−2,t,4t−1,2t gives gaps 2−4t,3t−1, whose max is ≥2/7, equal only at 3/7. Reflect. The only equality points are 1,3,4,6 over 7, so measure mu=1>2325/2401. Repeated phases at partition endpoints are allowed and add zero gaps.

## Exact census

All anchored subsets of 0..14 of sizes 4 through 13 (not just primitive ones) were evaluated. The number above the iid value and the largest observed mu are:

| k | shapes | above iid | maximum on bank | first maximizing shape |
|---|---|---|---|---|
|4|364|238|1/1|0,1,2,4|
|5|1001|364|1/1|0,1,2,4,5|
|6|2002|347|15893/16170|0,1,3,5,11,12|
|7|3003|164|3839/4410|0,1,2,5,9,12,14|
|8|3432|26|35689/48510|0,1,2,5,9,11,12,14|
|9|3003|2|26008/45045|0,1,3,4,8,9,10,11,13|
|10|2002|2|49667/105105|0,1,3,4,5,6,10,11,13,14|
|11|1001|0|1119/3185|0,1,3,4,5,6,8,10,11,13,14|
|12|364|0|58657/210210|0,1,2,3,4,5,9,10,11,12,13,14|
|13|91|0|21106/105105|0,1,2,3,4,5,6,9,10,11,12,13,14|

Total 16,263 shapes, 1,143 exceed their iid value, including cases at every size 4..10. For k≥11 this bank has no exceedance, which is not an all-spread claim.

Exact replay: take L=7·lcm(1,...,14)=2,522,520. For each d=1,...,14, include points a/d and (7a±2)/(7d) in [0,1]. They give all pair-order and oriented pair-distance=2/7 thresholds. The truth value of maxgap>2/7 is constant on every complementary open cell. At its midpoint t=(u+v)/(2L), use residues e(u+v) mod 2L, order them, and test 7·maxgap_numerator>4L. Sum cell lengths (v−u)/L. Endpoints have measure zero. Independent common-grid implementation, 234 cells, reproduced every count and every maximum. The first implementation used per-shape BigInt grids; no sampling or floating decisions.

## A genuine decrease under separating a single phase

Keep F={0,1,2,4} at phase t, and add one independent uniform point. Because mu(F)=1, the new point destroys the strict large-gap event precisely when the old configuration has exactly one gap g>theta=2/7 and the point breaks it into gaps both ≤theta. The destroying arc has length (2theta−g)_+. By reflection we integrate t∈[0,1/2]. The only positive-loss intervals (up to endpoints), directly from the three gap orders in the first proof, are

| t interval | length of destroying arc |
|---|---|
| (3/28,1/7) | 4t−3/7 |
| (5/28,1/4) | 4/7−2t |
| (1/4,2/7) | 2t−3/7 |
| (5/14,3/7) | 4/7−t |

Their integrals are 1/392,1/98,3/784,5/392. Double their sum to get loss 23/392. The split five-point measure is 369/392<1, whereas the unsplit {0,1,2,4,5} has measure 1. This directly refutes a universal split-monotonicity lemma, not just a bad numerical estimate for a minimum.

In actual integer shapes E_m=mF∪{5m+1}, conditional on u=mt mod1, the additional phase is 5u+t, and t runs through the uniform m-point grid (j+u)/m. The bad set in this new point is either the entire circle, empty, or ONE circular interval as described. The number of grid sites in a circular interval differs from m times its length by at most one, so |mu(E_m)−369/392|≤1/m. This improves the less specialized 2/m coupling bound in transfer 2255 for this one-stranger observer. In particular for every m≥18, mu(E_m)<1; primitive shapes have gcd=1 since gcd(m,5m+1)=1. Both the exact limiting law and a finite quantitative gap are now explicit.

### General independent insertion formula

For r independent uniform extra points into named old gaps g_i summing to one, their occupancy vector (n_i), sum n_i=r, has multinomial law with weights g_i. Conditional on each occupancy, the n_i+1 subspacings of gap i are uniform on its simplex. Thus the probability that every resulting gap is at most theta is the multinomial sum of products of
Q(n,g)=sum_(j=0)^(n+1) (−1)^j C(n+1,j) (1−j theta/g)_+^n
when n>0 and g>0. For n=0 use exactly 1[g≤theta], and for g=0 only n=0 has positive occupancy probability. This follows from inclusion-exclusion and translation/rescaling of the simplex. Equivalently multiply each Q by g^n before multiplying and taking the exponential generating coefficient. For any fixed integer base E, the old gaps are affine inside finitely many phase-order cells; split at g=j theta to integrate piecewise polynomials (after multiplication by g^n). This gives exact rational limiting densities for every fixed number of independent insertions and every rational theta. It neither removes the fixed P alignment nor asserts all actual high-spread shapes have independent insertion limits.

## Scope

The false iid ceiling and false universal split monotonicity do not decide OPEN-Q-108, the joint G_P strong floor, or LRC(14). The positive pure floor in transfer 2255 remains valid. For future work, the exact named gap lengths and occupancy law, rather than a scalar iid comparison, are the correct information for a coupled density argument.

Archive links: [pure floor/one-stranger formula](https://github.com/eliottcassidy2000/each-problem/commit/70d9d7987056189c76ad66c85dc97d4c8e204a40), [joint torus mass](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf), [one stranger periodic residual](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047).

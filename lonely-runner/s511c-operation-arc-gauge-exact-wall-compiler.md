# S511c: exact wall compiler for the operation arc zoo, and a missed optimum

Source [S511c session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58965-L58975) and [arc zoo code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_operation_arc_zoo_s511.py). The sampled "wall_midpoints" are exact rational samples, but the adaptive arc rules need additional walls. This is a finite compiler and correction, not a proof of unrestricted Lonely Runner, Goldbach or Lemoine.

Assume n≥3, distinct integer speeds v_0=0,...,v_(n−1), and let V=max v_i−min v_i. Set h=1/n. Work modulo 1, with distances D_ij(t)=||(v_i−v_j)t||. For the twelve specific switches in the source, including the majority bundle, a complete common refinement is the Farey sequence of order Q=max(n,4)V, including **both** every wall and one midpoint of every open interval. All twelve named completed and strict tournament outputs are constant on each open interval.

Proof: first partition by pair collisions and antipodal walls, with denominator ≤2V. Each D_ij is affine on an open segment with integer intercept and slope of absolute value ≤V. All equality walls of comparisons between distances have denominator ≤2V (if the affine functions coincide identically there is no new wall). This fixes the two-nearest-neighbor identities for each vertex. Comparing the two-distance sums introduces denominators ≤4V, and their secondary nearest-distance tie breaker has denominator ≤2V. Testing D_ij=h introduces denominators dividing n|v_i−v_j|≤nV, including the pair threshold tests not incident with the observer. On each resulting open cell observer clearance and endpoint deficit ranks are fixed, because the deficits are zero or h−D_0i and have common constant h when positive; the comparisons with zero are already cut. Static dyadic, odd-core, adjacent-row, product-sum and prime gate decisions require no walls. The danger-then-grid uses the pair threshold and endpoint deficit order, then static preferences; every input of the operation bundle is therefore constant, including ties. This proves the claim. No appeal to an unverified global prime conjecture is made: each gate uses a fixed finite prime predicate on speed residues.

A sparse event compiler avoids enumerating the full Farey bank: start pair collision/antipodal walls, pair-threshold walls, and all affine-distance crossings needed to select nearest neighbors and compare endpoint scores. Within these cells add the affine two-neighbor-sum comparison roots. The bound Q gives an exact finite certificate that all resulting denominators fit. It does not imply an upper bound polynomial in the *bit length* of the speeds.

## Explicit counterexample to the old sample mesh

Take v=(0,1,2,4), n=4. The original wall list has consecutive walls 3/8 and 7/16. Its danger-then-grid arc between speeds 1 and 4 changes inside that open chamber:

* t=2/5: positions 2/5 and 3/5, close-pair distance 1/5<1/4. Both observer deficits are zero, and the dyadic rule selects speed 4.
* t=3/7: positions 3/7 and 5/7, close-pair distance 2/7>1/4. The fallback phase rule selects speed 1.

The internal threshold occurs at 5/12. Thus one archived midpoint does not represent all twelve gauges on an original cell. The source's values at the sampled points are not contradicted; extrapolating their constancy or using them as a certified full time partition is unjustified.

## Exact stationary-margin optimizer: a smaller search

Define M(t)=min_(i>0) ||v_i t||, where each nonzero speed may be replaced by its positive absolute value a_i. The maximum of M on [0,1] is attained at a rational t with denominator dividing a_i+a_j for some i,j, allowing i=j. In particular denominator ≤2V (because zero lies in the speed range).

Proof: M is continuous periodic, piecewise affine. Each nonzero active affine piece has slope ±a_i, so M has no open flat segment. A maximum is positive and is attained where the active slope changes from positive to negative. If one operand changes branch at the maximum, it is its antipodal point and 2a_i t is an odd integer. Otherwise an increasing and a decreasing operand tie: a_i t−r=s−a_j t, so (a_i+a_j)t=r+s is an integer. This covers all maxima, including several simultaneous ties, by choosing an active slope on each side. Hence exact enumeration of the pair sums (including doubles) is sufficient for the maximum. Testing existence alone needs only the original stationary-threshold boundary bank including endpoint walls; the old function discarded wall times except two special marks.

For v=(1,2,4), M(1/3)=1/3, which is the global maximum: if ||t||>1/3 then ||2t||<1/3. However the archived best_origin_time candidate set, consisting of midpoints and the two additional special times, has maximum 7/24; attaining times are 31/96,17/48,31/48,65/96. Exact old wall list:
0,1/16,1/8,1/6,3/16,1/4,5/16,1/3,3/8,7/16,1/2,9/16,5/8,2/3,11/16,3/4,13/16,5/6,7/8,15/16,1.
All midpoints and added endpoints checked exactly with common denominator 1,441,440.

Related motifs: [S510 named Farey chamber](https://github.com/eliottcassidy2000/each-problem/commit/6a8cfd7ab127168910f587ea648d5029848827e8), [S511 weighted Fourier register](https://github.com/eliottcassidy2000/each-problem/commit/6eececcc01428841165721bc6f10adf1bf6a8619), [S506 strict graph contacts](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe), and [the two-endpoint phase fence](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e). The same distinction applies to the operation-grid view of Collatz: a branch-clock sample is not a certificate until the active comparison walls are accounted for. The present proof gives the exact finite boundary register on each speed row, not a uniform existence argument across unbounded rows.

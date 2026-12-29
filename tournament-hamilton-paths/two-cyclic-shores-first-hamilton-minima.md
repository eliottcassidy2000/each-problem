# Two cyclic shores: the first exact Hamilton minima

Extend the [crossing-triangle tariff](https://github.com/eliottcassidy2000/each-problem/commit/1ce55e8b04fe81329223a96c38225b7a750131e5). Fix odd cyclic shore sizes a,b, d=gcd(a,b), arbitrary circulants within the shores, and a nonempty proper forward cross-residue set U modulo d. If d=3, a singleton or its complement is necessarily the form of every feasible U. In fact for fixed shore orientations every nonuniform cross-residue pattern then gives the same Hamilton count: cyclic translation relates all singleton sets, and converse followed by negation of both cyclic indices fixes the shore orientations and sends U to −U^c.

For p=p_a=p_b=5 or 7, the exact ranges over all choices of shore circulants and with u=min(|U|,p−|U|) are:

| p | u | Minimum H | Maximum H |
|---|---:|---:|---:|
| 5 | 1 | 8,175 | 8,265 |
| 5 | 2 | 15,395 | 15,745 |
| 7 | 1 | 4,698,337 | 4,754,729 |
| 7 | 2 | 14,994,693 | 15,448,321 |
| 7 | 3 | 24,441,669 | 24,855,901 |

The ranges are disjoint. Hence a single forward cross type or a single return type minimizes H for any fixed pair of cyclic shore orientations at these sizes. Combined with d=3, this answers the minimizing cross-density question for all strong two-orbit instances through 14 vertices. It is not an assertion at larger orders.

Higher cycles do distinguish configurations at a fixed triangle tariff. For p=7 take in both shores the steps −1,−2,−3. The masks U=3,5,9 (bits 0..6), all of size two, give H=15,448,321; 15,037,757; 14,994,693 respectively. Their crossing triangle counts agree by the cited theorem.

## Exact replay

Use bit k−1 in a shore mask to select +k rather than −k, for 1≤k≤(p−1)/2. Set x_A→y_B precisely when y−x modulo p belongs to U. Count Hamilton paths by subset DP initialized at every singleton, adding the count to each extension along an outgoing arc to an unused site. Integers are exact (all counts are at most 14!, below 2^53).

At p=5 enumerate all 16 shore-mask pairs and six nonconstant necklaces for U modulo rotation. At p=7 one can take the first shore mask in {0,3}: simultaneous multiplication by a nonzero residue permutes all admissible patterns and each first shore reduces to one of these masks. The second shore runs through all eight masks. By the converse symmetry and translation, take cross masks 1,3,5,7,9,11,13,19,21. The displayed bounds are attained in this exact reduced bank.

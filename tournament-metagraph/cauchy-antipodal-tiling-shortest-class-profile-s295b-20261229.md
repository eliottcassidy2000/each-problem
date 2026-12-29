# S295b: exact antipodal class distance and full fixed-spine Hamming profile

Source [S295b](https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91) correctly distinguishes the tile complement (all nonspine chord bits toggled) from tournament converse (all arcs reversed). The antipodal edge inside the cube can have far shorter realizations after forgetting the spine. This note gives an exact all-order example and enumerates its entire fiber distance profile.

Let U_n be the all-ones fixed-spine tournament, with i→i+1 and j→i for j≥i+2. Its Hamilton paths consist of an ordered partition into maximal consecutive increasing runs, each an interval of the natural labels. These intervals must occur in reverse order of their positions, and two adjacent blocks cannot both be singletons: a descending step of size one is forbidden. Conversely every composition L_1+⋯+L_r=n with no adjacent singleton parts gives exactly one Hamilton path (natural interval order reversed).

For any such path the Hamming weight of its induced fixed-spine chart relative to the transitive all-zero word is

w=(r−1)+Σ_i binom(L_i−1,2).

Indeed inside a block the only forward arcs are consecutive and each longer internal chord is backward. Across any pair of blocks all long arcs point forward in the chosen order, while the one adjacent-value pair at each original block boundary points backward. These are not spine arcs. Thus the count is exact.

For n≥4 the tournament U_n is rigid and self-converse. The only directed triangles are the natural consecutive triples. Their edge-sharing graph is a path; an automorphism must fix or reverse it. At n≥5 the complete triangle-membership sets distinguish all vertices, so fixing the path forces identity and reversing the path forces natural label reversal, which is an anti-isomorphism, not an automorphism. At n=4 the two end vertices lie in different triangles and the middle two share both; fixing triangle order fixes the outer vertices and the middle arc fixes the middle ones. Exchanging triangles cannot preserve the direction of the outer edge, so again rigid. Natural reversal is always an anti-isomorphism. Thus the 1:1 correspondence between Hamilton paths and ordinary U_n tilings is exact; converse merging does not change its fiber.

## Exact distance and number of shortest tilings

For each L≥1, 1+binom(L−1,2)≥L/2, with equality only for L=2. The excess is 1/2 for L=1,3 and at least 2 for L≥4. Therefore

dist_min(transitive,U_n) = ceil(n/2)−1 = floor((n−1)/2).

If n is even there is exactly one shortest tiling (all blocks size two). If n is odd there are exactly n shortest tilings: a single size-one or size-three block and all other blocks size two; counts (n+1)/2 and (n−1)/2. They obey the no-adjacent-singletons condition. The maximum Hamming distance is the original antipode m=binom(n−1,2), attained by one block; for n≥4 no other composition attains it, since splitting a block of length n into a,b reduces the weight by ab−2>0 except a=b? n=4, a=1,b=3 gives 1 reduction; every nontrivial split into any r reduces relative to the single block (the only nonpositive splits have sum≤3). More directly w=m−[Σ_{i<j} L_iL_j−2(r−1)] and for n≥4, r≥2 the bracket is positive unless r=n? even there adjacency singletons disallowed. At r=2, min product n−1≥3; for r≥3 minimal pair sum ≥(r−1)(n−r/2), giving bracket≥(r−1)(n−r/2−2); if n>4 positive, and n=4 r≤3 with allowed compositions gives positive.

This is also the unconstrained feedback-arc distance to transitive: the triangles starting at 1,3,5,... are edge-disjoint, numbering floor((n−1)/2), so any transitive reorientation must flip at least this many; the minimizing chart constructs that many.

## Full fiber enumerator

Put S=xy and B=Σ_{l≥2} x^l y^{1+binom(l−1,2)}. A composition with no adjacent singleton blocks is an optional singleton followed by repetitions of a nonsingleton and optional singleton. Thus

Σ_{n≥1} x^n Σ_{U_n Hamilton spines} y^w = y^(-1)[(1+S)/(1−B(1+S))−1].

For n≥4 this directly gives the chart fiber polynomial in the ordinary or merged class. Setting y=1 recovers the Tribonacci generating function, while the first nonzero coefficient gives the linear-distance result above. A blue/black line from 0 to all ones connects the same two classes as a waggly layer of distance floor((n−1)/2), and the exact number of shortest literal charts is one or n depending on parity. For n≥7 this distance is at least 3, so neither wiggly nor distance-two waggly edges can realize this blue/black class pair. This proves genuinely new long-only class edges at every n≥7, not just a finite Venn census.

Three archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer [degree-constrained encoder permanent](https://github.com/eliottcassidy2000/each-problem/commit/a5a93e842f3f83552f72a774b986e06422863504) also reads named Hamilton-order losses. Here the composition gives an inverse on one particular class. The fixed-fiber atlas distinguishes shortest representative and original marked complement; no general metagraph distance or Chan–Pak theorem follows.

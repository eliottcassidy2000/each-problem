# Moore rails without affine or prime assumptions: exact quotient and binary image split

Conversation coverage 14/87, passage 28, lines 13244–14034, bytes 354561–370543, SHA256 b54c0f0888f738e739dec02c48dda1d5025993f27fa8e0e0a3834dd0c7c101a1. Source: Eliott's December 28 conversation attachment in the research seminar, passage on binary rotation, the 27/125 Heisenberg clocks, the affine two-shore rail construction and the Moore plaquette module. Full passage read. We extend the rail theorem rather than simply rechecking the prime-size formula. Only mathematical deductions are recorded here.

## Theorem: matching-fiber quotient

Let G be a finite connected simple diameter-two Moore graph of degree d, so its adjacency satisfies A²+A=(d−1)I+J. Suppose its vertices are partitioned into at least two nonempty fibers, each pair of different fibers either having no edges or having exactly a perfect matching between them. Define Q by the nonempty inter-fiber contacts. No assumption on rail cyclicity, prime size, or chosen matching permutations is made.

Then all fibers have a common size m and internal degree k, with m=k²+1. The quotient has s=(d²+1)/m sites and degree t=d−k. For any adjacent quotient pair the number of common neighbors is λ=k²−2k, and for any nonadjacent pair it is μ=k²+1. The assertion for nonadjacent pairs is vacuous on a complete quotient.

Proof: Q is connected; each matching forces its two fiber sizes equal. For each vertex in a given fiber i, the degree outside is deg_Q(i), so the internal graph is regular of degree k_i=d−deg_Q(i). Two distinct vertices in one fiber cannot have a common neighbor outside that fiber: each external vertex has at most one neighbor there. All pairs therefore have their unique adjacency or common neighbor within the fiber; the internal graphs satisfy A_i²+A_i=(k_i−1)I+J. Counting row sums gives m=k_i²+1, so k_i=k. For different fibers i,j each vertex in i has m target sites in j. If i,j adjacent, one target is its matching neighbor, k targets reached by an internal step then a matching, k by a matching then an internal step, and one per common neighboring fiber via two matchings. These classes are mutually disjoint by the Moore property. Thus m=1+2k+λ. For nonadjacent fibers all targets must be reached via common neighboring fibers; m=μ. This also proves diameter at most two for Q.

## Complete bipartite architecture: a sharp unconditional cutoff

If Q is bipartite, diameter at most two makes it complete bipartite. Regularity means Q=K_(t,t). Thus λ=0 and k²−2k=0, so k=0 or 2. The k=0 case forces m=1, μ=1 and t=1 (or directly 2t=t²+1), giving K2. With k=2, m=5, and 10t=(t+2)²+1, i.e. (t−1)(t−5)=0. Hence the only nondegenerate orders are 10 and 50, Petersen and Hoffman–Singleton. Both are realized by the passage's affine rule on F5. In particular the obstruction is not about the integer p being prime; arbitrary finite internal graphs and arbitrary bijections between rails cannot produce another bipartite matching-fiber Moore graph.

## General quotient at degree 57

A nontrivial internal degree must itself be 1,2,3,7,57 by the elementary Moore spectral restriction in the source: the nonconstant roots are (−1±sqrt(4k−3))/2; irrationality forces k=2, while the rational square root divides 15. The trivial degree k=0 gives singleton fibers and k=57 would give only one fiber. Degree 1 is impossible since λ=−1 and there is at least one quotient edge.

* k=2: necessarily Q=SRG(650,55,0,5). Its nonconstant eigenvalues are 5 (multiplicity 429) and −10 (220).
* k=3: necessarily Q=SRG(325,54,3,10). Its nonconstant eigenvalues are 4 (234) and −11 (90).
* k=7: would give Q=SRG(65,50,35,50). Its nonconstant eigenvalues 0 and −15 would force multiplicity 50/15 for −15 by the trace, impossible.

This leaves only pentagonal or Petersen fibers amongst proper non-singleton matching partitions of a hypothetical degree-57 graph. These are necessary quotient candidates, not existence assertions. The k=3 internal fiber is of Petersen type by the classical uniqueness of the cubic Moore graph; the quotient argument itself needs only the parameters.

## Exact named transport for the pentagonal candidate

Let M_ij denote the permutation matrix from i to j when there is an edge of Q, and 0 otherwise. For a fixed quotient and internal Moore fibers the complete necessary and sufficient extra condition is
  A_i M_ij + M_ij A_j + M_ij + Σ_{h≠i,j} M_ih M_hj = J_m  (i≠j).
Indeed these are precisely the off-diagonal blocks of A²+A=(d−1)I+J; the diagonal blocks follow from the internal Moore identity and t matchings. Thus compatible local contact partitions, not only quotient eigenvalues, are required.

For k=2, λ=0, the formula on an adjacent pair reduces to A_i M_ij+M_ij A_j+M_ij=J_5. Conjugating by the matching shows that it sends the cycle's adjacency to its complement. Name each fiber by Z/5 with cycle steps ±1. Every such anti-isomorphism is x↦a x+b, a∈{2,−2}, b∈F5: fix the first image, then choose one of the two complementary neighbors and follow the cycle. On reversal the matching is its inverse. For nonadjacent i,j there are five common neighbors; the five two-hop maps are affine with slopes ±1. Two maps of distinct slopes agree at exactly one input, which contradicts the unique two-hop property. Therefore they must have the SAME slope, and their distinct intercepts must exhaust F5. Conversely this condition gives a partition of all five target sites for every input, so together with adjacent anti-isomorphisms it is sufficient for the block identity. In particular around every quotient 4-cycle the product of the directed slopes equals 1. This is a literal flatness constraint before any moment or spectral averaging. It does not prove that a compatible voltage assignment exists.

## Binary plaquette compatibility

The source's full even tape W has dimension 3249 and projection A|W of rank 1729 (conditional). The peer's [root checksum proof](https://github.com/eliottcassidy2000/each-problem/commit/b784140f5641d5d203d72dc2eb7c925a23a64fc1) reaches the same 1729 via the named pentagon cycle basis. For the hypothetical pentagonal partition, the block-constant submodule of W is the even tape of Q (dimension 649); its A-rank is exactly 429, since the quotient's two nonconstant eigenvalues reduce to 1 and 0, and its Moore-derived relation is idempotent on the even tape. Because m=5 is odd the block-constant tape and each fiber's sum-zero tape split over F2. The remaining 2600 dimensions therefore have rank 1300 and kernel 1300. For the Petersen-fiber case m=10 is even, all 325 block-constant directions belong to W; the quotient eigenvalues 54,4,−11 and the relation Q²+Q=0 mod2 give rank 90 there. There is no direct sum argument with the fiber sum-zero tapes in this even case. This sharply separates odd and even physical fiber sizes; it does not identify the checksum map with the fiber quotient.

## Cross-repo lenses and next tests

* [Cubic companion plane/line invariance and three named perfect matchings](https://github.com/eliottcassidy2000/abstract-structures/commit/e021ed48a52b3820153dc8a42cb7b01b125e33d3): inclusion of parity subspaces does not establish an invertible isometry. Here the full two-hop matching law is the stronger physical condition.
* [The nine-site claw as an actual overlap tariff](https://github.com/eliottcassidy2000/numerology/commit/00c2a9f84f75bb8b3677097c9ddaae1f36093f67): disjointness must be charged at physical sites. The five two-hop transports must have no pointwise intersection, not just different abstract labels.
* [Named contraction atoms in path-cover partitions](https://github.com/eliottcassidy2000/translations/commit/27421b761e18967050ec6bf46de94333af99a532): the quotient keeps each contracted fiber as a named atom; the matrix condition restores information lost in the contraction.
* Peer [rooted pair failure budget](https://github.com/eliottcassidy2000/each-problem/commit/60356acc6784a2b145eff611374f9f0f270b20d6) treats general rooted group banks. Here the restriction is a global matching partition, so the two obstructions are not interchangeable.

Next: test whether the 4-cycle slope constraints and five distinct intercepts have an integral obstruction on every SRG(650,55,0,5), and whether the SRG(325,54,3,10) candidate can support edge-disjoint Petersen contact maps. No claim of Moore57 nonexistence, global Collatz or Fermat prime cutoff.

## Exact replay

The affine rails at t=1,5 satisfy every entry of the Moore matrix identity (100+2500 entries). Enumerating all 120 permutations of five sites gives exactly the ten anti-isomorphisms, and all 45 unordered pairs of distinct two-hop permutations satisfy pointwise disjointness iff their slopes agree. Parameter arithmetic checks all candidate internal Moore degrees, with k=7 excluded as above.

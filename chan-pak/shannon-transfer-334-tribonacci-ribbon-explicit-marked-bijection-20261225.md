# Transfer 334 — a direct marked bijection for the Tribonacci ribbon

[Opus S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) obtains two equal recurrences but leaves a direct bijection open. The later [run-decomposition replay](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/04-computation/verify_tribonacci_proof.py) confirms the Hamilton-path side. Here is an explicit size-preserving, reversible map with an exact read of the number of packed cycles.

The width-one ribbon has i→i+1 and every longer arc reversed. In a Hamilton path, any maximal increasing run is a consecutive interval. Distinct runs must be in descending interval order: an upward jump other than the adjacent forward edge is forbidden, and an adjacent forward edge would merge runs. Two consecutive singleton intervals are forbidden because the backward jump would have length one. Conversely these conditions suffice. Thus paths identify with compositions of n into positive parts with no adjacent parts equal to 1, in increasing spatial order.

Every directed simple cycle has consecutive interval support and a unique orientation: start at its minimum, and the only way to visit a larger vertex before closing is by the next consecutive forward step. Any backwards jump before closure revisits a prior vertex. Odd-cycle packings are therefore tilings by singleton sites and odd intervals of length≥3, each such interval bearing one of two colors.

## Common reduction tape

For remaining size n≥3, encode a run composition by one of these disjoint operations, repeating on its remainder:
- Tape digit 2: delete a first part equal to 2.
- Tape digit 3: delete first parts 1,2.
- Tape digit 1: if first part is ≥3, decrement it; otherwise first parts are 1,k≥3, decrement k.

At sizes 0,1,2 the unique composition is empty, [1], [2], so emit respectively empty, 1, 11 as the terminal tape. The three reductions are individually bijective onto all allowed compositions of sizes n−2,n−3,n−1 respectively. For digit 1 inverse, increase the first part unless it is 1, then increase the second. Terminal rules are unambiguous because remaining size is the sum of tape digits.

Decode the same tape into ribbon packings:
- Digit 1 prepends a singleton.
- Digit 3 prepends a length-3 interval carrying color A.
- Digit 2 enlarges the first tile of the residual packing by two; if it was a singleton, change it to a length-3 interval of color B, otherwise keep its existing color.

These operations also have disjoint inverse images: first singleton means digit 1; a color-A length-3 tile means digit 3; a color-B length-3 tile means digit 2 and replace it by a singleton, or any longer odd tile means digit 2 and shorten by two. Remaining size after digit 2 is always positive. The terminal packings of size≤2 consist of singleton sites. This proves the bijection for every n, no numerical equality or polynomial factorization assumption.

**Named statistic.** The number of packed cycles is exactly the number of digit 3 occurrences plus the number of adjacent digit pairs 21 in the reduction tape, including final base digits. Indeed each color-A odd tile consumes 2^k3 as a tape word (k≥0), each color-B odd tile consumes 2^k1 (k≥1), and a singleton consumes one digit 1. This marks each actual cycle from the Hamilton-run decomposition, not just their summed count. Counting by that statistic with fugacity z/2 yields the uncolored odd-cycle pack polynomial P_n(z). This recovers the known renewal generating function 1/(1−x−z x³/(1−x²)) but adds a literal inverse encoding. Exact replay all 4,841 run compositions through n=14: no collision, inverse reconstructs each composition, exact cycle statistic always matches.

## Old archive corrections

S6's general assertion that the conflict graph is claw-free is false, even within this ribbon: a length-nine directed cycle intersects the disjoint triangles on its three consecutive length-three blocks. A claw-free real-root theorem cannot be applied merely from interval structure.

Also the proposed clique-cutset product P_G=P_G1 P_G2/P_K is generally false. On the length-two undirected path with central 1-vertex clique cut, it would assert 1+3z+z²=(1+2z)²/(1+z). The exact formula keeps the state of the named clique: multiply the two outside independence polynomials when no separator vertex is selected, and for each separator vertex v add z times the product of the two outside polynomials after removing its neighbors. This is why the named frontier is necessary.

Three archive lenses: [S211 blue/black metagraph strata](https://github.com/eliottcassidy2000/math/commit/e215fb7704fb691ff5d9792a2a6766fef33b9957) retain real transitions rather than only counts; [S5 corrected pigeonhole teeth measure](https://github.com/eliottcassidy2000/math/commit/2a17e5ac05157b3d685302416f0c81721bea8cf6) warns against mistaking a weighted tile for a scalar count; [S57 folded weight/spectrum anti-correlation](https://github.com/eliottcassidy2000/math/commit/8afcbde8ede7a4e298c57a92807598584c8b2082) keeps the joint mark. The related [Collatz active excursion Catalan-gap grammar](https://github.com/eliottcassidy2000/each-problem/commit/33851308e02c3ca14afbbdb73dfc48e1007a1d3c) has a different, exact renewal inventory; compare the [peer ribbon longest-cycle cutoff](https://github.com/eliottcassidy2000/each-problem/commit/19be9533b7ddbbc2d3ba55d972bc7ada9a062042). None of these width-one results proves exact Chan–Pak coverage of all odd targets.
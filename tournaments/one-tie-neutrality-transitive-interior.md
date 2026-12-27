# A local neutrality criterion for one missing pair

This gives a physical cancellation family for the [signed missing-edge formula](https://github.com/eliottcassidy2000/each-problem/commit/aea4d245ba2e13fdeb1a9ee57e4df9d5b3201a4e). Let u,v be the only missing pair and let the remaining vertices 1,...,m form a forward transitive tournament. Set p_i=1[u→i], q_i=1[v→i]. Let P be the unsigned ordinary odd-cycle packing count at fugacity 2, and H the directed Hamilton path count of this oriented partial tournament. Then

    H−P = −1 + sum_i (p_i XOR q_i)
               − sum_(i<m) [p_i(1−q_(i+1)) + q_i(1−p_(i+1))].

In particular, H=P iff the singleton charge exceeds the adjacent charge by exactly one. This is a four-symbol local test; there is no Hamilton path computation in it.

For proof, each endpoint-to-endpoint correction path has a nonempty increasing interior. Its complementary packing value is 1 since the complement is transitive. The empty correction is −1. An interior singleton gives +1 in the direction for which the endpoints attach, precisely the XOR condition. For distinct fixed first and last interior vertices i<j, the signed sum over the optional vertices between them is −(1−1)^(j−i−1), times the two endpoint-incidence indicators. It is −1 just for adjacent i,j, and zero otherwise. This proves the formula.

Repeating a port symbol any number of times does not change the defect: each new duplicate adds the same XOR indicator to the singleton and adjacent charges. Thus every neutral compressed word lifts to infinitely many neutral words. Equality here compares the unsigned and signed counts *in the partial tournament*, not equality to the Hamilton count of either completion of the tie.

## A strong example with any three positive block lengths

Use the port word (10)^r(11)^s(01)^t, with r,s,t≥1. The compressed word has singleton charge 2 and adjacent charge 1, so its defect is zero. The (10),(11),(01) blocks are forward between themselves. The whole board is strong: each block is on a directed cycle through u, and v is on u→(10)→v→(01)→u. The same argument with individual vertices works at all multiplicities.

There is even an exact count:
    
    H=P=2+(2^(r+s+1)−2^s−1)(2^t−1).

Deleting u leaves the transitive order (10),v,(11),(01), so every cycle uses u and at most one cycle can be packed. Write A=(1+z)^r, B=(1+z)^s and C=(1+z)^t−1. The directed cycle length polynomial is z[(AB−1)C+(A−1)zBC]: if v is not used, choose a nonempty subset of the first two blocks; if v is used, it must follow a nonempty (10) run and may precede any (11) run. In both cases a nonempty (01) run returns to u. Thus P is one plus the evaluation at 1 minus the evaluation at −1 of that polynomial. At (r,s,t)=(1,1,1) this gives 7 on a strong five-site partial tournament.

Exact replay checked the local formula against independent Hamilton subset DP and explicit odd-cycle packing on all 5,461 port words of sizes m=0,...,6. The signed path cancellation uses adjacency in a single ordered remainder, not the abstract path-shaped odd-cycle conflict graph. No assertion is made about an interior containing cycles or more than one missing pair.

Related archival angles: [Zeckendorf path fugacity](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a) motivates local charges but is a different path model; the [old completeness boundary at 7](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) makes the five-site example diagnostic; [monotonic source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) preserves counts with an external source, whereas port duplication preserves equality without sacrificing strong connectivity.

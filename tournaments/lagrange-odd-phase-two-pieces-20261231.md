# The odd q-phase selector: a two-piece test, and why bounded patterns cannot decide it

Take q odd, q≥3. By the [squarefree phase formula](https://github.com/eliottcassidy2000/each-problem/commit/3b692821bf415ff07cce05783e32c62d56d5a0db), the spanning coefficient is positive exactly when the tournament can be partitioned into directed cycles of lengths q mod 2q. This is a support criterion, not a formula for the entire coefficient.

**Exact reduction.** Test strong components independently. Each component must have size divisible by q. Odd components then pass. On each even strong component it is necessary and sufficient that **two** disjoint strong subtournaments, both with order q mod 2q, partition it.

To prove necessity suppose there are k legal cycles in a partition of an even component. Then k is even. For k>2 contract the cycles, retaining an arc when any contact has its direction. The result is a strong semicomplete digraph (opposite arcs permitted). There is a directed cycle through k−1 of these blocks. Indeed it contains a directed cycle of length 2 or 3, and a cycle below full size can be extended in length by one: insert a mixed outside vertex when possible. If none can be inserted each outside vertex beats the entire cycle exclusively or loses to it exclusively (a cyclic scan proves this also with bidirected contacts). Both types occur by strong connectivity, and some loser must beat some winner. Use these two and all but one consecutive segment endpoint of the old cycle, that is, k′−1 consecutive vertices of a k′-cycle. This gives length k′+1. The union of the selected k−1 blocks is strong by their internal strong connectivity and the joining arcs, and its size is q mod 2q. Use the remaining block as the second piece. Each strong piece has a spanning directed cycle by the same extension argument. This also handles the original odd component case.

As context, in 2-vertex-strong tournaments the known complementary-cycle theorem already supplies lengths q,n−q at the eligible even sizes; see [Bang-Jensen–Gutin, theorem 13.7.1 and the order-six remark](https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=545). It is the singly connected case that requires care.

**Sharp obstruction to a bounded piece.** Begin with the transitive order 1,…,a+b, arcs forward. For a,b≥3 reverse precisely

    (1,a), (a,a+1), (a+1,a+b).

The two intervals A,B are strong via their long return edges. They communicate both ways since the middle reversal is B's unique return to A. Every cycle within an interval needs its long return. Every crossing cycle uses the middle edge and thus meets *both* internal returns. So any factor with ≥2 cycles has exactly two, one per interval. Each has a unique Hamilton cycle: after its return it must visit the whole interval in increasing order. For even total order the selector is therefore (2q)² if both lengths are q mod 2q and zero otherwise.

Consequences:

* At n=6q the choice a=b=3q is the first possible positive even strong example with no complementary q-cycle. Below 6q the only eligible even sizes are 2q,4q, and the two-piece test forces one piece of size q. For q=3 this first exception is the 9+9 split on 18 sites.
* Taking equal arbitrarily large odd multiples of q proves there is no fixed bound on the smaller witnessing piece.
* Even the **entire named score vector** is independent of the split at fixed n. The changes in outdegree at a and a+1 cancel, leaving only −1 at 1 and +1 at n. Compare (a,b)=(s,s) with (s−1,s+1) for a large odd multiple s of q. The second has selector zero. For every fixed K the two boards exhibit exactly the same induced patterns of size ≤K once s≥K+3. In fact the four distinguished endpoints may be colored in order. Keep whichever endpoints a pattern uses, and place its other sites in the same order inside the two open intervals, each having room for K. All specified orientations persist. Thus bounded induced **presence/absence** tests plus named scores and SCC sizes cannot decide this. The claim does not cover exact induced multiplicities, or scores attached to the vertices within a pattern.

A direct exhaustive search for two strong pieces is still an exponential procedure; the reduction does not prove a polynomial algorithm or a Chan–Pak assertion.

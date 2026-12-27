# Permanent cycle-cover criterion and exact SCC generating series

Source [S85](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b). Let A be tournament adjacency, diagonal0. Permanent counts spanning directed cycle covers. Determinant weighs a cover with c cycles by (−1)^(n−c). A tournament has no cycles of length1 or2.

A directed cycle stays inside one SCC, and every nonsingleton SCC has a spanning directed cycle by the elementary cycle-extension lemma. Thus

    per(A)>0 iff every SCC has at least3 vertices.

Strongness suffices but is not necessary: ordinal joins of three-cycles have a cycle cover, while their Hamilton count can be much smaller than the strong maximum. A universal numeric H threshold cannot characterize per(A)>0; for instance add an ordinal singleton to any board with positive permanent, preserving H while making the permanent zero.

Let E and O count covers with even/odd numbers of cycles. Then per=E+O, det=(−1)^n(E−O), and

    per²−det²=4 E O.

The archived equality through n≤5 follows because every possible cover is one cycle. At n6 the only possible cover modes are one 6-cycle or two directed triangles, so equality fails precisely when both exist (equivalently strong plus a disjoint triangle pair). The same exact criterion for n7,8 uses spanning two-cycle splits of sizes (3,4) or (3,5),(4,4) respectively; at these sizes no three-cycle cover fits. This is a parity-of-cover-support statement, not a determinant versus permanent asymptotic equivalence.

## Enumeration

Let T(z)=sum_(n≥0)2^binom(n,2) z^n/n! be the formal labeled tournament EGF. Ordered SCC words give S(z)=1−1/T(z) for the strong-component alphabet (including singleton z). Deleting singleton components from the alphabet yields the exact EGF for permanent-positive tournaments (empty board included):

    P(z)=1/(1−S(z)+z)=T(z)/(1+z T(z)).

This is a formal coefficient identity even though T has radius zero. It also gives an exact recurrence by multiplying P(z)(1+zT(z))=T(z).

For a fair random tournament, a designated singleton SCC at a cut with a predecessors and b=n−1−a successors requires all n−1 incident arcs prescribed plus all ab cross arcs forward. Union over splits gives singleton probability ≤n sum_a binom(n−1,a)2^(−(n−1)−a(n−1−a)). The endpoints a=0,n−1 are a source or sink. They contribute 2n2^(−(n−1)), subtracting at most n(n−1)2^(−(2n−3)) for overlaps (source and sink). At a=1 or n−2 contribution ≤2n(n−1)2^(−(2n−3)); for 2≤a≤(n−1)/2 use binom(n−1,a)≤n^a and ab≥a(n−1)/2 to sum a geometric tail O(n³2^(−2n)). Thus

    Pr[per(A)=0] = 2n2^(−(n−1)) + O(n³2^(−2n)).

This distinguishes the permanent obstruction from Hamilton magnitude even at large order. Compare the peer's [strong simultaneous spectral families](https://github.com/eliottcassidy2000/each-problem/commit/c2605be7201722f6596fe60ad099841e513d4603): a cycle-cover register can tie while actual Hamilton paths differ. The exact SCC EGF is a structural alternative to a guessed subcritical H threshold.
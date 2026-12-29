# The exact random-card collision threshold and corrected Mode A/B fiber scale

Transfer 1244 revisits [Opus S232](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838). It treats deletion fibers as if disjoint and approximately complete, and extrapolates polynomial growth of class ratios. In fact the typical overlap regime has an exact random-card threshold, and the class ratios are exponential.

## Theorem (all large induced sizes, uniform random labeled tournament)
Let A(T)=max over distinct u,v of the number of outside vertices w on which the signed rows of u and v agree. With probability 1-o(1) as n→∞:

1. The largest r for which two DISTINCT r-vertex subsets have isomorphic induced tournaments is exactly A(T)+1.
2. Every induced card of size r>A(T)+1 is rigid and no two such cards are isomorphic even after converse merging. No such card is isomorphic to the converse of any other card of that size.
3. A(T)=n/2+O(√(n log n)) with high probability. In particular this is an exact structural threshold near one-half; it is not restricted to deleting one or two vertices.

### Proof
Consider a bijection f:U→V between two r-subsets. Its moved domain support has s sites; the union of the moved domains and images has at most 2s sites. All other sites in U are fixed. We prove uniformly for r≥0.4n that an ordinary isomorphism is either the identity or a one-vertex replacement, with high probability.

**Small support, 2≤s<64.** The directed partial injection on moved labels is a disjoint union of chains and cycles, all nontrivial. For an outside fixed vertex w to satisfy the comparisons, the independent fair signs T(u,w) must agree along every moved arrow u→f(u). The number of independent equalities is s minus the number of directed cycles. This is ≥2 for s≥3. For s=2 the only exception is a single transposition cycle; that is impossible in a tournament isomorphism because the arc on that pair reverses. Every remaining moved map therefore has at most probability 1/4 per outside site, independently across outside sites. The fixed set must contain r−s≥0.4n−63 such sites, significantly above n/4. A binomial upper-tail estimate is exponentially small, and the number of candidate moved maps is at most n^(2s). The fixed-site subset need not be union-bounded: directly count the eligible outside sites. This controls every choice of U,V with small support.

**Large support, s≥64.** At least M=binom(r,2)−binom(r−s,2)−s/2≥s(r−2)/2 unordered edge positions move under f. The comparison arrows between physical unordered edges form partial-injection chains and cycles. Select at least M/3 disjoint comparisons (each pairs completely distinct orientation bits), hence at least s(r−2)/6 independent fair equality requirements. A given map has probability at most 2^(-s(r−2)/6). There are at most 2^n n^(2s) maps of this moved support size: pick the fixed set, moved domain, and images. For r≥0.4n, and s≥64, the geometric sum of these bounds tends to zero. This extends the small-deletion separation in [Transfer 1227](https://github.com/eliottcassidy2000/each-problem/commit/926c3268747487090030c9472e52f0c0a118ade7) by separating small-support comparison maps before union-bounding the fixed set.

If s=1, the only possibility is replacing u by v, and the r−1 fixed vertices must all be among their A(u,v) agreeing outside neighbors. Conversely picking all those agreeing sites and appending respectively u or v gives identical induced cards of size A(u,v)+1. The maximum A is at least 0.4n with high probability by the binomial distribution of one named pair, and at most n/2+O(√(n log n)) by a binomial tail union bound over pairs. This proves the exact threshold. The same-set nontrivial ordinary automorphism cases are already excluded, since they cannot have s=1.

An anti-isomorphism cannot fix two vertices (their mutual arc could not reverse). Thus any anti-isomorphism on an r-card has s≥r−1, in the large-support case. Independent fair comparison bits are unchanged by choosing the opposite prescribed sign, so the same union bound excludes all anti-isomorphisms for r≥0.4n, including self-converse cards. This proves the merged assertion.

## Corrected mean deletion-fiber size
Write V_n for the number of ordinary tournament classes and count the number of distinct n-class children per (n−k)-parent, averaged uniformly over parent classes. For every deletion depth k≤(1/2−ε)n with fixed ε>0, generic children have all binom(n,k) cards distinct by the theorem. Density one among uniform labeled classes transfers to density one among ordinary classes: the Burnside leading estimate V_n~2^binom(n,2)/n! gives a negligible fraction of nonrigid classes, and on rigid classes labeled and class weighting differ by a constant. Thus the total incidence count is (1+o(1))V_n binom(n,k) and
`mean fiber=(1+o(1)) 2^(k(2n−k−1)/2)/k!`.
The same holds in the merged quotient: its class counts asymptotically halve, and the card threshold excludes converse collisions. The error is uniform for this range of k because one event controls all large induced sizes. In particular Mode A mean fiber is asymptotic to 2^(n−1), Mode B to 2^(2n−3)/2; they are NOT polynomial or approximations by n−1 or binom(n−1,2). Their plain V-ratios additionally have falling factorial denominators (n)_k.

## Exact marked edge recursion instead
For deleting a fixed named block of k sites from the full labeled orientation cube, the retained-parent projection is the literal Cartesian product Q_binom(n−k,2) □ Q_[k(2n−k−1)/2]. Each fiber is a cube, not a clique; across adjacent parent vertices the extension bits must agree, giving a perfect matching rather than a complete bipartite product. Thus the labeled edge recurrence is exact:
`E_total = 2^b E_parent + 2^a E_fiber`, a=binom(n−k,2), b=k(2n−k−1)/2.
Forgetting the deleted marks destroys the product and permits overlaps between different deletion fibers. The theorem supplies a generic distinct-card count, not a disjoint global factorization of the unmarked graph or a general reconstruction theorem.

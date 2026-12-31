# Two shared roots turn tournament P5 into fairness

Glazer's [Borel prognostics](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex) axiom P5 is a nullity implication for opposite supports, not a numerical independence identity. This note tests three different tournament analogues. Its theorem assumes an ordinary vertex-exchangeable numerical law, or a nonempty family of such laws with nullity defined by unanimity. It does not derive a numerical representation from purely qualitative tournament axioms.

Split vertices other than 1 and 2 into two infinite sets. Each bank contains its internal edges and its edges to both roots, but neither bank contains the edge between the roots. Thus the banks share two vertices and no observed edge. Apply P5 to Borel events supported on these two banks. **The fair iid edge law is the only numerical law satisfying this version, and the only nonempty unanimous family satisfying it is its singleton.**

## The common two-root statistic

Write A_ij=±1 for the skew orientation matrix. On each bank take the empirical average of A_1j A_2j over its nonroot vertices j. The sequence of products over all nonroot vertices is exchangeable. By the exchangeable Bernoulli representation (equivalently de Finetti applied after converting signs to bits) and the conditional strong law, both averages converge almost surely to the same L, under every vertex-exchangeable law. If E is left limit ≤q and F is right limit >q, their intersection is universally null. By P5 either E is universally null or F is universally null. For rational q this implies that the law of L is a point mass at the same c under every member of the family. Indeed any two distinct points in the union of the supports could be separated by such a rational, with both events then nonnull.

## Skew symmetry rules out a nonzero common statistic

Let eta=E[A_12 A_23 A_34 A_41] and c_1=E[A_13 A_23]. Exchangeability and the conditional product law give eta=E[L²] and c_1=E[L], since the product of two distinct observations equals the four-cycle sign after relabeling. In fact there is a numerical inequality

    E[L²] ≥ 2(E[L])².

For the n-card matrix A and the all-ones vector 1, set q_n=||A^T 1||²/n³≤||A||op²/n². Nonzero singular values of a real skew matrix occur in pairs. Thus tr(A⁴)/n⁴≥2q_n². The expectation of the trace expression tends to eta, by separating the terms with four distinct indices; and E[q_n] tends to c_1, by separating the terms with three distinct indices. Jensen proves the inequality. The paired-singular-value argument works on both even and odd cards: the forced zero mode for odd n does not affect it. In particular, if L=c almost surely, then c²≥2c², hence c=0 and eta=0.

By the [four-cycle rigidity lemma](https://github.com/eliottcassidy2000/each-problem/blob/ecd52a41be0afc8e23958f5a09b9cd8d513f367a/tournaments/prognostic-four-cycle-rigidity-20261231.md), eta=0 forces the law of every finite card to be fair, hence the full Borel law is fair. Conversely, the banks have disjoint edge sets, so under the fair law their entire Borel sigma fields are independent. This proves the iff, including for unanimous families. It suffices to test only the countably many rational threshold pairs above.

## Why sharing just one root is different

The circular tournament, built from iid uniform positions on the circle and orienting by clockwise distance in (0,1/2), is exchangeable and not fair: for two roots separated by distance d in [0,1/2], L=1−4d, which is nonconstant. Conditional on a single shared root's position, the two rooted banks are independent and each rooted bank's law is independent of the position by rotational symmetry. Thus the banks are unconditionally independent, so the one-root version of P5 holds. Disjoint vertex banks also have independent laws in this example. The extra root, not a change in the parity of the finite sample size, is the decisive additional observation.

The inequality is sharp: take a bounded, nonconstant, mean-zero function g on a probability space and let A_ij have conditional mean g(U_i)−g(U_j), independently over unordered pairs given iid U_i, with |g|≤1/2. Then L=g(U_1)g(U_2)+E[g²], so E[L²]=2(E[L])². This supplies a nonfair model right at the spectral bound.

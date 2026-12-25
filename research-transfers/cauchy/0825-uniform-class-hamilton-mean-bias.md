# Transfer 825 — sharp Hamilton mean bias from cyclic twin triples

Historical source: opus S90dw (3678f3181c14d624bc2dd3a809b9dc66147dee6a). This checkpoint changes only session-state metadata, but its message asserts mean H=23/3. That value is correct for the uniform *unlabeled class* law at n=5, not the stationary law of physical uniform arc flips (which is induced by uniform labeled boards, and has mean 15/2 there).

Let H count directed Hamilton paths, mu=n!/2^(n−1), U the uniform unlabeled class, T the uniform labeled tournament. Then as n tends to infinity

E[H(U)]/mu = 1 − 2(n−3)(n−4)·2^(−2n+4) + O(n^6 2^(−3n)).

In particular the unlabeled mean is eventually strictly below the labeled mean, despite its opposite direction at n=5. This is a genuine orientation-count bias, not an eigenvector normalization effect.

## Exact mean conditional on a single three-cycle automorphism

Fix a cyclic permutation on three specific vertices. Conditional on invariance under it, those vertices form a cyclic triangle module: their internal orientation has two possibilities; each external vertex has a single independently chosen orientation to all three; the edges among external vertices are independent fair bits.

For an ordered permutation of all vertices, consider its three marked triangle positions i<j<k. Unconditionally the chance of a Hamilton path in that order is 2^(−(n−1)). Conditionally the ratio is:
* zero if j−i=2 or k−j=2, since the single external vertex sandwiched between two marked sites would have to point both ways relative to the same module;
* two if the three marked sites are consecutive, since among the three directed triangle arcs two required arcs have joint probability 1/2 rather than 1/4;
* one otherwise. In this last case there is at most one required edge within the triangle and no repeated external-module constraint, so the required constraints are independent fair bits.

At n≥4 there are binom(n−2,2) triples with each of the two named gap-equals-two events, n−4 with both, and n−2 contiguous triples. Inclusion-exclusion gives the exact conditional expectation ratio
1−[2 binom(n−2,2)−(n−4)−(n−2)]/binom(n,3)
=1−(n−3)(n−4)/binom(n,3).
At n=3 direct calculation gives ratio 2. The entire correction comes from literal marked sandwiches, not just the probability of a cyclic triple.

## Bias of the class weighting

Put A=2 binom(n,3)2^(−2n+4), the expected number of automorphisms of single-three-cycle type, and let R be the expected number of all other nonidentity automorphisms. Transfer 814 gives R=O(n^6 2^(−4n)). Uniform class averaging is exactly
E[H(U)] = E_T[|Aut(T)| H(T)] / E_T |Aut(T)|.
Expand the numerator by summing H over fixed-board events for each automorphism. The identity contributes mu; single-three-cycle elements contribute mu A times the conditional ratio above. The other elements contribute at most n! R because H≤n! for every board. Dividing by mu, their contribution is O(n^6 2^(−3n)), and the denominator is 1+A+R. The leading relative shift is therefore exactly minus A times the marked-sandwich deficit (up to the stated error), proving the formula. The discrepancy between the two stationary weights is exponentially small in comparison to fluctuations of H itself.

## Finite exact replay

Generate classes by orbit traversal using adjacent transpositions of vertex labels, starting with every unassigned labeled bitmask. For each representative count Hamilton paths by subset DP (extend each last vertex to an allowed new vertex). The exact sums over classes for n=3,4,5,6,7 are 4,12,92,1224,35180 on 2,4,12,56,456 classes. Thus mean H(5)=92/12=23/3 exactly, whereas the labeled mean is 15/2. At n=6 the unlabeled mean 153/7 is below 45/2, and at n=7 it is 8795/114 below 315/4. No all-small-order threshold is inferred from the asymptotic.

Three archive lenses: the labeled/unlabeled class weighting (39724d73d3090c353a5e3cfec3a5298a6674e7fe), shared-endpoint pieces (15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and weighted path-cover substitution (S158 in the archive). Compare Gauss's orbit-size entropy correction (90ecde16ca4c1a22d1295c13a30892e3c3817848 in each-problem). The same rare symmetries bias the measure, but the coefficient changes because the Hamilton path has a named forbidden sandwich. This is not a global extremal or forbidden-path-count proof.

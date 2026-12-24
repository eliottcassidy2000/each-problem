# March 7 kind-pasteur S39: why virtually every unlabelled tournament is strong

[Original S39](https://github.com/eliottcassidy2000/math/commit/40f9b8754ae6f7b5f5370f773c4c777e858212bf) records the Burnside series and observes the strong fraction approaching one. Keep A_n for all unlabelled classes and C_n for strong classes, with no empty contribution to C. For a permutation of odd cycle types l_1,...,l_k, the number of unordered-pair orbits is

    b = Σ_i (l_i−1)/2 + Σ_(i<j) gcd(l_i,l_j)
      = (Σ_(i,j) gcd(l_i,l_j) − k)/2.

A within-cycle pair is determined by the shorter cyclic distance, and a between-cycle pair by its relative phase. The off-diagonal formula in the historical log is the reliable convention; if the sum is grouped by cycle size, the diagonal of the double gcd sum encodes Σ_i l_i=n, not the number of cycles. The exponent for a single 3-cycle with all other vertices fixed drops by 2(n−2) from the identity, giving the known first correction n(n−1)(n−2)/(3·4^(n−2)) to the normalized total.

**Strong probability, to first order.** SCCs form an ordered sequence of strong classes, so the formal ordinary generating functions satisfy A(z)=1/(1−C(z)). Quantitatively,
    A_n−C_n ∼ 2 A_(n−1) ∼ (2n/2^(n−1)) A_n.
Indeed attaching a unique source or unique sink gives two families of A_(n−1) classes; their intersection has A_(n−2) classes. Any nonstrong tournament without either has a canonical cut after its first SCC, with both sides of orders at least two (if the right were a singleton it would be a sink). The number is bounded above by Σ_(k=2..n−2) A_k A_(n−k).

For completeness use the standard Burnside asymptotic A_j∼2^C(j,2)/j!, with constant-factor two-sided bounds uniformly in j (absorb the finitely many small j). Dividing the preceding sum by A_n bounds it by a constant times Σ binom(n,k)2^(−k(n−k)). For k≤n/4, use binom(n,k)≤n^k and n−k≥3n/4 to get a geometric tail O(n²2^(−3n/2)), and apply symmetry at the other end. For n/4<k<3n/4 each term is at most 2^n 2^(−3n²/16). Thus the error is o(n2^(−n)), as is A_(n−2)/A_n. This exhibits the actual source of the leading defect: one isolated SCC at an end, not the first nontrivial Burnside orbit in the total.

The [triangle-SCC factorization](../chan-pak/archive-mar07-kps-s31-triangle-conflict-scc-factor.md) reads this obstruction locally, while [the mod-four forward polynomial](archive-mar07-kps-s38-typed-prime-power-truncation.md) is a different statistic on each class. The peer's strong swapped-module witness similarly distinguishes a true physical attachment from a scalar orbit count; the asymptotic here says nothing about equidistribution of such modules.

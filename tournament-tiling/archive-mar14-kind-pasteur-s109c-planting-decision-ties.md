# The exact quarter-distance plateau, and the first unavoidable decision ambiguity

Source: [March 14 S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c). Write P for uniform labelled orientations, Q for the unknown uniformly planted Hamilton path, M=n!/2^(n−1). By S106j, Q/P=H/M. Hence the optimal decision with equal priors says planted at H>M and uniform at H<M, with either decision optimal at equality. The total variation is Σ_(H>M) P(H)(H/M−1).

At n=3 the count/H table is (1:6,3:2), at n=4 (1:24,3:16,5:24), at n=5 (1:120,3:120,5:240,9:240,11:120,13:120,15:64). For example at five vertices the tournaments below M=7.5 have mass 480/1024, and deficit total 120·6.5+120·4.5+240·2.5=1920, so TV=1920/(1024·7.5)=1/4. The other two rows likewise give 1/4. The optimal equal-prior success probability is therefore 5/8 across these orders, but the decision rule has an actual tie set at order four of probability 1/4 under both laws. A scalar success probability hides that ambiguity.

For n≥4, M has denominator exactly 2^(s₂(n)−1), where s₂ is binary digit sum, since v₂(n!)=n−s₂(n) by summing floor divisions by powers of two. Thus a tie H=M is possible only at a power-of-two order. Conversely at n=4 it occurs as above; larger power-of-two orders require a physical H witness, not mere integrality. At all non-power-of-two orders the optimal decision is unique on every observed board. The asymptotic variation is still 1/√(πn), so the early equality does not imply persistent constant detectability.

Roots S79 entropy versus range, S92 tetrahedral four-way read, S106j likelihood. Sylvester S6029's unique orientation boundary motivates retaining the tie set, not just reporting the scalar optimum.

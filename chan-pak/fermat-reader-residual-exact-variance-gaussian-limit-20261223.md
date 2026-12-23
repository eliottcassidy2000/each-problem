# Binary-reader signed residual: exact variance and a Gaussian limit

Source [harmonic_reader_residual_20261116 / RESIDUAL.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/harmonic_reader_residual_20261116/RESIDUAL.md), base1246 / expanded5948. The source proves positivity and sharp upper bound for E, plus mean n/8+2^(−n−2). This note identifies its exact finite variance and asymptotic law for the uniform physical binary address, not the distribution conditioned on realizing any prescribed H.

Let x_i∈{0,1} be independent fair bits; λ number of one-runs and w=Σx_i. The source identity is E=λ−w/2+Σ_(i>j)2^(−(i−j+1))x_ix_j. Since λ=w−Σ_(i=1)^(n−1)x_ix_(i+1),
  E= (1/2)Σx_i + Σ_(d=1)^(n−1) a_d Σ_(i=1)^(n−d)x_ix_(i+d),
  a_1=−3/4, a_d=2^(−d−1) (d≥2).
Put ε_i=2x_i−1, S_m=Σ_(d=1)^m a_d, S_0=0. Orthogonality of distinct Walsh characters gives EXACTLY
  E−mean(E)=Σ L_i ε_i+(1/4)Σ_d a_d Σ_i ε_i ε_(i+d),
  L_i=(1+S_(i−1)+S_(n−i))/4.
Consequently
  Var(E)=Σ_i L_i²+(1/16)Σ_(d=1)^(n−1)(n−d)a_d².
All terms are explicit rational numbers. For m≥1, S_m=−1/2−2^(−m−1). Thus every interior first-order Walsh coefficient tends to zero away from the two boundaries; Σ_i L_i²=O(1). This is the missing named-boundary distinction: the bulk variance comes entirely from pair interactions. The weighted sum is n/16 times Σ a_d² + O(1). Since Σ a_d²=9/16+1/48=7/12, the sharp variance slope is 7/192.

**Gaussian bulk law:** (E−mean E)/sqrt(n) converges in distribution to N(0,7/192). For fixed m, truncate the Walsh expansion at d≤m, ignoring the bounded-L² linear term. Write the sum as a sum of bounded, centered, stationary m-dependent variables on a doubly infinite iid sign tape, with at most m terminal variables changed (bounded total for fixed m). The usual m-dependent CLT follows by partitioning into independent blocks of length growing as n^(1/4), separated by m discarded sites; their bounded maxima are o(sqrt n), the variance of discarded sites is o(n), and Lindeberg applies. The covariance of distinct monomials is zero, hence the limit at fixed m has variance Σ_(d≤m)a_d²/16. The omitted tail has squared L² norm precisely Σ_(d>m)(n−d)a_d²/16, which after dividing by n tends uniformly to zero with m. Chebyshev and the converging Gaussian variances establish the full result. No independence between E and the product term is asserted.

This is an exact quantitative improvement over the bounded-difference estimate for typical signed correction: at fixed n, standard deviation ~sqrt(7n/192), with a deterministic one-sided mean of ~n/8 and the previous worst-case ~n/3. A product-window inverse cannot replace that correction with its mean without studying the selected address condition.

Three distinct prior hooks: the archive's positive run decomposition and alternating extremizers, Riemann's named weighted phase/moment reconstruction, the uniform-word Rule90/Walsh interaction distinction; Erdos's signed-jump square-root cancellation is a separate model with the same orthogonality-before-contraction strategy. The result does not prove Chan–Pak or prime adjacency.

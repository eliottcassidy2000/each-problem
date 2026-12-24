# S90aq: the second scale in the k-nacci root deficit

[Historical source](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a). Let τ_k∈(1,2) be the positive root of y^k=y^(k−1)+⋯+1 for k≥2, and δ=2−τ_k. The archived identity is δ=τ_k^(−k). Its exact analytic inversion gives

    δ = Σ_(j≥1) [binom((k+1)j−2,j−1)/(j·2^(j−1))] (2^(−k))^j
      = 2^(−k) + (k/2)·2^(−2k) + (k(3k+1)/8)·2^(−3k) + O(k³ 2^(−4k))  as k→∞.

Indeed δ=a(1−δ/2)^(−k) with a=2^(−k); Lagrange inversion gives the coefficient of a^j as 1/j times the coefficient of u^(j−1) in (1−u/2)^(−kj). The expansion selects the small root, not the other solution δ=1 of the multiplied equation. The small positive branch is identified by monotonicity of δ(1−δ/2)^k on [0,2/(k+1)] and τ_k>1; the function declines to its value 2^(−k) at δ=1, giving only one solution strictly below one. For convergence at the target a, the positivity and the binomial bound give coefficients at most (Ck)^(j−1) for absolute C. This yields the uniform geometric remainder for sufficiently large k.

This resolves the first correction to the simple 2^(−k) asymptotic without extrapolating the finite trace triangle or using any prime-pattern assumption.
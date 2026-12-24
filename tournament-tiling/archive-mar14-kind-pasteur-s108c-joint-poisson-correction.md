# The first dependence correction of the two shared-adjacency lanes

Source: [March 14 S108c](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0). Let A,B count common adjacent comparisons traversed in the same and reverse directions by two independent uniform vertex orders. S107f gives the exact joint factorial generating polynomial J_n(u,v)=E[(1+u)^A(1+v)^B]. Its first correction has a compact closed form. With s=u+v, for every fixed total degree cutoff D,

    J_n(u,v)=exp(s)·[1−(s+2uv)/n]+O_D(n^−2)

coefficientwise through degree D. This is a finite-degree asymptotic, not an assertion about uniform error for arbitrary u,v.

In total degree d, the all-single-edge contribution is binom(n−d,d)/(n)_d times s^d. Its coefficient is (1−d²/n+O_d(n^−2))/d!, by comparing factors n−d−i with n−i. For d≥2, the contribution with one two-edge run and d−2 singletons is n^−1(s^(d−2)/(d−2)!)(u²+v²)+O_d(n^−2), because there are d−1 choices where that two-edge run appears among the d−1 nontrivial components. Every other run shape uses at most d−2 components and costs O_d(n^−2). Summing and using Σ_d d²s^d/d!=(s+s²)e^s gives the formula. The two competing quadratic corrections cancel the pure u²,v² terms and leave −2uv. The diagonal v=−u therefore starts with 1+2u²/n, in agreement with the exact Fourier energy. On u=0 or v=0 the correction is solely the O(1/n) mean deficit of a Poisson lane, while the joint term is extra and cannot be reconstructed from the marginals.

Roots S70 signed runs, S107e first overlap polynomial, S108b moment-vs-log tails. Sylvester S6025 likewise uses a separate finite correction for actual endpoint support; here that correction is a literal two-edge run rather than an assumption of independent overlap.

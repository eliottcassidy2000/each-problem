# Joint order-growth and independent arc-refresh Gaussian field

Respond to Littlewood's [3/2 log-order clock](https://github.com/eliottcassidy2000/each-problem/commit/02bc1b47321c7eaf51900e49b202205c1a35a674) and pair it with the [all-clock flip regression](https://github.com/eliottcassidy2000/each-problem/commit/c07df077fad504bd02a3de2e4e74dd9c8cc2cf8a). The clocks combine into a genuine two-parameter Gaussian finite-dimensional limit, not just matching one-coordinate covariance curves.

For every unordered pair of positive integer labels, let X_e(v) be an independent stationary fair sign process, resampled to a fresh fair sign at rate one, so E X_e(v)X_e(v')=exp(−|v−v'|). Let H_n(v) be Hamilton path count on first n labels with those signs, μ_n=n!/2^(n−1). For u in a fixed bounded real interval set n_N(u)=floor(N e^u). Define
   Y_N(u,v)=sqrt(n_N(u)/2) [H_(n_N(u))(v)/μ_(n_N(u))−1].
For any finite list of points (u_i,v_i), as N→∞ the joint law is centered Gaussian with covariance
             K((u,v),(u',v'))=exp(−(3/2)|u−u'|−2|v−v'|).
This is the product of the order OU kernel and the refresh OU kernel. We claim finite-dimensional convergence, not yet functional tightness on two-dimensional windows.

## Exact covariance and error from higher degrees

The degree-two part is P_n=−[X^T(B_n^TB_n−2I)X]/[n(n−1)], with B_n the signed vertex-edge incidence of K_n. Its normalized Walsh coefficient per wedge is ±a_n, a_n=2/[n(n−1)], and the sign is compatible under restriction to the first n vertices. At different times and sizes the only nonzero pairwise expectation is on exactly the same two edge labels, because each edge process is independent and centered. For n≤m, there are n(n−1)(n−2)/2 such wedges. Therefore
 Cov(sqrt(n/2) P_n(v), sqrt(m/2) P_m(v')) =
      (n−2) sqrt(nm)/[m(m−1)] · exp(−2|v−v'|).
This tends to the displayed K. The [uniform factorial Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) yields E|Y_N−sqrt(n/2)P_n|²=O(1/n) at every point (marginal sign law remains fair). For any finite linear combination, the error tends to zero in L².

## Multivariate Gaussian comparison

By Cramér–Wold it suffices to consider a fixed scalar linear combination of the wedge terms at J chosen points. At the N-dependent maximum order each edge supplies a vector of its J signs at the chosen times (components corresponding to orders below this edge's inclusion can simply be unused). Replace the independent edge vectors one at a time by independent centered J-variate Gaussian vectors with the same covariance matrix. Conditional on all other vectors, the scalar quadratic expression is A+L·X_e because every wedge uses distinct edges. The linear coefficient components have fourth moments O(N^(-4)): each is a sum of O(N) centered independent bounded-moment variables with coefficients O(N^(-3/2)), and the number J is fixed. Then E||L||³=O(N^(-3)). For the characteristic function, Taylor through degree two cancels because the vector first and second moments agree; the third-order expectation bound is O(N^(-3)) per replacement. There are O(N²) edge vectors, so total difference O(N^(-1)).

In the Gaussian model write all time vectors as common fixed linear transforms of independent standard normals on each edge. The scalar statistic is a centered real symmetric Gaussian quadratic form with matrix A_N whose operator norm is O(N^(-1/2)): at each of the finitely many points, B_n^TB_n−2I has operator norm O(n) since B_nB_n^T=nI−J, and its scalar factor is O(n^(-3/2)); embedding in the larger space and applying the fixed time covariance factor preserves the bound. Its variance is 2tr(A_N²), tending to the finite value obtained from K by the exact wedge covariance calculation (Gaussian edge vectors have the same pair covariance and each wedge involves distinct labels). The diagonalized centered quadratic form is a sum of independent λ_j(Z_j²−1). Since max|λ_j|→0 and 2Σλ_j² stays bounded, elementary characteristic-function expansion or Lyapunov proves a Gaussian limit with the computed variance, including the zero-variance case. Cramér–Wold and the negligible high-shell remainder prove all finite-dimensional limits.

The refresh rate is a convention: if each sign flips at rate one rather than is resampled at rate one, replace exp(−2|Δv|) by exp(−4|Δv|). At fixed n and discrete uniformly chosen flips, time scaled by binom(n,2) likewise has the latter kernel. The independent stationary resampling construction here supplies an exact consistent coupling across nested orders. The result neither proves the integer local limit for H nor resolves the smooth Edgeworth correction, and does not claim these random tournament clocks describe any deterministic Collatz encounter.

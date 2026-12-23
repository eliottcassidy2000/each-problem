# Joint Gaussian fluctuations on nested random tournaments (S191 extension)

Source [S191 random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/random_growth/PROOF.md) proves factorial normalization almost surely, with inherited exact moments and mentions the classical one-size Moran CLT. Here prove a joint finite-dimensional fluctuation clock for nested induced tournaments using its explicit score-energy layer. No literature-priority claim.

Use one countably infinite tournament with independent fair arc signs, and T_n its restriction to [n]. Put κ_n=H(T_n)/(n!/2^(n-1)). By S191,
    κ_n−1=Q_n+R_n, E R_n²<=2/[n(n−1)],
    Q_n=−2 W_n/[n(n−1)],
    W_n=Σ_v Σ_(u<w;u,w ≠ v) X_vu X_vw.
Signs X_vu use physical outgoing orientation, with X_uv=−X_vu. Each wedge product is a distinct Walsh character up to sign; their orthogonality gives E W_n²=n C(n−1,2). For a<=b, W_b contains all old wedges literally, and all additional characters are orthogonal to W_a. Thus Cov(W_a,W_b)=a C(a−1,2).

**Joint limit.** For any fixed positive t_1,...,t_k, as N→infinity,
    (sqrt(floor(Nt_i)) (κ_floor(Nt_i)−1))_i
converges in distribution to a centered Gaussian vector with covariance
    Σ_ij=2 (min(t_i,t_j)/max(t_i,t_j))^(3/2).
Equivalently the finite-dimensional limit is sqrt(2) B(t³)/t^(3/2) for standard Brownian motion B (the overall sign of the centered Gaussian process is immaterial). On logarithmic time its covariance is 2 exp(−3|s−s'|/2). No continuous-process tightness claim is made.

**Elementary moment proof.** By the displayed L2 bound the vector's scaled R terms vanish in probability. It remains to show all real linear combinations of scaled Q have Gaussian limits. Such a combination is a weighted sum of signed wedge monomials on at most floor(N max_i t_i) vertices, each coefficient O(N^(-3/2)), with bounded fixed t_i and combination weights. Its variance converges to the stated covariance quadratic form by the exact nested covariance above.

Expand any fixed moment of order l of this wedge sum. A nonzero expectation requires each independent arc sign to appear an even number of times. Build a multigraph on arc-name variables, with one edge for each wedge factor in the product (parallel edges allowed). In each connected factor component with q>=2 occurrences, each variable degree is even, so there are at most q distinct arc names. Their underlying physical edges form a connected original-vertex graph because each wedge joins two incident edges. Consequently there are at most q+1 original vertex names in that factor component. For fixed q there are only finitely many combinatorial patterns; its contribution count is O(N^(q+1)). The normalization is O(N^(-3q/2)). Every component of q>=3 is therefore negligible by at least N^(-1/2). Components with q=2 consist of two identical wedges, the ordinary pair contractions; a component of q=1 cannot survive. Even if different components share original vertices, using the product of their counts remains a valid upper bound.

The surviving pair contractions yield the Gaussian pairing moments: for l even, each pairing of l positions gives the product of l/2 total squared-coefficient sums (the variance). Terms where the selected pairs share an arc name would belong to a component with >=4 occurrences and are negligible by the same count. Thus odd moments tend to zero and even moments tend to (l−1)!! times variance^(l/2). If variance limit zero, use L2 directly; otherwise Gaussian moments determine the limit (their exponential moment exists near zero), so the method of moments and the elementary linear-combination criterion prove joint convergence. This argument uses no independence between sizes, only the declared nested model. The exact covariance changes for arbitrary cross-size couplings, unlike S191's almost-sure theorem.

Three archive mechanisms: S152 orthogonal cut variance, S171 Fisher/Walsh projection, and S149 two-ended physical phase geometry. Peer wiggly metagraph autocovariance has a distinct dynamics but likewise retains the named shared edges underlying its exponential clock. This is a fluctuation result for random orientations, not a deterministic spectrum bound.

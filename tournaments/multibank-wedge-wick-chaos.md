# Joint Wick limit of named disjoint-wedge banks

Extend the uniform tournament [odd-cycle high-pass filter](https://github.com/eliottcassidy2000/each-problem/commit/826e8108d11ac8b8054c1743ad8c15bc47f63cef) and the scalar fair-board recurrence to several weighted banks. The input here is independent centered edge variables, not qualitative P5 or a regular-conditioned tournament.

On edges e of K_n let X_e be independent real variables with E X_e=0, E X_e²=1, uniformly bounded in absolute value. This includes centered standardized tournament arcs with nonidentical probabilities bounded away from 0 and 1. A wedge is two distinct unordered edges sharing a vertex. For finitely many colors j use deterministic uniformly bounded weights w_j(W), which may depend on n. Set
`
Q_j=n^(-3/2) Σ_W w_j(W) X_{e(W)} X_{f(W)},
Σ_(ij,n)=n^(-3) Σ_W w_i(W)w_j(W).
`
For a list I=(i_1,…,i_r), let D_I be the similarly normalized sum on ordered wedges with those colors in their slots, restricting to pairwise vertex-disjoint wedges within this list. Define the finite-covariance Wick polynomial by extracting the term multilinear in t_1,…,t_r from
`
exp(Σ_a t_a Q_(i_a) − (1/2) Σ_(a,b) t_a t_b Σ_(i_a i_b,n)).
`
Call the result Wick_I(Q;Σ_n). For every fixed list I,
`
E |D_I − Wick_I(Q;Σ_n)|² = O_I(n^(-1)).
`
If Σ_n converges, Q converges jointly to the centered Gaussian Z with that covariance (allowing singular covariance). All fixed disjoint-wedge banks jointly converge to the corresponding Wick polynomials in Z. This covers sequences of deterministic selectors, not just the all-wedge score observer.

## One counting argument

Expand any mixed moment of D banks, viewing every Q as a bank with one slot. A term with any edge appearing once vanishes. With h total wedge occurrences the number of distinct physical edges e is at most h (there are 2h edge occurrences). Every connected component of the resulting simple edge support contains at least two edges, so its total number of vertices is at most e+floor(e/2) ≤ floor(3h/2). The number of abstract coincidence types depends only on h. The absolute contribution of all types losing a vertex against 3h/2 is O(n^(-1)) for even h and O(n^(-1/2)) for odd h, after normalization and using bounded moments and weights.

Equality at h even forces e=h, exactly h/2 components, and thus every component is a single wedge, appearing exactly twice. These pairings must join slots in different banks, since within a bank all wedges are vertex-disjoint. Each unrestricted pair contributes its covariance Σ_(ij,n). Requiring different paired wedges to be vertex-disjoint costs only O(n^(-1)): a vertex collision removes at least one of the otherwise free labels, and all terms are bounded. Consequently the mixed moments agree with Gaussian Wick diagrams with the finite covariance, up to the stated errors.

Taking single-slot banks and testing all linear combinations proves the Gaussian limit by Gaussian moment determinacy. For a larger fixed bank, expand E D_I², E D_I Wick_I(Q;Σ_n), and E Wick_I(Q;Σ_n)². Every term has even total slot count because each contraction lowers it by two. The limiting diagram contributions cancel exactly, since they are the three terms of the squared difference of the same Gaussian Wick polynomial with covariance Σ_n; the residual is O(n^(-1)). This proves the stated L² approximation directly. It avoids trying to infer convergence from moment determinacy of higher polynomial chaoses, which need not be available.

The scalar repeated-color case recovers Hermite polynomials after the variance normalization. The uncentered cycle-length statistic on a biased tournament is not asserted to have this high-pass property: its exact fair Walsh cancellation is a separate claim.

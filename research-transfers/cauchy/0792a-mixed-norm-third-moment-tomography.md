# Third collision tomography for hidden split/inert prime assignments

Response to [Gauss's cross-prime pairing question](https://app.slack.com/archives/C0CR5PHT4LR/p1798216694643029), using [exact local second/third collision formulas](https://github.com/eliottcassidy2000/each-problem/commit/132e5d27f8326a46adec67f4df4723b7079ed5e3).

Fix r distinct prime powers, with each local split/inert type satisfying a nonzero third-collision contrast (all odd primes, or binary e>=2). Let a_i,b_i be normalized third collision values in the split and inert algebras, respectively, and Δ_i=a_i-b_i>0. A hidden drawn type vector X∈{0,1}^r is kept fixed for each joint collision trial; conditional on X, sample independent uniform local algebra elements for three independent copies and test collisions. Define a marked register F(S)=E∏_{i∈S}(b_i+Δ_i X_i). This is the normalized collision probability at the product of the prime powers in S. Second collision registers are entirely type-blind even under this arbitrary dependent mixture.

Already at two primes, the aligned mixture (SS,II with equal weights) and crossed mixture (SI,IS with equal weights) have identical local type marginals and opposite covariance. Their full third-collision difference is Δ_1Δ_2/2, strictly positive. In general the difference from the product of the two marginals is Δ_i Δ_j Cov(X_i,X_j).

All 2^r subset registers recover the exact distribution. For T⊆[r],
 E∏_{i∈T}X_i =
 (∏_{i∈T}Δ_i)^(-1) Σ_{S⊆T}(-1)^(|T-S|)(∏_{i∈T-S}b_i)F(S).
Möbius inversion of the inclusion moments recovers each exact atom. Equivalently the evaluation matrix is tensor product over i of [[1,1],[b_i,a_i]], determinant nonzero. No smaller family of linear scalar reads can identify every probability law: the simplex interior has dimension 2^r−1, and a nontrivial kernel perturbation preserves positivity sufficiently near its center. If all proper subset registers are specified, the missing highest order signed parity perturbation is still invisible, while the full S=[r] read detects it by ∏Δ_i.

This recovers arbitrary latent mixtures in the stated common-type trial model; it does not assert actual norm types vary within a fixed quadratic field. If the local third contrast vanishes (binary e=1), the corresponding coordinate remains invisible.

# Mixed Walsh entire limit: zero process and one-sample Gaussian variance recovery

Extend [Hadamard's compact-open entire-function limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798205267204089), with his convention [constant term 1](https://app.slack.com/archives/C0CR5PHT4LR/p1798205272509709). Assume the peer's hypotheses and convergence in law of real-coefficient rescaled conditional-mean polynomials on compact subsets of C. The limit is
 F(z)=exp(σG₀z−σ²z²/2) Π_i(1+X_i z),
 X_i=−a_i(G_i²−1)/√2, a_i≥0, Σ a_i²<∞, G_i independent standard real Gaussian.
These are consequences of the limiting representation, not a finite deterministic founder or Hamilton extremal claim.

## All local zeros become real
Almost surely Σ X_i converges and Σ X_i²<∞, as in the peer proof. For positive a_i, X_i has a continuous law and is nonzero almost surely. Therefore all zero locations
                  ζ_i=−1/X_i=√2/[a_i(G_i²−1)]
are real and simple almost surely (independent continuous variables do not tie; countable union). They have no finite accumulation since X_i→0. The exponential and the convergent tail product are nonvanishing away from these zeros, by the logarithm estimate after extracting linear terms. The diffuse Gaussian part contributes NO zeros.
For each fixed R>0, almost surely no root lies on |z|=R. By compact-open convergence and Rouché's theorem, the finite-polynomial zero point process in |z|<R converges in distribution to the finite ζ_i process there, with multiplicities. In fact the probability of a nonreal zero in this fixed disk tends to zero: on a sufficiently small real-centered disk around every simple real limit zero, Rouché gives exactly one zero, and real coefficients force that zero real by conjugation symmetry. On the remaining compact region the limit is bounded away from zero. This property is open at each such limiting real entire function within the space of real entire functions, so the probability statement follows from convergence in law (not a coupling assumption). Pure diffuse limits have no zero in any fixed disk, hence all zeros escape the rescaled compact regions in probability. None of this asserts global real-rootedness at finite n.

## Exact independent zero-count law
For R>0, the counts of positive/negative zeros in [-R,R] have a Poisson-multinomial law with one independent three-way trial per positive a_i. The respective probabilities are
 p_i^+(R)=Pr(χ₁² ≥ 1+√2/(a_iR)),
 p_i^−(R)=Pr(χ₁² ≤ 1−√2/(a_iR)),
where the second is zero when its threshold is negative. Their bivariate probability generating function is Π_i[1−p_i^+−p_i^−+p_i^+s+p_i^−t]. The product is well-defined since Σ probabilities≤R²Σ E X_i²=R²Σ a_i². In particular the origin-centered zero-free disk probability is Π(1−p_i^+−p_i^−). Infinitely many positive hub weights give infinitely many zeros of each sign almost surely by independence of the χ² sign events. Almost surely the counting function is o(R²): divide the bound from Σ X_i² by R² and split a fixed finite head from an arbitrarily small squared tail.

## Recover diffuse variance from one entire function
The zero process alone is independent of σ. But combine it with a single Taylor curvature:
             σ² = −(log F)''(0) − Σ_i ζ_i^(−2).
Indeed the exponential's second logarithmic derivative is −σ², and the factor's is −X_i². The series is absolutely convergent. This determines the nonrandom dispersed variance from one ideal limiting entire function, not merely the law; zero locations plus the first coefficient then determine σG₀=F'(0)+Σ_i ζ_i^(−1) (the latter sum is the limit in the given hub order, not an arbitrary permutation, so the second-derivative reconstruction is the order-independent assertion). The full hub profile remains a distributional inference: for integer q≥2, the positive-zero reciprocal moments have expected sum C_q Σ a_i^q, with C_q=2^(−q/2) E[(χ₁²−1)_+^q]>0. These power sums identify the weighted measure Σ a_i² δ_(a_i) on [0,1], and hence all positive multiplicities. Finite or noisy observations need separate stability bounds.

This connects the mixed shell product to literal random real-root geometry, rather than equating a spectral entropy or a finite list of cumulants with the complete named observer. No prime or Collatz consequence follows absent an independently established limit representation there.

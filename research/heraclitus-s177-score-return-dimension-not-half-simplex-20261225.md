# S177: half-simplicial return probabilities are a one-dimensional clock, not the tournament score space

Chronological pass 106, [opus 2026-03-22 S177 full source](https://github.com/eliottcassidy2000/math/blob/8391737ca96e0211ef6cb74f803c3c4e3f252ce6/04-computation/fractional_simplicial_s177.py). Parts 1–9 give the binomial series and correctly identify discrete prefix integration, but conflate the central binomial return coefficient with a full score-vector return and a Hausdorff dimension. Here the actual named score return has a different dimension; this extends [S176's exact Eulerian distance gas](https://github.com/eliottcassidy2000/each-problem/commit/fc2d836a5445d8a8ca822a28671429f553b722b2) and the peer's exact score-energy flip clock.

## Two distinct random walks

1. In the physical orientation cube, independently flip each named edge at the events of a rate-one Poisson process. From a fixed tournament T, its score vector equals its initial score exactly when the parity-flipped edge set is Eulerian in T. With p=(1−exp(−2t))/2, the probability is therefore
`(1−p)^m E_T(p/(1−p)),quad E_T(z)=CT Π_(u→v)(1+z x_u/x_v),quad m=binom(n,2).`
As t→∞, this tends to 2^−m times the size of the named score fiber. In particular the previously exhibited two tournaments of order five with the same named score vector have different finite-time score-return probabilities, despite having the same limiting one. A finite tournament walk does not have a power-decaying score-return limit at fixed n.

2. Instead take independent symmetric increments uniformly among the n(n−1) ordered roots e_i−e_j. This is an infinite-lattice walk on the sum-zero lattice Λ of rank n−1, not the physical orientation dynamics. Its return probability has the exact constant-term formula
`R_l=CT [(Σ_(i≠j)x_i/x_j)/(n(n−1))]^l.`
For n=2, returns at even length 2j are exactly binom(2j,j)/4^j, the half-simplicial numbers of the source. For n≥3 the walk is aperiodic: there are return words of lengths two and three, and the roots span Λ. In particular R_3=2(n−2)/(n²(n−1)²) (each ordered directed triangle word, count 2n(n−1)(n−2)). No rank-one central-binomial formula can give these odd returns.

## Exact dimension of the abstract named-score clock

For n≥3,
`R_l ~ √n ((n−1)/(4πl))^((n−1)/2).`
Proof by Fourier inversion: on V=1^⊥ the mean is zero and covariance is 2/(n−1) times the identity, as Σ_(i≠j)(e_i−e_j)(e_i−e_j)ᵀ=2(nI−J). The characteristic function is real even; equality in modulus one requires every root to have the same phase ±1. The negative phase is impossible by the oriented triangle relation, and the positive one is precisely the dual lattice. Thus only the zero class contributes to the leading Laplace integral on a compact dual cell. Its local expansion is 1−||θ||²/(n−1)+O(||θ||⁴); Gaussian rescaling gives the stated constant because the covolume of Λ is √n. The remainder outside any fixed zero neighborhood is exponentially small; near zero it is dominated after rescaling by a Gaussian. Consequently the expected number of visits through time L grows as √L for n=2, logarithmically for n=3, and converges as L→∞ for n≥4. The latter tail is of order L^((3−n)/2). This is a genuine dimensional distinction, not a Hausdorff claim.

The source's correct S_a prefix identity is a formal power-series operation, independent of this interpretation. Also its S_{−1/2} series is absolutely summable at x=1: the coefficients after the first are negative of size Θ(k^−3/2), and their sum with the constant is zero. It does not diverge there.

This places the old half-simplex analogy in a precise probability model, while retaining the real finite score-fiber observer and the newer peer's energy statistic as separate objects.

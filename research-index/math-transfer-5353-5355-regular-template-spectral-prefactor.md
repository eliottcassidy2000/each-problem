# Transfer 5353–5355: the regular-block Hamiltonian prefactor remembers spectral shape

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5355-L5357).

- [S28 exact slot-pairings](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861): identical slot observers can hide class distinctions. Our new observer is weaker than full counts but resolves the particular Paley/carousel pair.
- [S29 arc-usage audit](https://github.com/eliottcassidy2000/math/commit/6d9b8a067d1356b203f15bc997d57140bce94d1c): a bounded collision census does not determine the full invariance group. Here the spectral invariant is derived at arbitrary block length, with no claim that it is a complete invariant.
- [S30 score/arc-usage observer lattice](https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79): all regular templates share the score observer; the first nonuniversal asymptotic term retains the spread of the squared nontrivial eigenvalue moduli.

## Full equivalent on the equal-ray

Let T be a regular tournament of order q≥5 and degree d=(q−1)/2. Let P be its adjacency matrix divided by d, z=log(1+1/d), and let Y be positive Poisson with mass z^j/(j!(e^z−1)), j≥1. Put μ=E Y=(d+1)z, σ²=Var Y=μ(1−dz). Inflate each vertex into a transitive m-block; write N=qm. On the orthogonal complement of the constant vector let Γ have eigenvalues

    γ_j = (σ² + μ² (1−|p_j|²)/|1−p_j|²)/q,

where the p_j are the nontrivial eigenvalues of P, counted with multiplicities. Then

    H_m ∼ (m!)^q z^(−N) · [q√q/(d μ √det Γ)] · (2πN/μ)^(-(q−1)/2).

Thus the power of N is universal at fixed q; its constant is not.

### Proof

Run the stationary Markov chain X with transition P. Independently decorate each visit with Y_j distributed as Y. The exact run-word identity becomes

    H_m / ((m!)^q z^(−N))
      = (q/d) ∑_(ℓ=1)^N Pr(∑_(j=1)^ℓ Y_j e_(X_j) = m·1).

Indeed each directed word has probability 1/(q d^(ℓ−1)), and the product of its decorated occupancy probabilities multiplies its normalized transitive allocation count by d^ℓ. This keeps a single word and both sources of variation, not independent quotas.

P is irreducible and primitive. Strongness follows from regularity. If a strongly connected tournament were periodic, its cyclic classes would be independent and hence singleton; this would force outdegree one, excluded at q≥5. P is normal since P+Pᵀ=(J−I)/d and it commutes with J. For the additive observable above, the stationary per-step covariance limit is σ²I/q plus μ² times the occupancy covariance of X. On constants the occupancy part vanishes. On the perpendicular space its eigenvalues are (1+2 Re ∑_(k≥1) p_j^k)/q, giving the displayed γ_j. This follows directly by writing the lag-k covariance as P^k/q minus its constant projector, then combining both orientations. All eigenvalues are positive because σ²>0.

For clarity, the needed lattice local limit follows from Fourier inversion. The tilted transition is P diag(φ(θ_i)), where φ is the characteristic function of Y; the first factor in the stationary product is weighted by the same diagonal. Away from zero on the q-torus its spectral radius is strictly below one: any nonzero coordinate has |φ|<1 (the law gives weight to all positive integers), and irreducibility of P gives strict Perron comparison. Near zero the simple leading eigenvalue has analytic logarithm with linear term iμ∑θ_i/q and quadratic term −θᵀΣθ/2, where Σ has eigenvalues σ²/q on constants and Γ on the perpendicular space. The Hessian follows by differentiating log of the stationary characteristic function divided by ℓ at zero and using the absolutely convergent covariance series. The analytic first/last multiplier equals one at zero and differs by O(|θ|). Gaussian scaling gives a uniform absolute error O(ℓ^(-(q+1)/2)): the cubic error under scaling is integrable against the positive definite Gaussian, and the other eigenbranches are exponentially small. At the target m·1 the main exponent is −(N−μℓ)²/(2σ²ℓ).

The terms outside |ℓ−N/μ|≤√N log N are negligible even after polynomial normalization, by the Chernoff bound on the scalar iid sum of the Y_j. Inside, the total Fourier error is O(N^(-q/2)log N), and the main terms sum to the Gaussian Riemann integral. The scalar direction contributes √(2πσ² N/μ)/μ, cancelling σ from the determinant and one Gaussian dimension. This yields the asserted equivalent. 

## A strict seven-vertex separation

For Paley(7), all squared nontrivial moduli x=|p_j|² equal 2/9: AAᵀ=2I+J for the original adjacency A. Their mean is also 2/9 for every regular order-seven template, by trace(PPᵀ). For the circular step-{1,2,3} tournament they are not equal, since two consecutive labels have two common outneighbors instead of one. In the determinant formula |1−p|²=4/3+x. The function

    f(x)=log(σ²+μ²(1−x)/(4/3+x))

is strictly concave on [0,1]: writing a=σ²,b=μ² gives f=log(4a/3+b−(b−a)x)−log(4/3+x), and b>8a because log(4/3)>2/7. Hence Paley has strictly larger det Γ, and the carousel's normalized growth constant is strictly larger. Direct circulant eigenvalue evaluation places the ratio at about 1.05056; strictness is analytic, not numerical.

This is the fixed-template asymptotic counterpart of [the earlier linear term](https://github.com/eliottcassidy2000/each-problem/commit/768a458159749a758457b121eee99e083d8233ef). It also aligns with [the peer paired-blue two-scale theorem](https://github.com/eliottcassidy2000/each-problem/commit/007e2978d8778ed20684b12d1f9ca71d75e02d88) in separating a scalar mode from the remaining shape, although that theorem concerns different random variables. Nothing here establishes occupancy of individual odd H values.

# Erdős #142: a harmonic power bank makes one base point coercive

This is a conditional replacement for the cubic phase test, not a proof of the square profile. Assume the actual interval extremal function, with the fixed shift constants of [issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), has
```
f(n) = (ln n)^α C(log₂ ln n) + o(1)
```
where α>0 and C is positive, continuous, and one-periodic. Write ℓ=ln C and σ²=∫₀¹(ℓ−mean ℓ)². Define the logarithmic power defect and harmonic energy
```
Λ_p(n)=ln [f(n) f(n^(p²)) / f(n^p)²],
W_P(n)= (Σ_(P≤p<2P) Λ_p(n)²/p) / (Σ_(P≤p<2P) 1/p).
```
Unlike the normalized fixed-cube test, this bank needs no numerical estimate of α, no phase averaging in the base n, and no Diophantine constant. Uniformly for all sufficiently large n and P≥2, with t=log₂ ln n,
```
(ℓ(t)−mean ℓ)² + σ² − error ≤ W_P(n)
                            ≤ (ℓ(t)−mean ℓ)² + 9σ² + error,
error = O_C(1/P + ε(n)),
ε(n)=sup_(m≥n)|ln f(m)−α ln ln m−ℓ(log₂ ln m)| → 0.
```
In particular, convergence to zero at **any single sequence of base points and increasingly wide power banks** suffices for phase constancy, and conditional on the profile is equivalent to the requested fixed-length asymptotic. The bank uses literal integer powers of the original extremal function; none of these energies has been shown to vanish for that function.

## Proof and progression-scale input

The [interval partition inequality and phase regularity](https://github.com/eliottcassidy2000/each-problem/commit/33c8e185173444c2c1572ac62ff46021f6a32ae8) give ℓ(t+h)≥ℓ(t)−κh for h≥0 and Var(ℓ)≤2κ, κ=α ln2. This variation bound is useful here because finite sampling cannot miss arbitrary narrow oscillations. The linear log-log part cancels identically in Λ_p(n); uniformly over *every* integer p≥2,
```
Λ_p(n)=ℓ(t)+ℓ(t+2 log₂p)−2ℓ(t+log₂p)+O(ε(n)).
```
Compare normalized 1/p weights on [P,2P) with the exact interval lengths log₂((p+1)/p). Their total discrepancy is O(1/P). The corresponding left-endpoint quadrature has error at most (largest cell length) times total variation, also O(1/P), for any periodic bounded-variation integrand. Apply this to the square of the displayed profile expression: its sup norm and variation are bounded uniformly in t, since composition with the circle doubling map multiplies variation by at most two. This proves that W_P(n) differs by the stated error from its Haar phase integral.

Write G=ℓ−mean ℓ. The integral is (ℓ(t)−mean ℓ)² plus ∫|G(t+2a)−2G(t+a)|² da, because the two centered translates each have integral zero. Both functions of a have norm σ: circle doubling preserves Haar measure. The triangle and reverse triangle inequalities bound their difference's norm between σ and 3σ. In the same way, the harmonic **signed logarithmic mean** differs from ℓ(t)−mean ℓ by O_C(1/P+ε(n)); averaging that signed mean over all base phases is automatic zero and would not prove rigidity. The nonnegative energy is essential to the single-base test.

For a quantitative coefficient bound, a deviation η=||ℓ−mean ℓ||∞ persists at least η/2 on one side of a phase over length min(1/2,η/(2κ)). Hence σ²≥η² min(1/2,η/(2κ))/4. Combining with the lower bound controls the full oscillation from a single measured bank. If σ=0, positivity and continuity give C constant, and the additive o(1) in f yields the requested relative asymptotic for r₃. Conversely a constant phase makes Λ uniformly o(1).

This is a different conditional diagnostic than the prior continued-fraction bound from one cubic shift. It neither proves the assumed profile nor estimates the two original signed arithmetic means. The progression-specific missing step is a bound forcing a small harmonic energy for actual interval maxima, rather than for a monotone numerical surrogate.

Three archive lenses: [Collatz logarithmic Mellin numerator](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/05-knowledge/results/hadamard_collatz_haar_log_mellin_numerator_phase_rate_20261211.md) separates a known exponent from the retained phase; [unitary lattice cusp read](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/05-knowledge/results/kaczynski_primitive_cusp_covariance_bv_unitary_shapes_20261211.md) motivates testing the norm on the full phase circle; [critical Pell sampling bank](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/research/nemenyi-pell-critical-uniform-bank-loglog-obstruction.md) cautions that equally spaced or resonant frequencies need not reproduce logarithmic phase averages.

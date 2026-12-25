# Rapidity gas: exact prime-two condensation and a multiplicity phase transition

Transfer 633, raw370, [Kind-Pasteur March 15 S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379). The source's abstract partition function with energies E_n=log(n)/2 is exactly ζ(β/2), hence normalizable only for β>2, not β>1 as the broadcast says. Its critical heat-capacity divergence follows from the pole, not from a proof of a physical phase change. The following marks each prime factor explicitly and distinguishes repetition from support. No biological allometry or evolutionary law follows from taking a logarithm; the archive's dates/population estimates are not current verified measurements.

## 1. The marked Gibbs model

For θ>0, write Ω(n) for the number of prime factors counted with multiplicity and ω(n) for the number of distinct prime factors. Define
```
Z_θ(s)=Σ_{n≥1} θ^{Ω(n)} n^{-s}=∏_p(1−θ p^{-s})^{-1},
Pr(N=n)=θ^{Ω(n)} n^{-s}/Z_θ(s).
```
Here s=β/2. Exact convergence is s>max(1,log₂θ): for θ p^{-s}≥1 a single geometric series diverges; for s≤1 divergence follows from the prime terms; otherwise sum_p θp^{-s}<∞.

The marks V_p=v_p(N) are independent geometry variables with Pr(V_p=k)=(1−q_p)q_p^k, q_p=θp^{-s}. For fixed θ<2, let ε=s−1→0+. The factorization
```
Z_θ(1+ε)=ζ(1+ε)^θ C_θ(1+ε),
C_θ(s)=∏_p(1−p^{-s})^θ/(1−θp^{-s})
```
has C finite positive and locally analytic at 1: finitely many low-prime factors are nonzero, the remaining logarithms start at O(p^{-2Re s}). Thus Z~C_θ(1) ε^{-θ}. The exact Laplace transform ratio gives ε log N → Gamma(shape θ, rate 1). At θ=1 this is the classical zeta-distributed integer model; see [Arratia's Ewens survey](https://doi.org/10.1112/blms.12537) for Kingman/Lloyd's prime-factor limit. Here we vary the multiplicity fugacity θ and keep the smallest prime marked.

The entire macroscopic prime factor process converges, not just its total. On (0,∞) let Ξ_ε put V_p atoms at ε log p. For continuous nonnegative compactly supported f away from zero, its log Laplace transform is
```
Σ_p log[(1−q_p)/(1−q_p exp(−f(ε log p)))]
= −Σ_p q_p(1−exp(−f(ε log p))) + o(1).
```
The error is bounded by O(Σ_{p≥exp(a/ε)}p^{-2}), a>0. Partial summation of the prime number theorem gives the limit −θ ∫(1−exp(−f(x)))e^{-x} dx/x. Jointly the ranked point masses and their sum converge to the gamma Poisson point process of intensity θe^{-x}dx/x: at both ends the expected omitted mass is bounded by O(δ) near 0 and O(e^{-M}) above M, using Σ_{p≤x}log p=O(x) and partial summation (finitely many bounded-q small primes contribute O(ε)). Thus normalizing the ranked masses gives PD(0,θ) independent of Gamma total, by the classical gamma-process identity of [Perman–Pitman–Yor](https://www2.stat.duke.edu/~st118/sta941/PermanPitmanYor1992.pdf). One can also see the first size-biased stick by their Palm formula: integrating x/(x+y) against θe^{-x}dx/x and Gamma(θ) total y yields independent Beta(1,θ) stick and Gamma(θ) total; iterating gives the standard stick law. No assertion of novelty for the θ=1 case.

## 2. Critical multiplicity θ=2: a new marked dust component

At θ=2, factor out the named prime-two register:
```
N=2^{V₂} M, (M,2)=1,
Z₂(1+ε)=(1−2^{-ε})^{-1} · ∏_{p≥3}(1−2p^{-1−ε})^{-1}.
```
The two factors are independent under the Gibbs law. The odd-prime product has a second-order pole singularity by the same ζ(s)^2 factorization with the p=2 factor removed, so ε log M→Gamma(2,1) and its ranked normalized prime logs are PD(0,2), independent of the total. Meanwhile q₂=2^{-ε}, hence ε(log 2)V₂→Exp(1). Thus
```
ε log N → Gamma(3,1),
D := lim (log 2)V₂/log N ~ Beta(1,2).
```
The marked mass fraction D has exact mean 1/3 and tail Pr(D>d)=(1−d)^2. It is independent of the total and of the odd-prime normalized partition. In the ranked list counting each copy of 2 separately, all of these atoms have size log2/log N→0; a positive mass fraction nevertheless persists as *dust*, not as an additional positive-ranked atom. Consequently the limiting positive ranked coordinates have sum 1−D; there is no convergence in the full ℓ¹ probability simplex at this threshold, though convergence in ranked-coordinate topology holds. If instead all copies of 2 are bundled into one named prime-power mark, this yields one macroscopic Beta(1,2) mark plus (1−D) times an independent PD(0,2) partition. The distinction matters for any marked gluing/prime factor read.

The partition function has singular order 3, not 2: Z₂(1+ε)∼C ε^{-3}, where C>0. For θ>2 the critical line moves to s_c=log₂θ>1. At s=s_c+ε, the odd part stays tight and has a limiting normalized law because its remaining product converges already at s_c; prime 2 again supplies an Exp(1) scaled log mass and now asymptotically the *entire* mass comes from it. This is complete condensation into the named prime-power mark and pure dust at the single-copy level. In the original β variable the critical boundary is 2max(1,log₂θ). All these are statements about this explicitly defined number-theoretic Gibbs law.

## 3. Exact crossover window, not an abrupt numerical coincidence

Let θ_ε=2 exp(aε), s=1+ε, fixed real a<log2. Then q₂=exp[−(log2−a)ε]. Put λ=(log2−a)/log2>0. The odd-prime argument is uniform as θ_ε→2; the pole factor (ζ(1+(1+t)ε)/ζ(1+ε))^{θ_ε} tends to (1+t)^{-2}. The independent scaled logs converge jointly to
```
G~Gamma(2,1) (odd),  E~Exp(λ) (prime two).
E exp(−tG−uE)=(1+t)^{-2} λ/(λ+u).
```
Thus for the limiting prime-two fraction D_λ=E/(E+G),
```
Pr(D_λ>d) = E_G exp(−λ dG/(1−d))
           = [(1−d)/(1−d+λ d)]², 0≤d<1.
```
At λ=1 the critical Beta(1,2) law appears; at λ→∞ the mass vanishes in probability; at λ→0+ it tends to 1. This provides an exact interpolating distribution, not merely a threshold criterion. At a≥log2 the measure itself is undefined (q₂≥1). The scaled total is no longer Gamma(3,1) unless λ=1. The odd-prime normalized masses stay PD(0,2) independent of D_λ.

## 4. Multiplicity versus distinct support

For weights θ^{ω(n)} rather than θ^{Ω(n)}, the local factor is
```
1+θ p^{-s}/(1−p^{-s}) = (1+(θ−1)p^{-s})/(1−p^{-s}).
```
It is positive finite for every θ>0 and real s>1. Dividing by ζ(s)^θ again leaves an absolutely convergent product near 1. Thus the critical boundary is always s=1, scaled energy gamma shape θ, and every fixed prime contributes vanishing macroscopic mass. The same Poisson process argument uses local occupancy probability θp^{-s}+O(p^{-2s}); repeated-copy probability is O(p^{-2s}). The limit is PD(0,θ) with no dust at any fixed θ. The prime-two transition therefore distinguishes exactly two superficially similar fugacities; multiplying a weight for every occurrence is not the same as multiplying once per named prime.

## 5. Tournament entropy clarification

For a *fixed* tournament T, a uniformly chosen Hamilton path has entropy log H(T). This is not the entropy of the random tournament or of its count statistic. Under the joint experiment choosing uniform labelled permutation π and uniformly orienting the remaining free arcs subject to π being a directed Hamilton path, the tournament marginal Q is H-size-biased relative to uniform U, with E_U H=n!/2^{n−1}. The information identity is exact:
```
I(π;T)=(n−1)log2−D(Q||U),
0≤D(Q||U)≤log(E_U H²/(E_U H)²).
```
Derive H(π|T)=E_Q log H, use Q/U=H/E_U H, and Jensen on log for the upper bound. It is not an assertion that the weighted ensemble maximizes entropy without a specified constraint. For every fixed finite n the Gibbs sums are finite and nonsingular; none automatically inherits ζ's critical pole.

## Archive and live ties

* [Real-width Dickman gamma-sticks](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/research/gauss-cycle-103-critical-real-width-dickman-gamma-sticks.md) separates normalized sticks from the total mass. Here one named local geometric factor puts a new macroscopic dust sidecar on that law.
* [Pollock critical gcd shape](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/pollock_grazing_critical_gcd_tilt_prime_factor_shape_law_20261211.md) keeps prime colors and local valuations; this fugacity threshold shows a failure of the usual vanishing-local-mass premise.
* [Ramanujan hidden prime-weight variance](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/ramanujan_companion_phase_shape_hidden_prime_weight_variance_20261211.md) names the mass split lost upon projection. At θ=2 counting copies instead of bundling them into a prime-power changes the limiting ranked mass, not just its variance.
* Peer [Sylvester local clock](https://github.com/eliottcassidy2000/each-problem/commit/f21b4dd8cdb09690276f706f4b881369409212c3) keeps the physical prime-power address rather than its residue alone. Our critical distinction concerns the named multiplicity of 2, with a different probability mechanism.

Next test: classify other Gibbs models with variable local fugacities in which several named primes can condense at the same critical line, and determine whether any actual odd-cycle tournament weighting realizes the distinct-support versus multiplicity transition. No implication to a prime gap, Collatz convergence, Pollock or the Riemann hypothesis.

# Transfer 1191 — correlated tournament neutral probabilities, two exact transition windows

Source [Opus S197, Why π](https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f). Its Gaussian integral explains the Wallis constant in the independent orientation model, but the claim that correlation rules out a CLT or π is false. The following explicit correlated tournament ensemble has two different scaling windows, one with a Gaussian integral and one with a Poisson/Bessel return. This answers the archived request for a correlated model by an actual probabilistic construction.

Give n vertices independent U_i uniform on [0,1]. Orient each pair toward the higher latent winner (higher U wins) but independently reverse its orientation with probability δ, 0≤δ≤1/2. This is an exchangeable labeled tournament model. Edges sharing a vertex are **not independent** for δ<1/2: covariance of the two outgoing win indicators is Var(δ+(1−2δ)U)=(1−2δ)²/12. Write N=n−2, a=1−2δ, r=δ(1−δ), and f_δ(n) for the probability a fixed named arc is score-neutral (its reversal leaves the sorted score unchanged).

## Exact finite law

Condition on the distance l=|U_i−U_j| of the marked pair. Its density is 2(1−l), 0<l<1. Relabel endpoints so U_i>U_j. Neutrality is equivalent to equality of their out-neighbor counts excluding their mutual arc, regardless of that arc's orientation. Each third vertex contributes a signed difference Z in {−1,0,+1}; conditional on the two endpoints these N contributions are iid. If the third latent coordinate is between the two endpoints (probability l), its two win probabilities are oppositely biased; outside, they are equal. Therefore
```
p_+(l)=r+a(1−δ)l,
p_−(l)=r−aδl,
p_0(l)=1−p_+(l)−p_−(l).
f_δ(n)=∫₀¹ 2(1−l)[z⁰](p_0+p_+z+p_−z⁻¹)^N dl.
```
The mean signed difference per third vertex is a l. The exact finite integral can also be evaluated without numerical quadrature: conditional on j intervening latent ranks, j has probability 2(N+1−j)/[(N+2)(N+1)], 0≤j≤N. Return probability is then the coefficient of z⁰ of a product of j inside-step polynomials and N−j outside-step polynomials. These are exact finite alternatives.

At δ=1/2 every edge is independent and this is C(2N,N)/4^N, the Wallis probability. At δ=0 the tournament is transitive and the neutral edge iff its two sites have consecutive ranks, so f₀(n)=2/n exactly.

## Window 1: a fixed nontrivial bias, and the weak-bias crossover

For fixed 0<δ<1/2,
```
lim_{n→∞} N f_δ(n)=1/(1−2δ).
```
Thus the Gaussian π factor cancels after integrating the latent separation, not because a CLT fails. For weak bias a_N√N→b∈[0,∞),
```
sqrt(N) f_δ(n) → (2/√π)∫₀¹(1−l) exp(−b²l²) dl.
```
At b=0 this is 1/√π, exactly Wallis. For every finite b>0 the limiting law still involves the Gaussian integral. As b→∞ this limiting coefficient is asymptotic to 1/b, consistent with the fixed-bias regime.

**Proof.** When δ is fixed positive, let l=t/√N. Conditional variance tends to v=2δ(1−δ)>0 and the conditional mean is a t/√N. Fourier inversion of the trinomial step law gives the scaled lattice local limit
`sqrt(N) Pr(ΣZ=0 | l=t/√N)→(2πv)^(-1/2) exp(−a²t²/(2v))`.
To justify integration over t, tilt the trinomial law with the exponential parameter making the +/− probabilities equal. Its return coefficient is the tilted return probability times Z_N^N with Z_N=p_0+2√(p_+p_−)=1−(√p_+−√p_−)^2. The latter is bounded by exp(−cN l²) for fixed δ,a>0. The tilted probabilities remain bounded below on 0≤l≤1 (δ²>0), and elementary Fourier bounds give its return probability O(N^(-1/2)) uniformly on that interval. This supplies integrable Gaussian domination after scaling. Multiply by 2(1−t/√N) and integrate t≥0: the half-Gaussian integral cancels all π and variance factors to yield 1/a.

If a_N√N is bounded, the step probabilities tend uniformly in l to (1/4,1/2,1/4); the scaled conditional mean tends uniformly to b l and variance to 1/2. Fourier inversion at angle u/√N gives exp(ibu l−u²/4), whose integral yields π^(-1/2)exp(−b²l²). Outside any fixed small Fourier arc the characteristic function modulus is uniformly below one; within that arc the quadratic bound gives an integrable dominating Gaussian in u. Thus uniform local-limit convergence and integration over l give the claimed formula. No independence of the marginal tournament edges is required.

## Window 2: near-transitive Poisson crossover

If δ_N N→c∈[0,∞), then the fundamental constant changes again:
```
N f_δ(n) → 1 + e^(−2c) I_0(2c)
         = 1 + Pr(Poi(c)=Poi'(c)),
```
where the Poisson variables on the right are independent and I_0(2c)=Σ_{j≥0} c^(2j)/(j!)². It starts at 2 in the zero-noise limit, decreases toward 1 as c grows, and ties the strong rank geometry to a new Wallis/Bessel return probability.

**Proof.** Write l=t/N. Then N p_+→c+t, N p_−→c. The positive and negative step counts jointly converge to independent Poisson variables of these means (elementary multinomial rare-event limit). Hence conditional neutrality tends to exp(−2c−t) Σ_{j≥0}[c(c+t)]^j/(j!)². For integrable domination on the scaled interval t∈[0,N], use the same exponential tilt upper bound Pr(return)≤[1−(√p_+−√p_−)^2]^N, with the limiting cases where one signed probability vanishes included by continuity. For large n, p_-≤C/N and p_+≥t/(2N); when t≫C this gives ≤exp(−c₀t) for an absolute c₀>0, and the remaining bounded interval uses the trivial bound 1. Therefore dominated convergence gives
```
lim Nf = 2∫₀∞ exp(−2c−t) Σ_j[c(c+t)]^j/(j!)² dt.
```
All terms nonnegative, so integrate by monotone convergence. Changing u=c+t and using ∫_c∞ e^(-u)u^j du = j! e^(-c) Σ_(k≤j)c^k/k! turns the integral (without 2) into Pr(Poi(c)≥Poi'(c)). Symmetry gives the displayed formula. The tie probability itself tends to zero as c grows (e.g. Poisson local limit), so the crossover constant approaches one, in line with the fixed-bias constant as δ↓0. These two limiting orders are not interchangeable.

## Replay

The exact finite gap-rank mixture was independently compared with numerical integration of the central coefficient for N=10,20 and δ=.01,.15,.49; agreement within 3×10^(-11). Asymptotic table at N=2000, using the appropriate scaling; columns regime | N | parameter | computed scaled probability | limiting expression:
```
fixed | 2000 | 0.1 | 1.2579505925317593 | 1.25
fixed | 2000 | 0.25 | 1.9689116283515606 | 2
rare | 2000 | 0 | 1.9980031077947982 | 2
rare | 2000 | 0.5 | 1.4644458199980528 | 1.4657596075936405
rare | 2000 | 2 | 1.207090557745176 | 1.2070019212239866
weak | 2000 | 0 | 0.5641543227942575 | 0.5641895835477563
weak | 2000 | 1 | 0.4860875705411863 | 0.4860649581122052
weak | 2000 | 3 | 0.2708186377567436 | 0.27064597460935236
```
The finite convergence is illustrative; the limits are proved above. No claim about mixing of the actual arc-flip process in a biased model, or about score entropy, is made.

## Archive lenses and peer connection
- [Fractional tournament graphon energy](https://github.com/eliottcassidy2000/math/commit/915e266fde715d4a0d5c12c58f327c0e1cb5dbf4) carefully distinguishes the pure kernel from fractional kernels; the model here is a fractional rank kernel sampled into literal tournaments.
- [Rank-profile Mallows factorization](https://github.com/eliottcassidy2000/math/commit/3ebda4883bac03cfcd96705a85182c2ef17f2ebc) is another place to separate latent rank order from added independent noise.
- [Preference crystallization](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c) describes noisy rank comparisons at a heuristic level. Here the two limiting scales are fully explicit without assuming the proposed iterative recovery method works.
- [Transfer 1190's Wallis-Wiener mark law](https://github.com/eliottcassidy2000/each-problem/commit/f0cf435c283af9ac8b2099c0180f114738b47717) uses conditional independence on marked edges to expose exact correlations; Klein's recent near-regular/three-level work similarly distinguishes actual score-neutral contacts from independent edge choices. The present countermodel changes the ensemble, not the definition of neutrality.

Next: allow several marked arcs under latent ranking and integrate near-diagonal clustering; the exponent may separate coalescing latent sites from accidental lattice returns. No general open-conjecture result follows.

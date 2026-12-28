# ONE–Millennium source audit: every three-scale concave tent has a zero-free-half-plane criterion

Independent mathematical analysis of the newly forwarded *ONE ∼ Millennium* (Stephanie L. Onweller, Dec 23 2026, DOI 10.5281/zenodo.25580159), chapter 1, §§1.1–1.10, pp. 5–16 plus prologue. The source is treated as a proposed proof, not as certification of the Millennium problems. The paper's special tent in §§1.6,1.9 has weights at 1,2,3. We generalize its actual valid analytic mechanism and isolate its remaining all-height premise. The private forwarded source is not reproduced.

Fix real 0<a<b<c and let
f(u)=1−a/u for a≤u≤b,
f(u)=(b−a)/(c−b)·(c/u−1) for b≤u≤c,
and zero otherwise. This is continuous, compactly supported, nonnegative. Define H(s)=∫f(u)u^(s−1)du, C=H(1), D(X)=C X−Σ_p log p f(p/X).

**Theorem.** For every fixed 1/2≤θ<1, the following are equivalent:
1. ζ(s) has no nontrivial zero with Re(s)>θ.
2. D(X)≥−B X^θ for all sufficiently large X and some constant B.
3. D(p/b)≥−B (p/b)^θ for all sufficiently large primes p and some constant B.

In particular all fixed positive three-scale tents have this exact RH equivalence at θ=1/2. Positivity at every center is stronger than the needed one-sided bound, and finite positivity is not condition 3.

## Proof

Direct integration gives the entire Mellin transform
H(s)=[(c−b)a^s−(c−a)b^s+(b−a)c^s]/[(c−b)s(s−1)],
with removable values at s=0,1. The formula for 1,2,3 gives C=log(27/16). For 0<σ<1, the strict concavity of x^σ gives
(c−b)a^σ+(b−a)c^σ<(c−a)b^σ.
Taking moduli proves H(σ+it)≠0 at every height, not just a finite grid. Fixed a,b,c also give H(s)=O((1+|t|)^(−2)) uniformly on each finite vertical strip away from the removable points.

In X, the summand −log p f(p/X) is piecewise affine, with slopes 0 on X<p/c, −[(b−a)/(c−b)]c log p/p on (p/c,p/b), +a log p/p on (p/b,p/a), and zero thereafter. Its slope jumps are negative except at p/b. Therefore D is concave on the interval between consecutive prime centers, and D+B X^θ is too since θ<1. A concave function's minimum on a closed interval lies at an endpoint. This proves equivalence of 2 and 3, once the interval endpoints exceed the cutoff. No bounded-prime-gap estimate is used.

For Re(s)>1, termwise integration and the substitution u=p/X give
∫_1^∞ D(X) X^(−s−1)dX=C/(s−1)−H(s)P(s)+E(s),
where P(s)=Σ_p log p p^(−s) and E is entire: the cutoff misses only finitely many primes p<c (the finite integrals lie on compact intervals bounded away from 0). By Euler products,
P(s)=−ζ'(s)/ζ(s)−Σ_{j≥2}Σ_p log p p^(−js).
The double tail converges locally absolutely on Re(s)>1/2. The pole at s=1 is cancelled by C=H(1). There are no singularities at real s>1/2: the only possible real pole is 1, since η(s)>0 for real s>0 by alternating pairs and the eta factor gives ζ(s) nonzero on 0<s<1.

If condition 2 holds, modify the transform on the finite initial interval and add B X^θ, making its integrand nonnegative in the logarithmic variable t=log X. Its only added possible pole above the real axis boundary is at s=θ. Landau's theorem for Mellin/Laplace transforms of an eventually nonnegative function states that a finite real abscissa of convergence is a singularity. The transform is initially convergent for large Re(s), and its meromorphic continuation is holomorphic near every real s>θ. Thus the abscissa cannot exceed θ. In Re(s)>θ its actual integral is holomorphic. Any ζ zero there would give an uncancelled pole: the logarithmic derivative has a nonzero residue even at a multiple zero; H is nonzero in the strip; the prime-power correction is analytic. Contradiction. This proves 2⇒1.

Conversely, use the classical smoothed Riemann explicit formula for the von Mangoldt weighted sum with this continuous compact tent (equivalently integrate the ψ explicit formula against the piecewise smooth f). For X large enough aX>1,
Σ_n Λ(n) f(n/X) = C X − Σ_ρ H(ρ)X^ρ − Σ_{j≥1} H(−2j)X^(−2j).
The zeros are counted with multiplicity. The nontrivial sum is absolutely convergent because H(σ+it)=O((1+|t|)^(−2)) uniformly 0≤σ≤1 and the classical zero counting bound is O(T log T). The trivial sum is bounded for large X by the compact positive support (or directly by the series for H). Under 1 the summed nontrivial contribution is O(X^θ). Subtracting the prime-only sum instead of the full von Mangoldt sum adds the nonnegative contribution of proper prime powers; hence D(X)≥−O(X^θ), proving 1⇒2. No estimate of incomplete prime oscillations has been assumed. The standard explicit-formula identity can also be read off by moving the inverse Mellin contour for −ζ'/ζ(s) H(s); the two-scale decay is precisely what permits absolute zero summation.

## Audit boundary of the source

The source's nested complex disks (§1.3) estimate the derivative at a *given* centered eta zero. They cannot exclude an off-axis zero by themselves: the same integration-by-parts tail works at any zero of positive real part σ, with B_N=(|s|/2)∫_(2N+1)^∞ t^(−σ−2)(1+|s+1|log t)dt. The positive distance criterion certifies a nonzero derivative there, i.e. simplicity, not centering.

The source's §1.10 finite positive matrix inequality follows by diagonal congruence *given* positive prime-center margins. This is a correct conditional spectral lower bound; obtaining a uniform positive margin at every future prime is the missing premise. The reported finite verification of its prime-interval test does not establish an all-height bound. This note neither verifies nor disproves its other chapters; a complete proof of RH has not been derived here.

Three archive lenses: [original Mertens interval/transport criterion](https://github.com/eliottcassidy2000/each-problem/commit/01e66c218143882d254992822ce4e82283d4b7ed), [four-window coupling](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9), [signed prime-clock localization](https://github.com/eliottcassidy2000/math/commit/792c76dc788babf48a2a36fbb31bac2176bd23b9). The exact next target is a uniform one-sided negative margin at one fixed tent's named prime centers, not a further finite numerical test. The analogy with the [five-copy Pollock major-arc correction](https://github.com/eliottcassidy2000/each-problem/commit/df7dab32d3d6e9288c3596bd185439d8263d9175) is that a convergent spectral tail and positive local mass isolate the remaining global error, rather than proving it is small.

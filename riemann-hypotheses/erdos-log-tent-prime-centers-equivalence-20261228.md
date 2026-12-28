# RH is equivalent to eventual positivity of a prime-only logarithmic tent at half-prime centers

Scope: an exact equivalence and a conditional quantitative bound, not an unconditional proof of RH. The construction uses classical explicit-formula and Landau arguments, together with a known prime-gap theorem; no claim of literature priority. The classical target is the [Clay Riemann Hypothesis](https://www.claymath.org/millennium/riemann-hypothesis/).

For u>0 define
    w(u)=log u          (1≤u≤2),
        =log(4/u)       (2≤u≤4),
        =0              otherwise.
This is the multiplicative convolution of two indicators of [1,2], with Haar measure du/u in the convolution. Write
    D(X)=X−Σ_p (log p) w(p/X).
The sum includes only primes in (X,4X). The following conditions are equivalent:

1. RH: every nontrivial zeta zero has real part 1/2.
2. D(X)>0 for all sufficiently large real X.
3. D(n)>0 for all sufficiently large positive integers n.
4. D(p/2)>0 for all sufficiently large primes p.
5. D(X)≥−B√X eventually for some finite B.

Moreover RH implies D(X)≥0.07√X eventually. This is the new usable quantitative direction of this particular logarithmic kernel, not just a one-sided Landau obstruction.

## Mellin transform — no hidden zeros in the open strip

For any complex s, W(s)=∫ w(u)u^(s−1)du = ((2^s−1)/s)^2, with removable singularity at zero. In particular W(1)=1 and W(1/2)=4(√2−1)^2. W has no zero in Re(s)>0: 2^s=1 requires Re(s)=0. This differs from an arbitrary smoothed observer, whose Mellin zeros could hide zeta zeros.

## RH implies eventual strictly positive margin

Let J(x)=Σ_n Λ(n)(log(x/n))_+. Apply the classical Mellin explicit formula to J, integrating −ζ'(s)/ζ(s) x^s/s² on Re(s)>1; equivalently integrate the ordinary von Mangoldt explicit formula once against dx/x. Moving to Re(s)=−1 gives
    J(x)=x−Σ_ρ x^ρ/ρ² + c₁ log x+c₀+O(x^−1).
All nontrivial zeros are counted with multiplicity; the sum is absolutely convergent, by the usual zero count O(T log T). The logarithm and constant arise from the double pole of 1/s² at s=0; the trivial zeros lie left of the new contour. For clarity, on horizontal contours choose heights bounded away from zeros by ≫1/log T, where ζ'/ζ=O(log²T) in the fixed strip; the 1/s² factor makes those horizontal contributions tend to zero. The functional equation gives O(log(2+|t|)) on Re s=−1, making the vertical remainder O(x^−1). This is standard explicit-formula machinery from Riemann's prime-number method (see [Clay's collection of the 1859 manuscript](https://www.claymath.org/collections/riemanns-1859-manuscript/)).

Now J(4X)−2J(2X)+J(X)=Σ_n Λ(n) w(n/X); the two linear terms in log x cancel exactly. Hence
    D(X)=Σ_ρ W(ρ)X^ρ + Σ_(p,k≥2) log(p) w(p^k/X)+O(X^−1).
The higher-prime-power term is nonnegative. Its k=2 part alone is asymptotic to (1/2)W(1/2)√X by the prime number theorem and partial summation: substitute p=y√X, integrate w(y²)dy on [1,2], and substitute u=y². Thus
    liminf D(X)/√X ≥ (1/2)W(1/2) − Σ_ρ |W(ρ)|      [under RH].

Under RH, |W(ρ)|≤(1+√2)^2/|ρ|². The Hadamard product for ξ(s)=s(s−1)π^(−s/2)Γ(s/2)ζ(s)/2 gives the exact sum
    Σ_ρ 1/[ρ(1−ρ)] = ξ'/ξ(1)−ξ'/ξ(0) = 2+γ−log(4π).
Indeed logarithmic differentiation at both points subtracts the linear exponential parameter and leaves Σ (1/(1−ρ)+1/ρ). Symmetry ξ(s)=ξ(1−s) gives the second equality, using ξ'/ξ(1)=1+γ/2−log(4π)/2 from the Laurent expansion ζ(s)=1/(s−1)+γ+... and Γ'(1/2)/Γ(1/2)=−γ−2log2. RH turns ρ(1−ρ) into |ρ|². Consequently
    liminf D(X)/√X ≥ 2(√2−1)^2 −(1+√2)^2(2+γ−log(4π))
                    = 0.0739224373... > 0.07.
The strict comparison can be certified just using 1.41421356<√2<1.41421357, 0.57721566<γ<0.57721567, 2.53102424<log(4π)<2.53102425. This proves 1⇒2 and the quantitative margin.

## Converse via Landau, with proof of the analytic obstruction

For Re(s)>1,
    ∫_1^∞ D(X) X^(−s−1)dX
       = 1/(s−1) − W(s)Σ_p log(p)p^−s + E(s),
where E(s) is entire (the bounded support correction comes only from p<4 and X<1). The prime-power tail
    Σ_p Σ_(k≥2) log(p)p^(−ks)
converges absolutely for Re(s)>1/2, so the Mellin transform extends meromorphically there using Σ_p log(p)p^−s = −ζ'/ζ(s) minus this tail. At s=1 the pole cancels because W(1)=1. On the real interval s>1/2 this extension is analytic: ζ(s) has no real zero there, using the alternating eta series on (0,1) and the Euler product on (1,∞).

If 5 holds, for some X₀ the continuous function D(X)+B√X is nonnegative on X≥X₀. Its Mellin transform differs from that of D by B/(s−1/2) and entire finite-interval terms. The real abscissa of convergence of a nonnegative Laplace transform is a singular point if finite: to see this, suppose it were regular, choose a real argument slightly to its right and use the Taylor series there with coefficients given by the nonnegative exponential moments; Tonelli then forces convergence slightly to the left of the abscissa, contradiction. Apply this after the substitution X=e^t. As there is no real singularity for s>1/2, its integral converges and is analytic in the entire right half-plane Re s>1/2. A zeta zero there would supply a genuine pole of the meromorphic representation because W has no zero there and the prime-power tail is analytic. This is impossible, and the functional equation reflects any left-side nontrivial zero to the right. Thus RH follows.

Clearly 2 implies 3 and 4. If only 3 holds, D is uniformly Lipschitz at large X: each active logarithmic tent contributes slope with absolute value at most log(p)/X; the total absolute derivative is ≤1+θ(4X)/X=O(1) by the prime number theorem (or Chebyshev). Thus 3⇒5.

## Why half-prime centers alone suffice — a physical gap correction

Write t=log X. The function D(e^t) is piecewise e^t minus a piecewise-linear logarithmic-weight sum. Its derivative has negative jumps at t=log(p/4), log p, and positive jumps only at t=log(p/2). Between consecutive half-prime centers a=log(p/2), b=log(p'/2), its distributional second derivative is at most e^b. Subtract e^b t²/2 to get a concave function, so D(e^t) is bounded below by the affine interpolation of its endpoint values minus e^b (t−a)(b−t)/2. Under condition 4 the endpoint values are positive for large p. The standard [Baker–Harman–Pintz prime-gap theorem](https://doi.org/10.1112/plms/83.3.532) gives p'−p=O(p^0.525), hence b−a=O(X^−0.475), and the lower error is O(X^0.05), much smaller than √X. Therefore 4⇒5. This provides an actual prime-adjacency use: the curved logarithmic interpolation is not asserted concave without the curvature debt. All five conditions are equivalent.

## Finite numerical diagnostic (not proof of eventual positivity)

A direct sieve through two million and prime centers p≤10^6 (78,498 centers), with cumulative sums of log p and (log p)^2, finds no negative margin. Minimum D(p/2)/√(p/2)≈0.2005795265 at p=3. The literal formula on prefix sums A(y)=Σ_{q≤y}log q and C(y)=Σ_{q≤y}(log q)^2 is
    D(X)=X−[C(2X)−C(X)−log X·(A(2X)−A(X))]
          −[log(4X)·(A(4X)−A(2X))−C(4X)+C(2X)].
Floating diagnostics are not rigorous infinite or finite interval certificates; all equivalences above follow from classical analytic facts and exact algebra.

## Interpretation

The prime-only lower margin comes from prime-square mass left after excluding powers, against a zeta-zero oscillation budget. It is not an unconditional zero-free strip claim. The half-prime center interpolation uses actual consecutive prime gaps, unlike a parity-only residue proxy; no Gilbreath or Collatz implication is obtained. The use of fixed-logarithm convolution also parallels the [exact moving-boundary integration](https://github.com/eliottcassidy2000/each-problem/commit/9be89693999d8f32dbfd5c6a025b08cc3b66dae2) and the [signed root-mask tensor](https://github.com/eliottcassidy2000/each-problem/commit/b8f69477603661a95b155c53a821762d0c86cfc5): retaining a nonvanishing transform matters, rather than matching a numerical profile.

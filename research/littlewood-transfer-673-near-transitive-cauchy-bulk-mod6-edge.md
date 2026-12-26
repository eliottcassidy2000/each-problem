# Transfer 673 — near-transitive spectral correction: Lambert W, Cauchy bulk, and the mod-six cubic edge gap

[Opus March 15 S90b](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa) correctly finds the characteristic polynomial of the near-transitive tournament but incorrectly concludes its Perron root grows linearly. The exact polynomial has a stronger Cayley-plane interpretation, including an explicit six-residue spectral edge tariff.

Let m=n−2≥1. T is the all-forward tournament on n sites with just its first-last arc reversed, from last to first. Write p(λ)=det(λI−A).

**Exact polynomial:** p(λ)=λ^m(λ²+1)−(λ+1)^m. Every directed cycle uses the single return arc and a nonempty subset of the m middle sites in increasing order. Thus for length l≥3 there are binom(m,l−2) cycles, with no disjoint cycle packing of size>1. Each such cycle contributes −λ^(n−l) to the determinant. This gives the formula at every order, with det A=(−1)^(n+1).

## 1. Correct Perron growth, with absolute next term

The positive root r satisfies
`m log(1+1/r)=log(1+r²).`
The left-minus-right is strictly decreasing from +∞ to −∞, so the positive solution is unique, and by Perron–Frobenius it is the spectral radius. Let L=W(m/2) be the positive Lambert inverse, L e^L=m/2, and r₀=m/(2L)=e^L. Then
`
r = r₀ − L/[2(L+1)] + O(1/r₀)
  = m/[2W(m/2)] − 1/2 + o(1).
`
In particular r/m→0 and r∼m/(2 log m), rather than r≈m.

Proof: put F(r)=m log(1+1/r)−log(1+r²). At r₀ the leading cancellation m/r₀=2log r₀ gives F(r₀)=−L/r₀+O(L/r₀²); uniformly for |r−r₀|≤1, F'(r)=−(2L+2)/r₀+O(L/r₀²). These signs bracket the root in this unit interval for all sufficiently large m. The first-order expansion then yields the displayed absolute correction. No unstable Newton iteration started at m is required.

## 2. Cayley plane: a unit-circle fence and Cauchy bulk

All roots are nonzero. Set z=1+1/λ, so their transformed polynomial and equation are
`
P_m(z)=z^m(z−1)²−[(z−1)²+1],    z^m=G(z)=1+(z−1)^−2.
`
It is monic of degree m+2, constant −2, and z=1 is never a root. On |z|=1, z=e^(iθ),
`|(z−1)²+1|²−|z−1|⁴=(2cosθ−1)²≥0.`
The rational function z^m(z−1)²/[(z−1)²+1] is holomorphic throughout the closed unit disk (its denominator zeros are 1±i), bounded by one on the boundary, and nonconstant. By the strict maximum principle no P_m root is inside the disk. On the unit circle only z=e^(±iπ/3) can be roots. At either point G(z)=z, hence they occur exactly when m≡1 mod6, equivalently n≡3 mod6. Both are simple (see derivative below).

It follows that all eigenvalues satisfy Re λ≥−1/2, with equality precisely λ=−1/2±i√3/2 in the stated residue class. This provides the exact boundary register in addition to the general tournament [vertical-line/Krylov rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/79906fb51f5617c64f5ac7ef8cd0ceedafff4177). In the present family the observable Krylov rank is n except n≡3 mod6, when it is n−2.

**The unscaled limiting eigenvalue distribution is a Cauchy law on the vertical line.** Since ∏ |z_j|=2 and every |z_j|≥1, we have exactly Σ_j log|z_j|=log2 and each |z_j|≤2. The leading coefficients of P_m agree with z^m(z−1)² through Newton index m−1; thus Σ_j z_j^k=2 for fixed k with 1≤k<m. Write z_j=r_j e^(iθ_j). For fixed k,
`Σ|z_j^k−e^(ikθ_j)|≤k 2^k Σ log r_j = O_k(1)`.
All nonzero normalized angular Fourier moments tend to zero, so angles equidistribute. Radial deviations vanish in empirical probability by the exact log budget. The continuous map λ=1/(z−1) is singular only at z=1; its arbitrarily small angular neighborhoods contain only an arbitrarily small limiting fraction of roots. Thus the empirical law converges weakly to
`λ=−1/2−(i/2)cot(Θ/2), Θ uniform on [0,2π). `
Equivalently its imaginary part has density 2/[π(1+4y²)]. This weak bulk limit is compatible with a growing Perron outlier and does not claim convergence of all unbounded moments.

## 3. Sharp congruence-sensitive distance from the vertical line

Define d_n as the least positive distance of n−3 to a multiple of six, interpreted as 6 if n≡3 mod6 (so exact boundary modes, when present, are skipped). Thus d_n∈{1,2,3,6}. More explicitly for n−3 not a multiple of six use dist(n−3,6Z); in the multiple case use 6. Let γ_n=min{Re λ+1/2 : this quantity>0}. Then as n→∞,
`
γ_n = (π² d_n²)/(6 n³)·(1+O(1/n)).
`
This is the closest *strictly interior* eigenvalue to the vertical boundary. If n≡3 mod6 the two exact unit modes are also present, and the next gap has leading constant 6π². Constants are not fitted by the archive's small n numerical eigensolver.

Proof: near z₀=e^(iπ/3) write z=z₀ e^w and let φ(w)=log(G(z₀e^w)/z₀), analytic with φ(0)=0. Direct differentiation using (z₀−1)^3=1 gives φ'(0)=−2, φ''(0)=−3−3√3 i. The root equation is
`(m+2)w=iΔ+φ(w)+2w,quad Δ=2πk−(m−1)π/3, k∈Z.`
For bounded Δ, contraction in a small O(1/m) disk around iΔ/(m+2) gives its unique local root:
`w=iΔ/(m+2)+(3+3√3i)Δ²/[2(m+2)³]+O(m^−4).`
When Δ=0 this is exactly w=0, simple since m−φ'(0)=m+2. Otherwise
`Re λ+1/2=(|z|²−1)/(2|z−1|²) = 3Δ²/[2n³]+O(n^−4).`
The conjugate chart yields the same real distance.

To ensure a closer root was not missed elsewhere, the displayed local branch gives an upper bound O(n^−3) on the minimum positive gap. Any competing root must then have log|z|=O(n^−3), because |z−1|≤3. The equation m log|z|=log|G(z)| forces log|G(z)|=O(n^−2), hence keeps z away from the pole at 1. On the unit circle log|G| is strictly positive except the two identified points and has quadratic vanishing there (coefficient 3/2 by the derivative expansion). Since radial change is O(n^−3), a competing angular distance must be O(1/n). Its logarithmic equation therefore has bounded Δ and is covered by the same local analysis. Taking the smallest positive |Δ| gives π d_n/3 and proves the global asymptotic. This also proves why the n≡3 edge contact is not evidence that all modes live on the boundary.

## Exact and numerical replay

Integer Faddeev–LeVerrier coefficient computation matches p at every n=3..24 (297 coefficients checked, no floating spectral fit). For illustration, bisection on F gives m=100,1000,10000 Perron roots 17.10404157,106.58943842,754.14968573; their differences from r₀ are −.37303615,−.41185101,−.43440596, in accordance with the absolute correction. Direct complex iteration in the above local logarithmic chart for m=600..605 gave ratios of the observed gap to the leading prediction between .9533 and .9921 on the chosen positive-Δ branches. These are numerical checks of the asymptotic, not its proof or a numerical guarantee of the global minimizer at those finite sizes.

Three archive lenses: [operator monad resolvent moments](https://github.com/eliottcassidy2000/math/blob/47269bed86c8db3f25a08f04a8d051ff728c12f4/04-computation/operator_monad_numbers_s90d.py) motivates keeping the transformed Newton reads; [polygon-helix k-nacci charts](https://github.com/eliottcassidy2000/math/blob/47269bed86c8db3f25a08f04a8d051ff728c12f4/04-computation/polygon_helix_knacci_s90.py) motivates a separate angular phase chart, not the false linear Perron estimate; [one-apex bridge and binomial grade](https://github.com/eliottcassidy2000/each-problem/commit/288ab8be9ac97f8c392dce8b7c6407d1b37e9438) retains actual path defects, a different histogram from the complex roots. The peer's [k-nacci cubic complex-root distance](https://github.com/eliottcassidy2000/each-problem/commit/92893d5ecfe735b6f9c5663cb80c1627dcff9bae) has a similar cubic edge asymptotic but the six-residue tariff here comes from the exact Cayley phase identity, not from k-nacci roots. Next: compare this boundary phase register under a second backward arc, where the cycle packing polynomial may no longer be supported on one return. No Hamilton extremal claim follows.

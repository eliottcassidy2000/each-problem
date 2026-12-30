# A rank-free Gaussian estimate for the Mordell–Weil covering radius

This sharpens the [short-ball argument](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59). Keep the square-denominator count, the direct Mellin integral and a radius-adjusted smoothing kernel. Unlike the cube or hard ball proof, the final bound has **no rank factor at all**. The geometric lemma and height count are unconditional. The arithmetic upper bound for the covolume uses numerical BSD as in [the witness argument](https://github.com/eliottcassidy2000/each-problem/commit/35e1835e996ddf23197e0d591f7e839e0789e1df).

## 1. An integrated short-vector test

For a lattice L of covolume V in Euclidean r-space write μ for its covering radius. Set

    Θ_s(x) = ∑_{v∈L} exp(−s ||x−v||²).

For 0<s<π we have

    μ ≤ V Θ_s(0) sqrt(π/(π−s)).

Indeed Θ_s(x)≤Θ_s(0). This follows by positivity of its Fourier coefficients, or directly: the autocorrelation on the flat torus of Θ_{2s} equals a constant times Θ_s, by unfolding the integral and completing the square; apply Cauchy–Schwarz. Consequently

    Θ_π(x) ≤ Θ_s(0) exp(−(π−s) dist(x,L)²).

Let γ:[0,μ]→R^r/L be a minimizing unit-speed segment from zero to a farthest point. Any two times when γ is within t of a given point x are at most 2t apart since the intervening subsegment minimizes. Thus by layer cake, for a>0,

    ∫₀^μ exp(−a dist(x,γ(u))²) du ≤ ∫₀^∞ 2t · 2at exp(−at²) dt = sqrt(π/a).

Apply this with a=π−s. Integrate the bound for Θ_π(x−γ(u)) in both variables. The spatial integral of Θ_π is exactly 1 in **every dimension**, so the left side is μ and the right side is as asserted. Rank zero needs no argument.

## 2. Why the arithmetic exponent fits below π

On the integral short model E:y²=x³+Ax+B take the Euclidean norm squared to be ĥ, half the limiting x-height. Keep C=8! K⁷ W from [§3](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59), where K≥1 bounds the duplication coefficients and W is the absolute resultant. The one-step log error ≤log C telescopes with weights 1/4,1/16,..., giving

    |h_x(P)−2ĥ(P)| ≤ (log C)/3.

A vector of norm ≤t has a representative with x-height at most log L₀, L₀=C^(1/3) exp(2t²). The reduced denominator of x is a square: for every negative valuation of x, 2v(y)=3v(x). There are at most (2L₀+1)√L₀ fractions and at most two points over each. Including infinity,

    # {v: ||v|| ≤ t} ≤ 7√C exp(3t²).

This still holds for every full-rank sublattice. Integrating against 2st exp(−st²) gives Θ_s(0)≤7√C s/(s−3). This is the key threshold: ignoring the square denominator gave 4 instead of 3 and would leave no room below π. Take s=31/10. Then Θ_s(0)≤217√C, and sqrt(π/(π−s))<9. We obtain

    μ² ≤ 4,000,000 C V².

Even the unused factor gives a rank test: (π/s)^(r/2) = ∫ Θ_s ≤ V Θ_s(0) ≤217√C V. Neither successive minima nor a rank search enter the algorithm.

## 3. Smaller analytic input

Let D=|Δ|, N the conductor, X=2+|A|+|B|. On |z−2|≤2 the split Mellin formula, |a_k|≤k² and extension of each absolute integral to (0,∞) give

    |Λ_E(z)| ≤ 2∑_{k≥1} k² ∫₀^∞ u³ exp(−2πku/√N) du
             = 12 N² (2π)^(−4) ζ(2) < N².

Cauchy on |z−1|=1 bounds the first nonzero Taylor coefficient of the uncompleted L-function by 7N^(3/2). As a check, |Λ_E(2)|>N·2^(−16) and the Blaschke estimate give analytic rank ≤16+log₂ N, but this bound is not needed. Use T=(2(D+1)+1)(2((D+1)D+1)+1) and the same period comparison as in the previous note. Then numerical BSD gives

    V² |Sha| ∏ c_p ≤ U = 28 D ceil(√D) (X+1)² T²,
    μ² |Sha| ∏ c_p ≤ 4,000,000 C U.

For a translate of k times a projected subgroup of index ≤I, the squared covering radius is at most 4,000,000 k² I² C U: apply §2 to the subgroup before scaling. In positive rank use b+1 centers spaced by three times that radius (in length units) for b deleted points, or use [Voronoi volume for fixed rank](https://github.com/eliottcassidy2000/each-problem/commit/7cf78d1d6def449bc7bb0d244d30e56fd3ad5be2). Thus a sufficient x-log-height cap is

    8,000,000 (3b+1)² k² I² C U + log C.

In rank zero the last term alone covers the full torsion image. Use k=3,I=1 for the native plane cubic, or k=deg π for a supplied finite map of a genus-one curve to E via the dual isogeny. The earlier fiber recovery is unchanged. All factors in the display are polynomial in the numerical model bounds and k,I,b. The result gives no bounded supply of genus-one sections through rational points of higher-dimensional cubics and does not establish the numerical BSD premise or an IΣ₁ formalization.

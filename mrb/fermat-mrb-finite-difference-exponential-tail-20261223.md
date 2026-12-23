# MRB tail: exponentially small certified finite-difference envelope

Archive source expanded 5172/base1238 [crossover_rounding_mandelbrot_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/crossover_rounding_mandelbrot_20261116). Read the full README: self-converse ratio bound, one-sided MRB tail correction, dyadic reconstruction tube, fixed-rail obstruction, Mandelbrot physical families. We extend section 2's one-order acceleration, not the unproved arithmetic irrationality question.

## PROVED

Let a(x)=exp(log(x)/x)-1, δa(m)=a(m)-a(m+1), and positive-sign alternating tail R_m=Σ_{j≥0}(-1)^j a(m+j). Put H_j=1+...+1/j (H_0=0). For every integer K≥1 and integer m≥exp(H_(K+1)),
```
C_K(m)=sum_{j=0}^{K-1} 2^(-j-1) δ^j a(m)
0 <= R_m-C_K(m) <= 2^(-K) δ^K a(m) <= 2^(-K) a(m).
```
All quantities at right are finite reads on m,...,m+K.

Proof: put u(x)=log(x)/x. Direct differentiation gives (-1)^j u^(j)(x)=j! x^(-j-1)(log x-H_j). For 1<=j<=K+1 and x>=m these are nonnegative. Repeated chain rule for exp(u) expresses (-1)^j a^(j) as a positive sum of products of those signed derivatives. The j-fold difference is the integral of (-1)^j a^(j) over [0,1]^j, hence nonnegative for j<=K+1, and tends to zero as m→∞. In particular δ^K a is nonincreasing on this tail. The identity R(a)=a(m)/2+R(δa)/2 follows by subtracting the shifted alternating series. Iterate K times and bound the last alternating sum between zero and its first term. Since every lower difference is also nonnegative and decreasing, δ^K a(m)≤a(m). No approximation to derivatives was used in the envelope.

As H_j=log j+γ+O(1/j), the largest allowed K is e^(−γ)m+O(1), so after O(m) finite radical evaluations the certified analytic error is O((log m)/m * exp(−(log2)e^(−γ)m)). For a simpler explicit choice, m≥6 and K=floor(m/3)−1 satisfies the condition by H_(K+1)≤1+log(K+1) and e/3<1. Then error <= 2^(1-floor(m/3)) a(m). Finite interval arithmetic for the radical reads can be applied separately; no infinite-order complete monotonicity or cancellation at arbitrary starts is asserted.

## Scope and transfer

This is a rapidly tightening *real interval* for the MRB constant after restoring the sign (-1)^m and adding the finite initial partial sum. It does not control algebraic height of the partial sums or prove irrationality. Increasing K also increases the number of marked input radicals: the apparent exponential gain is not free arithmetic information, just a rigorous analytic tail budget.

Three useful source-backed comparisons: [consecutive unit translates and finite difference](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/consecutive-unit-translates-integral-finite-difference.md) retains the higher-order consistency bit; [alternating chamber geometric height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/alternating-chamber-geometric-height-cost.md) counts the physical input required for a sign prescription; [icosahedron and MRB parity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cusp-icosahedron-regular-tournament-edit-and-mrb-parity.md) compares Poisson acceleration with preserving the signed phase.

Next test: optimize *certified arithmetic cost*, including loss of precision in the high-order difference and heights of finite radical approximants, rather than claiming a Diophantine result from real error alone.

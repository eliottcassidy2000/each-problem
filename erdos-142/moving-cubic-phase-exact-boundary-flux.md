# The moving cubic phase has an exact square-boundary flux

This extends the [fixed-profile return-net estimate](https://github.com/eliottcassidy2000/each-problem/commit/595d95892cca85a4a8b24937156b63837d863fc4) and complements the [moving phase from square ratios](https://github.com/eliottcassidy2000/each-problem/commit/a2c00e84aee9f2615d8e5914b2071555e7c1a6c2). It neither establishes the square ratio nor replaces the ordinary signed mean in the [frontier dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Let G(z)>0 be continuous nondecreasing for all sufficiently large z, let B(x)=log G(exp(2^x)), and put a=log₂3. At a base x, set

    bₓ = B(x+1)−B(x),
    F(u) = exp(B(x+u)−B(x)−bₓu)      (0≤u≤1+2a),
    δₓ = sup_(0≤u≤2a) |B(x+u+1)−B(x+u)−bₓ|.

In particular F(0)=F(1)=1. The proof uses only this bounded interval in x+u, even when continued-fraction denominators are very large.

## Exact signed identity

With ΔF(u)=F(u+1)−F(u), define

    Sₓ = ∫₀¹ [F(u+2a)−F(u+a)²/F(u)] du,
    Jₓ = ∫₀ᵃ [ΔF(u+a)−ΔF(u)] du,
    Dₓ = ∫₀¹ [F(u+a)−F(u)]²/F(u) du.

Then **Sₓ=Jₓ−Dₓ**, without periodicity. Indeed the quadratic expansion leaves the integral of F(u+2a)−2F(u+a)+F(u), and ∫₀¹(F(u+v)−F(u))du=∫₀ᵛΔF(s)ds. In original lengths z=exp(2^(x+u)), the signed integrand in Sₓ is exactly [G(z⁹)−G(z³)²/G(z)]/[G(exp(2^x)) exp(bₓ(u+2a))]. The linear term therefore needs two short square-increment integrals, not a longer cubic run. Its sign is not prescribed. When estimating small energy this correction matters: replacing Jₓ by an O(δₓ) absolute error inside a square root incurs O(√δₓ), not O(δₓ).

## Finite-window oscillation bound

Write C for the periodic extension of F restricted to [0,1]. Then C is continuous and exp(bₓu)C(u) is nondecreasing, including across the seams. Set M=max C. If bₓ is bounded and δₓ≤1, then for every continued-fraction denominator q≥2 of a,

    osc(C) ≤ 6bₓM/q + (q−1)√M [√(Jₓ−Sₓ) + O_b(δₓ)].

To see this, telescope the logarithmic unit mismatch at most four times to get |log F(u)−log C(u)|≤4δₓ on the full observation interval. Monotonicity of B gives e^(−bₓ)≤C≤e^bₓ. On the resulting bounded positive range, comparing numerators under the common denominator √F(u)=√C(u) for u∈[0,1] gives

    | √∫₀¹(C(u+a)−C(u))²/C(u) du − √Dₓ | = O_b(δₓ).

Now apply the fixed-profile bound to C. This does not telescope square errors along the q-step orbit in the original variable. The single local correction is made first, but the resulting energy calibration still carries the stated factor q−1. No elimination of that factor is asserted.

## Actual maxima: scope of the conditional consequence

For g(n)=log(n/r₃(n)), the monotone envelope max_(2≤m≤n) g(m) differs from g(n) by at most log 2: partition [0,n) into ceil(n/m) intervals of length at most m. Continuous monotone interpolation changes the envelope by O(1/n) between integers, since g(n+1)≤g(n)+log(1+1/n). If the square ratio g(n²)/g(n) tends to 2^α with g→∞, the interpolated envelope G inherits the same limit at real lengths. Rounding x and x² costs at most log 2 plus an o(1) logarithmic size error by the same partition inequality and monotonicity of r₃. Consequently bₓ→α log 2 and δₓ→0. If the exact flux-corrected energy Jₓ−Sₓ also tends to zero, take any fixed q first and then let convergent denominators tend to infinity. The oscillation vanishes and, uniformly for 1≤p≤2, G(z^p)/(G(z)p^α)→1 at z=exp(2^x). The same holds for g at integer-rounded lengths.

This proves only local scale regularity under those hypotheses. The slowly varying normalization still need not converge: for 0<α<1, G(z)=(log z)^α[2+0.1 sin(log log log z)] is eventually increasing and satisfies both hypotheses with oscillating G(z)/(log z)^α. Neither signed mean for the actual interval maximum has been proved.

Archive parallels: [small monotone tournament repairs](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) separate the local correction from what it can change, [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) keep the scale of a resonance distinct from its defect, and the [Euler–Hamilton quotient audit](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) warns against discarding a claimed telescoping direction before naming the retained residual.

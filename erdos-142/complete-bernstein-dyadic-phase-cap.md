# Complete Bernstein regularity gives a sharp cubic phase cap, not flatness

A sine perturbation of a concave dyadic power gives a scalar obstruction to using the square ratio, partition/product inequalities and doubling alone. The obstruction survives the substantially stronger requirement that the log-scale deficit be a **complete Bernstein function**. Here the cubic phase energy even has an exact extremizing positive measure.

Let 0<α<1, f≠0 be a complete Bernstein function on (0,∞), and f(2s)=2^α f(s). Use the [Stieltjes representation, Theorem 6.2](https://www.degruyterbrill.com/document/doi/10.1515/9783110269338/html). The constant and linear terms vanish by scaling and uniqueness, so

    f(s)=∫ s/(s+t) σ(dt),  σ(2E)=2^α σ(E).

Conversely any such positive measure with finite mass in [1,2) gives an admissible complete Bernstein function; the integrability at either end follows from 0<α<1. Let C(u)=2^(−αu) f(2^u), normalized hereafter to have mean 1. Put

    h(v)=2^((1−α)v)/(1+2^v),
    K(u)=Σ_(j∈Z) h(u−j),
    K₀=K/(∫₀¹ K).

Writing a point in the j-th octave as 2^(j+θ), the contribution to C before normalization is 2^(−αθ)h(u−j−θ) times the source octave mass. Thus every C is a probability mixture of translates K₀(u−θ), and every such mixture is admissible. In particular the single orbit measure σ=Σ_j 2^(αj) δ_(2^j) produces K₀.

## Sharp harmonic and cubic bounds

Set ω_k=2πk/log 2. Unfolding an integral over one period and substituting t=2^v gives

    K̂(k)=(1/log 2) ∫₀^∞ t^(−α−iω_k)/(1+t) dt
         =π/[(log 2) sin(π(α+iω_k))].

Here the last identity is the beta integral and [gamma reflection](https://dlmf.nist.gov/5.5.E3). The probability mixture multiplies each normalized Fourier coefficient by the corresponding Fourier coefficient of the mixing law. Hence

    |Ĉ(k)| ≤ sin(πα)/sqrt(sin²(πα)+sinh²(πω_k)),

simultaneously with equality at a single orbit measure. At α=1/2, the first-harmonic ceiling is 1/cosh(2π²/log 2), about 8.5771×10^(−13). In particular even this very strong shape condition need not make the first harmonic zero.

For a=log₂3, define the normalized cubic phase energy

    D(C)=∫₀¹ [C(u+a)−C(u)]²/C(u) du.

Its sharp maximum over the class above is exactly **D(K₀)>0**. The integrand is the perspective of a square, so apply Jensen to the probability mixture and use invariance of the integrated energy under phase shift. The maximum is attained by K₀, whose first harmonic is nonzero and whose irrational cubic rotation does not fix it. Also D(C)=0 holds exactly when the mixing law is uniform on the octave circle: vanishing energy forces C constant by irrational rotation, and all coefficients of K₀ are nonzero. Thus complete Bernstein regularity reduces flatness to a marked octave-mass question, not merely positivity.

## What the countermodel preserves

For the nonconstant model let R(z)=z exp(−f(log z)), rescaling f by a positive constant if desired. Discrete scaling bounds f(s) above and below by positive multiples of s^α, so concavity gives f'(s)≤f(s)/s→0. Consequently R increases eventually, R/z decreases, and R has interval subadditivity and ordinary limit R(2z)/(2R(z))→1. Concavity with f(0+)=0 also gives f(s+t)≤f(s)+f(t). Hence R(2mn)/(R(m)R(n))≥2 exp(−o(1)) as min(m,n)→∞. Rounding up preserves partition subadditivity exactly and the product inequality for large m,n. Taking α≤1/2 allows the usual Behrend-order upper bound on the log-deficit. None of these formal maxima is asserted to arise from progression-free sets. For the normalized phase the exact dyadic square drift and boundary flux vanish, but cubic energy remains positive. See the [moving boundary-flux identity](https://github.com/eliottcassidy2000/each-problem/commit/e040a1558d3f67c42bdb8fd4f914b67ba0b6b1b3).

The nearest atlas mechanism is [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel): the common period does not read the finer register. Here the residual register is an octave probability measure, and all nonzero harmonics survive the exact transform, although exponentially suppressed. Archive parallels: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) retain the actual path behind an aggregate; the [graded toric period test](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4) separates a return from a finer obstruction; [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) distinguish a periodic ambient chart from the actual positions of witnesses.

This is a scalar obstruction and sharp bound, not a claim that the actual interval maximum has a complete Bernstein log-deficit. Neither signed mean nor the Erdős #142 fixed-length asymptotic is proved.

# Quadratic height span, quartic excess: extrapolating a shear on a residue rail

The [exact wall formula](https://github.com/eliottcassidy2000/each-problem/blob/7de5da5dfd5419222dbdeab51f582434a404c586/lonely-runner/transfer-2389/README.md) motivates the **unrestricted real linear model** on one arithmetic progression of positive d, spacing L:

    p(d) = Φ + Σ c_j / (d(d+r_j)),   j=1,...,R.

The r_j are known, distinct and real; M=max |r_j|. No assumption that arbitrary c_j arise from physical walls. Consider all reads on the rail in [D,BD], B≥2. Suppose D≥2RM, D≥64L(R+1)², R≥1. Write κ for the least worst-case absolute error in Φ with errors at most one per read.

**Claim.** As R grows, bounded amplification is equivalent to B=Ω(R²); κ→1 iff B/R²→∞. In that latter regime

    κ − 1 ≍ R⁴ / B²

with absolute constants. Only R+1 heights on this rail are needed for the optimal error, chosen independently of the observations. Even access to the full real interval cannot evade the lower bounds. This is a relative span theorem, not an optimization of the required initial D.

## Proof

Put t=D/d, a=1/B, Q=∏(1+r_j t/D). On [0,1], 1/2≤Q≤2. The signals are precisely f=F/Q, deg F≤n=R+1 with f'(0)=0: F−F(0)Q is divisible by t², and the R cofactors of Q are independent by evaluation at their distinct finite roots (if r_j=0, take its coefficient last). The mark is f(0).

For a finite grid, κ is the largest |f(0)| with grid norm at most 1. Indeed opposite signals are indistinguishable at zero data. Conversely extend the functional by finite-dimensional duality to weights of that ℓ¹ norm. An optimal nonnegative solution in positive and negative weights can be chosen basic, hence supported on ≤R+1 points by the dimension. The grid is determining by the bounds below. With ≤R points one can interpolate the values of a constant by the c_j terms, since polynomials through degree R−1 are available after the t²/Q factor.

**Upper bound.** At every t in [a,1] a grid t lies within L/D (one-sided at the endpoints). Markov's inequality gives sup |F'| ≤ 2n²/(1−a) sup |F| there. Thus grid norm ≤1 implies sup |F| ≤ 3 on [a,1]. By the Chebyshev exterior bound,

    sup_[0,1] |F| ≤ 3 cosh(nθ),    θ = 2 artanh √a.

This alone gives bounded κ when n√a is bounded. For n√a≤1, apply Markov twice on [0,1]. As Q'/Q and Q''/Q are bounded absolutely by the product formula, sup |f''|=O(n⁴). The largest available d gives t≤2a. Taylor at the **stationary** endpoint yields |f(0)|≤1+O(n⁴ a²), with no additive mesh or denominator error.

**Lower bound near one.** Set m=⌊n/2⌋, C(t)=T_m((1+a−2t)/(1−a)), H=C(0)=cosh(mθ). Use the legal signal

    f(t)=1−(H−C(t))²/[2(H+1)² Q(t)].

It equals 1 at zero with zero derivative. Throughout [a,1] it is nonnegative and at most 1−¼((H−1)/(H+1))². Rescale. This proves κ−1 ≫ min(1,n⁴ a²), using (H−1)/(H+1)=tanh²(mθ/2).

**Lower bound for small span.** To avoid a spurious polynomial prefactor, correct the derivative using another Chebyshev polynomial, not a linear factor. Take

    F(t)= C(t) [1 + b (1−T_m(1−2t))/(2m²)],
    b= Q'(0)−C'(0)/H.

Then F(0)=H, F'(0)=H Q'(0). Since |C'(0)|/H=m tanh(mθ)/√a ≤4m² for a≤1/2, the bracket is bounded absolutely on [0,1]. Thus κ ≫ cosh(mθ), diverging whenever n√a→∞. Subsequences give both stated equivalences.

The same proofs with a free term of order t, instead of the stationary constraint, would lose one power of R²/B in the near-unit estimate. No lower bound for geometrically realizable shears or unrestricted Lonely Runner is inferred.

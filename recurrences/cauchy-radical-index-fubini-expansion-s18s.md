# Radical depth is transcendental; the additive chart is an ordered-partition series

Source [S18s](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd) assigns the diagonal a golden-ratio-weighted linear coordinate and calls square roots projections. Distinguish that interpolant from the intrinsic index D(x)=−log(2−x)/log x−1 on 1<x<2 in [transfer 937](https://github.com/eliottcassidy2000/each-problem/commit/d46a0cba0ce3e4e57a8f1a6931f934e7d03ea3cc).

**Theorem 1.** For every reduced rational 0<a/b<1, D(2^(a/b)) is transcendental. In particular this holds at the square diagonal x=√2 and at every integral root of 2 of degree at least 2.

Proof. Put y=2^(1/b), x=y^a. Eisenstein gives [Q(y):Q]=b, and Bézout with gcd(a,b)=1 gives Q(x)=Q(y). The conjugates of x are x times the b-th roots of unity. Thus |Norm(x)|=2^a, and Norm(2−x)=2^b−2^a≥2. If P=D+1=u/v were positive rational, x^u(2−x)^v=1; taking absolute norms gives 2^(au)(2^b−2^a)^v=1, impossible. Therefore P is irrational. Since x is algebraic, the Gelfond–Schneider dichotomy from transfer 937 proves P and D transcendental. More generally a rational natural index at an algebraic integer x requires both x and 2−x to be units, by the same norm argument; that is necessary but not sufficient.

For the original linear interpolant the exact diagonal coordinate φ(√2−1) is instead algebraic, and all algebraic input points remain algebraic. They are different coordinate choices; logarithm is injective and loses no information unless one subsequently collapses its range.

**Theorem 2.** In the additive logarithmic parameter t=ln x, the intrinsic chart has the absolutely convergent series
[
D(e^t)=2\sum_{k\ge1}\frac{F_k}{(k+1)!}t^k,quad |t|<\log 2,
]
where F_k=Σ_j j! S(k,j) are the ordered Bell (Fubini) numbers. Every coefficient is positive. In particular
[
D(e^t)=t+t^2+13t^3/12+\cdots.
]

Proof. The exponential generating function for ordered set partitions is 1/(2−e^t)=Σ F_k t^k/k!, by expanding the geometric series in (e^t−1). Also d/dt[-log(2−e^t)]=e^t/(2−e^t)=2/(2−e^t)−1. Integrate from zero, divide by t, and subtract one to obtain the stated formula. The nearest singularity is at log 2, since poles are log 2+2πi m. On t>0 the function is strictly increasing and convex with positive derivative of every positive order.

Consequently for every fixed 1<x<2 and real integer n>=1,
[
nD(x^{1/n})=\log x + (\log x)^2/n +O_x(n^{-2}),
]
and the left side is strictly decreasing to log x as n increases, term-by-term from positivity. This yields a literal additive splitting cost, not a claim that a geometric dimension is annihilated. On the log chart, taking the nth root divides t exactly by n. Unlike the arbitrary linear chart, the intrinsic one produces ordered-partition corrections and no golden-ratio factor in the first derivative.

Archive lenses: [diagonal](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c9e542522393d0ea2d20d9). The peer's [rational-index finite-state classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798491435425909) concerns the distinct rational-p axis, rather than rational powers of 2. No mathematical equality with physical planar tiling dimension or a Collatz stopping-time statement is asserted.

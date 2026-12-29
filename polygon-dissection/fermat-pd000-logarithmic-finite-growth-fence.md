# PD000 — logarithmic finite growth fence in the four-part dissection proof

## Source and scope

Pinned [dtq1997/polygon-dissection@8e810ecad860ca72449ed6d233bb2cb40adda761](https://github.com/dtq1997/polygon-dissection/tree/8e810ecad860ca72449ed6d233bb2cb40adda761). Read the full README, RegularPolygon/Three.lean, RegularPolygon/Four.lean, OddFour/Main.lean, OddFour/Matching.lean, OddFour/Criterion.lean, OddFour/General.lean and OddFour/FiniteGrowth.lean. The README claims trisection iff n=4 or 3|n, and four congruent polygonal parts for every regular n-gon, allowing disconnected unions and reflection as one isometry of the WHOLE prototype. The odd case fixes motion generators, picks a uniformly bounded local repair radius and a scale, sweeps a finite palette, gets degree exactly the target indicator on generic points, and polygonizes the rule. The criterion counts motion indices, not distinct source points. The source includes theorem bodies; this is not a complete Lean dependency/kernel audit.

This is a literal finite-vs-infinite transition: a uniform local repair is obtained by contradiction between exponential growth of hypothetical persistent bad counts and polynomial growth of an ambient carrier. It is not an identification of the three/five regular-map classification with this four-part theorem.

## The exact natural-number bound

The source [OddFour/FiniteGrowth.lean](https://github.com/dtq1997/polygon-dissection/blob/8e810ecad860ca72449ed6d233bb2cb40adda761/OddFour/FiniteGrowth.lean) proves, from two local counts, the inequality
```
(3m+3)(N_i+2) <= (3m+2) N_(i+1)
```
and supplies a radius excluding its coexistence with N_j <= n(2j*l+1)^n. The following replaces its very large constructive radius by an explicit logarithmic one.

Set a=3m+2, n>=1, l>=0, and H the least nonnegative integer with 2^H >= 8 a n(l+1). Set t=3nH, j=a*t. Then
```
a^j * n(2j*l+1)^n < 2(a+1)^j .
```
Indeed (a+1)^a >= 2a^a by the first two binomial terms, so (a+1)^j/a^j >= 2^t. Also
2jl+1=6anHl+1 <= 8an(l+1)H <= 2^H H <= 2^(2H-1),
where H>=4 and H<=2^(H-1). Since n<=2^H,
n(2jl+1)^n <= 2^(H+n(2H-1)) < 2^(3nH+1).
Combining proves the strict inequality. All arguments are integer-only, so this is a direct alternative bound for the source's exists_forbidden_radius in that file. For n=0 choose j=1. For positive n the step bound is O((m+1)n log((m+1)n(l+1))) instead of the source's polynomial-power witness. This is a bound on the abstract radius parameter, not a count of actual polygon cuts.

## Sharper inhomogeneous growth and asymptotic optimality of the abstract recurrence

Write lambda=(a+1)/a. Iterating the original inequality with N_0>=0 gives
N_j >= 2(a+1)(lambda^j-1).
Proof: solve the affine geometric recurrence; N_(i+1)>=lambda N_i+2lambda, so the forced sum is 2lambda(lambda^j-1)/(lambda-1).

For fixed n>=2, l>=1 and a->infinity, let R_0=0 and R_(i+1)=ceil(lambda(R_i+2)); this is the minimal possible integer sequence, and
```
2(a+1)(lambda^j-1) <= R_j <= (3a+2)(lambda^j-1).
```
The upper bound follows from ceil(x)<=x+1 and the same geometric sum. Let J(a) be the first j>=1 with R_j>n(2jl+1)^n. Then the exact asymptotic scale is
```
J(a) = a[(n-1) log a + n log log a + O_(n,l)(1)].
```
For j<=a, R_j<= (3+2/a) j lambda^(j-1)<=4e*j, whereas n(2jl+1)^n>=18j, so there is no early crossing. At j=a[(n-1)log a+n log log a+C]+O(1), the two recurrence bounds sandwich R_j between constant multiples of a^n(log a)^n e^C; the polynomial bound is asymptotic to n[2l(n-1)]^n a^n(log a)^n. Choose C_+ large positive and C_- large negative. The upper endpoint j_+ must cross. For every a<=j<=j_- the ratio (3a+2)e^(j/a) / [n(2lj)^n] has convex logarithm as a function of j, hence is bounded by its maximum at the two endpoints. At j=a it tends to zero, and at j_- the choice of C_- bounds it strictly below one for large a. Thus no earlier j passes. This proves both sides of the asserted O(a) error. Note the leading coefficient n-1, not n: the source's additive +2 is essential.

The model sequence R_j demonstrates that the scale cannot be improved by the recurrence and polynomial envelope alone. It is not a physical minimal dissection or a lower bound on the actual graph repair radius under its additional geometric hypotheses.

## Replay and bridge

1,620 exact integer fence comparisons for m=0..14,n=1..12,l=0..8. Direct minimal-recurrence replay at l=1, n=2,3,5, a in {32,152,302,1502,3002} confirms the first crossing; at a=3002 the values are respectively 43579,84965,169155.

The [archived curvature/duality distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) says to keep degree and curvature independent. Here the mechanism is two competing growth scales, not a numerical correspondence. The [three-high/marked Collatz cutoff](https://github.com/eliottcassidy2000/each-problem/commit/1b1d0301a3289579186776735c7881bf9ce218b3) similarly converts a physical mark inventory into a finite forbidden depth, but ordinary Collatz has no proved universal polynomial ambient-growth bound on all eligible branches. That is the missing transfer hypothesis, not an automatic descent. The [finite trace precision law](https://github.com/eliottcassidy2000/each-problem/commit/24384157b5d0b97ec8c51c759e3277688a9f9a61) likewise distinguishes a named observation from a scalar conclusion. This is a direct local lemma improvement, not a new proof of the polygon theorem, nor an ordinary Jacobian, Collatz, or Moore-57 result.

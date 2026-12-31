# A sharp dimension cutoff for the joint box bound at scale N^(39/10)

Take the [circle-tip / reciprocal scale](https://github.com/eliottcassidy2000/each-problem/commit/eb3e184badb4e240e7d6d49872e963d2f425dee3) and the [finite-type estimate](https://github.com/eliottcassidy2000/each-problem/commit/56232b817ad90456ee476cbb8e40008062edc881). The conclusions about upper bounds use [Wang v2, Lemmas 2.2–2.3](https://arxiv.org/html/2611.41762v2). The lower obstruction below does not. The point is to keep arbitrary cancellations among the coordinates, not just add scalar discrepancies.

Let s≥1 be fixed, t=39/10 and F=(F₁,…,F_s) on [1,2], even depending on N. Assume its derivatives of orders 5,…,s+5 are uniformly bounded, and that the s by s matrix with rows F^(5),…,F^(s+4) has least singular value uniformly bounded below by a positive constant.

Use the points N^t F(n/N) modulo one. Take **absolute**, not normalized, discrepancy from the volume prediction for any coordinate box, on any consecutive subinterval of N≤n≤2N. Then for each ε>0 this is

    O(N^(1−β+ε)),      β = min(11/210, 39/[10(s+4)]).

Thus the scalar 199/210 upper exponent survives in every fixed dimension through 70. It fails in dimension 71 for the indicated class, even with each coordinate's fifth derivative bounded away from zero. For s≥71 the exponent displayed here is sharp up to ε. This does not establish optimality in low dimensions or a global error exponent for lattice points.

## Proof

For a nonzero frequency h with R=||h||∞≤N^β, use scalar profile G=h·F/R and exponent t'=t+log_N R. At each point at least one of the derivatives G^(5),…,G^(s+4) has size ≥c uniformly, by the least singular value. By the extra derivative bound, a partition into O(1) short fixed-length charts suffices to select one such derivative per chart with lower bound c/2. The selection can depend on h. No lower bound on a preassigned derivative is needed.

Apply the finite-type estimate with d=4 and 0≤r≤s−1 on each chart; on a chart where |G^(5+r)|≥c/2 the band and sublevel bounds follow from Rolle and finite differences. Each exponential sum saves at least

    min( (5−t')/20, 1/14, 2t'/70, t'/(5+r) ) ≥ β.

The first inequality needed is 21β≤5−t. The last one is β≤t/(s+4). The middle two terms are larger. The estimates are uniform for the whole range of frequencies.

For completeness one can use smooth box cutoffs instead of importing a discrepancy theorem. Expand or shrink each interval of the box by δ=N^(−β+η) at each end, with small fixed η>0. Use the full or empty circle as appropriate. Convolve the resulting products with a nonnegative smooth product kernel of integral one supported in the δ/2 cube. They bound the original indicator above and below and change its integral by O_s(δ). Each Fourier coefficient is bounded by

    C_{s,A} ∏_i [(1+|h_i|)^−1 (1+δ|h_i|)^−A]

by integration by parts. The sum of these bounds for R≤N^β is O_s,A((log N)^s); the outer sum is O_s,A(N^(−ηA)(log N)^(s−1)). Taking A large, using the exponential estimates inside and the trivial count outside, then shrinking η and absorbing logarithms, proves the upper bound.

## An obstruction using all coordinates at once

Write y=u−3/2. Let s≥71. Start with y⁵,…,y^(s+4) and change basis to

    F₁=y⁵,
    F_j=y⁵+c y^(j+4)     (2≤j<s),
    F_s=−Σ_{j<s} F_j + c y^(s+4),

for a sufficiently small fixed c>0. Each fifth derivative stays away from zero. The jet determinant is a nonzero constant by triangularity before the invertible basis change; compactness supplies uniform bounds. The **sum** of the s coordinates is c y^(s+4).

For even N take n between 3N/2 and 3N/2+c' N^(1−t/(s+4)), with c' small. The sum character e(Σ x_j) has real part at least 1/2 on every sampled point. Its Haar integral is zero. The resulting exponential sum is bounded by (1+2π)^s times box discrepancy: expand the product using e(x)=1+∫₀¹ 2πi e(v) 1[x≥v] dv in each coordinate, where e(x)=exp(2πix). Thus some box has discrepancy Ω_s(N^(1−t/(s+4))). The threshold 70 is just floor((39/10)·210/11−4). At 71 this forced exponent is 237/250 > 199/210.

## Concrete profiles

Any fixed collection of distinct powers u^p with p outside {0,1,2,3,4} has the required jet determinant: remove the factors (p)_5 u^(p−5) from the columns and u^(−i) from rows i=0,…,s−1, leaving monic falling factorials of degrees i evaluated at p−5. Their determinant is Vandermonde. The hypothesis persists for sufficiently small C^(s+5) perturbations. In particular, u^(1/2) can be replaced by sqrt(u(1−Nu/(2R₀))) for R₀ asymptotic in order to N^(34/5). Nonzero scale factors bounded above and away from zero are harmless. This accommodates a genuine joint circle-tip and divisor-hyperbola test, not two independent scalar tests.
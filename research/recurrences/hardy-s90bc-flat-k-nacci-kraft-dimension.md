# S90bc: the flat k-nacci tuple is a Kraft partition, not a polygon-area identity

Source [opus S90bc](https://github.com/eliottcassidy2000/math/commit/6c42c67fb2ffce6d17a15ddc74e6292b01c234d3), full 413-line script and 415-line output read. Its fundamental exact identity is ∑_{j=1}^k τ_k^(−j)=1, where τ_k∈(1,2) for k≥2. Its geometric interpretation does not follow: a hyperbolic k-gon with these angles πτ_k^(−j) has area π(k−3), not zero for k≥4. The flat triangle case k=3 is special. It also incorrectly says hyperbolic triangle groups admit no finite-dimensional faithful representation; their geometric action gives a faithful Lorentz matrix action in dimension three. The representation dimension numerology and nonpositive/complex reciprocal values are not Coxeter tessellation theorems.

## Exact dynamic interpretation

For k≥2 put u=1/τ_k. Binary words with no k consecutive zeros are precisely infinite concatenations of the prefix words 0^(j−1)1, j=1,...,k. Assign each code block length u^j in [0,1], arranged lexicographically, and recursively subdivide each resulting interval in the same proportions. Since ∑u^j=1 this is an exact full interval partition, with endpoint ambiguities only at the countable subdivision boundaries. More specifically:
For a permitted finite binary prefix of length n whose last r symbols are zeros (0≤r<k), its interval length is
    u^n · (u+u²+...+u^(k−r)).
Proof: completed block length is n−r, then the next code block must have size j≥r+1. Its admissible subintervals are consecutive, and summing their lengths gives the displayed formula. In particular u^(n+1)≤length≤u^n, uniformly in depth.

The probability weights u^j on the independent block draws push forward to Lebesgue measure. The prefix mass formula above gives an Ahlfors-regular probability measure of exponent D_k=log_2 τ_k on the binary ultrametric space with distances 2^(−common-prefix length). The Hausdorff dimension is exactly D_k: the lower estimate follows from the mass distribution bound, upper from the uniform lower mass of disjoint length-n cylinders, giving O(τ_k^n) cylinders and covers.

The coding map to the full Euclidean interval is Hölder of exponent D_k, since common-prefix cylinders have diameter at most u^n. No strictly larger Hölder exponent is possible for any surjection from this space onto the interval: Hausdorff dimension cannot increase by more than the reciprocal exponent. Thus this is an exact quantitative discrete-to-continuous boundary, not a pointwise orbit prediction. The inverse is not globally continuous at the subdivision seams.

## Sharp approach to the binary boundary

Let t=2^(−k−1), d=(2−τ_k)/2. The characteristic polynomial telescopes to (2−τ_k)τ_k^k=1, i.e. d=t(1−d)^(−k), taking the small root d<1/(k+1), not the extraneous τ=1 root. By Lagrange inversion,
    d = ∑_{n≥1} [1/n · binom((k+1)n−2,n−1)] t^n,
    (1−D_k)log 2 = ∑_{n≥1} [1/n · binom((k+1)n−1,n−1)] t^n.
The coefficients are strictly positive. These series converge at the stated t: the critical inverse radius is k^k/(k+1)^(k+1), strictly larger than t because the function d(1−d)^k has its maximum at 1/(k+1)<1/2 and t is its value at 1/2. Equivalently the local analytic inverse is the small real branch, with nonnegative coefficients and no smaller critical value. The standard complex analytic inversion theorem or a direct monotone formal-series iteration gives convergence there.

In particular, uniformly as k grows,
    1−D_k = [t+(k+1/2)t²+O(k²t³)]/log 2.
For a direct real proof of the remainder, d≤2t by Bernoulli's inequality (1−2t)^k≥1/2. Hence expand (1−d)^−k=1+kd+O(k²d²), obtaining d=t+kt²+O(k²t³), then expand −log(1−d). This supplies the exact leading and second-order binary dimension loss, rather than treating the zero scalar reciprocal deficit as a uniform geometric metric.

## Exact replay

For k=2,...,10 and every n=0,...,50, maintain the exact integer count v_r of allowed length-n words ending in r zeros. Initialize v_0=1, v_r=0, update v'_0=Σv_r, v'_r=v_(r−1). Multiply v_r by its prefix length polynomial u^(n−r)Σ_{j=r+1}^k u^j, sum, and reduce in Z[u] modulo 1−u−...−u^k. All 459 summed polynomials reduce exactly to 1. The all-depth result is the partition identity above, not just this bank.

Connections: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [fractional-base and exact phase register](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (separate clocks), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Riemann and Lagrange's heptagonal inverse-tree clocks are a natural comparator: a true coding map to an interval needs its own cylinder lengths and dimension; an abstract tree isomorphism gives neither a Hölder estimate nor a physical Collatz descent. No ordinary convergence, Rule 30, or general representation-theoretic equivalence is asserted.

# Hyperbolic repair threshold for one-exception coordinate cubes

Start with the [exact suffix repair formula](https://github.com/eliottcassidy2000/each-problem/commit/26340ebc7d8e4778097d9187468bc82fdd94046f), n ordinary factors R≥n and exceptional factor b≥1. Let G be the optimum gain over Good. If R/n→λ∈[1,∞) and b/n→β≥0, then
```
G/(n R^n) → max(0, (1−β) cosh(1/λ) − sinh(1/λ)).
```
More precisely, the real first-repair threshold for b has an explicit finite approximation
```
b₀ = n R/(R−1) · [1−tanh(n atanh(1/R))],
bcrit = b₀ + O(exp(−c n log n)),
```
for R/n in a fixed compact subset of [1,∞), as n→∞. Here bcrit is the supremum of b≥1 for which G>0 in the real weighted optimization (the suffix proof uses only positivity of b and works unchanged for real weights). The real threshold gives the rule b<bcrit on integer inputs, without treating the displayed approximation as exact rounding.

## Limit of the maximal prefix

Write k=n−h, so the prefix formula sums over even k≥0. Set W_k=binom(n,k)R^(−k), and put W_k=0 beyond n. The normalized increment is
```
(1−(k+b)/n) W_k − (1−(k+1)/n) W_(k+1).
```
If n even, we may append k=n as a nonpositive fictitious final increment, which cannot alter the optimum. For fixed k the limit is u^k/k! times (1−β−u/(k+1)), where u=1/λ. Uniform summability holds since W_k≤1/k!. Thus the finite prefix maxima converge to the supremum of partial sums of the limit sequence (include the empty prefix). The parenthesized factor increases with k, so before approaching its full sum the prefix can only decrease, then increase. Its supremum is zero or the full sum, which is (1−β)cosh u−sinh u.

## Why the actual threshold is almost the threshold of the full sum

Multiplying one unnormalized increment by its positive factor in reverse, its sign is that of the concave quadratic
```
R(n+1−h)(h−b) − h(h−1).
```
So as the descending h clock runs, positive increments form one consecutive block, with possible nonpositive boundaries. If b/n stays in a small neighborhood of 1−tanh(1/λ), it is bounded away from 1 by a uniform constant (for bounded λ). Choose η>0 smaller than a quarter of that gap. For all large n, every h in [(1−η)n,(1−η/2)n] has strictly positive increment: h−b is linear in n, and h(h−1)/[R(n−h+1)] is bounded. Therefore the end of the positive block lies at k≥ηn/2−2. The largest nonempty prefix is attained either at the initial boundary or at the end of the positive block; including the empty prefix, only the latter matters for a positive gain. The normalized difference between the prefix at the end of that block and the artificial full sum is nonnegative and bounded by a constant times Σ_(k≥ηn/2−2)1/k!, hence is exp(−Ω(n log n)).

For the artificial full sum before division by n, put C=Σ_(k even)W_k and S=Σ_(k odd)W_k. The sum is
```
(n−b) C − n S + (n/R)(1−1/R)^(n−1).
```
The last term follows by differentiating the binomial alternating sum. Its root equals b₀ above, since C−S=(1−1/R)^n and S/C=tanh(n atanh(1/R)). The derivative with respect to b of the sum after division by n is −C/n, with C≥1. The omitted-tail correction near the root shifts the root by at most n exp(−Ω(n log n)), which is still exp(−Ω(n log n)); it cannot shift it downward. Strict monotonicity of each nonempty prefix in b makes this the actual transition. In particular at actual u=n/R the threshold is n(1−tanh u)+u(1−tanh u)+O(1/n).

## Three archive bridges

- [Delannoy dimer long-shore density](https://github.com/eliottcassidy2000/math/commit/2c708ebb7d614c034eedada2c21ee18a2c979366): another normalization where it matters which weights persist as a shore grows. Here the surviving defect weights are factorial.
- [Weighted Ferrers pooling](https://github.com/eliottcassidy2000/math/commit/90d7e500ef9eb6af3900c1acfd9a7345f1e449ab): pooling with actual attachment weights, not uniform defect ranks. Even and odd factorial masses produce different terms in the threshold.
- [Helical Tribonacci transfer notebook](https://github.com/eliottcassidy2000/math/commit/4f7305781218386182a680f7e11c0bd2b45408a9): distinguish a formal spectral pattern from a physical cutoff. Here direct positivity and the factorial tail justify completing the clock.
- The [concept atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) suggests preserving the marked rung before pooling. The exact unpooled analogue used here is the peer's suffix formula with its whole positive block.

No conclusion is made for two exceptional factors or R<n, and this is not a digit or prime conjecture.

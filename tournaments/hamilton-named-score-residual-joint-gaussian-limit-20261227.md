# A Gaussian limit for the score-centered Hamilton residual

Let T be a uniform labeled tournament, H its Hamilton path count, μ=E H, and D the full named score vector. Then the pair

```
(sqrt(n) (H/μ - 1), n^(3/2) (H - E[H|D])/μ)
```

converges in distribution to independent centered normals with variances 2 and 10. This is a population theorem; it does not assert convergence of the law on each fixed score fiber.

## Joint tree-support lemma

Let the independent centered signs be the edges of a complete graph. For each of finitely many distinct fixed tree shapes with at least one edge, take one Walsh monomial per labeled copy of its edge support, allowing any fixed sign of modulus one. Normalize each sum by the square root of its number of supports. The resulting vector converges to independent standard normals.

For a fixed mixed moment, cluster occurrences by sharing edges. A contributing cluster has every edge at least twice, and no singleton can contribute. A cluster of j trees with e_1,...,e_j edges has connected union with at most 1+sum(e_i)/2 vertices. The normalization charges n to the power sum(e_i+1)/2, so a cluster with j>=3 loses at least a factor n^(-1/2). Only pairs survive. The pair must use identical supports, hence identical shapes, with signs squaring to one. Different pairs can be taken vertex-disjoint at leading order: every identified vertex reduces the exponent of n, and excluding all such choices loses relative O(1/n). Thus exactly the ordinary, type-respecting Gaussian pairings survive. Gaussian moment determinacy and the method of moments give the joint limit.

## Hamilton application

Write Z=H/μ-1. The [even-path tail and leading wedge term](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) imply that sqrt(n) Z is, up to o(1) in L2, sqrt(2) times the standardized wedge sum.

The [explicit score predictor](https://github.com/eliottcassidy2000/each-problem/commit/3ba09da7a9da4ab19a0f36fcf0b06b48b8c4e7e6) leaves in degree four one four-edge path and one four-edge fork orbit. Each has (n)_5/2 supports; the respective signed coefficients are (-2+o(1))/n^4 and (-4+o(1))/n^4 in the conventions of that proof. All other contributions together have squared L2 norm o(n^-3). Thus the scaled predictor residual is a linear combination of the standardized path and fork sums with coefficient magnitudes sqrt(2) and 2sqrt(2), up to o(1) in L2. The joint tree-support lemma supplies the limit and its independence of the wedge.

Finally let P(D) be that score predictor and M(D)=E[Z|D]. Orthogonal projection gives

```
E[(Z-P)^2] = E[(Z-M)^2] + E[(P-M)^2].
```

The predictor risk and the [optimal score risk](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514) both equal (10+o(1))/n^3. Hence n^(3/2)(P-M) tends to zero in L2. Replacing P by the actual conditional mean leaves the joint limit unchanged.

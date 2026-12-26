# A power-saving ordinary count on the synchronized ray

Let ρ be the all-depth 3-adic strict-safe mass for the depth-34 even-parameter ray. By the [five-owner density audit](https://github.com/eliottcassidy2000/each-problem/commit/276f456272ab7e0ee4897e85b9ad7076f44ec340), the corresponding ordinary density exists and equals ρ. In fact for the first W even parameters the count is
```
ρ W + O(W^(1−δ)),
α = log(2)/log(3),
I = α log(2α)+(1−α) log(2(1−α)),
δ=I/(log(3)+I)=0.0306081097….
```
This is a strict-multiplier count on the named ray; no value of ρ or convergence claim is needed for the estimate.

With root height cutoff X comparable to W (the ray spacing is fixed), let R≤log₂ X be of order log X. Minimal strict owners with m<sqrt(X) can be charged O(sqrt(X)) total points, using the uniform multiplicity bound (bounded owners contribute O(1)). For m≥sqrt(X), a predescent R-prefix incurs multiplicative correction ≤exp(R/(3sqrt(X))). Hence its odd count is at least α R−1 for sufficiently large X. Each such parity word has one class modulo 2^R. The elementary binomial Chernoff bound for ≥αR−1 gives O(2^R exp(−IR)) words, with an absolute constant for the shifted threshold. Counting their physical classes up to X and applying the fixed owner multiplicity, the number of tail losses after the R guard is O(sqrt(X)+(X+2^R)exp(−IR)).

For each fixed R the same owner bound in the density limit gives 0≤ρ_R−ρ=O(exp(−IR)), with no X-dependent constants. The finite R guard on k has period dividing 3^max(0,R−22) even after restricting k to even integers. Its count up to W is ρ_R W+O(3^R). Combine the three estimates and set R=floor(log X/(log 3+I)), which is below log₂ X. Then 3^R and X exp(−IR) are both O(X^(1−δ)), and X^(1/2) is smaller. This keeps the growing R choice after the independently justified density-limit bound; it does not treat the infinite safe set as periodic.

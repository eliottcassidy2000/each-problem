# Uniform normal limit for the forward-edge count

Source [S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8) gives the exact Eulerian deformation. Here the probability distribution is over a uniform permutation of a fixed tournament T, not over a random tournament.

Write s=S1 for the skew score vector and X_i=S_{π_i,π_{i+1}} ∈ {−1,+1}, i=1,...,n−1; Y=Σ X_i. Then F=(Y+n−1)/2 counts forward edges. By reversal E Y=0 and all odd moments vanish. Nonadjacent distinct edge positions have zero covariance by swapping one pair. For adjacent positions,
μ=E X_i X_{i+1}=[n(n−1)−||s||²]/[n(n−1)(n−2)],
since Σ_{a,b,c distinct} S_ab S_bc = −||s||²+n(n−1).
Thus
Var(F)=(n+1)/4−||s||²/[2n(n−1)].
The variance is minimized exactly by transitive tournaments (their distinct score squares maximize by the bound on triangular count) and maximized by regular tournaments when n is odd. Equivalently ||s||²=n(n²−1)/3−8c₃. The variance is (n+1)/12+4c₃/[n(n−1)].

**Uniform CLT.** For every fixed positive integer r,
E[Y^{2r}]=(2r−1)!! (Var Y)^r + O_r(n^{r−1}),
uniformly over deterministic tournaments. Here is a marked-position proof. Expand the product into ordered 2r-tuples of edge positions. Reduce exponents mod 2, since X²=1. Every run of odd-exponent edges must have even length: reverse the permutation segment of that run, which changes the sign of its product and leaves all other odd runs unchanged. Even-exponent positions already contribute 1. A nonzero candidate therefore has at most r freely placed objects: each repeated pair of positions consumes at least two occurrences, and each even run consumes at least two. Terms with fewer than r objects, or an adjacency/interference between objects, number O_r(n^{r−1}) and have magnitude ≤1.

The leading tuples have r mutually separated objects, each either one double occurrence or two consecutive single occurrences. For fixed r their endpoint labels are sampled without replacement from n vertices. The expectation of their product differs from the product of their individual expectations by O_r(1/n): couple the joint labeling to independently sampled injective label tuples of length 2 or 3, failing only on a cross-object collision, probability O_r(1/n). The individual expectation is 1 or μ respectively. Summing gives Wick pairings (2r−1)!! times the rth power of the sum of pair covariances, up to O_r(n^{r−1}); dropping separation changes O_r(n^{r−1}) tuples of bounded weight. Each leading tuple has a unique pairing into its objects, so there is no overcount. This proves the formula, including the uniformity.

Since Var Y lies between (n+1)/3 and n+1, the method of moments gives (F−(n−1)/2)/sqrt(Var F) → N(0,1) for every sequence of tournaments. In particular no regularity, spectral gap, or randomness of T is required. This says nothing about the probability at the extreme all-forward endpoint (Hamilton paths); normality at the center must not be extrapolated there.

Related archive: [even Walsh blocks](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) concern random tournaments instead; this calculation keeps the race between vertex-label sampling and local overlapping positions. [Marked master cuts](https://github.com/eliottcassidy2000/each-problem/commit/12697da3a923736f90a478cd5f40379a14696a95) retain the same physical positions.

Finite replay: 40 integer variance checks over all permutations of deterministic generated boards of orders 3–7; zero discrepancies. The moment proof, not the finite check, gives the CLT.

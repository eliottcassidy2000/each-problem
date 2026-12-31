# S304: landmark dimension diverges quadratically, while distance matrix is almost rank one

[Actual S304](https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480) extrapolates an effectively one-dimensional Hamilton axis from small-order distance profiles and a dominant distance-matrix eigenvalue. Both observations can hold at small order without the claimed geometry. Here are all-order quantitative obstructions for the actual wiggly class metric.

Write N=binom(n,2), V for the number of ordinary or converse-merged classes, and g=1 or2 respectively. By the [exact common-spine edge theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a622eba89f80639b6fc5da41df7a2e741bcb3aa), their shortest-path metric equals the full Hamming orbit metric, so diam≤N/2 and V≥2^N/(g n!).

## Resolving sets cannot have bounded size

A vector of distances to k landmarks can take at most (floor(N/2)+1)^k values. Consequently any landmark set that distinguishes every class satisfies
  k ≥ [N log 2−log(g n!)] / log(floor(N/2)+1)
    = (log 2/4+o(1)) n²/log n.
The same asymptotic lower bound holds if one asks only to distinguish a fixed positive proportion of classes, by replacing V by cV. No choice of ten landmarks or bounded number of coordinates remains injective as the order grows. This result is about literal distance coordinates, not an arbitrary map to real features.

## Exponential separated packing and doubling dimension

For each center, its metric ball of radius εN with fixed 0<ε<1/2 contains at most the labeled-cube volume
  B=Σ_(j≤εN) binom(N,j) ≤ exp(N h(ε)),
where h is binary entropy in natural logs. Indeed every class in the ball has a distinct representative lying in the full cube ball about a fixed center representative. Greedily select a class and delete its radius-εN ball; the process selects at least V/B points with all mutual distances >εN. Thus there is a subset of size at least
  exp(N(log 2−h(ε))−log(g n!)).
At ε=1/4 the exponent is a positive constant times n². All distances are ≤N/2. Consequently the doubling dimension is Ω(n²): cover the whole metric ball of radius N/2 by successively halving balls twice, until radius N/8 balls have diameter≤N/4 and each can contain at most one separated point. If doubling constant is Λ then Λ²≥V/B. Likewise an embedding into Euclidean R^d with fixed bi-Lipschitz distortion K requires d=Ω_K(n²). Rescale so interpoint distances are at least εN and the whole embedding lies in an ambient ball of radius KN/2; disjoint radius-εN/2 Euclidean balls give the bound (1+K/ε)^d≥V/B. This rules out bounded-distortion one- or two-dimensional geometry.

## Why a dominant eigenvalue is expected anyway

For any fixed center, the [full-orbit ball estimate](https://github.com/eliottcassidy2000/each-problem/commit/6a622eba89f80639b6fc5da41df7a2e741bcb3aa) gives
 Pr_D(d(center,D)≤N/2−t) ≤ g n! exp(−2t²/N).
Distances are always ≤N/2. Let t=sqrt(N log(g n!)); the exceptional fraction is at most 1/(g n!), uniformly in the center. Write the distance matrix D=(N/2)J+E, where J is the all-ones matrix. Summing entrywise squared errors yields
  ||E||_F ≤ V sqrt(t²+(N/2)²/(g n!))
        = O(V n^(3/2) sqrt(log n)).
The rank-one matrix (N/2)J has singular value VN/2. Weyl's singular value bound gives σ_1(D)= (1+o(1))VN/2 and σ_2(D)≤||E||_F, hence σ_2/σ_1=O(sqrt(log n/n)). Thus the distance matrix is indeed asymptotically rank-one in relative Frobenius scale, but precisely because almost every distinct pair of classes is separated by almost the SAME distance, not because they lie along a line. An equidistant metric is the simplest finite analogy. The centered residual, not the Perron component, is the place to seek geometry. This bound does not assert the exact second-eigenvalue rate.

The [explicit K_(2,3) negative-type obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7fa65d90e5a90b4d7d66e41da851c6d0b024cb9f) gives another independent warning about naive Euclidean kernels. Full distance histograms and resolving coordinates are different readouts; this paper does not disprove the reported near-injectivity of whole histograms at order seven.

Three archive lenses: [S304 profiles](https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). A rank-one dominant scalar component can coexist with exponentially many mutually separated physical objects.

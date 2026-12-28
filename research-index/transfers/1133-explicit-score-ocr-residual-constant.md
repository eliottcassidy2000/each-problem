# Transfer 1133 — an explicit leading residual for a score-only Hamilton predictor
Source [Kind-Pasteur S20m](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a), exhaustive six-site engine. Its OCR statistic is explained variance Var(E[H|score])/Var(H), not the pointwise ratio of a score approximation to H. Its six-site forbidden-value list is finite, and its printed N120 counts have an order-dependent additive offset. We refine the [score-only quadratic predictor](https://github.com/eliottcassidy2000/each-problem/commit/6d6d4dbf01027b30109ddab63fbf733d3b5a961f) using the exact Wick expansion and a fourth score moment.

Uniform labeled tournament, skew signs S, skew score s=S1. Write Z=H/EH−1, (n)_d falling factorial. Let Q be the sum of directed two-edge path products over unoriented wedge supports, so Q=(n(n−1)−||s||²)/2. Let N=(n)_3/2=E Q² and B=Σ_i s_i^4. For a variable F, let F^* denote F after removing constant and degree-two Walsh projection. For F=Q² or B the degree-two projection is a scalar multiple of Q and hence F^* is score-measurable; proof: relabel invariance forces every adjacent-edge pair to have the same oriented-wedge coefficient, and a disjoint-edge pair coefficient vanishes by swapping the ends of one edge. The coefficient can be computed by the ordinary scalar covariance with Q.

For n≥7 define the score-only predictor
`
Zhat = 2Q/(n)_2 + [2(Q²)^*−B^*/2]/(n)_4
       + (4/3)(Q³−3NQ)/(n)_6.
`
Then
`
n³ E[(Z−Zhat)²] → 10.
`
As Var(Z)~2/n this proves limsup n²(1−OCR)≤5. Combined with the [existing universal nonlinear-score lower bound](https://github.com/eliottcassidy2000/each-problem/commit/65cdc7aa202b69526f5f5f100908bfa80339febe), the optimal residual constant is confined to [1/8,5] in liminf/limsup sense. This does not identify the optimal predictor or assert the constant has a limit.

## Exact fourth-shell residual
The Hamilton even-path Walsh formula gives coefficient 2/(n)_4 on each unoriented four-edge path, with its coherent path product sign; coefficient 4/(n)_4 on each unordered disjoint wedge pair, with product sign. On four-edge supports the degree-four numerator of Q² is the signed sum of the two ordered wedge splittings. In detail:
- Disjoint wedges have one unordered splitting; after multiplying by 2, the coefficient is 4, canceling H exactly.
- Four-edge path has one unordered splitting (through its middle vertex); product signs agree with path orientation. Residual coefficient is −2.
- Five-vertex tree with degrees (3,2,1,1,1) has one unordered splitting; H has no term there, so residual is −4 times its wedge-product sign.
- Four-leaf star has three unordered wedge splittings, each product of the four outward signs. Its predictor coefficient 12 is canceled by subtracting half of B: the degree-four coefficient of B on that star is 24.
- A square has two splittings, at opposite vertices, with the same product sign. Residual magnitude 8.
- A triangle with a pendant edge has two splittings with opposite signs, so contributes zero.
These exhaust the unions of two edge-disjoint wedges. Removing the mean and degree-two components exactly leaves just these degree-four terms. Counts of path, degree-(3,2) tree and square supports are respectively (n)_5/2, (n)_5/2, (n)_4/8. They are mutually orthogonal characters. Thus the **exact** squared residual of the first two terms against degrees two and four is
`
[10(n)_5 + 8(n)_4]/(n)_4².
`
This agrees with the [named fixed-score quartic formula](https://github.com/eliottcassidy2000/each-problem/commit/579159fade9f0ff4600ddd614bf82f3da5251526) without treating its quartic variation as a score-only observable.

## Remove the disconnected sixth shell
The dominant degree-six Hamilton support is three disjoint wedges, each term with coefficient 8/(n)_6. The other partitions of six edges have at most eight vertices and collective energy O(n^-4), since their coefficients are O(n^-6). The [factorized Wick-product law](https://github.com/eliottcassidy2000/each-problem/commit/b2a2ca93edd26c73b0e944ed5668328b6c761ed8) gives Q³−3NQ=6D3+o_L2(N^(3/2)), where D3 is the unordered signed sum of three disjoint wedges. Multiplying by 4/[3(n)_6] therefore matches the whole dominant shell with squared error o(n^-3). The [uniform Hamilton Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) bounds degrees ≥8 by O(n^-4). Cauchy–Schwarz then proves the stated limit, as all additional errors have L2 norm o(n^-3/2). The predictor does not require the actual edges, only the sorted integer scores and precomputable constants. Exact-score conditional variance is not replaced by unconditional variance of a motif.

Exact numerical check: Walsh-transform all 1024 and 32768 labeled boards at n=5,6, using subset-endpoint DP for H. Multiply the fourth residual coefficients by (n)_4. At n=5 there are 60 paths of magnitude2, 60 trees of magnitude4, 15 squares of magnitude8 (energy2160). At n=6 the corresponding counts are 360,360,45 (energy10080). No other fourth support survives. Asymptotic proof does not rely on these orders or approximated conditional means.

Three archive lenses: [gap versus OCR projection](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88) distinguishes missing values from within-fiber width; [POS shared-path incidence audit](https://github.com/eliottcassidy2000/math/commit/c45eba9ac37de13fe80f9c8cd2d18d1a15090b2d) keeps the actual path rather than a count; [source-sink wiring fibers](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80) keeps boundary variance separate from internal size. The [Wick factorial atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7651dd27a54f1c3dd2d0885aae4a5629515f9b82) provides the correct disconnected-shell normalization. No conjecture-level spectrum coverage or Hamilton extremality result follows.

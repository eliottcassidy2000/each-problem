# Pass 1000 — sharp limits of the universal shadow: exact Bayes edge recovery and Gaussian cycle energy

Source [Opus S102](https://github.com/eliottcassidy2000/math/commit/5418b063bb3c49344a7c4e0785396959cf72bb00), chronological index736/raw737. One thousand distinct archive sessions are now transferred. The source proposes a universal O(1/n) unexplained-variance theorem based on completeness, and reports 70–88% raw Frobenius recovery on random positive matrices. Both require separating the *target statistic* from the data reconstruction and the raw baseline from centered variance. Here are exact all-order laws showing the distinction.

## 1. Uniform binary tournaments: optimal score-only Hamming decoder

Let T be uniformly random labeled tournament, X_ij=+1 iff i beats j and −1 otherwise, d_i its named outdegree. The optimal predictor of every orientation given the ENTIRE labeled score vector is

  predict i→j iff d_i>d_j; ties can be broken in either direction.

Its exact expected fraction of correctly predicted arcs, at every n≥2, is
  p_n = 1/2 + binom(2n−3,n−2)/(2·4^(n−2))
      = 1/2+(1+o(1))/sqrt(πn).

Proof. For fixed i,j, reveal the outside board on n−2 other vertices in addition to scores. As in [pass 998](https://github.com/eliottcassidy2000/each-problem/commit/4d50f3b1a499b8672cf0b65f11fd65700fded351), let m be the number of sites splitting the contacts with i,j. Conditional on those margins, the m+1 binary choices (including ij itself) are exchangeable with a fixed total of wins at i. Consequently
  E[X_ij | outside, d] = (d_i−d_j)/(m+1).
Averaging over the outside board preserves the sign, so the score-only posterior has sign exactly sign(d_i−d_j). This proves the optimal decision, including ties. The decoder is a valid tournament: order vertices by descending score, break ties in any fixed order, and take the transitive orientation. Hence the optimum is attainable even if the output is required to be a tournament; no independent-edge relaxation needed.

For exact success probability, write δ=d_i−d_j=X_ij+Y where Y sums n−2 independent contact differences of two fair Bernoulli variables. Thus Y has law Bin(2n−4,1/2)−(n−2), independent of X_ij. Conditional on X_ij=+1, success (with independent fair tie break) is Pr(Y≥0)+(1/2)Pr(Y=−1). By symmetry this equals 1/2+(1/2)[Pr(Y=0)+Pr(Y=1)]. The −1 case is identical, and deterministic tie orientation also achieves the same population accuracy because posterior ties are fair. Pascal's identity and Stirling give the displayed formula. Thus **even the optimal reconstruction of individual binary arcs from ALL scores is asymptotically scarcely better than chance**, while a score-square scalar explains nearly all typical Hamilton variance.

## 2. Uniform binary tournaments: sharp leading mean-square recovery, not just classification

Let q_n = E[(E[X_ij | d])²] be the fraction of the unit sign variance captured by an optimal real score-only estimator. Then

  2/n ≤ q_n ≤ 2(1−2^(-(n−1)))/(n−1) = 2/n+O(n^-2).

In particular the optimal nonlinear squared-error reconstruction captures precisely the leading fraction 2/n, NOT 1−O(1/n). Its advantage over the linear predictor is only O(n^-2).

Proof of lower bound: δ=X_ij+Y, Cov(X_ij,δ)=1, Var δ=1+(n−2)/2=n/2. The best linear predictor is 2δ/n and has explained variance 2/n; conditional expectation can only improve it. For the upper bound use the richer outside-board observer. Unconditionally m~Bin(n−2,1/2), and conditional on the choice of split sites, δ is a sum of m+1 independent fair signs (including the mutual edge). Hence
  E[(E[X_ij | outside,d])²] = E[δ²/(m+1)²] = E[1/(m+1)]
                            = 2(1−2^(-(n−1)))/(n−1).
The last binomial identity follows from integrating ((1+t)/2)^(n−2) over [0,1]. Conditional projection cannot gain variance by dropping the outside observer, proving the upper bound. The linear predictor is measurable in d, so its squared distance to the full posterior is exactly q_n−2/n by orthogonal projection.

This yields an actual binary completeness theorem about reconstruction: at n=1000 the optimal explained fraction for the centered entrywise square error is between .002 and approximately .002002002, although scalar Hamilton *fluctuation* prediction behaves very differently. This is not a worst-case per-board bound or an anonymity assertion.

## 3. Gaussian weighted pairwise matrices: exact graph-density reverse law

On an arbitrary undirected graph with n vertices, m≥1 edges and c connected components (isolated sites included), select reference edge directions and let B be the signed incidence matrix. Give edge weights X∈R^m independent standard Gaussian, and observe the entire divergence/score vector b=BX. Then the optimal squared-error estimate is

  E[X|b]=P X,  P=B^T(BB^T)^+B,

where + denotes the Moore–Penrose inverse. Indeed P is the orthogonal projector onto im B^T of rank r=n−c; PX is known from b, and (I−P)X is independent of PX and hence of b (orthogonal Gaussian projections). The hidden cycle dimension is β=m−n+c. Therefore the exactly captured fraction of total centered edge variance is r/m; residual fraction β/m. On forests the observation determines every edge; on K_n captured fraction is 2/n, exactly (the same leading answer as the discrete model).

A natural global permutation/converse-invariant observable is total squared edge energy f(X)=||X||²; on K_n it equals half the squared Frobenius norm of its weighted skew matrix. Conditional f given scores is the known ||PX||² plus an independent χ²_β random variable. Thus
  E Var(f|b)/Var f = β/m.
For the cycle energy f0=||(I−P)X||² with β>0, the ratio is identically 1. These are literal counterexamples to any universal O(1/n) unexplained-variance claim for complete pairwise systems, even for smooth natural global observables invariant under labels and converse.

Without assuming Gaussianity, for centered independent edges with unit covariance the same projector is the best LINEAR predictor from b, with identical expected MSE, but nonlinear prediction can gain information. The binary result in §2 bounds that gain on complete graphs.

## 4. Why the archived raw Frobenius percentages can be large

For an n×n matrix A with independent entries of known mean μ0, common variance σ², let row means r_i, column means c_j, grand mean g. The orthogonal additive margin reconstruction is L_ij=r_i+c_j−g. It is the orthogonal projection to the 2n−1 dimensional subspace of additive row/column arrays. Hence
  E||A−L||_F²=(n−1)² σ²,
  E||L||_F²=n² μ0²+(2n−1)σ².
These are exact finite-n expected energies for any such independent law, and L is the optimal conditional mean for Gaussian entries. The ratio of expected centered captured energy to total centered variance is (2n−1)/n². But the *raw* captured ratio is
  [μ0²+((2n−1)/n²)σ²]/[μ0²+σ²].
For uniform[0,1] its limiting value is 3/4, achieved asymptotically by the constant 1/2 matrix without reading any margins. Thus the raw fraction of 70–88% is not evidence for variance reconstruction.

For positive iid matrices with finite variance and μ0>0, the product-of-marginals reconstruction R_ij=r_i c_j/g (when g≠0) has the decomposition
  R_ij = L_ij + (r_i−g)(c_j−g)/g.
Both centered row/column mean vectors have squared norms O_P(1) by the exact variance calculation. By the law of large numbers g→μ0>0, so the correction's squared Frobenius norm is O_P(1). Also ||L−μ0 J||²=O_P(n) by its expectation, and ||A−μ0J||²/n²→σ² in probability. Thus ||A−R||²/n²→σ² while ||A||²/n²→μ0²+σ²; raw reconstruction fraction 1−||A−R||²/||A||² tends to μ0²/(μ0²+σ²) and centered reconstruction fraction tends to zero. No use of entropy-maximization as a uniqueness or a loss guarantee is needed.

For a rectangular row-stochastic attention model with n independent identically distributed m-coordinate random rows, observing only column sums gives exact conditional mean Ahat_ij=(column sum j)/n by row-exchangeability. For any common row covariance C with tr C>0, expected centered captured energy is tr C, versus total n tr C, a fraction exactly 1/n. This applies for example to independent Dirichlet rows; not causal masks, not a general claim about a trained transformer. Column-sum ranking is preserved tautologically, but the matrix is not reconstructed.

## 5. Exact finite validation and scope

All 33,866 labeled binary tournaments at orders n2–6 were grouped by named degree vector; for each edge compare frequency with degree difference and compute aggregated Bayes accuracy and squared posterior. In all 47,141 marked edge-fiber checks the posterior sign matched the degree comparison. The exact accuracy formula matched at each order; squared capture was sandwiched by both proved bounds. Values below calculated from integer counts before printing in decimal.

```json
[
  {
    "n": 2,
    "boards": 2,
    "fibers": 2,
    "checks": 2,
    "correct": 2,
    "capture": 1,
    "HammingAccuracy": 1,
    "lo": 1,
    "hi": 1
  },
  {
    "n": 3,
    "boards": 8,
    "fibers": 7,
    "checks": 21,
    "correct": 21,
    "capture": 0.75,
    "HammingAccuracy": 0.875,
    "lo": 0.6666666666666666,
    "hi": 0.75
  },
  {
    "n": 4,
    "boards": 64,
    "fibers": 38,
    "checks": 228,
    "correct": 312,
    "capture": 0.5625,
    "HammingAccuracy": 0.8125,
    "lo": 0.5,
    "hi": 0.5833333333333334
  },
  {
    "n": 5,
    "boards": 1024,
    "fibers": 291,
    "checks": 2910,
    "correct": 7920,
    "capture": 0.4366629464285715,
    "HammingAccuracy": 0.7734375,
    "lo": 0.4,
    "hi": 0.46875
  },
  {
    "n": 6,
    "boards": 32768,
    "fibers": 2932,
    "checks": 43980,
    "correct": 366720,
    "capture": 0.35425502232142475,
    "HammingAccuracy": 0.74609375,
    "lo": 0.3333333333333333,
    "hi": 0.3875
  }
]
```
Replay: enumerate upper triangular bits, add win to the corresponding endpoint, accumulate each ordered degree key's size N and each edge's win count a. Optimal accuracy numerator per edge per key=max(a,N−a), squared capture contribution=(2a−N)^2/N. Divide the sums by the number of labeled boards times M. No classifier was trained.

Three archive lenses: [Gaussian stationary-current projection](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/cauchy_stationary_current_permutehedron_and_gaussian_score_20261211.md) isolates the complementary cycle-space law; [score voltage Fourier residual](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/07-reflections/score-level-voltage-cube-fourier-residual-20261225.md) is an exact certificate only because the projection's omitted energy is paid; [pairwise compressor](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/pairwise_compress.py) preserves Copeland ranking by definition, not physical orientation. Compare [pass999 Gaussian fixed-rate Hamilton distortion](https://github.com/eliottcassidy2000/each-problem/commit/71a31ff41c5ff3493c280eb63835174480ca2eef) for the contrasting specific observable. Supporting repository searches across abstract-structures, numerology, translations and each-problem returned no exact match. The positive theorem is not a new universal compression paradigm, a general privacy guarantee, or a resolution of Chan–Pak.

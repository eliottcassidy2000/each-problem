# Pass 1071: rate/distortion of the tournament score codec

Source [Kind-Pasteur S20ar](https://github.com/eliottcassidy2000/math/commit/c4ade2325553e55869944dab778d03643cba1efb), 2026-03-22, manifest index 807 raw 808. The archived JPEG analogy is a useful question about which observer to preserve, but n−1 dependent score coordinates are not n−1 bits. The following separates three compression targets: named scores, the scalar Hamilton count, and the actual arc matrix.

## 1. Named score storage: sharp leading rates

Let T be a uniform labeled tournament on n vertices, S=(outdegree_i). A fixed-length lossless code for S needs B_n=ceil(log2 |support(S)|) bits. There are n! distinct labeled transitive score vectors (permutations of 0,...,n−1). The sum constraint means the first n−1 integer scores determine the last. Thus

    log2(n!) ≤ B_n ≤ ceil((n−1) log2 n),
    B_n = n log2 n + O(n).

In particular the claimed n−1 bits are impossible. This is about named scores, exactly as the source's code stores them; sorting can lose labels and is a different task.

For the fair input, variable-length prefix coding has optimal mean length n/2 log2 n+O(n). To see the entropy bound, let E_{<i} be all edges incident to vertices 1,...,i−1. Their directions determine S_1,...,S_{i−1}. Conditional on all those edge directions, S_i is a known offset plus an independent Bin(n−i,1/2). Chain rule and conditioning give

    sum_(m=0)^(n−1) Ent(Bin(m,1/2)) ≤ Ent(S)
          ≤ n Ent(Bin(n−1,1/2)).

Here Ent(Bin(m,1/2))=(1/2)log2(m+1)+O(1): lower bound from the maximal atom O((m+1)^−1/2) by the central binomial estimate; upper bound from comparison to a discrete Gaussian q_k∝exp(−(k−m/2)^2/(m+1)), whose partition sum is O(sqrt(m+1)), using nonnegativity of relative entropy and the binomial variance m/4. Sum using Stirling. Consequently relative to M=binom(n,2) literal arc bits, the asymptotic worst-case score compression factor is n/(2log2 n), mean prefix factor n/log2 n, not n/2. A Shannon code achieves average entropy plus less than one bit (knowing the score law); this is an existence statement, not an efficient implementation of that probability table.

## 2. Exact score decoder and a smaller scalar code

The source greedily fills missing arcs. This does not always preserve target scores. Explicit n=3 target (1,2,0) is realized by 1→0,1→2,0→2. Process pairs (1,2),(0,1),(0,2), tie-breaking for the first index: after 1→2, the tied remaining demands at 0 and 1 cause 0→1; then 0→2, final scores (2,1,0). This is an allowed execution of the source's random-tie heuristic.

A valid deterministic decoder instead constructs a unit-flow network: source→each unordered edge node capacity 1; edge node→its two endpoint nodes capacity 1 each; vertex i→sink capacity S_i. A realizing tournament supplies a full M-flow, and an integral maximum flow of M determines the winning endpoint for every edge with exactly the desired named degree. This uses only scores, but is not in general a uniform conditional sampler. Uniform sampling by rejection is exact in principle and can be costly.

The Hamilton count H has an even Walsh expansion. In the fair cube, writing μ=n!/2^(n−1), centered skew score s_i=2S_i−(n−1), its constant plus quadratic projection is

    H_hat = μ[1−(||s||²−n(n−1))/(n(n−1))].

See [pass 1070](https://github.com/eliottcassidy2000/each-problem/commit/b3f73edba8764ec09affc7151841b52c3840a25b) for the linear-forest coefficient telescope and explicit tail estimate. Since ||s||²=n(n²−1)/3−8c3 (from Σ binom(S_i,2)=binom(n,3)−c3), a *single* triangle count encodes this whole predictor in at most ceil(log2(binom(n,3)+1)) bits, O(log n). The mean-square fraction explained is V₂/ΣV_d=1−1/n+O(n^−2), using V₂~2/n, V₄~2/n², higher even terms O(n^−3). No need to store the named score vector at all if this scalar risk is the actual objective. Conversely c3 is redundant if named scores are already supplied; the source's Q2 adds no information.

An optimal conditional-mean scalar estimator using c3 can do at least as well as H_hat. A decoder that samples a second independent tournament from the true conditional distribution given S has squared Hamilton distortion exactly 2E Var(H|S), twice the error of the optimal conditional expectation. The latter need not be an achievable integer path count; the two tasks must not be conflated. No assertion of exact H, exact Hamilton cycles, actual graph recovery, or retention of named rankings from c3.

## 3. A universal raw-edge bank obstruction

Suppose a *fixed* subset K of k raw arcs is stored, under fair independent orientations. Every monomial in the H expansion has zero conditional expectation unless its complete support is in K. Thus the explained variance is exactly the sum of squared nonconstant coefficients with support F⊆K divided by total nonconstant energy. At each degree d, the weighted number of incidences of a given edge in the supports F is the same, by relabeling invariance. Therefore

    d sum_(F⊆K, |F|=d) a_F²
       ≤ sum_(|F|=d) |F∩K| a_F²
       = (kd/M) sum_(|F|=d) a_F².

Summation yields R² ≤ k/M **exactly**, for any fixed raw arc bank. For n≥3 and 0<k<M strict inequality follows from a length-two wedge with one edge in K and one outside, since the line graph of K_n is connected and every wedge has a nonzero coefficient. Consequently a fixed O(n log n) raw-edge budget recovers only O(log n/n) of the H variance, whereas the scalar c3 code recovers 1−O(1/n) with O(log n) bits. This is a quantitative separation of nonlinear encoders from raw observations, not a bound on adaptive queries or compressed graph recovery. The archived range label has no intrinsic significance in a randomly labeled fair tournament; the inequality includes the high-range masks.

## Exact small-board replay

Enumerate all lexicographic orientation masks and subset DP for H, aggregate by named S and by c3. The optimal predictor R² is variance of the within-group mean divided by Var(H). Entropy is −Σ p log2 p. The counts and bit ceilings are exact; decimals rounded.

| n | boards | named score vectors | min max bits | score entropy | c3 values | c3 predictor R² | score predictor R² |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 8 | 7 | 3 | 2.750000 | 2 | 1.000000 | 1.000000 |
| 4 | 64 | 38 | 6 | 5.000000 | 3 | 1.000000 | 1.000000 |
| 5 | 1024 | 291 | 9 | 7.562404 | 6 | 0.969925 | 0.969925 |
| 6 | 32768 | 2932 | 12 | 10.328905 | 9 | 0.952068 | 0.959056 |

At n=5 the scalar and score conditional predictors happen to match. At n=6 the named score predictor is strictly better, despite the same linear quadratic predictor. The archival "500x" memory claim confuses coordinate dimension with bit count. A graph produced by a decoder that preserves scores is not the original graph in general, so actual bracket, cycle, rankings from raw ranges, and attention-matrix reconstruction require separate quality criteria. A standard row-normalized attention matrix has equal row sums, so those sums alone cannot distinguish attention layouts. No commercial performance claims.

## Cross-links

- [Fixed-H affine anomalies](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce) motivate separating the target scalar from the full graph.
- [Spectral entropy half-order threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) uses energy entropy; here Shannon information rate refers to actual score labels.
- [Degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4) motivates retaining only the invariant needed by the scalar reader.
- [Finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) separates exact recovery from a low-error projection.
- [Weil's strong simultaneous spectral collision](https://github.com/eliottcassidy2000/each-problem/commit/c2605be7201722f6596fe60ad099841e513d4603) is a converse example: even a much larger pair of global polynomial registers need not recover H exactly. Can an adaptive raw-edge bank beat the fixed-bank variance cost at subquadratic budget?

Cross-repo searches in abstract-structures, numerology, translations and each-problem for score entropy/compression yielded no indexed matching excerpt. This is a proved fair-input scalar rate separation, not a solution of the unrestricted Chan–Pak conjecture.

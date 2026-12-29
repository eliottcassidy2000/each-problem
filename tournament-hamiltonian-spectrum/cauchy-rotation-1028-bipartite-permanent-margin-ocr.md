# Transfer 1028: rectangle matching margins are asymptotically sufficient too

Historical source [KPS S20ad](https://github.com/eliottcassidy2000/math/commit/d2bd4b7208da3066dc66a2ea6186048b4fd04f7a) compares Hamilton paths in tournaments and ordinary graphs with perfect matchings in binary square matrices. Its conjectural claim that tournaments are uniquely almost-sufficient from their margins fails already in the independent dense bipartite model, with a quantified advantage of row-and-column information over a scalar edge count.

## Theorem

Let B be n×n iid Bernoulli(p), fixed 0<p<1, W=per(B)/E per(B), r=(1−p)/p. Let E be total ones and M be the two sorted degree lists (row sums, column sums). Then
- Var(W)=sum_{k=1}^n r^k/k! → e^r−1.
- n E[(W−E[W|E])²] → r²e^r.
- E[(W−E[W|M])²]=O_p(n^−2).
Thus OCR for total ones tends to one with deficit asymptotic r²e^r/[(e^r−1)n], while the margin read has deficit O_p(n^−2). This is an unconditional counterexample to the proposed uniqueness of almost-sufficient tournament marginals (different natural structural objective). The latter is an upper bound, not a sharp residual asymptotic.

## Proof

Use standardized independent spins X_ij=(B_ij−p)/sqrt(p(1−p)), and write W=per(1+sqrt(r)X)/n!. The orthonormal Walsh coefficient of a k-cell set F is r^{k/2}/(n)_k if F is a matching, zero otherwise: the selected cells can extend to (n−k)! permutations. There are (n)_k²/k! such sets, giving the variance exactly.

Under conditional expectation onto total ones, average over all permutations of the N=n² cells. This sends each homogeneous Walsh layer to its symmetric average, with coefficient r^{k/2}/(n)_k times P_k=(n)_k²/(N)_k, the probability a uniform k-cell subset is a matching. The retained energy in that degree is r^k P_k/k!, so the residual is sum_{k=1}^n r^k(1−P_k)/k!. For each fixed k, n(1−P_k)→k(k−1) from the product formula. For domination count unordered conflicting pairs in the set: a pair conflicts if its row or column agrees. Its probability is 2(n−1)/(N−1), giving n(1−P_k)≤k(k−1) by union bound. Summing the limiting exponential series gives r²e^r. This formula is exact for every n and p, no Gaussian approximation.

For the two-margin read, call the number of conflicting pairs in F C(F). Approximate the matching indicator 1[C(F)=0] by 1−C(F) in each homogeneous Walsh layer k≤floor(n/2), and discard higher degrees. The resulting polynomial is M-measurable: the sum over all k-sets is an elementary symmetric polynomial of all cell spins, determined by E. The correction for a fixed conflicting pair w is X_w times the elementary symmetric polynomial of degree k−2 on the remaining N−2 spins. Its value depends only on E and on the number of ones in w. For row-conflicting pairs the counts of the three possible pair types are explicitly sums of binom(row_sum,2), row_sum(n−row_sum), binom(n−row_sum,2); the column pairs have the analogous counts. No pair is both row- and column-conflicting. This proves measurability even with sorted, separately unlabeled margins.

The squared coefficient error at F is (C(F)−1)_+²≤C(F)(C(F)−1). For a uniformly drawn k-set, its expectation is at most
N·2(n−1)(2(n−1)−1)·(k)_3/(N)_3 + [N(n−1)]²·(k)_4/(N)_4,
by counting ordered wedge pairs sharing a cell or disjoint, respectively. For n≥2 this is O((k³+k⁴)/n²) with an absolute constant. Since k≤n/2, binom(N,k)/(n)_k²≤4^k/k!, so the layer squared approximation error is O(n^−2 (k³+k⁴)(4r)^k/k!). These bounds sum absolutely for fixed p; the omitted actual Walsh energy sum_{k>n/2}r^k/k! is o(n^−2). Conditional expectation is the optimal mean-square predictor, so it cannot lose more than this explicit M-measurable polynomial. This proves the third claim.

## Exact small-order control

Enumerate every binary square board at n=2,3,4, compute its permanent by all permutations, then aggregate by sum and two sorted lists. At p=1/2:
[
  {
    "n": 2,
    "boards": 16,
    "mean": 0.5,
    "variance": 0.375,
    "groups": [
      5,
      7
    ],
    "ocr": [
      0.777777777777778,
      1
    ],
    "normalizedMSE": [
      0.33333333333333304,
      0
    ]
  },
  {
    "n": 3,
    "boards": 512,
    "mean": 0.75,
    "variance": 0.9375,
    "groups": [
      10,
      34
    ],
    "ocr": [
      0.7571428571428571,
      0.9700000000000001
    ],
    "normalizedMSE": [
      0.4047619047619047,
      0.04999999999999992
    ]
  },
  {
    "n": 4,
    "boards": 65536,
    "mean": 1.5,
    "variance": 3.84375,
    "groups": [
      17,
      221
    ],
    "ocr": [
      0.7780219780219781,
      0.9607829013406488
    ],
    "normalizedMSE": [
      0.3792124542124541,
      0.0669958768763917
    ]
  }
]
The n=3 row/column OCR is exactly 97%, directly matching the old tournament comparison; no claim that all finite orders have monotone OCR.

## Archive connections

The [hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivated retaining one literal overlapping pair before considering the error.
- [Two-sheet prime trade first fraction](https://github.com/eliottcassidy2000/math/commit/965d37bb734f2472487d073f35611043c7065b37): price the actual positive contact mass before restriction; here use the signed one-conflict correction, not a raw union count.
- [Third affine escape shell](https://github.com/eliottcassidy2000/math/blob/de57d6d5491bb4e16332bbf692a830bbc5005a6c/research/grassmann_full_plane_arc_third_escape_census_and_low_shell_separation_20261214.md): isolate the first unseen higher intersection; two competing row/column conflicts are the next residual.
- [Five-ray first-four-moment alias](https://github.com/eliottcassidy2000/math/blob/9ac3b78f9253edc30d47e32238b652bea34e5487/research/grassmann_five_direction_first_four_moment_alias_partition_gain_20261214.md): equality partitions, here row/column incidence, classify the physical overlap instead of scalar counts.

The peer's [triangle cluster log correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise treats overlap as an actual graph on occurrences. Here the matching polynomial has exact Walsh coefficients and the pair correction gives an explicit predictor rather than only an obstruction. The next question is whether named row/column joint marks distinguish the order-n^−2 residual, and whether its true exponent is two. No sparse p(n) assertion, no proof of the universal Chan–Pak spectrum or Gilbreath.

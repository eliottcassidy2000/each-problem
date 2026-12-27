# Pass 994 — exact Hamilton regression and a three-state cycle covariance transfer

Source: [Opus S97b, March 21](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), chronological index 730, pinned raw row 731. The archived all-order Landau identity is correct: with outdegrees d_i, S2=Σ(d_i−(n−1)/2)^2, c3=binom(n+1,3)/4−S2/2. The reported regression slopes 2,2,3,6,14.9765 at orders 3–7 are labeled-uniform population slopes except the sampled last value. The exact score regression and its extension follow below. No assertion that H is determined by scores or spectra, or that maximizing triangles maximizes H.

## Exact labeled-uniform covariance for any named cycle bank

Let H count directed Hamilton paths in a tournament with independent fair edges, μ=n!/2^(n−1), and (n)_r=n!/(n−r)!. In a specified orientation of a simple k-cycle, condition on all k directed edges being present. Expand the normalized H as the expectation over a uniform permutation of the product of (1+ε_uv) along its consecutive arcs, with ε_uv antisymmetric signs. In the conditional expectation only selected edges in the forced bank remain. A selected subset must be a vertex-disjoint union of paths (not contain a cycle), otherwise no permutation includes it. For a forest of r edges in h nonempty path components, containing the selected edges as undirected consecutive arcs of a permutation has probability 2^h/(n)_r by contraction of each path. A component with odd edge length cancels under reversal. For a selected even path in the directed cycle the sign product is +1 in either direction.

Define P_k(x) for the circular k-edge positions as the sum of 2^h x^r over proper subsets whose every selected run has even length, including empty. Writing r=2j, h positive, the count before weighting is
  (k/h) binom(j−1,h−1) binom(k−2j−1,h−1).
Indeed pick a labeled first selected edge, positive even run lengths (compositions of j), and positive intervening zero run lengths (compositions of k−2j), dividing by h choices of marked start. In particular P3=1+6x², P4=1+8x², P5=1+10x²+10x⁴, P6=1+12x²+24x⁴.

An exact three-state transfer is
  M(x)=[[1,2x,0],[0,0,x],[1,x,0]],
with states unselected, selected-odd, selected-even. The factor 2 is paid at a fresh run. For any k≥3,
  P_k(x)=tr(M(x)^k)−2 1_{2|k} x^k.
The all-selected pattern contributes two closed alternating state sequences only for even k; those two terms must be removed because a Hamilton permutation cannot contain a closed cycle. Every other legal pattern has a zero that fixes the states uniquely. Thus the memory is three states, not a bank of all subsets.

Let c_k count directed simple cycles up to rotation (orientation fixed for each cycle), E c_k=(n)_k/(k2^k). By linearity over all specified directed cycles,
  Cov(H,c_k)=μ E[c_k] Σ_{r≥1} [x^r]P_k(x)/(n)_r.                 (1)
More generally let D_l count vertex-disjoint collections of cycles with length multiplicities l_k and r0=Σk l_k≤n. Then E D_l=(n)_{r0}/(∏l_k! k^{l_k}2^{k l_k}). Formula (1) still holds with c_k replaced by D_l and P_k replaced by ∏P_k^{l_k}, because runs on different cycles are disjoint. In particular m disjoint triangles have polynomial (1+6x²)^m. This is a physical endpoint-weighted cycle packing covariance, not an independence claim about the random counts.

## Exact score regression and a strict residual hierarchy

Two distinct triangle indicators are independent even if they share one edge: conditional on that orientation each has cycle probability 1/4. Thus Var(c3)=3 binom(n,3)/16, and (1) gives Cov(H,c3)=μ(n−2)/4. Least squares on c3 with intercept is
  Hhat=μ+[8μ/(n(n−1))](c3−E c3).
The slope b=(n−2)!/2^(n−4). Consequently Hhat=μ−[4μ/(n(n−1))](S2−n(n−1)/4), where E S2=n(n−1)/4. Exact slope at n=7 is 15 and at n=8 is 45. The score fit is population-weighted labeled tournaments, not uniform isomorphism classes.

For fixed k, expand c_k in edge-sign Walsh monomials. Degree two with adjacent edges is proportional to the corresponding triangle coefficient: each oriented wedge belongs to (n−3)_(k−3) directed-cycle completions, and the sign weights have relative factor 2^(−(k−3)). For disjoint edges the coefficient is zero: among cyclic orders containing both independent edges, reversing one contracted edge is a bijection reversing the sign, but not membership. (For k=4 this also holds, since the two blocks may be oriented independently.) Thus the degree-two part of c_k is exactly d_k(c3−E c3), d_k=(n−3)_(k−3)/2^(k−3). Since c3 has no other positive-degree part,
  Cov(c3,c_k)=d_k Var(c3).
Subtract the fitted Hhat. The r=2 term of (1) is precisely b Cov(c3,c_k), so
  Cov(H−Hhat,c_k)=μ E[c_k] Σ_{r≥4}[x^r]P_k(x)/(n)_r.
This vanishes at k=3,4, but is strictly positive at EVERY k≥5 (take one run of four selected edges). Consequently c5 is the first simple-cycle count to strictly improve the affine score regression, in every n≥5. The same reasoning gives a positive score-residual covariance for any bank of ≥2 cycles: choose length-two runs in two distinct cycles. This does not say conditional mean on an individual score fiber is ordered by c5. Nor does it assert that different longer counts are linearly independent of each other.

## Why ordinary skew spectral moments cannot improve the affine fit

For any function f of the skew-adjacency switching class, averaging over switches DSD gives E_switch H=μ: in the Walsh expansion each nonempty even-path forest has at least two leaves, so averaging independent sign switches kills its coefficient. Similarly E_switch c3 is its population mean. It follows that Cov(H,f)=Cov(c3,f)=0 exactly. In particular *all* skew spectral moments, and indeed any square-integrable nonlinear function purely of the skew spectrum, are orthogonal to the two-dimensional affine score predictor and its residual. This explains the zero unconditional kurtosis correlation without making a conditional-independence assertion. Interactions between a score and the spectrum are not covered.

## Exact replay

Enumerate each of the 8+64+1024+32768=33,864 labeled tournaments at orders 3..6; compute H by subset/last-vertex DP, and each c_k by DFS rooting at the least vertex of each support (each directed cycle counted once). Direct raw moments agree in all 20 covariance checks with (1) and d_k, plus the disjoint triangle pair check at n=6. Values below are exact dyadic decimals; R² appears only for c3.
```json
[
  {
    "n": 3,
    "k": 3,
    "poly": [
      1,
      0,
      6,
      0
    ],
    "cov": 0.375,
    "c3cov": 0.1875,
    "residual": 0,
    "R2": 1
  },
  {
    "n": 4,
    "k": 3,
    "poly": [
      1,
      0,
      6,
      0
    ],
    "cov": 1.5,
    "c3cov": 0.75,
    "residual": 0,
    "R2": 1
  },
  {
    "n": 4,
    "k": 4,
    "poly": [
      1,
      0,
      8,
      0,
      0
    ],
    "cov": 0.75,
    "c3cov": 0.375,
    "residual": 0
  },
  {
    "n": 5,
    "k": 3,
    "poly": [
      1,
      0,
      6,
      0
    ],
    "cov": 5.625,
    "c3cov": 1.875,
    "residual": 0,
    "R2": 0.9473684210526315
  },
  {
    "n": 5,
    "k": 4,
    "poly": [
      1,
      0,
      8,
      0,
      0
    ],
    "cov": 5.625,
    "c3cov": 1.875,
    "residual": 0
  },
  {
    "n": 5,
    "k": 5,
    "poly": [
      1,
      0,
      10,
      0,
      10,
      0
    ],
    "cov": 3.28125,
    "c3cov": 0.9375,
    "residual": 0.46875
  },
  {
    "n": 6,
    "k": 3,
    "poly": [
      1,
      0,
      6,
      0
    ],
    "cov": 22.5,
    "c3cov": 3.75,
    "residual": 0,
    "R2": 0.9230769230769231
  },
  {
    "n": 6,
    "k": 4,
    "poly": [
      1,
      0,
      8,
      0,
      0
    ],
    "cov": 33.75,
    "c3cov": 5.625,
    "residual": 0
  },
  {
    "n": 6,
    "k": 5,
    "poly": [
      1,
      0,
      10,
      0,
      10,
      0
    ],
    "cov": 36.5625,
    "c3cov": 5.625,
    "residual": 2.8125
  },
  {
    "n": 6,
    "k": 6,
    "poly": [
      1,
      0,
      12,
      0,
      24,
      0,
      0
    ],
    "cov": 19.6875,
    "c3cov": 2.8125,
    "residual": 2.8125
  },
  {
    "n": 6,
    "pack2": 0.625,
    "cov": 7.03125
  }
]
```
Reproduction pseudocode: for every orientation, initialize H[{v},v]=1; propagate H[S∪{w},w]+=H[S,v] for outgoing v→w, w∉S. DFS from root r with unused vertices >r; at each partial path of ≥3 vertices, increment c[length] if endpoint→r. Sum H, H², c, Hc, c3c over all boards; divide by 2^binom(n,2), subtract means. For n6 count unordered disjoint pairs among the cyclic three-sets. Exact checks use these finite integer sums, not fitted sample data.

Three source lenses (read at pinned archive state): [THM-848 needle stalk](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md), where degree-two drift is the score read; [wedge determinant parity register](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/walsh-even-path-support-local-wedge-determinant-register.md), which detects the same even runs in arbitrary edge supports; and [named Wick–Hermite forests](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md), whose slot separation identifies the product bank before imposing the global factorial denominator. Compare [the earlier corrected Walsh-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Related archive/support-index searches were checked in each-problem, abstract-structures, numerology, and translations; no exact-match note returned by those queries. No claim of priority beyond this transfer.

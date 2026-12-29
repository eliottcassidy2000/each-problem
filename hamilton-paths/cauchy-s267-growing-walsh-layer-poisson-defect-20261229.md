# S267 transfer 1285: growing Walsh layer and Poisson component defect

[Archive S267](https://github.com/eliottcassidy2000/math/commit/6eb57b044b848e95532e5a8c74503f94a8301122) reports high correlation of Hamilton counts with the second eigenvector of a small SIMPLE converse-merged graph. The physical, orbit-weighted flip chain is mathematically distinct. Its eigenvalues on degree k cube Walsh functions are 1−2k/M, M=binom(n,2), and converse invariance leaves the even degrees. The first nonconstant invariant has degree two (signed wedge), so its gap is 4/M, not 2/n. We determine a growing range of Hamilton Walsh spectral masses in that physical model.

## Exact layer formula
Let F=H/(n!2^(−n+1)) on the uniform labelled tournament cube. In the Hamilton path expansion an edge set with nonzero Walsh coefficient must be a forest of disjoint paths, since the set must lie within the consecutive edges of some Hamilton ordering. If a path component has odd edge length, reversing its contiguous block cancels the two signed contributions. If every positive component length is even, reversing preserves the sign and the coefficient has absolute value 2^c/(n)_k, where k is total selected edges, c the number of nontrivial components, and (n)_k is falling factorial. Contracting path blocks leaves (n−k)! orderings with independent orientations of the c blocks, proving the coefficient.

For k=2r and c components, the ordered even positive lengths have binom(r−1,c−1) compositions. The labelled forest count is (n)_(2r+c) binom(r−1,c−1)/(2^c c!), since each path has two endpoint orientations. Therefore its contribution to the squared Walsh mass is
w_(r,c)=2^c (n)_(2r+c) binom(r−1,c−1)/[c! (n)_(2r)^2].
This also proves S_(2r)=sum_c w_(r,c) exactly. Odd layers vanish.

## Growing-layer theorem
Uniformly along r>=1 with r=o(n^(2/3)),
S_(2r) ~ 2^r/(r! n^r).
Moreover if a degree-2r forest is sampled with mass proportional to its squared Walsh coefficient, its defect J=r−c from maximal component number converges in total variation to Poisson(λ), λ=r²/(2n), allowing λ itself to grow.

Proof: for n sufficiently large 3r<=n. Divide the contribution with c=r−j by the all-wedge term B=2^r(n)_(3r)/[r!(n)_(2r)^2]. The ratio is
R_j=(r)_j binom(r−1,j)/(2^j (n−3r+j)_j), 0<=j<r.
For j=0 it equals 1 and set R_j=0 for j>=r. More explicitly the denominator's last factor is n−3r+1. With λ=r²/(2n), λ_+=r²/[2(n−3r+1)], this gives R_j<=λ_+^j/j!. Also
R_j >= (λ^j/j!)(1−j²/r).
Indeed denominator is no larger than n^j, while the numerator ratio to r^(2j)/j! is the product of (1−i/r)(1−(i+1)/r) for i=0,...,j−1, bounded below by one minus the sum of the removed fractions, j²/r. The bound is automatically valid beyond j>=r. Summing over j and using the exact Poisson second moment yields
e^λ[1−(λ²+λ)/r] <= ΣR_j <= e^λ+,
where the last expression denotes exp(λ_+). Now (λ²+λ)/r=O(r³/n²+r/n)=o(1) and λ_+−λ=O(r³/n²)=o(1). The same pointwise sandwich bounds the sum of absolute errors vs λ^j/j! by e^λ o(1); normalizing proves the TV assertion.

Lastly
log(B/[2^r/(r!n^r)])=−(r²+r)/(2n)+O(r³/n²).
The finite-population suppression cancels the exp(λ) enhancement from longer path components. Thus the apparent all-wedge asymptotic persists through the sqrt(n) component-defect transition and beyond, up to the stated o(n^(2/3)) regime. This is not a uniform estimate for r of order n or the t=1 permanent correction.

At r=1 exact S2=2(n−2)/[n(n−1)], and signed wedges are exactly the nonconstant degree-two component. This supplies a precise mode interpretation in the physical chain rather than an unweighted small-graph adjacency correlation. For any fixed time under uniform arc flips, the spectral covariance is Σ_{r>=1} S_(2r)(1−4r/M)^time, including all the higher levels.

## Checks
Enumerate all labeled boards up to n=6, find H by Hamilton subset DP, then use the fast Walsh transform. The layer formula agrees numerically to 1e−10 (the proof is exact):
[
  {
    "n": 3,
    "layers": [
      1,
      0.3333333333333333
    ]
  },
  {
    "n": 4,
    "layers": [
      1,
      0.3333333333333334
    ]
  },
  {
    "n": 5,
    "layers": [
      1,
      0.3000000000000002,
      0.016666666666666663
    ]
  },
  {
    "n": 6,
    "layers": [
      1,
      0.2666666666666666,
      0.022222222222222286
    ]
  }
]

The [peer deletion fusion frame](https://github.com/eliottcassidy2000/each-problem/commit/85554151f9cc5ab701673672278f0180af0a8822) also treats physical energy before discarding named data; here the component defect is the hidden mark inside a fixed spectral layer. Three archive lenses: [zero-cluster witness floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2035-from-mac-mini-2026-07-09-mac-mini-s65cont17-the-repair.md), [different thresholds of one phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1252-from-kind-pasteur-2026-06-21-kps-2026-06-21-s30-thread-b-res.md), [sound one-sided brackets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2528-from-boxeph-2026-07-19-boxeph-s135-real-min-z-via-so.md). These distinguish a zero-defect base, a scaled phase change, and bracketing a nontrivial tail. No simple-graph gap or Hamilton attainment conjecture resolved.

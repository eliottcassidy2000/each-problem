# S6215 — exact universal shell means and typical radius decoding beyond n^(2/3)

Read [six-path histogram spacing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_path_histogram_spacing_20261127/README.md). The source proves deterministic shell separation up to c n^(2/3). We derive an exact mean and a distinct *typical* decoder for every sublinear radius. It does not improve the deterministic radius.

Normalize one conference row r as source. Keep its bit fixed, flip k uniformly chosen other coordinates. Write N=n−1, and baseline h(k)=[(n−2k)(n−2k−2)]² for the root's term in the statistic S=Σ((Aε)_i²−1)². The N other rows initially have sum −1. In each, the k changes sample the regular core row, whose entries among N sites are one zero and (N−1)/2 each +1 and −1. Write Z for the sum of those sampled signs. Each row has the same marginal distribution, not independent. Its residual term is ( (−1−2Z)²−1 )²=16 Z²(Z+1)². Symmetry kills EZ³. Define p_j=(k)_j/(N)_j (falling factorials, p_j=0 for k<j). Exact hypergeometric moments:
```
M2 = k(N−k)/N
M4 = (N−1) [p1+(3N−10)p2−6(N−3)p3+3(N−3)p4].
E S = h(k)+16N(M2+M4).
```
For proof, expand fourth power by repeated index pattern. Sum single fourth powers N−1; ordered distinct cubed-linear products −(N−1); sum over ordered squared-squared (N−1)(N−2), coefficient3; distinguished squared and ordered two singletons (N−1)(3−N), coefficient6. The all-distinct ordered product sum is 3(N−1)(N−3) by expanding the identically zero full population sum to fourth power. Each term is sampled with probability p_j. The second moment is the usual direct two-index expansion. Exhaustively replayed every subset of the balanced population with N=3,5,...,15: 70 (N,k) comparisons, all exact (at N=3 the zero-coefficient p4 term omitted); the formula applies to conferences n≥8 where N≥7.

This is an exact **universal mean on each rooted cut shell**, including shells too far for universal histogram equality. When k<(n−2)/4, edges have disjoint shells by the source's distance; the same mean holds for a uniform shell over all minimum edges and both endpoint choices.

For 1≤k≤n/8, use M₂≤k and M₄≤k+3k(k−1)≤3k², since −6p3+3p4≤0 and (N−1)(3N−10)p2≤3k(k−1). Hence E(S−h(k))≤64nk². Adjacent baseline gap exactly h(k−1)−h(k)=8(n−2k)³. Thus the decoder assigns k whenever S lies in [h(k),h(k−1)), and conditional on a uniform physical kth shell its error probability is at most
```
min(1, 8 n k²/(n−2k)³).
```
All intervals disjoint. In particular success tends to one for every k=o(n), not just k=O(n^(2/3)). This is a statistical statement about uniform shell cuts, not a deterministic classification or exclusion of other far-away cuts lying in the same intervals. No distribution-independence assumption on the N rows was made.

Three archived lenses: [extremal cuts and Golay](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_extremal_cuts_golay_20261127), [quartic skew conference detection](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_skew_conference_quartic_detection_20261127), [hypergeometric a-fibers](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d). Littlewood's [conditioned shell Hamming bell](https://github.com/eliottcassidy2000/each-problem/commit/91203856a1ee4da3c48898a5c760cec791e1548f) motivated keeping actual without-replacement moments: this is a different fixed-conference carrier, where the marginal hypergeometric law and root magnitude suffice for a rigorous decoder without assuming independent rows.

# S293: sharp fixed-weight Hamilton-path maximum; same-shell exponential separation

[Actual S293](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344) interprets Hamilton count as roughly Hamming weight on the strict-spine cube. The strict spine is 1→2→…→n; its m=binom(n−1,2) chords are oriented forward in the zero word. Hamming weight k reverses exactly k nonconsecutive pairs. A labelled relabelling need not preserve the spine, so this is an observer of this chart, not an S_n action on its bits. The [previous shell-sum formula](https://github.com/eliottcassidy2000/each-problem/commit/a2d64f6c283d50bc36caaed65c2bf257914e78de) averages H over shells; here we obtain the sharp exponential extremum inside each fixed shell.

**Theorem.** For fixed k≥1 and n→∞, the maximum Hamilton-path count among weight-k strict-spine words satisfies
  M_k(n)=k!(k+1)^(n−2k)+O_k(k^n).
For n≥3k the same shell contains a word of count 3^k. Thus weight does not even determine the exponential rate. For k=1 the exact maximum is 1+2^(n−2), while the minimum is 3.

## Upper bound

Let R be the set of reversed chords. For a Hamilton path, fix the subset B⊆R of reversed edges actually traversed. The path's remaining arcs are increasing in the numerical labels. B must be a union of directed paths, because it is a subgraph of one Hamilton path. Let b=|B| and let r be its number of nonempty connected components. Each such component is a forced consecutive decreasing block, as every selected reversed arc must actually occur. The components have b+r distinct vertices. Order these r blocks in at most r! ways; all unmarked vertices must be in one of r+1 slots before, between, or after the blocks, and within each slot must be increasing. Giving every unmarked vertex any slot yields an upper bound r!(r+1)^(n−b−r); feasibility constraints and unselected reversed edges can only reduce the count. The empty B yields at most the single increasing path.

If b<k or r<k, then r+1≤k, so summing all these subsets and component orders costs O_k(k^n). The only possible leading term has b=r=k, requiring that all reversed edges be disjoint. It is at most k!(k+1)^(n−2k). This yields the upper bound uniformly in the positions of the reversed chords.

## Matching lower bound

For n≥2k+1, reverse exactly the k matching chords (n−k+i)→i, i=1,…,k. All low endpoints are 1,…,k and all high endpoints are n−k+1,…,n. The remaining middle interval contains n−2k vertices. Choose any permutation of the k reversed arcs and assign each middle vertex freely to one of the k+1 increasing slots. Between reversed arcs the previous endpoint is always low, the next endpoint always high; every slot therefore joins by forward arcs. No such join is a reversed chord: all reversed chords involve the already embedded matching endpoints, and a direct low→high join uses distinct matching indices. All constructed paths use all k reversed arcs, and distinct assignments and orders yield distinct paths. This realizes exactly k!(k+1)^(n−2k) paths using all k reversed arcs, and may have more in smaller subsectors. Hence the claimed asymptotic maximum.

## Minimal example and weight one

Put k disjoint consecutive triple intervals in the spine and reverse only the long chord within each, producing k directed 3-cycles. Remaining sites form singleton blocks; all interblock arcs point forward. A Hamilton path must visit each block consecutively in the forced order. Each directed triangle has exactly three Hamilton paths, giving 3^k. For k=1 and chord i<j reversed, the natural ascending path remains, and paths using j→i correspond bijectively to choosing which of the j−i−1 interior labels occur before j, the rest after i. Hence H=1+2^(j−i−1). At fixed weight1, structural gap length alone produces the entire exponential range; positive finite-order correlation does not mean the carrier distance determines H.

Scope: fixed k, not growing density, global Hamilton extremality, or a full exact classification of maximizers. Compare [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the path-slot count retains the actual run decomposition before summing positions.

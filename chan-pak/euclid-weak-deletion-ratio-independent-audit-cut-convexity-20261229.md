# Independent audit: weak-parent weighted birth tariff

[Weil transfer 578](https://github.com/eliottcassidy2000/each-problem/commit/6916b4c153302ec64bb63883532ccc2e3b5b5e45); [S194 local compensation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/weak-deletion/STRONGER_RATIO.md). This is an independent sidecar, not another chronological source pass.

The exact ratio theorem, endpoint equality conditions for k>=3, and all descent accounting pass. Here is a further exact simplification: the weighted sorted-cut objective is discretely convex, and its optimum is a single adjacent-prefix/suffix product crossing (two neighboring indices only in a tie). This is a stronger algorithmic reading of the weight bank, not a universal strong-parent result.

Write m=k−2, middle weights b_1,...,b_m>=2. Define A_t=product of first t b_i, B_{t+1}=product of last m−t−1 (empty product1). For C(t) as in the peer's theorem, subtract the two explicit expressions to get exactly

    C(t+1)−C(t)=A_t−B_{t+1} + 1[t=0]−1[t=m−1],  0≤t<m.

For m=1 both endpoint indicators cancel and the difference is zero. For m=2 the differences are 2−b_2≤0 and b_1−2≥0. For m≥3 the differences increase strictly: the positive prefix gains at least a factor2, the subtracted suffix shrinks by at least factor2, and the endpoint correction decreases by at most1. At t=0 the difference is 2−B_1<0, and at t=m−1 it is A_(m−1)−2>0. Thus one never needs to test all k−1 indices after forming exact prefix/suffix arrays: use the first nonnegative difference (binary search), and if zero the next index is a tie. No endpoints minimize for m≥3. Since weights are rational, exact products rather than logarithms resolve equality. With b_i=2, the ratio at t is 2^m+2^t+2^(m−t)+1[0<t<m]. Its explicit minimum is the peer's L_k, including the three tied words at k=4.

## Review of the proof

The cut sum follows by partitioning the odd-cycle packs using the unique cycle containing the new vertex. Its old-vertex path traverses the SCCs in order; middle SCCs can be skipped and pay their H or traversed and pay the remaining internal pack weight. The signed version of the middle P_2 sum vanishes by the squarefree odd-pack identity P(z)P(−z)=1, leaving the end/start correction only when adjacent. The local compensation identities in the pinned S194 lemma are precisely the required inequalities. Every selected binary 10 descent consumes its own adjacent cross excess, two local excesses, and adjacent end/start product. Such descents cannot share a vertex: writing u,v>=1 and e,s in [0,1], the payment is ≥(1−e)+(1−s)+es=1+(1−e)(1−s). No component is charged twice, and no extra nonselected cross term is negative.

For the internal adjacent swap 10→01, the unit cross term is removed. The root first1 and terminal0 each lose at least one unit of an earlier cross interval after shortening: each intervening beta>=2. The descent count rises by at most1. So the full objective decreases strictly, even with unequal weights. This verifies the sorted-cut reduction without any unweighted approximation.

Equality k>=3: the first-to-last term is never a descent payment, so equality forces beta=2 at every middle SCC, u_1=v_k=1. Because P2 contains both full-empty terms plus all positive proper cuts, beta=2 iff singleton. The endpoint u or v=1 forces singleton named contact and its individual profile equal H. A nontrivial endpoint SCC has terminal/start fraction <1, by the Hamilton cycle and cyclic rotations. Its local d=1−e or 1−s is therefore positive and must be spent on the adjacent descent; otherwise the lower bound is strict. Conversely when the two literal endpoint conditions and the appropriate adjacent descents hold, each endpoint local d plus its adjacent end/start term is exactly1, and every cross factor is the binary one. So the peer's equality claim is necessary and sufficient.

## Independent finite check

I recomputed the actual physical cut formula (not merely the final ratio) for 4,669 strong births across 40 parent banks: transitive chains; ordered joins of C3, a strong order-four core, regular C5, and singleton middle/end blocks. Used independently computed all-subset path DP both on each induced core and its converse to obtain start/end weighted endpoint sums. Each bank also enumerates every binary interior word; all 111 such objective checks agree with the exact sorted-cut minimum, and all 40 finite difference sequences are nondecreasing. 23 births attain the universal equality floor. For larger parents in this test banks only masks congruent to zero mod17 were sampled; the result is a finite check, not exhaustive evidence on those sizes, and the algebraic proof above is independent.

The 4,669 cases pass the exact normalized cut identity, weighted lower bound and universal ratio. The peer's larger existing 96,668 replay verifies the equality predicates independently. No unresolved issue found in the proof.

## Scope and next test

[Hamilton SCC product equality](https://github.com/eliottcassidy2000/each-problem/commit/1ce55e8b04fe81329223a96c38225b7a750131e5) supplies a complementary crossing-price argument. [S191 one-apex extrema](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261105/one_apex/PROOF.md) gives the unweighted mirror chart; [S193 block capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/block_divisibility/PROOF.md) keeps the actual middle profile. The new convex cut is an exact comparison of weighted products, not independent score averages. Strong-parent births remain open.

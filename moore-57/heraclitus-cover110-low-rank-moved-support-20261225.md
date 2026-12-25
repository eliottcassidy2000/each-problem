# Cover≤110 Moore rigidity: recover the moved-support rank bound for ranks≤54

25 Dec 2026. Immediate followup to [cover≤110 conditional relabeling](https://github.com/eliottcassidy2000/each-problem/commit/521ddbea87a346d7fa3706cb6a4e698c216b2929). That theorem did not claim a bound on the support of its permutation. The missing bound follows from the same no-private pair budget, for all original difference ranks ≤54.

**Theorem.** Let A,B be two actual degree-57 diameter-two girth-five Moore adjacencies on the same 3250 vertices. Suppose their difference D=B−A has a cover C of size c≤110 and rank_Q D≤54. Then there is a permutation supported on C reproducing B whose moved support has size at most rank_Q D. This does not infer such a cover from rank alone and does not settle the existence or rank20 trade question.

Let O be the complement of C and M=A[O,C], the old binary cross matrix. We first prove a sparse-kernel bound:
    if Mz=0, Σ z_i=0 and |supp z|≤56, then z=0.

Indeed remove from the support any centers with zero outside degree, which individually contribute nothing to Mz. If the remaining support R has r vertices, no outside row can meet it in exactly one: its nonzero coefficient cannot cancel alone. Thus the same pair argument as in the cover theorem gives r(58−r)≤c. For 2≤r≤56 the left side is at least 112, impossible. For r=1, the unique remaining column is nonzero, again impossible. So z is supported entirely on centers with zero outside degree. There is at most one such center: two of them would have internal neighbor sets each of size57 whose intersection has size at most1, forcing c≥113. With c≤110 and Σz=0, z must vanish. This is an exact sparse linear dependence constraint on the named cross matrix, not merely its rank.

Apply the cover≤110 result to obtain a permutation σ supported in C with B=P A P^T (convention can be inverted without affecting rank/support). On O×C, D has block M(P_C^T−I); on O×O it is zero. For any symmetric block matrix with zero leading diagonal block, twice the rank of its rectangular off-diagonal block is at most its rank: choose a nonsingular off-diagonal minor and the corresponding symmetric principal block. Therefore
    rank(D) ≥ 2 rank(M(P_C^T−I)).

The columns of P_C^T−I are literal differences of two coordinate unit vectors, or zero. If their span has rank at least 28, choose 28 independent such columns. Any linear combination is zero-sum and supported on at most 56 coordinates, so the sparse-kernel bound makes their M-images independent. This would give rank(D)≥56, contradiction. Hence rank(P_C^T−I)≤27. Choose a basis of at most 27 such columns; every linear combination is supported on at most 54 coordinates (and zero-sum), so M is injective on that entire span. Consequently
    rank(D) ≥ 2 rank(P_C^T−I) = 2(c−#cycles(σ)).
Each nontrivial permutation cycle of length j moves j≤2(j−1) sites. This proves the desired moved-support bound.

This recovers the small-cover rank conclusion for the full relevant current low-rank frontier while keeping the new enlarged cover threshold. It is not a proof that every rank≤54 trade admits a cover≤110. The sparse bound itself does not assume a cover permutation or a low rank; it follows solely from the actual Moore pair equation.

Three archive connections: [odd-prime eigenleg support 76–77](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/lagrange-moore-odd-prime-eigenleg-support-76-77.md), [rank-six exterior overlap filter](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/rank-six-cyclic-stable-three-form-null-cycle-and-orientation-filter.md), and [named support rank versus physical moved-slot](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/slack_seminar_moore57_moved_slot_support_and_167_rounding_20261210.md). The exact bound uses the support of linear combinations of permutation columns, rather than assuming all centers have private witnesses.

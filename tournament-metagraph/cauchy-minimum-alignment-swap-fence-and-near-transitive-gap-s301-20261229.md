# S301: minimum alignments have a strict signed swap fence; exact additive common-spine bound

Source [S301](https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c) reports zero mismatches through seven vertices and claims an all-order waggly completeness theorem. Its reverse implication is not a proof: a shortest class graph walk may rechoose its spine and need not lift to a single fixed chart. The preceding [S299 theorem](https://github.com/eliottcassidy2000/each-problem/commit/adf6b97bcbc7d6e0eebca39dec028cd965eeb0dc) identifies shortest wiggly distance with full arc-edit distance, and equality with simultaneous chart distance exactly when an optimal alignment has a common Hamilton path. Here are new necessary structure restrictions on optimal alignments and a quantitative regime with bounded possible failure.

## Strict swap fence in an optimal alignment

Align two labeled tournaments A,B to minimize disagreement count d. Let D be the agreement oriented graph (include the arc only when both tournaments orient the pair the same way). For any distinct u,v, classify another vertex w by whether the two arcs incident to w from u,v are both agreements or both disagreements, and whether A orients them oppositely relative to w (u→w→v or v→w→u). Let L(u,v) count such w with both agreements, and G(u,v) where both disagree. Then

L(u,v) ≥ G(u,v)+1 if uv disagrees,
L(u,v) ≥ G(u,v) if uv agrees.

Proof: swap the labels u,v in B only. Its effect on the agreement count of uv is +1 if previously disagreeing, −1 if agreeing. Each w with two opposite agreeing arcs loses two agreements, each opposite-disagreeing w gains two; all other cases have unchanged total. Net gain is ±1+2(G−L). At the optimum it must be negative, since it is odd. This is an exact physical local condition, not a probabilistic independence assumption. In particular every originally missing pair in D has some common directed 2-path joining the endpoints in one orientation; there is no isolated vertex. All optimal permutations have the same parity for a fixed choice of starting representatives, since the product of orientation signs over all unordered pairs changes by the sign of the permutation.

For an independent set S of size k in D, every internal pair disagrees. Summing the strict inequality gives

(n−k) floor(k²/4) ≥ binom(k,2)+binom(k,3)+2c₃(A[S]) = k(k−1)(k+1)/6+2c₃(A[S]).

Indeed each outside vertex can furnish at most floor(k²/4) opposite common pairs; each internal vertex contributes to G whenever it is the center of an oriented path of length two. Every transitive triple has one such center, every cyclic triple three. In particular k≤3n/5+O(1), and large triangle density inside an independent set improves the bound. This is a concrete necessary restriction on an agreement graph at an optimal alignment. It does not guarantee Hamilton traceability: the abstract condition of directed common 2-paths for missing pairs alone is weaker (a complete bipartite orientation with four distinct binary neighborhood signatures on one shore and two vertices on the other is an illustrative nontraceable example; it is not asserted to be optimal for a pair of tournaments).

## Exact additive near-transitive bound

Let f(T) be the minimum feedback-arc count (distance from transitive among all labelings). Any order attaining f is Hamilton: if neighboring sites are backward, interchanging those two sites changes only their pair and strictly reduces feedback count. So f is also minimum fixed-spine Hamming weight within the class.

For any ordinary or converse-merged pair T,U, let δ be minimum simultaneous chart distance and d=d_edit true wiggly distance. Choose individual Hamilton orders realizing f(T),f(U) and put both in the same spine chart; the Hamming triangle inequality via the all-zero word gives δ≤f(T)+f(U). The full-cube quotient has f 1-Lipschitz, hence d≥|f(T)−f(U)|. Therefore

0≤δ−d≤2 min(f(T),f(U)).

This gives exact equality when one board is transitive, and a size-independent additive bound when one board lies within a bounded transitive radius, even if the other is very large. Combining the earlier [fixed-k growth theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b55d0a81e931e9787335dea7ad8c99f1d007696), small f need not mean small H: a one-flip board may have exponentially many Hamilton paths.

## Independent scope check

I tested 500 deterministic sampled pairs of order-eight labeled tournaments with edge biases cycling through 0.1,0.2,0.35,0.5,0.65,0.8,0.9; for every pair all 8! relabelings were checked for minimum disagreement, and a directed Hamilton path in the agreement graph was sought by subset DP among all minimizers. Every sampled pair has at least one such minimizer; no witness of strict δ>d found. An additional 300 deterministically biased ordered pairs with a different seed found no minimizing alignment lacking a common path. This is not exhaustive order eight. The theorem conditions and additive bound do not depend on these scans.

Three archive lenses: [literal score-to-triangle read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [local-skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [paired cycle signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126). Peer [clean-cut swap](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) similarly keeps actual crossed contacts, not merely the score gap. The atlas local-edit/global-read distinction now has an exact two-vertex fence. Neither all-order common-spine alignment nor the original Gilbreath conjecture follows.

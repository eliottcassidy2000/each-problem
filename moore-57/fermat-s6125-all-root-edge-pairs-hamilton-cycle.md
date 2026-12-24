# S6125 — All prescribed root edge pairs lie on a Hamilton cycle in hypothetical Moore-57

Sources: [graph-spine packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_graph_spine_tiles_20261124/README.md) and the later [one-vacancy branch routing theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_oriented_supergraphs_20261202/ROUTING.md). Its last section guarantees all but at most one incident edge pair at each root, citing the two different sign cases. The following closes the remaining exception, conditional on existence of the Moore graph. No automorphism assumption and no claim of Hamilton connectivity for arbitrary deleted vertices.

**Theorem.** For every root r and every pair of distinct neighbors h_a,h_b of a hypothetical degree-57 Moore graph, some Hamilton cycle contains h_a−r−h_b. Thus deletion of any one vertex leaves a Hamilton path between ANY two of its former neighbors. The same argument works for Hoffman–Singleton (degree7).

## Set the prescribed heads at distance two

Use a cyclic ordering of the d=m+1 branches with h_a=h_0,h_b=h_2, m=56 (or m=6 for HS). Label slots in the fibres by transporting along the ring as in the source. Let σ be the seam permutation, τ the chord matching F0→F2 in these coordinates. Because the graph has girth five, τ has no fixed point: agreement with two-step ring transport would form a triangle. The source describes a vacant token *, physical initial vacancy A, and the star swaps on ordinary token names. A current permutation F=σW is right-multiplied by each (* x). When final F fixes *, every ordinary cycle gives a physical cycle, and the head at the step selecting token x lies on its final physical cycle.

If the number c of cycles of σ is odd, the source's one-cycle chord splice works with the prescribed h0,h2. We need only the even c case, where the closed cover must contain two ordinary cycles because of parity.

## Two-cycle chord splice with three preset switches

Choose a physical slot B in F0, and C=τ(B)≠B. Choose initial vacancy A distinct from B,C. The first two switches select the ordinary tokens initially at B and C, moving the vacancy A→B→C. Let x be the token originally at B; head h0 is on its final physical cycle, its preceding leaf is B, and head h2 will have successor C (its incoming vacancy). Their chord B−C is exactly the prescribed matching edge.

The two switches for different A produce distinct 3-cycles W, so at most one choice of A makes F=σW the identity. There are m−2≥4 choices. Choose another, making the current cycle count even and ≤m−2. Pick a third switch y≠*,x. If that cycle count equals m−2, choose y in a different cycle from *; there are at least m−3≥3 such cycles, so x can be avoided. This merges and decreases the cycle count. If the cycle count is smaller, any y≠*,x suffices (a split increases count by at most one). Thus after three switches c'≤m−3, odd, and h2 lies on the final physical cycle of y.

Merge all other cycles into the *-cycle in c'−1 further star swaps. Pad with canceling identical pairs to reach d−2=m−1 total steps: 3+(c'−1)≤m−1, and both counts are odd. At this point F is one m-cycle. Read the ordinary tokens in cyclic order starting just after *. Since x≠y, choose a cut between their positions, leaving a nonempty ordinary segment on each side. The corresponding star swap splits the m-cycle into two cycles, one containing * and the other nonempty, with x,y separated. In the last switch select the predecessor of * to isolate it as a fixed point. The final ordinary cycles remain distinct and contain x,y respectively.

The source's cycle-cover interpretation now supplies two physical directed cycles, one containing h0 and one containing h2. Drop B→h0 in the first and h2→C in the second. Insert B→C and h2→r→h0. Both joins are genuine graph edges. The resulting single directed traversal before forgetting orientations covers every vertex and uses the two prescribed edges at r. It is a Hamilton cycle in the undirected original graph.

This proves both parity cases for *any* cyclic branch ordering with the specified pair at distance two. The old sign-exception classification is no longer needed for this root-pair guarantee. There is no conflict with Petersen: m=2 there are not enough slots and a distance-two chord is not separate from the ring.

## Exact controls
For m=6,d=7 enumerate all 360 seam permutations having even cycle count and all 265 derangements τ. All 95,400 ordered pairs passed the token-level construction, producing exactly two ordinary cycles and the named head separation x,y. Independently tested 513 even-cycle-count random m56 seam permutations against one cyclic derangement; all passed. The proof works for any seam/derangement, not only those tests. These are checks of the constructive token procedure, not a construction of the missing graph.

## Further consequences and limitations
The actual low-edge spanning subgraph from the archive can be chosen to include the specified chord between branches h_a,h_b with an arbitrary available matching, and the 57-head ring. Every pair (not just all but one) is now guaranteed. This implies 1596 distinct local two-edge configurations at every root, but not all can be realized in the same cycle. It is not a degree-57 existence proof or a claim about tournament height counts on completed spines.

## Cross-source links
* The archive's sparse graph-spine plus/fork packing assumes a Hamilton spine; the routing result supplies one conditionally, and now with any prescribed local pair.
* The actual path-cover transfer from two ordinary cycles versus one is exactly a star-transposition splitting/merging mechanism, not merely parity of the final permutation.
* The same complete branch matching law used in S6123's observer compression and S6124's counterfactual edge-swap grid underlies the construction; no involution is used.
* Shannon's [alternative cyclic Euler return geometry](https://github.com/eliottcassidy2000/each-problem/commit/0af30bb5914fdfceffbe0a5ba94f806fc5be71f6) also exploits named return paths to avoid a scalar saturation obstruction; our two preset switch tokens are the essential root ports.

Literature note: [Ishida's July 2026 v2, Theorem 1.1](https://arxiv.org/html/2606.29183v2#S6) already excludes involutions on the hypothetical degree-57 graph. S6120/S6124 now have an explicit literature correction; their fixed-star local analyses are counterfactual. The current proof needs only ordinary branch matchings, and does not rely on that symmetry.

# The first Hamilton-height cubical filling: all-order fundamental groups

Transfer 1124, opus S159, [source](https://github.com/eliottcassidy2000/math/commit/4b26971770c8e56216d36564e3fd6dfbd047857f). The archived assertion that removing the forbidden empty H=7 level creates nontrivial fundamental group is false for the full cube: deleting an empty set changes nothing. There is a different genuine topological transition at H=3.

Define X_h to be the induced cubical subcomplex of the labeled tournament cube {0,1}^M, with a face included iff all its vertices satisfy H(T)≤h. This specifies an actual topological object, not just a graph or scalar set of heights.

## The minimum level
H=1 iff T is transitive by the odd-cycle packing identity. Transitive boards are in bijection with vertex orders, or S_n. A single-arc reversal remains transitive exactly when it swaps two adjacent positions: a nonadjacent swap creates a directed triangle using any intermediate position. A cubical face all of whose vertices are transitive reverses a set of pairwise disjoint adjacent-position arcs at each source order. Indeed if two chosen adjacent swaps share a site then the double flip creates a triangle; disjoint swaps commute and every subset stays transitive.

Let W_n have presentation

    <s_1,...,s_(n−1) | s_i²=1, s_i s_j=s_j s_i when |i−j|>1>.

Then

    π₁(X_1) ≅ ker(W_n → S_n),

where s_i maps to the adjacent transposition. Proof directly from edge loops: the edge labels are adjacent-position swaps; backtracking gives s_i², and every cubical-square relation is exactly a commuting relation for distant positions. Higher cells do not change π₁. Paths from the identity represent words, and a word is a loop iff its permutation is the identity. Two loops are homotopic exactly when related by those group relations, since all homotopies can be performed in the 2-skeleton. This is the pure twin-group presentation of the minimum level; no external identification theorem is needed.

The group is nontrivial for n≥3: (s_1s_2)^3 maps to identity in S_n but is nonidentity in W_n, as shown by the homomorphism W_n→C₂*C₂ sending s_1,s_2 to its two generators and all other generators to identity. The actual Euler characteristic is

    χ(X_1)=n! sum_(0≤k≤floor(n/2)) (-1)^k binom(n−k,k)/2^k.

There are binom(n−k,k) selections of k nonconsecutive adjacent transpositions and each k-cube has 2^k vertices. For example n=3 gives χ=0 (a hexagon).

## The first nontrivial height kills the fundamental group
For every n, X_3 is connected and simply connected. Indeed H=3 iff the ordered SCC list consists of a single directed triangle and remaining singleton components. This is immediate from factorization of H over SCCs and H=1+2c3+...; any strong component of size≥4 has a directed four-cycle and at least two directed triangles (or by standard strong-cycle deletion), hence H≥5.

Each H=3 board can be resolved to H=1 by reversing any one of its three triangle arcs, so the space is connected. A one-arc edge between two H=3 boards can only swap adjacent singleton SCCs, by the [pointwise cross-SCC gain theorem](https://github.com/eliottcassidy2000/each-problem/blob/cc7e083108f6e46831c1b210adfaf654a56d82a3/tournament-reconstruction/pointwise-cross-scc-gain-neutral-product.md); an internal triangle flip would drop H to 1. For each labeled triangle choose one fixed arc to resolve it (e.g. the lexicographically least unordered pair). Along an H3→H3 edge the chosen triangle is unchanged, and its resolving arc commutes with the external singleton swap. The resulting full square lies in X_3. For an H3→H1 edge, the chosen resolution and the actual H1 neighbor are both transitive orientations of the same triple; their paths can be homotoped through the entire three-edge cube on that triple, which lies in X_3. Consequently every edge loop in X_3 can be pushed into X_1 by these squares and cubes.

In X_1 all relations of W_n are already filled. The new triple cubes also fill the braid hexagon (s_i s_(i+1))³ for every three consecutive positions. This gives the standard adjacent-transposition presentation of S_n, so every loop of X_1 becomes trivial in X_3. Therefore π₁(X_3)=1. This does not assert X_3 contractible, nor does it compute its higher homology.

At n=3 this is literal: X_1 is the hexagon of transitive orientations in the cube, and X_3 is the entire 3-cube. At higher orders the same local filling relation works at every consecutive triple. The genuinely absent *cells* of a specified subcomplex, not missing scalar values, control topology. For the original H=7 claim note H-level 7 is empty at every n, but its complement in full cube is full cube and contractible regardless. Moreover H=5→9 is possible by a single physical reversal in the five-site cube; no obligatory H=1 detour exists (the source sampled only first few labels). 

Three archive connections: [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5f63a07d563517f76), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [physical support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [peer's signed interval peeling](https://github.com/eliottcassidy2000/each-problem/blob/058437b99c1e0a460763496513bc908cc594f841/tournament-reconstruction/two-cover-boards-signed-interval-peeling.md) similarly distinguishes individual orderings from equivalence under local moves: here the filled braid relation, not the count of topological orders, is the missing structure. The [local-edit/global-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) suggests focusing on the actual commuting square and marked three-site change. No connection to an exotic smooth structure or an unconditional Collatz proof follows from this discrete cubical filling.

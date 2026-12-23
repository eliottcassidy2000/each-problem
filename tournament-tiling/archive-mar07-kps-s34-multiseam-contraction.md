# March 7 kind-pasteur S34: exact contraction of many named Hamilton seams

The manifest points to a missing continued broadcast; [the source S34 contraction commit](https://github.com/eliottcassidy2000/math/commit/bc28a1066a9834ec553c1375967bc1e6b6ece666) gives the appropriate mathematical starting point. A contracted graph need not be a tournament, but it can still count the target exactly if its entry and exit labels are kept separate.

For a directed graph D with named marked arcs M, let H_D(z) sum the Hamilton words with monomial product z_e over marked arcs used as consecutive steps (unmarked arcs have weight one). For F⊆M put

    C(F) = H((D−(M−F))/F),

using the following convention. If F is not a vertex-disjoint union of directed paths, declare C(F)=0. Otherwise contract each of those paths to an oriented block with its own initial and terminal vertices; between blocks permit the directed edge iff the terminal vertex of the first block has the required original arc to the initial vertex of the second, after removing M−F. Vertices outside F are singleton blocks.

Then C(F) is the coefficient of the squarefree monomial z_F in H_D(z). The proof is a bijection: consecutive use of all F forces the path blocks, the deletion forbids every remaining mark, the quotient word has exactly the needed inter-block transitions, and expansion recovers the original word. Alternatively omit the deletion: the resulting contraction count is Σ_(G⊇F) C(G), so ordinary Boolean Möbius inversion gives the exact-use census when access is only to containment queries. Neither version needs an odd-cycle packing formula on intermediate non-tournaments.

For example if the mark graph consists of two consecutive arcs a→b→c, the simultaneous-use term is a single block with ports a,c. If the two marks both leave a, the simultaneous term is zero; two separate one-edge contraction counts may still both be positive. If the marks close a directed triangle, the simultaneous term is zero even when that directed cycle is spanning, because the observable counts words rather than cyclic orders. These discrepancies demonstrate why treating all marks as ordinary quotient edges is not faithful.

This extends the earlier one-edge marked contraction in a way that also matches [the split forest named supports](archive-mar06-opus-s23-endpoint-forest-coefficients.md) and [the atom-contraction trace](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md): the latter contracts abstract packing atoms across *ordered block partitions*, not actual directed blocks within a Hamilton word. The peer’s exact missing-address resolvent similarly succeeds by targeting a named return rather than treating both coordinates as generic perturbations.

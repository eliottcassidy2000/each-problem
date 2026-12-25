# Signed square-tree metrics: degree-four extension and the exact zero-weight budget

This extends the [signed ADE star carrier](https://github.com/eliottcassidy2000/each-problem/commit/d2e4c71fe97f9074a8f4b2647feeab7db7ddaa2c). Let T be any finite tree of maximum degree four, N its order and B_j its set of degree-j vertices. In the same directed-square gluing carrier there is a signed edge metric giving Cartan Gram 2I−A(T). The exact negative-edge budgets in this carrier are

    ±1 only:             N−ν(T),
    weights −1,0,+1:     min_(M matching covering B_4) ( |M| + |B_3 minus V(M)| ).

For subcubic trees the zero-allowed budget simplifies to |B_3|−ν(T[B_3]). In particular, adjoining two neighboring branch squares lets one shared negative edge pay for both; branch squares on opposite sides of even one degree-two intermediary do not get that saving. The formula concerns the marked square-tree carrier, not all realizations of the same form in an unrestricted cycle space.

## Gluing and primitivity at degree four

Avoid reusing a parent arc; the attaching arc occupies one slot and the at most three children take the other slots. Starting with one square, attaching another along a free arc introduces two vertices and three arcs. As before the partial orientation extends to a tournament on 2N+2 vertices, and the selected edge ledger has 3N+1 arcs.

Degree-four squares now have no private edge. This does not lose the primitive lattice: root at a leaf (or the sole vertex), select one private root arc, and for each nonroot select its parent attachment arc. The rows on these N arcs in root-first square order are triangular with diagonal ±1, since a selected shared arc appears only at its parent and child. This is an integral left-inverse certificate, not merely linear independence.

## Negative edges are a constrained matching

All selected shared edges have weight ±1, since a single shared arc must give off-diagonal magnitude one. Their signs can always be gauged to −1 by recursively signing the square vectors.

With no zero weights the norm-2 requirement forces exactly one negative per square. The negative shared edges are a matching covering every square that has no private arc, exactly B_4. Each unmatched square spends one private negative. To know that the matching constraint costs nothing relative to ν(T), first find a matching saturating B_4. On each side of the bipartition, any nonempty subset S of required vertices has |N(S)|≥|S|+1: its incident subforest has at least 2|S| edges and at most |S|+|N(S)|−1. Hall gives a matching saturating the requirements on each side separately. In their union keep common edges; on alternating components choose one matching. An odd-length alternating path can keep both endpoints by choosing its longer matching; on an even-length path the endpoints lie in the same side, so the matching chosen for that side already covers all required endpoints. Cycles have no exposed endpoints. This combines the two saturations, and augmenting paths preserve every already matched vertex. Thus there is a maximum matching covering B_4, proving the first formula.

When zeros are allowed, at a square of degree d with k negative shared arcs, its 4−d private entries must sum to 2−d+2k. The feasibility inequality |2−d+2k|≤4−d gives k≤1, with k=1 forced at d=4. The cheapest private sign ledger uses max(d−2k−2,0) negative entries; all remaining unneeded private entries can be zero. This is exactly one private negative for an unmatched degree-three node and zero otherwise. The second formula follows. If B_4 is empty, a shared negative between two branch nodes saves one relative to the all-private baseline; a shared negative with just one branch endpoint saves nothing; joining two nonbranch endpoints adds a cost. A maximum matching in T[B_3] therefore attains the sharp simplified budget.

Independent finite check: enumerated 1,436 labeled trees of maximum degree four through six sites from Prüfer words, 125 with degree-four vertices. Enumerating all shared negative masks and the allowed private sums agrees with both formulas, including the branch-induced matching formula on the subcubic cases. The proof above is all-order.

Three historical parallels: [exact wide-cluster midpoint threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4380-L4387) shows when two debts can share one repair; [apex Gram congruence averaging](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35974-L35981) warns that scalar averaging erases the supporting named arcs; [Gabor phase-tie carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58308-L58315) distinguishes a scalar tie from the full phase register. The [star Smith law](https://github.com/eliottcassidy2000/each-problem/commit/cad3f903194d7279b4095c21a4eb52adeb010f86) is an invariant of the Gram, not an invariant of which shared edges pay for the signs.

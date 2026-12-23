# Exact history multiplicity for the sole-exit forest grammar

Source: [math Session 244, outdegree-core grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md). The archive distinguishes chronological histories from actual graph classes. The distinction can be measured for each labeled graph by a local commutation rule and exact recursion.

For a fixed labeled tournament T, an unrestricted birth order is equivalent to a reverse deletion order that removes only vertices of current outdegree ≤1. Given such an order, the parent of each new vertex is its unique old outneighbor, or absent when it is a sink, so there is no extra parent multiplicity. Write f(T) for the number of histories with these fixed final labels. Then

    f(empty)=1,
    f(T)=Σ_(v:d_T⁺(v)≤1) f(T−v).

Two simultaneously legal deletions commute: removing either cannot increase the other's outdegree, so either order is legal. Moreover all complete deletion orders of the same labeled T are connected by adjacent swaps of simultaneously legal choices. Take the first vertex of a target order. It is legal initially and stays legal until removed; move it forward one step at a time in any current order, commuting it past each preceding choice. Then use induction on the common suffix. This makes the equivalence of same-graph histories constructive, without asserting that every such swap preserves a separate depth budget.

For an ordinal sum A=>B with both nonempty, while at least two vertices of B remain, no A vertex is legal. With only one B vertex remaining, an A vertex is legal exactly when it is a sink of the remaining A, and that sink is unique. The multiplicity therefore sums over successive sink deletions:
    f(A=>B)= f(B) Σ_(j=0)^s f(A_j),
where A_j is A after j successive unique sink deletions, stopping at the first nonempty sink-free remainder or at the empty graph. Indeed, the last surviving B vertex may be interleaved at exactly one of these j positions, and its own deletion stays legal throughout because its outgoing arcs into A are absent. In particular a transitive A of size a contributes an exact multiplier a+1; a strong nontrivial A admits no pre-interleaving at the last B vertex, giving the product. This counts fixed-label unrestricted histories, not guarded root updates, automorphism orbits, or scalar Hamilton values.

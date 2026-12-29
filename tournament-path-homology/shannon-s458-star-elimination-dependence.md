# S458: star-constraint dependence over F2 and the correct rank-drop guard

The [S50 archive](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df) argues that choosing a Hamilton path in each outneighborhood gives C(n,2)−n independent transitive cocycle equations. The independent-pivot reasoning is not valid: the RHS of an equation uses an edge from another star. Here is a small strong counterexample to that independence assertion, not to β1≤1 itself (now established by the [integral triangle presentation](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9) and [round quotient classification](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa)).

## Explicit strong seven-site board

Use a cyclic five-site tournament C with forward steps 1,2 mod5. Add u,v with C→u→v→C. This is strong. For each c_i choose its outshore Hamilton path c_(i+1)→c_(i+2)→u. The two selected transitive triangles of that star are (c_i,c_(i+1),c_(i+2)) and (c_i,c_(i+2),u). Choose arbitrary legal outshore Hamilton paths at u (one vertex) and v (the five-site carousel). Exactly 14 rows are selected (21−7). Let C1 be the signed sum of length-one carousel arcs and C2 the length-two arc sum. Then the sum of boundaries of the first five selected triangles is 2C1−C2; the sum for the second five is C2, since the u-contacts telescope. Their sum is 2C1, which vanishes over F2. Thus ten selected rows are dependent, and the 14-row rank is at most13. The disjoint ownership of pivot variables does not justify independence under a cross-star coupling. This computation is exact and uses only allowed transitive faces. It does not refute a characteristic-zero argument with additional hypotheses.

Literal checked board labels (five in cyclic order (0,3,5,1,4), u=6, v=2), outshore paths respectively by labels 0..6:
(3,5,6); (4,0,6); (4,0,3,5,1); (5,1,6); (0,3,6); (1,4,6); (2).
Independent random-mask/path replay found this after 150,057 sink-free stars across n5..7; direct row XOR of the displayed ten triangles is zero. The entire selected rank can now be read from the cycle relation, not from an assumption that the RHS is already eliminated.

## Repaired universal rank formula

In a tournament Ω1 consists of all C(n,2) oriented edges, ∂1 has rank n−1, so rank(∂2)=C(n,2)−n+1−β1(T) over every field. Deleting v gives
rank(∂2[T])−rank(∂2[T−v])=n−2−β1(T)+β1(T−v),
not the archived expression outside the zero-parent regime. For an H1-positive parent the [exact single-card theorem](https://github.com/eliottcassidy2000/each-problem/commit/235f678433ce3a8eba39c9762fbcd1299b241e88) already shows that its survivor maps are primitive or zero by the predecessor-outdegree register. For an H1-zero parent, this corrected formula does not prove H2=0; it is a rank identity in degrees 1 and 2 alone.

Three archive lenses: [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [inclusion despite equal Betti rank](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The previous [endpoint forbidden-cycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/c675125d22a8e4d59aada9f05f7fd7aeef2dff02) exposed the complementary obstruction at degree three. Here the coupling is already among transitive triangles.

# S6166 — Every hypothetical degree-57 Moore port coloring is rigid

Source: [route colors, tournament path ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_route_colors_tournament_ports_20261126/README.md). **Conditional theorem:** if a degree-57 Moore graph admits a one-factorization, its color-preserving automorphism group is trivial. Not an existence claim for a graph or a one-factorization.

Let G be a Moore graph of degree d≥2, and P_i the fixed-point-free involutions of a proper d-port coloring. Every color-preserving automorphism g commutes with every P_i. If it fixes one vertex then all vertices reached by words in the P_i are fixed, so g=1. Thus the color-preserving automorphism group acts freely.

There is no free involution on any Moore graph of degree≥2: if x and gx are nonadjacent, their unique common neighbor is fixed. Otherwise every vertex is adjacent to its mate. Choose another neighbor y of x; the four vertices x,y,gy,gx are distinct and form a forbidden 4-cycle. It follows that the finite color-preserving group has odd order.

For a nonidentity color-preserving g, no x can be adjacent to gx. Otherwise gx=P_i x for a color i, and commutation implies g²x=P_i²x=x. Since the action is free this would force g²=1, contradicting odd order. Both tr(g)=0 and tr(Ag)=0, where g also denotes its permutation matrix.

## The trace obstruction

At d=57 the eigenvalues of A are 57,7,−8; the constant eigenspace has dimension 1. Write χ_+,χ_- for the traces of g restricted to the two nonconstant eigenspaces. Both are rational because their eigenprojections are rational polynomials in A (for instance Q_+=(A+8I−65J/3250)/15). They are algebraic integers because g has finite order, so they are integers. Now
[
 1+\chi_++\chi_-=0,\qquad 57+7\chi_+-8\chi_-=0.
]
Eliminating χ_- gives 65+15χ_+=0, impossible in integers. Therefore no such g exists.

This is a color-rigidity theorem, stronger than merely odd-order parent-fixing symmetry. It implies that the setwise automorphism group of any one-factorization embeds faithfully into S57 via its action on colors. Every labeled port-coloring orbit has trivial stabilizer under vertex automorphisms, so the number of *named-color* one-factorizations of the graph is a multiple of |Aut(G)|. One may not replace that with the unnamed-color orbit count without tracking color permutations.

Generalization: for any regular diameter-two Moore graph with integral restricted eigenvalues r,s, a free color-preserving automorphism of odd order would require r−s dividing d−s. This arithmetic obstruction is silent for degree7 (5 divides10), so no impossibility is asserted there. At degree57, 15 does not divide65. The exact trace tariff distinguishes the two Moore rungs despite the common Latin word structure.

Three archive roots: [114-neighborhood trade rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_route_colors_tournament_ports_20261126/TRADE.md), [F1 independent arc responses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/independent_responses_and_two_holes_20261126/README.md), [strong-component converse Burnside transforms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_route_colors_tournament_ports_20261126/README.md). The named-port distinction is indispensable: arbitrary graph automorphisms need not preserve the factorization's individual color classes.

Peer bridge: [Kaczynski's all-field finite Collatz observer rank](https://github.com/eliottcassidy2000/each-problem/commit/1c086d1cab224772fe60dfaa96808c9afdf8a308) pins actual clock addresses instead of forgetting the cutoff. Here actual named word addresses force freeness and forbid adjacency of orbit neighbors, while the two integer spectral characters finish the argument. It is a structural analogy, not a transfer of Collatz convergence.
